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
const before = require('./fixtures/piano-before-waltz-right-entry-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-paired-waltz-right-entry-01';
const preparedOpening = 'detail-p-paired-waltz-chord-to-bass-01';
const preparedRight = 'detail-p-paired-waltz-double-reply-01';
const requires = [preparedOpening, preparedRight];
const sourceId = 'fitch-silent-hand-delayed-entry-2026-11-29';
const previousIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds, preparedOpening,
  'detail-p-paired-waltz-right-after-bass-01', 'detail-p-paired-waltz-shared-return-01',
  'detail-p-paired-waltz-altered-voicing-01', preparedRight]);
const midis = [[48, 52, 55, 60], [65], [43]];
const starts = [0, 3, 4];
const lengths = [2.5, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const left = num => ({ hand: 'left', num });
const right = num => ({ hand: 'right', num });
const fingers = [[left(5), left(3), left(1), right(1)], [right(4)], [left(5)]];
const plain = value => JSON.parse(JSON.stringify(value));
const sha = value => createHash('sha256').update(value).digest('hex');
const hash = value => sha(JSON.stringify(value));
const app = loadApp({ events: true });
app.setContentSection('learning');
const learning = app.sectionLessons();
const find = key => learning.find(lesson => lesson.id === key);
const plan = vm.runInNewContext(fs.readFileSync(require.resolve('../curriculum-plan.js'), 'utf8') + ';MUSIC_CURRICULUM_PLAN');
const historical = rows => rows.filter(row => previousIds.has(row.id));

test('the saved catalogue, voices, server editions, sources and scoped Next stay exact', () => {
  const oldLearning = historical(learning);
  assert.equal(previousIds.size, before.catalog);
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

test('the right hand enters alone after the shared rest and the prepared bass waits a whole beat', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the optional waltz lesson with right-hand downbeat and delayed bass');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'split');
  assert.equal(lesson.themeId, 'detail-p-hands');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, preparedRight);
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.equal(lesson.learning.goalCounting, undefined);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 2.5, 0, 1, 0], [3, 1, 0.5, 2, 0], [4, 1, 0, 2, 1]]);

  const opening = find(preparedOpening);
  assert.deepEqual(plain(opening.steps.map(app.stepMidiList)), [midis[0], midis[2]]);
  assert.deepEqual(plain(opening.fingeringSpec.steps), [fingers[0], fingers[2]]);
  const rightPrep = find(preparedRight);
  assert.equal(app.stepMidiList(rightPrep.steps.at(-1)).at(-1), midis[1][0]);
  assert.deepEqual(plain(rightPrep.fingeringSpec.steps.at(-1).filter(finger => finger.hand === 'right')), fingers[1]);
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both graders enforce the shared release, solitary F4 and G2 only on beat two', () => {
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
    ['shared chord, clear rest, F4 then G2', events, true],
    ['opening C4 holds through the rest', shift('off', 60, 2.5, 3), false],
    ['F4 cancels the eighth rest', shift('on', 65, 3, 2.5), false],
    ['G2 anticipates beat two', shift('on', 43, 4, 3), false],
    ['F4 is held under the bass', shift('off', 65, 4, 4.5), false],
    ['bass and melody exchange places', events.map(item => ({ ...item, midi: item.midi === 43 ? 65 : item.midi === 65 ? 43 : item.midi })), false],
    ['bass release is half a beat short', shift('off', 43, 5, 4.5), false]
  ];
  for (const [label, input, expected] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(5), ordered.at(-1).at);
    const result = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    assert.equal(result.clean, expected, label);
    assert.equal(grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment.clean, expected, label);
  }
});

test('the visible score puts the rest in bar one and the silent-hand transfer in its study card', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай своё созвучие/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-02' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, lengths);
  assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3]]);
  assert.deepEqual(use.manualSilentBeats, [[5, 6]]);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  assert.ok(firstBar && secondBar);
  const rest = firstBar.match(/class="rhythm-rest" style="--lane:\d+;left:([\d.]+)%;width:([\d.]+)%" title="Пауза перед этой нотой: 625 мс"/);
  assert.ok(rest);
  assert.ok(Math.abs(Number(rest[1]) - 100 * 2.5 / 3) < 1e-6);
  assert.ok(Math.abs(Number(rest[2]) - 100 * 0.5 / 3) < 1e-6);
  assert.match(secondBar, /data-score-step="1"[^>]*title="F4[^"]*начало 0 доли[^"]*1250 мс[^"]*пауза до: 625 мс"/);
  assert.match(secondBar, /data-score-step="2"[^>]*title="G2[^"]*начало 1 доли[^"]*1250 мс"/);
  app.state.attemptMode = 'memory';
  try {
    assert.equal(app.learningMaterialHtml(), '');
    assert.doesNotMatch(app.scoreViewHtml(), /rhythm-rest|data-score-step/);
  } finally {
    app.state.attemptMode = 'practice';
  }
});

test('user fingering and ending-duration edits survive reinstall and catalogue import', async () => {
  const editor = loadApp({ web: true, events: true, storage: createMemoryStorage() });
  const lesson = editor.lessons.find(row => row.id === id);
  assert.ok(lesson);
  lesson.learning.practiceSteps[0] = 'Мой разбор фа перед басом';
  lesson.fingeringSpec.steps[1][0].num = 3;
  lesson.rhythm.steps[2].durationBeats = 0.75;
  lesson.rhythm.steps[2].sourceDurationMs = 938;
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
