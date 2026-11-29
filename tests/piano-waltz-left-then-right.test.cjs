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
const before = require('./fixtures/piano-before-waltz-left-then-right-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-paired-waltz-left-then-right-01';
const openingId = 'detail-p-paired-waltz-left-downbeat-01';
const rightId = 'detail-p-paired-waltz-right-downbeat-01';
const handoffId = 'detail-p-paired-waltz-right-after-bass-01';
const requires = [openingId, rightId, handoffId];
const sourceId = 'fitch-overlap-left-to-right-waltz-2026-11-29';
const previousIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds,
  'detail-p-paired-waltz-chord-to-bass-01', handoffId, 'detail-p-paired-waltz-shared-return-01',
  'detail-p-paired-waltz-altered-voicing-01', 'detail-p-paired-waltz-double-reply-01',
  'detail-p-paired-waltz-right-entry-01', 'detail-p-paired-waltz-joined-third-01',
  'detail-p-paired-waltz-bass-melody-third-01', rightId, openingId]);
const midis = [[48, 52, 55, 60], [43], [60], [53, 57, 65], [52], [67]];
const starts = [0, 3, 4, 5, 6, 7];
const lengths = [2.5, 1, 0.5, 1, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const left = num => ({ hand: 'left', num });
const right = num => ({ hand: 'right', num });
const fingers = [[left(5), left(3), left(1), right(1)], [left(5)], [right(1)], [left(2), left(1), right(4)], [left(3)], [right(5)]];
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

test('E3 begins the third bar and hands over the next beat to an unaccompanied G4', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the waltz that hands E3 from the first beat to G4 on the second');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'split');
  assert.equal(lesson.themeId, 'detail-p-hands');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, openingId);
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.equal(lesson.learning.goalCounting, undefined);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 2.5, 0, 1, 0], [3, 1, 0.5, 2, 0], [4, 0.5, 0, 2, 1], [5, 1, 0.5, 2, 2], [6, 1, 0, 3, 0], [7, 1, 0, 3, 1]]);
  const opening = find(openingId);
  assert.deepEqual(plain(opening.steps.map(app.stepMidiList)), midis.slice(0, 5));
  assert.deepEqual(plain(opening.fingeringSpec.steps), fingers.slice(0, 5));
  const rightNote = find(rightId);
  assert.deepEqual(plain(app.stepMidiList(rightNote.steps.at(-1))), [67]);
  assert.deepEqual(plain(rightNote.fingeringSpec.steps.at(-1)), [right(5)]);
  assert.equal(rightNote.rhythm.steps.at(-1).durationBeats, 1);
  const handoff = find(handoffId);
  assert.deepEqual(plain(handoff.steps.slice(-2).map(app.stepMidiList)), [[43], [60]]);
  assert.deepEqual(plain(handoff.fingeringSpec.steps.slice(-2)), [[left(5)], [right(1)]]);
  assert.deepEqual(plain(handoff.rhythm.steps.slice(-2).map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats
  ])), [[3, 1, 0.5], [4, 1, 0]]);
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both graders enforce the silent right downbeat and the exact handoff on beat two', () => {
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
    ['exact rests, left downbeat and right second beat', events, true],
    ['F4 hangs under the E3 downbeat', shift('off', 65, 6, 6.5), false],
    ['E3 remains under the new G4', shift('off', 52, 7, 7.5), false],
    ['G4 arrives with E3 on the downbeat', shift('on', 67, 7, 6), false],
    ['G4 arrives a half beat late', shift('on', 67, 7, 7.5), false],
    ['F4 returns in place of G4', events.map(item => item.midi === 67 ? { ...item, midi: 65 } : item), false],
    ['G4 releases beyond the second beat', shift('off', 67, 8, 8.5), false]
  ];
  for (const [label, input, expected] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(8), ordered.at(-1).at);
    const result = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    assert.equal(result.clean, expected, label);
    assert.equal(grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment.clean, expected, label);
  }
});

test('the score shows the third-bar handoff and the lesson offers an overlapping practice pair', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай свой ответ правой на «два»/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-07' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, lengths);
  assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3], [4.5, 5]]);
  assert.deepEqual(use.manualSilentBeats, [[8, 9]]);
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
  assert.match(thirdBar, /data-score-step="5"[^>]*title="G4[^"]*начало 1 доли[^"]*1250 мс"/);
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
  lesson.learning.practiceSteps[0] = 'Мой вариант передачи между руками';
  lesson.fingeringSpec.steps[5][0].num = 4;
  lesson.rhythm.steps[5].durationBeats = 0.75;
  lesson.rhythm.steps[5].sourceDurationMs = 938;
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
