'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');
const { loadApp } = require('./helpers/load-app.cjs');
const { createMemoryStorage } = require('./helpers/memory-storage.cjs');
const { next } = require('../curriculum.js');
const assessment = require('../practice-assessment.js');
const { eventsInput, grade } = require('../service/game-grade.cjs');
const registry = require('../service/course-registry.json');
const sources = require('../docs/piano-curriculum-sources.json');
const before = require('./fixtures/piano-before-waltz-left-downbeat-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-paired-waltz-left-downbeat-01';
const openingId = 'detail-p-paired-waltz-bass-melody-third-01';
const releaseId = 'detail-p-paired-waltz-right-rest-01';
const melodyId = 'course03-06';
const requires = [openingId, releaseId, melodyId];
const sourceId = 'fitch-release-hand-shape-left-downbeat-2026-11-29';
const previousIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds,
  'detail-p-paired-waltz-chord-to-bass-01', 'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-shared-return-01', 'detail-p-paired-waltz-altered-voicing-01',
  'detail-p-paired-waltz-double-reply-01', 'detail-p-paired-waltz-right-entry-01',
  'detail-p-paired-waltz-joined-third-01', openingId, 'detail-p-paired-waltz-right-downbeat-01']);
const midis = [[48, 52, 55, 60], [43], [60], [53, 57, 65], [52]];
const starts = [0, 3, 4, 5, 6];
const lengths = [2.5, 1, 0.5, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const left = num => ({ hand: 'left', num });
const right = num => ({ hand: 'right', num });
const fingers = [[left(5), left(3), left(1), right(1)], [left(5)], [right(1)], [left(2), left(1), right(4)], [left(3)]];
const plain = value => JSON.parse(JSON.stringify(value));
const sha = value => createHash('sha256').update(value).digest('hex');
const hash = value => sha(JSON.stringify(value));
const app = loadApp({ events: true });
app.setContentSection('learning');
const learning = app.sectionLessons();
const find = key => learning.find(lesson => lesson.id === key);
const plan = vm.runInNewContext(fs.readFileSync(require.resolve('../curriculum-plan.js'), 'utf8') + ';MUSIC_CURRICULUM_PLAN');
const historical = rows => rows.filter(row => previousIds.has(row.id));

test('all previous full documents, grades, order, guitar and source records are preserved', () => {
  assert.equal(previousIds.size, before.catalog);
  const oldLearning = historical(learning);
  assert.equal(historical(app.lessons).length, before.catalog);
  assert.equal(oldLearning.length, before.learning);
  assert.equal(historical(registry.lessons).length, before.learning);
  assert.equal(app.themes.length, before.themes);
  assert.equal(hash(historical(app.lessons)), before.catalogSha);
  assert.equal(hash(app.themes), before.themesSha);
  assert.equal(hash(historical(plan.piano)), before.pianoPlanSha);
  assert.equal(hash(plan.guitar), before.guitarPlanSha);
  assert.equal(hash(historical(registry.lessons)), before.canonicalSha);
  assert.equal(hash(registry.route), before.routeSha);
  assert.equal(hash(sources.entries.slice(0, before.sourceEntries)), before.sourcesSha);
  assert.equal(hash(oldLearning.map(lesson => [lesson.id, next(plan, 'piano', learning, lesson.id)?.id ?? null])), before.nextSha);
  assert.equal(sha(fs.readFileSync(require.resolve('../lesson-review-baseline.js'))), before.baselineSha);
});

test('the left hand releases F3 and A3 and continues alone with E3 at the barline', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the waltz with a solo left downbeat after the shared chord');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'split');
  assert.equal(lesson.themeId, 'detail-p-hands');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, 'detail-p-paired-waltz-right-downbeat-01');
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.equal(lesson.learning.goalCounting, undefined);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 2.5, 0, 1, 0], [3, 1, 0.5, 2, 0], [4, 0.5, 0, 2, 1], [5, 1, 0.5, 2, 2], [6, 1, 0, 3, 0]]);
  const opening = find(openingId);
  assert.deepEqual(plain(opening.steps.map(app.stepMidiList)), midis.slice(0, 4));
  assert.deepEqual(plain(opening.fingeringSpec.steps), fingers.slice(0, 4));
  const release = find(releaseId);
  assert.deepEqual(plain(release.steps.slice(1, 3).map(app.stepMidiList)), [[48, 62], [48]]);
  assert.deepEqual(plain(release.fingeringSpec.steps.slice(1, 3)), [[left(5), right(2)], [left(5)]]);
  assert.deepEqual(plain(release.rhythm.steps.slice(1, 3).map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats
  ])), [[1, 1, 0], [2, 1, 0]]);
  const melody = find(melodyId);
  assert.deepEqual(plain(melody.steps.slice(10, 12).map(app.stepMidiList)), [[53], [52]]);
  assert.deepEqual(plain(melody.fingeringSpec.steps.slice(10, 12)), [[left(2)], [left(3)]]);
  assert.deepEqual(plain(melody.rhythm.steps.slice(10, 12).map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats
  ])), [[11, 1, 0], [12, 1, 0]]);
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both graders require both left notes to release before the unaccompanied E3', () => {
  const lesson = find(id);
  const row = registry.lessons.find(candidate => candidate.id === id);
  assert.ok(lesson && row?.challengeReady);
  assert.deepEqual(row.steps, steps);
  assert.deepEqual(row.requires, requires);
  assert.equal(row.profile, 'standard');
  assert.equal(row.timingPrecision, 'beat-boundary-v2');
  assert.equal(row.gradeFingerprint, assessment.pianoSignature(lesson));
  const at = beat => 1000 + beat * 1250;
  const event = (type, midi, beat) => ({ type, midi, at: at(beat), source: 'midi' });
  const events = steps.flatMap(step => step.midis.flatMap(midi => [
    event('on', midi, step.startBeat), event('off', midi, step.startBeat + step.durationBeats)
  ]));
  const shift = (type, midi, oldBeat, newBeat) => events.map(item =>
    item.type === type && item.midi === midi && item.at === at(oldBeat) ? event(type, midi, newBeat) : item);
  const cases = [
    ['both rests, exact release and isolated E3', events, true],
    ['left A3 is held under E3', shift('off', 57, 6, 6.5), false],
    ['left F3 is held under E3', shift('off', 53, 6, 6.5), false],
    ['E3 enters during the preceding chord', shift('on', 52, 6, 5.5), false],
    ['E3 arrives a half beat late', shift('on', 52, 6, 6.5), false],
    ['the right hand repeats F4 on the new downbeat', [...events, event('on', 65, 6), event('off', 65, 7)], false],
    ['the last E3 releases on beat three', shift('off', 52, 7, 8), false]
  ];
  for (const [label, input, expected] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(7), ordered.at(-1).at);
    const result = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    assert.equal(result.clean, expected, label);
    assert.equal(grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment.clean, expected, label);
  }
});

test('the score places E3 on a new downbeat and keeps the two earlier rests', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай своё окончание левой/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-06' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, lengths);
  assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3], [4.5, 5]]);
  assert.deepEqual(use.manualSilentBeats, [[7, 9]]);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  const thirdBar = score.match(/Такт 3<\/span>[\s\S]*?<\/section>/)?.[0];
  for (const [bar, leftPercent] of [[firstBar, 100 * 2.5 / 3], [secondBar, 50]]) {
    const rests = [...(bar ?? '').matchAll(/class="rhythm-rest" style="--lane:\d+;left:([\d.]+)%;width:([\d.]+)%" title="Пауза перед этой нотой: 625 мс"/g)];
    assert.equal(rests.length, 1);
    assert.ok(Math.abs(Number(rests[0][1]) - leftPercent) < 1e-6);
    assert.ok(Math.abs(Number(rests[0][2]) - 100 * 0.5 / 3) < 1e-6);
  }
  assert.match(secondBar, /data-score-step="1"[^>]*title="G2[^"]*начало 0 доли[^"]*1250 мс · пауза до: 625 мс"/);
  assert.match(secondBar, /data-score-step="2"[^>]*title="C4[^"]*начало 1 доли[^"]*625 мс"/);
  assert.match(secondBar, /data-score-step="3"[^>]*title="F3[^"]*начало 2 доли[^"]*1250 мс[^"]*пауза до: 625 мс"/);
  assert.match(thirdBar, /data-score-step="4"[^>]*title="E3[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.doesNotMatch(thirdBar, /rhythm-rest|F4[^"]*начало/);
  app.state.attemptMode = 'memory';
  try {
    assert.equal(app.learningMaterialHtml(), '');
    assert.doesNotMatch(app.scoreViewHtml(), /rhythm-rest|data-score-step/);
  } finally {
    app.state.attemptMode = 'practice';
  }
});

test('a personal finger and duration revision survives reinstall and catalogue exchange', async () => {
  const editor = loadApp({ web: true, events: true, storage: createMemoryStorage() });
  const lesson = editor.lessons.find(row => row.id === id);
  assert.ok(lesson);
  lesson.learning.practiceSteps[0] = 'Мой вариант окончания левой';
  lesson.fingeringSpec.steps[4][0].num = 4;
  lesson.rhythm.steps[4].durationBeats = 0.75;
  lesson.rhythm.steps[4].sourceDurationMs = 938;
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
