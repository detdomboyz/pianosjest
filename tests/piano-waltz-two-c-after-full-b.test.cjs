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
const before = require('./fixtures/piano-before-waltz-two-c-after-full-b-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-paired-waltz-two-c-after-full-b-01';
const leadId = 'detail-p-paired-waltz-right-melody-to-broken-g-major-01';
const returnId = 'detail-p-paired-waltz-bass-upbeat-01';
const requires = [leadId, returnId];
const sourceId = 'elder-count-and-prepare-waltz-return-2026-11-29';
const previousIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds,
  'detail-p-paired-waltz-chord-to-bass-01', 'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-shared-return-01', 'detail-p-paired-waltz-altered-voicing-01',
  'detail-p-paired-waltz-double-reply-01', 'detail-p-paired-waltz-right-entry-01',
  'detail-p-paired-waltz-joined-third-01', 'detail-p-paired-waltz-bass-melody-third-01',
  'detail-p-paired-waltz-right-downbeat-01', 'detail-p-paired-waltz-left-downbeat-01',
  'detail-p-paired-waltz-left-then-right-01', 'detail-p-paired-waltz-right-then-left-01',
  'detail-p-paired-waltz-rejoin-third-01', 'detail-p-left-waltz-pair-to-c-major-01', 'detail-p-right-waltz-f-to-c-after-rest-01',
  'detail-p-paired-waltz-f-to-c-after-rest-01', 'detail-p-paired-waltz-c-major-right-continues-01', 'detail-p-paired-waltz-right-melody-to-g-bass-01', 'detail-p-left-waltz-g-major-bass-top-middle-01', leadId]);
const midis = [[48, 52, 55, 60], [62], [64], [43], [50], [47], [48, 60]];
const starts = [0, 1, 2, 3, 4, 5, 6];
const lengths = [1, 1, 1, 1, 1, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const left = num => ({ hand: 'left', num });
const right = num => ({ hand: 'right', num });
const fingers = [[left(5), left(3), left(1), right(1)], [right(2)], [right(3)], [left(5)], [left(1)], [left(3)], [left(2), right(1)]];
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

test('the right hand returns with a paired C after a complete left bar', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the full-bar preparation before the paired C return');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'split');
  assert.equal(lesson.themeId, 'detail-p-hands');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, leadId);
  assert.equal(lesson.learning.coverageDomain, 'coordination');
  assert.deepEqual(plain(lesson.learning.requires), requires);
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.equal(lesson.learning.goalCounting, undefined);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.equal(lesson.rhythm.version, 1);
  assert.equal(lesson.rhythm.source, 'project-paired-waltz-two-c-after-full-b-v1');
  assert.deepEqual(plain(lesson.rhythm.steps.map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.measure, step.beatInMeasure
  ])), [[0, 1, 0, 1, 0], [1, 1, 0, 1, 1], [2, 1, 0, 1, 2], [3, 1, 0, 2, 0], [4, 1, 0, 2, 1], [5, 1, 0, 2, 2], [6, 1, 0, 3, 0]]);
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('client and service graders enforce a full B2 and a simultaneous return after the left bar', () => {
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
    ['the left continues while the right rests, then the two Cs strike together', events, true],
    ['E4 rings into the solo left bar', shift('off', 64, 3, 3.5), false],
    ['the right intrudes during the D3 quarter', [...events, event('on', 60, 4), event('off', 60, 4.5)], false],
    ['the left B2 is shortened to an eighth before the pair', shift('off', 47, 6, 5.5), false],
    ['B2 continues under the two Cs', shift('off', 47, 6, 6.5), false],
    ['the right C enters half a beat ahead of the left C', shift('on', 60, 6, 5.5), false],
    ['the right C arrives half a beat after the left C', shift('on', 60, 6, 6.5), false],
    ['one C is missing at the return', events.filter(item => item.midi !== 60 || item.at < at(6)), false],
    ['the top C is held past the next beat', shift('off', 60, 7, 7.5), false]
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

test('the third bar opens with one pair and the guide explains the counted right-hand rest', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /«три \| раз»/);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай другой левый такт/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-17' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.preparations, requires);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, lengths);
  assert.deepEqual(use.projectGlobalRestBeats, []);
  assert.deepEqual(use.leftSilentBeats, [[1, 3]]);
  assert.deepEqual(use.rightSilentBeats, [[3, 6]]);
  assert.deepEqual(use.manualSilentBeats, [[7, 9]]);
  assert.equal(use.projectFinalReleaseBeat, 7);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const firstBar = score.match(/Такт 1<\/span>[\s\S]*?<\/section>/)?.[0];
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  const thirdBar = score.match(/Такт 3<\/span>[\s\S]*?<\/section>/)?.[0];
  assert.ok(firstBar && secondBar && thirdBar);
  assert.doesNotMatch(score, /Такт 4<\/span>|rhythm-rest/);
  assert.match(firstBar, /data-score-step="0"[^>]*title="C3 \+ E3 \+ G3 \+ C4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.match(firstBar, /data-score-step="2"[^>]*title="E4[^"]*начало 2 доли[^"]*1250 мс"/);
  assert.match(secondBar, /data-score-step="3"[^>]*title="G2[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.match(secondBar, /data-score-step="4"[^>]*title="D3[^"]*начало 1 доли[^"]*1250 мс"/);
  assert.match(secondBar, /data-score-step="5"[^>]*title="B2[^"]*начало 2 доли[^"]*1250 мс"/);
  assert.match(thirdBar, /data-score-step="6"[^>]*title="C3 \+ C4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.equal((thirdBar.match(/data-score-step=/g) || []).length, 1);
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
  lesson.learning.practiceSteps[0] = 'Моя подготовка двух до';
  lesson.fingeringSpec.steps[6][1].num = 2;
  lesson.rhythm.steps[6].durationBeats = 0.75;
  lesson.rhythm.steps[6].sourceDurationMs = 938;
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
