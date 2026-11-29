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
const before = require('./fixtures/piano-before-right-black-groups-leftward-return-v1.json');

const id = 'detail-p-right-black-groups-leftward-return-01';
const forward = 'detail-p-right-black-groups-pentatonic-shift-01';
const requires = ['detail-p-black-03', 'detail-p-black-01', forward];
const sourceIds = ['snell-hidy-black-key-group-shift-2026-11-29', 'kinney-black-key-free-play-2026-11-29'];
const midis = [[70], [68], [66], [63], [61]];
const starts = [0, 1, 2, 3, 4];
const lengths = [1, 1, 0.5, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const fingers = [4, 3, 2, 3, 2].map(num => [{ hand: 'right', num }]);
const sha = value => createHash('sha256').update(value).digest('hex');
const hash = value => sha(JSON.stringify(value));
const plain = value => JSON.parse(JSON.stringify(value));
const app = loadApp({ events: true });
app.setContentSection('learning');
const learning = app.sectionLessons();
const find = key => learning.find(lesson => lesson.id === key);
const plan = vm.runInNewContext(fs.readFileSync(require.resolve('../curriculum-plan.js'), 'utf8') + ';MUSIC_CURRICULUM_PLAN');

test('the historical lessons, editions, route and source applications stay exact', () => {
  const ids = new Set(before.catalogIds);
  const historical = rows => rows.filter(row => ids.has(row.id));
  const oldLearning = historical(learning);
  assert.equal(ids.size, before.catalog);
  assert.equal(historical(app.lessons).length, before.catalog);
  assert.equal(oldLearning.length, before.learning);
  assert.equal(historical(registry.lessons).length, before.learning);
  assert.equal(app.themes.length, before.themes);
  for (const [sample, checksum] of [
    [historical(app.lessons), before.catalogSha],
    [app.themes, before.themesSha],
    [historical(plan.piano), before.pianoPlanSha],
    [plan.guitar, before.guitarPlanSha],
    [historical(registry.lessons), before.canonicalSha],
    [registry.route, before.routeSha],
    [oldLearning.map(lesson => [lesson.id, next(plan, 'piano', learning, lesson.id)?.id ?? null]), before.nextSha]
  ]) assert.equal(hash(sample), checksum);
  const oldSources = sources.entries.slice(0, before.sourceEntries).map(entry => sourceIds.includes(entry.id) ? {
    ...entry,
    lessonIds: entry.lessonIds.filter(lessonId => ids.has(lessonId)),
    applications: entry.applications.filter(use => use.lessonIds.some(lessonId => ids.has(lessonId)))
  } : entry);
  assert.equal(hash(oldSources), before.sourcesSha);
  assert.equal(oldSources.reduce((sum, entry) => sum + (entry.applications?.length ?? 0), 0), before.sourceApplications);
  assert.equal(sha(fs.readFileSync(require.resolve('../lesson-review-baseline.js'))), before.baselineSha);
});

test('the right hand returns through a measured half beat, arriving with the middle finger', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the prepared leftward return between black-key groups');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'right');
  assert.equal(lesson.themeId, 'detail-p-black');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, forward);
  assert.equal(lesson.learning.coverageDomain, 'collections');
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 4, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.equal(lesson.rhythm.source, 'project-right-black-groups-leftward-return-v1');
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 1, 0, 1, 0], [1, 1, 0, 1, 1], [2, 0.5, 0, 1, 2], [3, 1, 0.5, 1, 3], [4, 1, 0, 2, 0]]);
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both descending preparations supply the contacts and the earlier crossing supplies the pulse', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the return that joins the two prepared groups');
  const [upper, lower, outward] = lesson.learning.requires.map(find);
  const contacts = (row, start, end) => plain(row.steps.slice(start, end)
    .map((step, index) => [app.stepMidiList(step), row.fingeringSpec.steps[start + index]]));
  assert.deepEqual(contacts(lesson, 0, 5), [...contacts(upper, 2, 5), ...contacts(lower, 1, 3)]);
  assert.deepEqual(contacts(outward, 1, 3), contacts(lesson, 2, 4).reverse());
  assert.equal(outward.rhythm.steps[2].restBeforeBeats, 0.5);
  const index = plan.piano.findIndex(row => row.id === id);
  const firstOptional = plan.piano.findIndex(row => row.stage === 'p7');
  assert.ok(plan.piano.findIndex(row => row.stage === 'p6') < firstOptional && firstOptional <= index);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
});

test('client and service graders require release on the subdivision and arrival on beat four', () => {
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
  const events = steps.flatMap(step => [
    event('on', step.midis[0], step.startBeat), event('off', step.midis[0], step.startBeat + step.durationBeats)
  ]);
  const shift = (type, midi, oldBeat, newBeat) => events.map(item =>
    item.type === type && item.midi === midi && item.at === at(oldBeat) ? event(type, midi, newBeat) : item);
  const cases = [
    ['three notes, a silent half beat, then two notes', events, true],
    ['F-sharp held through the half beat', shift('off', 66, 2.5, 3), false],
    ['D-sharp enters during the silence', shift('on', 63, 3, 2.5), false],
    ['D-sharp enters half a beat late', shift('on', 63, 3, 3.5), false],
    ['a white key sounds in the gap', [...events, event('on', 65, 2.625), event('off', 65, 2.875)], false],
    ['C-sharp is mistaken for the right edge of the pair', events.map(item => item.midi === 63 ? { ...item, midi: 61 } : item), false],
    ['last note held past beat two', shift('off', 61, 5, 5.5), false]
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

test('the score, self-check and two source applications describe the new leftward boundary', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), sourceIds);
  assert.match(lesson.learning.practiceSteps.join(' '), /На «и» отпусти фа-диез/);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай другую фразу/);
  assert.match(lesson.learning.selfCheck.join(' '), /средним на «четыре»/);
  for (const sourceId of sourceIds) {
    const source = sources.entries.find(entry => entry.id === sourceId);
    const use = source?.applications.find(entry => entry.batch === '2026-11-29-19' && entry.lessonIds.includes(id));
    assert.ok(use && source.lessonIds.includes(id));
    assert.equal(use.sourceScoreReproduced, false);
    assert.deepEqual(use.preparations, requires);
    assert.deepEqual(use.projectMidis, midis);
    assert.deepEqual(use.projectFingers, fingers.map(([finger]) => ['R' + finger.num]));
    assert.deepEqual(use.projectStartBeats, starts);
    assert.deepEqual(use.projectDurationsBeats, lengths);
    assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3]]);
    assert.deepEqual(use.manualSilentBeats, [[5, 8]]);
    assert.equal(use.projectFinalReleaseBeat, 5);
  }
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  assert.ok(firstBar && secondBar);
  assert.equal((score.match(/class="rhythm-rest"/g) || []).length, 1);
  assert.match(firstBar, /class="rhythm-rest"[^>]*title="Пауза перед этой нотой: 625 мс"/);
  assert.match(firstBar, /data-score-step="0"[^>]*title="A[#♯]4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.match(firstBar, /data-score-step="1"[^>]*title="G[#♯]4[^"]*начало 1 доли[^"]*1250 мс"/);
  assert.match(firstBar, /data-score-step="2"[^>]*title="F[#♯]4[^"]*начало 2 доли[^"]*625 мс"/);
  assert.match(firstBar, /data-score-step="3"[^>]*title="D[#♯]4[^"]*начало 3 доли[^"]*1250 мс · пауза до: 625 мс"/);
  assert.match(secondBar, /data-score-step="4"[^>]*title="C[#♯]4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.doesNotMatch(secondBar, /rhythm-rest/);
  app.state.attemptMode = 'memory';
  try {
    assert.equal(app.learningMaterialHtml(), '');
    assert.doesNotMatch(app.scoreViewHtml(), /rhythm-rest|data-score-step/);
  } finally {
    app.state.attemptMode = 'practice';
  }
});

test('personal edits to an arrival finger, final duration and preparation survive catalogue exchange', async () => {
  const editor = loadApp({ web: true, events: true, storage: createMemoryStorage() });
  const lesson = editor.lessons.find(row => row.id === id);
  assert.ok(lesson);
  lesson.fingeringSpec.steps[3][0].num = 2;
  lesson.rhythm.steps[4].durationBeats = 0.75;
  lesson.rhythm.steps[4].sourceDurationMs = 938;
  lesson.learning.practiceSteps[0] = 'Моя подготовка переноса влево';
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
