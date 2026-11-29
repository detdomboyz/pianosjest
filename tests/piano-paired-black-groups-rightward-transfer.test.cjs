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
const before = require('./fixtures/piano-before-paired-black-groups-rightward-transfer-v1.json');

const id = 'detail-p-paired-black-groups-rightward-transfer-01';
const previous = 'detail-p-left-black-groups-rightward-transfer-01';
const requires = ['detail-p-left-black-groups-rightward-transfer-01', 'detail-p-right-black-groups-pentatonic-shift-01',
  'detail-p-paired-waltz-shared-rest-01'];
const sourceIds = ['music-mark-p2-b2-hands-coordination-2026-11-29', 'alfred-prep-a-black-key-silent-transfer-2026-11-29'];
const midis = [[49,61], [51,63], [54,66], [56,68], [58,70]];
const starts = [0, 1, 2, 3, 4];
const lengths = [1, 0.5, 1, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const fingers = [[3,2], [2,3], [4,2], [3,3], [2,4]].map(([left,right]) => [
  { hand: 'left', num: left }, { hand: 'right', num: right }
]);
const labeledFingers = fingers.map(pair => pair.map(({hand,num}) => (hand === 'left' ? 'L' : 'R') + num));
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

test('both hands cross after the shared half beat and arrive with different prepared fingers', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the paired black-key transfer after an eighth rest');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'split');
  assert.equal(lesson.themeId, 'detail-p-black');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, previous);
  assert.equal(lesson.learning.coverageDomain, 'coordination');
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 4, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.equal(lesson.rhythm.source, 'project-paired-black-groups-rightward-transfer-v1');
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 1, 0, 1, 0], [1, 0.5, 0, 1, 1], [2, 1, 0.5, 1, 2], [3, 1, 0, 1, 3], [4, 1, 0, 2, 0]]);
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('two solo preparations supply the contacts and the shared-rest waltz prepares the paired entry', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the left-hand lesson joining the prepared groups');
  const [left, right, sharedRest] = lesson.learning.requires.map(find);
  assert.equal(left.handMode, 'left');
  assert.equal(right.handMode, 'right');
  assert.equal(sharedRest.handMode, 'split');
  const contacts = row => plain(row.steps.map((step,index) => [
    app.stepMidiList(step), row.fingeringSpec.steps[index]
  ]));
  const leftContacts = contacts(left), rightContacts = contacts(right);
  const together = leftContacts.map(([low,lowFinger], index) => {
    const [high,highFinger] = rightContacts[index];
    return [[...low,...high], [...lowFinger,...highFinger]];
  });
  assert.deepEqual(contacts(lesson), together);
  const timing = row => plain(row.rhythm.steps.map(step => [step.startBeat,step.durationBeats,step.restBeforeBeats]));
  assert.deepEqual(timing(lesson), timing(left));
  assert.deepEqual(timing(lesson), timing(right));
  assert.deepEqual(timing(sharedRest).slice(1, 3), [[1, 1, 0], [3, 1, 1]]);
  assert.match(lesson.learning.practiceSteps[0], /совместное отпускание и вступление после целой доли тишины/);
  const index = plan.piano.findIndex(row => row.id === id);
  const firstOptional = plan.piano.findIndex(row => row.stage === 'p7');
  const sixthStage = plan.piano.findIndex(row => row.stage === 'p6');
  assert.ok(sixthStage >= 0 && sixthStage < firstOptional && firstOptional <= index);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
});

test('client and service grades require common releases and a common attack even within beat tolerance', () => {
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
    ['one shared release, silence and common arrival', events, true],
    ['left D-sharp held through the pause', shift('off', 51, 1.5, 2), false],
    ['right D-sharp held through the pause', shift('off', 63, 1.5, 2), false],
    ['right F-sharp enters during the pause', shift('on', 66, 2, 1.5), false],
    ['right F-sharp arrives 150 ms after the left, within beat tolerance', shift('on', 66, 2, 2.12), false,
      { chordErrors: 1, onsetErrors: 0, durationErrors: 0, releaseErrors: 0 }],
    ['right D-sharp releases 150 ms after the left, within duration tolerance', shift('off', 63, 1.5, 1.62), false,
      { releaseErrors: 1, chordErrors: 0, onsetErrors: 0, durationErrors: 0 }],
    ['only one F-sharp sounds after the pause', events.filter(item => item.midi !== 54), false],
    ['a white key sounds in the gap', [...events, event('on', 53, 1.625), event('off', 53, 1.875)], false],
    ['last pair releases 150 ms apart', shift('off', 70, 5, 5.12), false,
      { releaseErrors: 1, chordErrors: 0, onsetErrors: 0, durationErrors: 0 }]
  ];
  for (const [label, input, expected, counts] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(5), ordered.at(-1).at);
    const result = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    const server = grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment;
    assert.equal(result.clean, expected, label);
    assert.equal(server.clean, expected, label);
    for (const [field,value] of Object.entries(counts ?? {})) {
      assert.equal(result[field], value, label + ': client ' + field);
      assert.equal(server[field], value, label + ': server ' + field);
    }
  }
});

test('the score, self-check and two source applications show the shared silence, two-note arrival and their provenance', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), sourceIds);
  assert.match(lesson.learning.practiceSteps.join(' '), /На «и» отпусти оба ре-диеза/);
  assert.match(lesson.learning.practiceSteps.join(' '), /без звука/);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай короткий ответ/);
  assert.match(lesson.learning.selfCheck.join(' '), /левая безымянным, правая указательным/);
  for (const sourceId of sourceIds) {
    const source = sources.entries.find(entry => entry.id === sourceId);
    const use = source?.applications.find(entry => entry.batch === '2026-11-29-22' && entry.lessonIds.includes(id));
    assert.ok(use && source.lessonIds.includes(id));
    assert.equal(use.sourceScoreReproduced, false);
    assert.deepEqual(use.preparations, requires);
    assert.deepEqual(use.projectMeter, [4, 4]);
    assert.equal(use.projectTempo, 48);
    assert.deepEqual(use.projectMidis, midis);
    assert.deepEqual(use.projectFingers, labeledFingers);
    assert.deepEqual(use.projectStartBeats, starts);
    assert.deepEqual(use.projectDurationsBeats, lengths);
    assert.deepEqual(use.projectGlobalRestBeats, [[1.5, 2]]);
    assert.deepEqual(use.manualSilentBeats, [[5, 8]]);
    assert.equal(use.projectFinalReleaseBeat, 5);
  }
  const programme = sources.entries.find(entry => entry.id === sourceIds[0]);
  const use = programme.applications.find(row => row.lessonIds.includes(id));
  assert.equal(use.sourceSection, 'P2–B2 Fingering and coordination');
  assert.deepEqual(use.arrivalNotes, [
    { midi:54, hand:'left', finger:4 }, { midi:66, hand:'right', finger:2 }
  ]);
  const publisher = sources.entries.find(entry => entry.id === sourceIds[1]);
  assert.deepEqual(publisher.applications.find(use => use.lessonIds.includes(id)).sourcePrintedPages, [6,7]);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  assert.ok(firstBar && secondBar);
  assert.equal((score.match(/class="rhythm-rest"/g) || []).length, 1);
  assert.match(firstBar, /class="rhythm-rest"[^>]*title="Пауза перед этой нотой: 625 мс"/);
  assert.match(firstBar, /data-score-step="0"[^>]*title="C[#♯]3 \+ C[#♯]4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.match(firstBar, /data-score-step="1"[^>]*title="D[#♯]3 \+ D[#♯]4[^"]*начало 1 доли[^"]*625 мс"/);
  assert.match(firstBar, /data-score-step="2"[^>]*title="F[#♯]3 \+ F[#♯]4[^"]*начало 2 доли[^"]*1250 мс · пауза до: 625 мс"/);
  assert.match(firstBar, /data-score-step="3"[^>]*title="G[#♯]3 \+ G[#♯]4[^"]*начало 3 доли[^"]*1250 мс"/);
  assert.match(secondBar, /data-score-step="4"[^>]*title="A[#♯]3 \+ A[#♯]4[^"]*начало 0 доли[^"]*1250 мс"/);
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
  lesson.fingeringSpec.steps[2][0].num = 3;
  lesson.rhythm.steps[4].durationBeats = 0.75;
  lesson.rhythm.steps[4].sourceDurationMs = 938;
  lesson.learning.practiceSteps[0] = 'Моя подготовка одновременного переноса';
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
