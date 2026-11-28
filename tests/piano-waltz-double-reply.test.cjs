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
const before = require('./fixtures/piano-before-waltz-double-reply-v1.json');
const { catalogIds } = require('./fixtures/piano-before-b-major-paired-upper-turn-v1.json');
const { catalogIdsAdded } = require('./fixtures/piano-before-paired-waltz-eighth-bass-shift-v1.json');
const { extraCatalogIds } = require('./fixtures/piano-before-paired-waltz-chord-to-bass-v1.json');

const id = 'detail-p-paired-waltz-double-reply-01';
const rightReplyPrep = 'detail-p-paired-waltz-right-rest-01';
const requiredLessons = [before.lastPriorId, rightReplyPrep];
const sourceId = 'fitch-slow-placement-eighth-gap-2026-11-29';
const earlierIds = new Set([...catalogIds, ...catalogIdsAdded, ...extraCatalogIds,
  'detail-p-paired-waltz-chord-to-bass-01', 'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-shared-return-01', before.lastPriorId]);
const midis = [[48, 52, 55, 60], [43], [60], [62], [53, 57, 65]];
const starts = [0, 3, 4, 5, 6];
const durations = [2.5, 1, 1, 0.5, 1];
const steps = midis.map((notes, i) => ({ midis: notes, startBeat: starts[i], durationBeats: durations[i] }));
const left = num => ({ hand: 'left', num });
const right = num => ({ hand: 'right', num });
const fingers = [[left(5), left(3), left(1), right(1)], [left(5)], [right(1)], [right(2)], [left(2), left(1), right(4)]];
const plain = value => JSON.parse(JSON.stringify(value));
const sha = value => createHash('sha256').update(value).digest('hex');
const hash = value => sha(JSON.stringify(value));
const app = loadApp({ events: true });
app.setContentSection('learning');
const learning = app.sectionLessons();
const find = lessonId => learning.find(lesson => lesson.id === lessonId);
const plan = vm.runInNewContext(fs.readFileSync(require.resolve('../curriculum-plan.js'), 'utf8') + ';MUSIC_CURRICULUM_PLAN');
const earlier = rows => rows.filter(row => earlierIds.has(row.id));

test('the earlier catalogue, server editions, sources and navigation match the saved cohort', () => {
  const oldLearning = earlier(learning);
  assert.equal(earlierIds.size, before.catalog);
  assert.equal(earlier(app.lessons).length, before.catalog);
  assert.equal(oldLearning.length, before.learning);
  assert.equal(earlier(registry.lessons).length, before.learning);
  assert.equal(app.themes.length, before.themes);
  assert.equal(hash(earlier(app.lessons)), before.catalogSha);
  assert.equal(hash(app.themes), before.themesSha);
  assert.equal(hash(earlier(plan.piano)), before.pianoPlanSha);
  assert.equal(hash(plan.guitar), before.guitarPlanSha);
  assert.equal(hash(earlier(registry.lessons)), before.canonicalSha);
  assert.equal(hash(registry.route), before.routeSha);
  assert.equal(hash(sources.entries.slice(0, before.sourceEntries)), before.sourcesSha);
  assert.equal(hash(oldLearning.map(lesson => [lesson.id, next(plan, 'piano', learning, lesson.id)?.id ?? null])), before.nextSha);
  assert.equal(sha(fs.readFileSync(require.resolve('../lesson-review-baseline.js'))), before.baselineSha);
});

test('the prepared two-note response leaves the second half of beat three silent', () => {
  const lesson = find(id);
  assert.ok(lesson, 'Missing the waltz response with an eighth rest before both hands');
  assert.equal(lesson.contentKind, 'exercise');
  assert.equal(lesson.handMode, 'split');
  assert.equal(lesson.themeId, 'detail-p-hands');
  assert.equal(lesson.learning.stage, 'p7');
  assert.equal(lesson.learning.after, before.lastPriorId);
  assert.deepEqual(plain(lesson.learning.requires), requiredLessons);
  assert.equal(lesson.learning.sameGoalAs, undefined);
  assert.equal(lesson.learning.goalCounting, undefined);
  assert.deepEqual(plain(lesson.steps.map(app.stepMidiList)), midis);
  assert.deepEqual(plain(lesson.fingeringSpec.steps), fingers);
  assert.deepEqual(plain(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
  assert.equal(lesson.rhythm.practiceBpm, 48);
  assert.deepEqual(plain(lesson.rhythm.steps.map(s => [s.startBeat, s.durationBeats, s.restBeforeBeats, s.measure, s.beatInMeasure])),
    [[0, 2.5, 0, 1, 0], [3, 1, 0.5, 2, 0], [4, 1, 0, 2, 1], [5, 0.5, 0, 2, 2], [6, 1, 0.5, 3, 0]]);

  const voicingPrep = find(before.lastPriorId);
  assert.deepEqual(plain(voicingPrep.steps.slice(0, 3).map(app.stepMidiList)), midis.slice(0, 3));
  assert.deepEqual(plain(app.stepMidiList(voicingPrep.steps.at(-1))), midis.at(-1));
  assert.deepEqual(plain(voicingPrep.fingeringSpec.steps.at(-1)), fingers.at(-1));
  const rightPrep = find(rightReplyPrep);
  assert.deepEqual(plain(rightPrep.steps.slice(0, 2).map(step => app.stepMidiList(step).at(-1))), [60, 62]);
  assert.deepEqual(plain(rightPrep.fingeringSpec.steps.slice(0, 2).map(chord => chord.filter(n => n.hand === 'right'))), fingers.slice(2, 4));
  const index = plan.piano.findIndex(row => row.id === id);
  for (const prerequisite of requiredLessons) {
    const position = plan.piano.findIndex(row => row.id === prerequisite);
    assert.ok(position >= 0 && position < index, prerequisite);
  }
  app.setTestLesson(lesson);
  assert.equal(app.challengeEligible(), true);
});

test('the client and server accept the response and reject faults at both edges of the eighth rest', () => {
  const lesson = find(id);
  const row = registry.lessons.find(candidate => candidate.id === id);
  assert.ok(lesson && row?.challengeReady);
  assert.deepEqual(row.steps, steps);
  assert.deepEqual(row.requires, requiredLessons);
  assert.equal(row.profile, 'standard');
  assert.equal(row.timingPrecision, 'beat-boundary-v2');
  assert.equal(row.gradeFingerprint, assessment.pianoSignature(lesson));

  const time = beat => 1000 + beat * 1250;
  const event = (type, midi, beat) => ({ type, midi, at: time(beat), source: 'midi' });
  const events = steps.flatMap(step => step.midis.flatMap(midi => [
    event('on', midi, step.startBeat), event('off', midi, step.startBeat + step.durationBeats)
  ]));
  const change = (type, midi, beat, replacement) => events.map(item =>
    item.type === type && item.midi === midi && item.at === time(beat) ? event(type, midi, replacement) : item);
  const onlyFirstReply = events.filter(item => item.midi !== 62);
  const tests = [
    ['two responses and one shared attack', events, true],
    ['the reply omits D4', onlyFirstReply, false],
    ['D4 lasts through the rest', change('off', 62, 5.5, 6), false],
    ['the bass sounds under the reply', change('off', 43, 4, 5), false],
    ['a new note cuts into the rest', [...events, event('on', 64, 5.6), event('off', 64, 5.85)], false],
    ['right hand anticipates the downbeat', change('on', 65, 6, 5.5), false],
    ['left dyad lands before the right', change('on', 65, 6, 6.4), false],
    ['A3 remains held at the end', change('off', 57, 7, 7.5), false]
  ];
  for (const [name, input, expected] of tests) {
    const ordered = [...input].sort((a, b) => a.at - b.at || Number(a.type === 'on') - Number(b.type === 'on') || a.midi - b.midi);
    const finish = Math.max(time(7), ordered.at(-1).at);
    const judged = assessment.assessPiano({ steps, events: ordered, bpm: 48, targetBpm: 48,
      profile: row.profile, timingPrecision: row.timingPrecision });
    assert.equal(judged.clean, expected, name);
    assert.equal(grade(row, eventsInput(ordered, finish), 'challenge', finish, false).assessment.clean, expected, name);
  }
});

test('the study card and score show the exact short rest and give the learner a new phrase to invent', () => {
  const lesson = find(id);
  assert.ok(lesson);
  assert.equal(lesson.learning.provenance.type, 'project-technical-drill');
  assert.deepEqual(plain(lesson.learning.sourceEvidenceIds), [sourceId]);
  assert.match(lesson.learning.practiceSteps.join(' '), /Придумай свой двухзвуковый ответ/);
  const source = sources.entries.find(entry => entry.id === sourceId);
  const use = source?.applications.find(entry => entry.batch === '2026-11-29-01' && entry.lessonIds.includes(id));
  assert.ok(use);
  assert.equal(use.sourceScoreReproduced, false);
  assert.deepEqual(use.projectMidis, midis);
  assert.deepEqual(use.projectStartBeats, starts);
  assert.deepEqual(use.projectDurationsBeats, durations);
  assert.deepEqual(use.projectGlobalRestBeats, [[2.5, 3], [5.5, 6]]);
  app.setTestLesson(lesson);
  app.state.mode = 'score';
  const score = app.scoreViewHtml();
  const secondBar = score.match(/Такт 2<\/span>[\s\S]*?<\/section>/)?.[0];
  assert.ok(secondBar);
  assert.match(secondBar, /data-score-step="3"[^>]*title="D4[^"]*625 мс"/);
  const rest = secondBar.match(/class="rhythm-rest" style="--lane:\d+;left:([\d.]+)%;width:([\d.]+)%" title="Пауза перед этой нотой: 625 мс"/);
  assert.ok(rest);
  assert.ok(Math.abs(Number(rest[1]) - 100 * 2.5 / 3) < 1e-6);
  assert.ok(Math.abs(Number(rest[2]) - 100 * 0.5 / 3) < 1e-6);
  assert.match(score, /Такт 3<\/span>[\s\S]*F3 \+ A3 \+ F4[^"]*1250 мс[^"]*пауза до: 625 мс/);
  app.state.attemptMode = 'memory';
  try {
    assert.equal(app.learningMaterialHtml(), '');
    assert.doesNotMatch(app.scoreViewHtml(), /rhythm-rest|data-score-step/);
  } finally {
    app.state.attemptMode = 'practice';
  }
});

test('a learner shortening the second reply keeps that edit on reinstall and catalogue import', async () => {
  const editor = loadApp({ web: true, events: true, storage: createMemoryStorage() });
  const lesson = editor.lessons.find(row => row.id === id);
  assert.ok(lesson);
  lesson.learning.practiceSteps[0] = 'Мой вариант ответа перед общим созвучием';
  lesson.fingeringSpec.steps[3][0].num = 3;
  lesson.rhythm.steps[3].durationBeats = 0.25;
  lesson.rhythm.steps[3].sourceDurationMs = 313;
  lesson.rhythm.steps[4].restBeforeBeats = 0.75;
  const saved = plain(lesson);
  editor.installReviewedLessons();
  assert.deepEqual(plain(editor.lessons.find(row => row.id === id)), saved);
  assert.equal(await editor.importCatalogText(editor.catalogExportText(), () => true), true);
  const restored = editor.lessons.find(row => row.id === id);
  for (const key of ['contentKind', 'pattern', 'handMode', 'fingeringSpec', 'rhythm', 'guide', 'learning']) {
    assert.deepEqual(plain(restored[key]), saved[key], key);
  }
});
