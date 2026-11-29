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
const before = require('./fixtures/piano-before-waltz-f-to-c-after-rest-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-right-waltz-f-to-c-after-rest-01';
const openingId = 'course04-07';
const releaseId = 'detail-p-eighth-rest-offbeat-right-01';
const returnId = 'detail-p-hearing-03';
const requires = [openingId, releaseId, returnId];
const sourceId = 'snell-hidy-piano-town-subdivision-2026-11-29';
const previousIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds,
  'detail-p-paired-waltz-chord-to-bass-01', 'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-shared-return-01', 'detail-p-paired-waltz-altered-voicing-01',
  'detail-p-paired-waltz-double-reply-01', 'detail-p-paired-waltz-right-entry-01',
  'detail-p-paired-waltz-joined-third-01', 'detail-p-paired-waltz-bass-melody-third-01',
  'detail-p-paired-waltz-right-downbeat-01', 'detail-p-paired-waltz-left-downbeat-01',
  'detail-p-paired-waltz-left-then-right-01', 'detail-p-paired-waltz-right-then-left-01',
  'detail-p-paired-waltz-rejoin-third-01', 'detail-p-left-waltz-pair-to-c-major-01']);
const midis = [[62], [64], [65], [60]];
const starts = [0, 1, 2, 3];
const lengths = [1, 1, 0.5, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const fingers = [2, 3, 4, 1].map(num => [{ hand: 'right', num }]);
const plain = value => JSON.parse(JSON.stringify(value));
const sha = data => createHash('sha256').update(data).digest('hex');
const hash = value => sha(JSON.stringify(value));
const app = loadApp({ events: true });
app.setContentSection('learning');
const learning = app.sectionLessons();
const find = key => learning.find(lesson => lesson.id === key);
const plan = vm.runInNewContext(fs.readFileSync(require.resolve('../curriculum-plan.js'), 'utf8') + ';MUSIC_CURRICULUM_PLAN');
const historical = rows => rows.filter(row => previousIds.has(row.id));

test('previous lessons, canonical grades, route, themes and source entries retain their exact contents', () => {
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
  const oldSources = sources.entries.slice(0, before.sourceEntries);
  assert.equal(hash(oldSources), before.sourcesSha);
  assert.equal(oldSources.reduce((sum, source) => sum + (source.applications?.length ?? 0), 0), before.sourceApplications);
  assert.equal(hash(oldLearning.map(lesson => [lesson.id, next(plan, 'piano', learning, lesson.id)?.id ?? null])), before.nextSha);
  assert.equal(sha(fs.readFileSync(require.resolve('../lesson-review-baseline.js'))), before.baselineSha);
});

test('right fourth finger releases F4 before the thumb plays C4 on the next downbeat', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the right-hand return to C4 after the eighth rest');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'right');
  assert.equal(lesson.themeId, 'detail-p-offbeat-rhythm');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, 'detail-p-left-waltz-pair-to-c-major-01');
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.equal(lesson.learning.goalCounting, undefined);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 1, 0, 1, 0], [1, 1, 0, 1, 1], [2, 0.5, 0, 1, 2], [3, 1, 0.5, 2, 0]]);

  const opening = find(openingId);
  assert.deepEqual(plain(opening.steps.slice(3, 6).map(app.stepMidiList)), midis.slice(0, 3));
  assert.deepEqual(plain(opening.fingeringSpec.steps.slice(3, 6)), fingers.slice(0, 3));
  assert.deepEqual(plain(opening.rhythm.steps.slice(3, 6).map(step =>
    [step.startBeat, step.durationBeats, step.measure, step.beatInMeasure])),
    [[3, 1, 2, 0], [4, 1, 2, 1], [5, 1, 2, 2]]);
  const release = find(releaseId);
  assert.equal(release.rhythm.steps[1].restBeforeBeats, 0.5);
  assert.deepEqual(plain(release.fingeringSpec.steps.slice(0, 2)), [fingers[3], fingers[0]]);
  const position = find(returnId);
  assert.deepEqual(plain(position.steps.slice(1, 3).map(app.stepMidiList)), midis.slice(2));
  assert.deepEqual(plain(position.fingeringSpec.steps.slice(1, 3)), fingers.slice(2));
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both graders distinguish a full eighth rest from early entry or continued sound', () => {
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
    ['release on three-and and C4 on one', events, true],
    ['F4 release at the barline fills the rest', shift('off', 65, 2.5, 3), false],
    ['early F4 release shortens the note', shift('off', 65, 2.5, 2.18), false],
    ['C4 enters during the rest', shift('on', 60, 3, 2.5), false],
    ['C4 enters late', shift('on', 60, 3, 3.5), false],
    ['C4 releases halfway through the second beat', shift('off', 60, 4, 4.5), false],
    ['D4 replaces the prepared C4', events.map(item => item.midi === 60 ? { ...item, midi: 62 } : item), false]
  ];
  for (const [label, input, expected] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(4), ordered.at(-1).at);
    const result = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    assert.equal(result.clean, expected, label);
    assert.equal(grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment.clean, expected, label);
  }
});

test('the score shows the eighth rest and the guide prepares a quiet right-hand return', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /большим пальцем на C4/);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай своё вступление после восьмой паузы/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-11' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.preparations, requires);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, lengths);
  assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3]]);
  assert.deepEqual(use.manualSilentBeats, [[4, 6]]);
  assert.equal(use.projectFinalReleaseBeat, 4);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  const rests = [...(firstBar ?? '').matchAll(/class="rhythm-rest" style="--lane:\d+;left:([\d.]+)%;width:([\d.]+)%" title="Пауза перед этой нотой: 625 мс"/g)];
  assert.equal(rests.length, 1);
  assert.ok(Math.abs(Number(rests[0][1]) - 100 * 2.5 / 3) < 1e-6);
  assert.ok(Math.abs(Number(rests[0][2]) - 100 * 0.5 / 3) < 1e-6);
  assert.match(firstBar, /data-score-step="2"[^>]*title="F4[^"]*начало 2 доли[^"]*625 мс"/);
  assert.match(secondBar, /data-score-step="3"[^>]*title="C4[^"]*начало 0 доли[^"]*1250 мс · пауза до: 625 мс"/);
  assert.doesNotMatch(secondBar, /rhythm-rest/);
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
  lesson.learning.practiceSteps[0] = 'Моя подготовка перехода после паузы';
  lesson.fingeringSpec.steps[3][0].num = 2;
  lesson.rhythm.steps[3].durationBeats = 0.75;
  lesson.rhythm.steps[3].sourceDurationMs = 938;
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
