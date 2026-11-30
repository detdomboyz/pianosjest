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
const before = require('./fixtures/piano-before-right-repeat-left-black-groups-return-v1.json');

const id = 'detail-p-right-repeat-left-black-groups-return-01';
const previous = 'detail-p-right-repeat-left-black-groups-transfer-01';
const requires = ['detail-p-eighth-rest-repeat-right-01', 'detail-p-left-black-groups-leftward-transfer-01', 'detail-p-eighth-rest-repeat-paired-01'];
const sourceIds = ['music-mark-p3-b2-arm-independence-2026-11-30', 'alfred-prep-a-black-key-silent-transfer-2026-11-29'];
const midis = [[56,64],[54,60],[51,60],[49,62]];
const starts = [0, 1, 2, 3];
const lengths = [1, 0.5, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const fingers = [[3,3],[4,1],[2,1],[3,2]].map(([left,right]) => [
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

test('one hand repeats the same key and the other moves during their shared rest', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the right-hand reattack with a left-hand transfer');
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
  assert.equal(lesson.rhythm.source, 'project-right-repeat-left-black-groups-return-v1');
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 1, 0, 1, 0], [1, 0.5, 0, 1, 1], [2, 1, 0.5, 1, 2], [3, 1, 0, 1, 3]]);
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both hand lines are prepared and the left-hand solo return moves one beat earlier', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the prepared right-hand reattack');
  const [right, left, sharedRest] = lesson.learning.requires.map(find);
  assert.equal(right.handMode, 'right');
  assert.equal(left.handMode, 'left');
  assert.equal(sharedRest.handMode, 'split');
  const contacts = row => plain(row.steps.map((step,index) => [
    app.stepMidiList(step), row.fingeringSpec.steps[index]
  ]));
  const leftContacts = contacts(left).slice(1,5);
  const rightContacts = contacts(right).slice(3,7);
  const together = leftContacts.map(([low,lowFinger], index) => {
    const [high,highFinger] = rightContacts[index];
    return [[...low,...high], [...lowFinger,...highFinger]];
  });
  assert.deepEqual(contacts(lesson), together);
  assert.deepEqual(rightContacts[1], rightContacts[2]);
  assert.notDeepEqual(leftContacts[1], leftContacts[2]);
  const timing = row => plain(row.rhythm.steps.map(step => [step.startBeat,step.durationBeats,step.restBeforeBeats]));
  assert.deepEqual(timing(right).slice(4,6), [[4, 1, 0], [5.5, 0.5, 0.5]]);
  const leftRhythm = timing(left).slice(1,5).map(([beat,duration,rest]) => [beat - 1,duration,rest]);
  assert.deepEqual(timing(lesson), leftRhythm);
  assert.deepEqual(timing(sharedRest).slice(0,2), [[0, 1, 0], [1.5, 0.5, 0.5]]);
  assert.deepEqual(contacts(sharedRest)[0], contacts(sharedRest)[1]);
  assert.match(lesson.learning.practiceSteps[0], /на долю раньше/);
  const index = plan.piano.findIndex(row => row.id === id);
  const firstOptional = plan.piano.findIndex(row => row.stage === 'p7');
  const sixthStage = plan.piano.findIndex(row => row.stage === 'p6');
  assert.ok(sixthStage >= 0 && sixthStage < firstOptional && firstOptional <= index);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
});

test('client and service grades require a real reattack, a clean rest and a common arrival', () => {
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
  const withoutRepeatBoundary = events.filter(item =>
    !(item.midi === 60 && ((item.type === 'off' && item.at === at(1.5)) || (item.type === 'on' && item.at === at(2)))));
  const cases = [
    ['the right repeats and the left returns after the shared rest', events, true],
    ['right C is tied through the pause and the second attack is missing', withoutRepeatBoundary, false],
    ['only the left note returns after the pause', events.filter(item =>
      !(item.midi === 60 && item.type === 'on' && item.at === at(2))), false],
    ['left F-sharp is held beyond its release', shift('off', 54, 1.5, 2), false],
    ['left D-sharp enters during the pause', shift('on', 51, 2, 1.5), false],
    ['left D-sharp arrives 150 ms after the right within beat tolerance', shift('on', 51, 2, 2.12), false,
      { chordErrors: 1, onsetErrors: 0, durationErrors: 0 }],
    ['left F-sharp releases 150 ms after the right within duration tolerance', shift('off', 54, 1.5, 1.62), false,
      { releaseErrors: 1, chordErrors: 0, onsetErrors: 0, durationErrors: 0 }],
    ['the left reattacks F-sharp instead of returning', events.map(item =>
      item.midi === 51 ? { ...item, midi: 54 } : item), false],
    ['a white key sounds in the gap', [...events, event('on', 53, 1.625), event('off', 53, 1.875)], false],
    ['last pair releases 150 ms apart', shift('off', 49, 4, 4.12), false,
      { releaseErrors: 1, chordErrors: 0, onsetErrors: 0, durationErrors: 0 }]
  ];
  for (const [label, input, expected, counts] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(4), ordered.at(-1).at);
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

test('the score and guide present two separate C attacks and a change of left-hand pitch', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), sourceIds);
  assert.match(lesson.learning.practiceSteps.join(' '), /На «и» отпусти обе клавиши/);
  assert.match(lesson.learning.practiceSteps.join(' '), /без звука/);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай короткий ответ/);
  assert.match(lesson.learning.selfCheck.join(' '), /правый большой снова нажимает до/);
  for (const sourceId of sourceIds) {
    const source = sources.entries.find(entry => entry.id === sourceId);
    const use = source?.applications.find(entry => entry.batch === '2026-11-30-06' && entry.lessonIds.includes(id));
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
    assert.deepEqual(use.manualSilentBeats, []);
    assert.equal(use.projectFinalReleaseBeat, 4);
  }
  const programme = sources.entries.find(entry => entry.id === sourceIds[0]);
  const use = programme.applications.find(row => row.lessonIds.includes(id));
  assert.equal(use.sourceSection, 'P3–B2 Fingering and coordination');
  assert.deepEqual(use.arrivalNotes, [
    { midi:51, hand:'left', finger:2 }, { midi:60, hand:'right', finger:1 }
  ]);
  const publisher = sources.entries.find(entry => entry.id === sourceIds[1]);
  assert.deepEqual(publisher.applications.find(use => use.lessonIds.includes(id)).sourcePrintedPages, [6,7]);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  assert.ok(firstBar);
  assert.doesNotMatch(score, /Такт 2<\/span>/);
  assert.equal((score.match(/class="rhythm-rest"/g) || []).length, 1);
  assert.match(firstBar, /class="rhythm-rest"[^>]*title="Пауза перед этой нотой: 625 мс"/);
  assert.match(firstBar, /data-score-step="0"[^>]*title="G[#♯]3 \+ E4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.match(firstBar, /data-score-step="1"[^>]*title="F[#♯]3 \+ C4[^"]*начало 1 доли[^"]*625 мс"/);
  assert.match(firstBar, /data-score-step="2"[^>]*title="D[#♯]3 \+ C4[^"]*начало 2 доли[^"]*1250 мс · пауза до: 625 мс"/);
  assert.match(firstBar, /data-score-step="3"[^>]*title="C[#♯]3 \+ D4[^"]*начало 3 доли[^"]*1250 мс"/);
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
  lesson.fingeringSpec.steps[2][1].num = 2;
  lesson.rhythm.steps[3].durationBeats = 0.75;
  lesson.rhythm.steps[3].sourceDurationMs = 938;
  lesson.learning.practiceSteps[0] = 'Моя подготовка повтора до при спуске левой';
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
