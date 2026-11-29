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
const before = require('./fixtures/piano-before-waltz-rejoin-third-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-paired-waltz-rejoin-third-01';
const openingId = 'detail-p-paired-waltz-right-then-left-01';
const voicingId = 'detail-p-paired-waltz-joined-third-01';
const requires = [openingId, voicingId, 'course03-06', 'course04-07'];
const sourceId = 'fitch-chord-components-waltz-rejoin-2026-11-29';
const previousIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds,
  'detail-p-paired-waltz-chord-to-bass-01', 'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-shared-return-01', 'detail-p-paired-waltz-altered-voicing-01',
  'detail-p-paired-waltz-double-reply-01', 'detail-p-paired-waltz-right-entry-01', voicingId,
  'detail-p-paired-waltz-bass-melody-third-01', 'detail-p-paired-waltz-right-downbeat-01',
  'detail-p-paired-waltz-left-downbeat-01', 'detail-p-paired-waltz-left-then-right-01', openingId]);
const midis = [[48, 52, 55, 60], [43], [60], [53, 57, 65], [67], [52], [53, 57, 65]];
const starts = [0, 3, 4, 5, 6, 7, 8];
const lengths = [2.5, 1, 0.5, 1, 1, 1, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: lengths[i] }));
const left = num => ({ hand: 'left', num });
const right = num => ({ hand: 'right', num });
const voicing = [left(2), left(1), right(4)];
const fingers = [[left(5), left(3), left(1), right(1)], [left(5)], [right(1)],
  voicing, [right(5)], [left(3)], voicing];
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

test('the third bar returns from G4 and E3 to the prepared joint F3–A3–F4 on beat three', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the waltz with a joined third beat after the two solo notes');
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
  ])), [[0, 2.5, 0, 1, 0], [3, 1, 0.5, 2, 0], [4, 0.5, 0, 2, 1], [5, 1, 0.5, 2, 2],
    [6, 1, 0, 3, 0], [7, 1, 0, 3, 1], [8, 1, 0, 3, 2]]);

  const opening = find(openingId);
  assert.deepEqual(plain(opening.steps.map(app.stepMidiList)), midis.slice(0, 6));
  assert.deepEqual(plain(opening.fingeringSpec.steps), fingers.slice(0, 6));
  const joined = find(voicingId);
  assert.deepEqual(plain(app.stepMidiList(joined.steps.at(-1))), [53, 57, 65]);
  assert.deepEqual(plain(joined.fingeringSpec.steps.at(-1)), voicing);
  assert.deepEqual(plain(joined.rhythm.steps.slice(-1).map(step => [
    step.startBeat, step.durationBeats, step.restBeforeBeats, step.beatInMeasure
  ])), [[5, 1, 0.5, 2]]);
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requires) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('both graders require release of E3, one combined attack and the next-downbeat release', () => {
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
    ['both rests, alternating solo notes and a single joint third-beat attack', events, true],
    ['G4 continues under E3', shift('off', 67, 7, 7.5), false],
    ['E3 hangs into the final chord', shift('off', 52, 8, 8.5), false],
    ['right F4 arrives half a beat before the two left notes', shift('on', 65, 8, 7.5), false],
    ['left A3 arrives half a beat after F3 and F4', shift('on', 57, 8, 8.5), false],
    ['left A3 is omitted on the final beat', events.filter(item => item.midi !== 57 || item.at < at(8)), false],
    ['F4 is held beyond the next downbeat', shift('off', 65, 9, 9.5), false]
  ];
  for (const [label, input, expected] of cases) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(at(9), ordered.at(-1).at);
    const result = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    assert.equal(result.clean, expected, label);
    assert.equal(grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment.clean, expected, label);
  }
});

test('all three final beats are visible in the score and the guide builds the shared chord from its parts', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /Сначала сыграй ми–фа пальцами 3–2/);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай своё окончание на «три»/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-09' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.preparations, requires);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, lengths);
  assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3], [4.5, 5]]);
  assert.deepEqual(use.manualSilentBeats, []);
  assert.equal(use.projectFinalReleaseBeat, 9);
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
  assert.match(thirdBar, /data-score-step="4"[^>]*title="G4[^"]*начало 0 доли[^"]*1250 мс"/);
  assert.match(thirdBar, /data-score-step="5"[^>]*title="E3[^"]*начало 1 доли[^"]*1250 мс"/);
  assert.match(thirdBar, /data-score-step="6"[^>]*title="F3 \+ A3 \+ F4[^"]*начало 2 доли[^"]*1250 мс"/);
  assert.doesNotMatch(thirdBar, /rhythm-rest/);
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
  lesson.learning.practiceSteps[0] = 'Мой разбор общего вступления';
  lesson.fingeringSpec.steps[6][2].num = 3;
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
