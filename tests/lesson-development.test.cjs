'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {loadApp}=require('./helpers/load-app.cjs'),{loadGuitarApp}=require('./helpers/load-guitar-app.cjs'),{loadGuitarCourse}=require('../tools/curriculum-inventory.cjs');
const Q=require('../lesson-quality.js'),D=require('../lesson-development.js'),B=require('../lesson-review-baseline.js'),A=require('../practice-assessment.js'),Catalog=require('../catalog-sections.js');
const guitarRoot=process.env.GUITAR_TEST_ROOT||path.resolve(__dirname,'../../guitarjest');
const P=require('../piano-lesson-development.js'),pianoCount=492+D.piano.length+P.piano.length,learningCount=344+D.piano.length+P.piano.length;
const app=loadApp(),guitar=loadGuitarCourse(),copy=v=>JSON.parse(JSON.stringify(v));
const adapter=a=>({normalizeRhythm:a.normalizeLessonRhythm,normalizeGuide:a.normalizeLessonGuide,parsePattern:a.parsePattern,midis:a.stepMidiList,spacesBefore:a.lessonSpacesBefore});
const C=require('../curriculum.js'),beforeScopedPrerequisites=require('./fixtures/piano-before-b-major-left-descent-v1.json'),protectedPrerequisiteIds=new Set(beforeScopedPrerequisites.catalog.map(l=>l.id));
function explicitPreparationFrames(lesson,handMode){
 const hands=handMode==='split'?['left','right']:[handMode];
 assert.ok(handMode==='split'||['left','right'].includes(handMode),'Explicit supported preparation hand mode required');
 assert.ok(Array.isArray(lesson.steps)&&lesson.steps.length>0);
 assert.equal(lesson.fingeringSpec?.steps?.length,lesson.steps.length,'Every note group needs explicit fingers');
 return lesson.steps.map((step,i)=>{
  const notes=app.stepMidiList(step),fingers=lesson.fingeringSpec.steps[i];assert.equal(notes.length,hands.length);assert.equal(fingers.length,hands.length);
  const result={};for(let j=0;j<hands.length;j++){const f=fingers[j];assert.equal(f.hand,hands[j]);assert.ok(Number.isInteger(f.num)&&f.num>=1&&f.num<=5);result[f.hand]={midi:notes[j],num:f.num};}return result;
 });
}
function containsPreparedFrames(prepared, target, hands) {
 return prepared.some((_, start) => start + target.length <= prepared.length &&
  target.every((frame, i) => hands.every(hand =>
   frame[hand].midi === prepared[start + i][hand]?.midi && frame[hand].num === prepared[start + i][hand]?.num)));
}
function hasEarlierHandLine(required, lessons, hand, target) {
 const pending = new Set(required.map(lesson => lesson.id));
 for (const id of pending) {
  const lesson = lessons.find(candidate => candidate.id === id);
  if (lesson?.contentKind !== 'exercise') continue;
  for (const preparation of lesson.learning?.requires ?? []) pending.add(preparation);
  if (lesson.handMode !== hand || !(lesson.steps?.length >= target.length) || !lesson.fingeringSpec?.steps) continue;
  const frames = lesson.steps.map((step, i) => {
   const notes = app.stepMidiList(step), fingers = lesson.fingeringSpec.steps[i];
   return notes.length === 1 && fingers?.length === 1 && fingers[0].hand === hand
    ? { [hand]: { midi: notes[0], num: fingers[0].num } } : {};
  });
  if (containsPreparedFrames(frames, target, [hand])) return true;
 }
 return false;
}
function explicitWaltzBars(lesson) {
 const { timeSignature, steps: rhythm } = lesson.rhythm;
 assert.deepEqual(copy(timeSignature), { numerator: 3, denominator: 4 });
 assert.ok(lesson.steps.length >= 3 && lesson.steps.length % 3 === 0);
 const frames = lesson.steps.map((step, i) => {
  const midis = app.stepMidiList(step), fingers = lesson.fingeringSpec.steps[i];
  assert.equal(midis.length, i % 3 === 0 ? 1 : 2);
  assert.equal(fingers.length, midis.length);
  assert.ok(fingers.every(f => f.hand === lesson.handMode && Number.isInteger(f.num) && f.num >= 1 && f.num <= 5),
   'Every waltz key has an explicit finger of the prepared hand');
  const digits = fingers.map(f => f.num);
  assert.equal(new Set(digits).size, digits.length);
  assert.equal(rhythm[i].startBeat, i);
  assert.ok(rhythm[i].durationBeats > 0 && rhythm[i].durationBeats <= 1);
  return { midis, digits, duration: rhythm[i].durationBeats };
 });
 const bars = [];
 for (let i = 0; i < frames.length; i += 3) {
  const [bass, weak, repeat] = frames.slice(i, i + 3);
  assert.ok(bass.midis[0] < weak.midis[0]);
  assert.deepEqual(repeat.midis, weak.midis);
  assert.deepEqual(repeat.digits, weak.digits);
  bars.push(JSON.stringify([bass, weak, repeat]));
 }
 return bars;
}
function assertWaltzCadencePreparation(lesson, earlierBars, lessons) {
 const { steps, fingeringSpec, rhythm } = lesson;
 assert.equal(steps.length, 4, 'The cadential phrase needs one waltz bar and one closing chord');
 const [firstBar] = explicitWaltzBars({
  ...lesson, steps: steps.slice(0, 3),
  fingeringSpec: { ...fingeringSpec, steps: fingeringSpec.steps.slice(0, 3) },
  rhythm: { ...rhythm, steps: rhythm.steps.slice(0, 3) }
 }).map(bar => JSON.parse(bar));
 assert.ok(earlierBars.some(bar => JSON.parse(bar).every((step, i) => step.duration === firstBar[i].duration)),
  'The earlier waltz exercise must prepare the exact first-bar durations');
 const [bass, weak, repeat] = firstBar;
 const ending = rhythm.steps[3];
 assert.deepEqual([ending.measure, ending.beatInMeasure, ending.startBeat, ending.durationBeats], [2, 0, 3, 3],
  'The closing chord must occupy the full next 3/4 measure');
 assert.ok(ending.restBeforeBeats > 0 && ending.restBeforeBeats === 1 - repeat.duration,
  'The weak beat must be released before the closing chord');
 const preparedShapes = new Set();
 for (const id of lesson.learning.requires) {
  const preparation = lessons.find(candidate => candidate.id === id);
  if (preparation?.handMode !== 'left' || preparation.contentKind !== 'exercise') continue;
  preparation.steps.forEach((step, i) => {
   const midis = app.stepMidiList(step);
   const fingers = preparation.fingeringSpec?.steps[i] ?? [];
   if (midis.length === 3 && fingers.length === 3 && fingers.every(f => f.hand === 'left')) {
    preparedShapes.add(JSON.stringify([midis, fingers.map(f => f.num)]));
   }
  });
 }
 const finalFingers = fingeringSpec.steps[3];
 assert.equal(finalFingers.length, 3);
 assert.ok(finalFingers.every(f => f.hand === 'left'));
 assert.ok(preparedShapes.has(JSON.stringify([[...bass.midis, ...weak.midis], [...bass.digits, ...weak.digits]])),
  'The cadential bass and upper dyad must form an earlier left-hand shape');
 assert.ok(preparedShapes.has(JSON.stringify([app.stepMidiList(steps[3]), finalFingers.map(f => f.num)])),
  'The closing chord pitches and fingers must match an earlier left-hand shape');
}
function assertWaltzApproachChordPreparation(lesson, preparation) {
 const frames = candidate => copy(candidate.steps.map((step, i) => ({
  midis: app.stepMidiList(step), fingers: candidate.fingeringSpec.steps[i],
  start: candidate.rhythm.steps[i].startBeat, duration: candidate.rhythm.steps[i].durationBeats
 })));
 for (const candidate of [lesson, preparation]) {
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const ending = frames(lesson), earlier = frames(preparation);
 assert.equal(ending.length, 5);
 const [pickup, chord] = ending.slice(3);
 assert.deepEqual([pickup.start, pickup.duration, chord.start, chord.duration], [2.5, 0.25, 3, 3]);
 assert.equal(lesson.rhythm.steps[4].restBeforeBeats, chord.start - (pickup.start + pickup.duration),
  'The short pickup must leave a quarter beat of silence');
 if (preparation.learning.branch === 'left-waltz-passing-bass') {
  assert.deepEqual(ending.slice(0, 3), earlier.slice(0, 3), 'The first three frames must match the prepared approach');
  assert.deepEqual({ ...pickup, duration: 0.5 }, earlier[3], 'The pickup must preserve the earlier onset, pitch and finger');
  assert.deepEqual(chord.midis.slice(0, 1), earlier[4].midis, 'The triad starts on the prepared bass pitch');
  return;
 }
 assert.equal(preparation.learning.branch, 'left-waltz-cadence');
 assert.deepEqual(chord, earlier.at(-1), 'The final chord must match the prepared pitches, fingers and timing');
}

function timedPreparationLines(lesson) {
 const { steps, fingeringSpec, rhythm, handMode } = lesson;
 assert.ok(steps.length > 0);
 assert.equal(fingeringSpec.steps.length, steps.length);
 assert.equal(rhythm.steps.length, steps.length);
 const lines = { left: [], right: [] };
 let end = 0;
 for (const [i, step] of steps.entries()) {
  const pitches = app.stepMidiList(step);
  const fingers = fingeringSpec.steps[i];
  assert.equal(pitches.length, fingers.length);
  const hands = Array.from(fingers, finger => finger.hand);
  if (handMode !== 'split') {
   assert.deepEqual(hands, [handMode]);
  } else if (hands.length === 2) {
   assert.deepEqual(hands, ['left', 'right']);
  } else {
   assert.equal(hands.length, 1);
  }
  const { startBeat, durationBeats, restBeforeBeats } = rhythm.steps[i];
  assert.ok(Number.isFinite(startBeat) && startBeat >= end);
  assert.ok(Number.isFinite(durationBeats) && durationBeats > 0);
  assert.equal(restBeforeBeats, startBeat - end);
  end = startBeat + durationBeats;
  for (const [j, finger] of fingers.entries()) {
   assert.ok(Object.hasOwn(lines, finger.hand));
   assert.ok(Number.isInteger(finger.num) && finger.num >= 1 && finger.num <= 5);
   lines[finger.hand].push([pitches[j], finger.num, startBeat, durationBeats]);
  }
 }
 return lines;
}

function assertMixedWaltzPreparation(lesson, required) {
 const separate = required.find(candidate => ['left', 'right'].includes(candidate.handMode));
 const paired = required.find(candidate => candidate.handMode === 'split');
 assert.ok(separate && paired, 'Mixed attacks need an exact separate line and a prior paired exercise');
 for (const candidate of [lesson, separate, paired]) {
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), copy(lesson.rhythm.timeSignature));
 }
 const hand = separate.handMode;
 const otherHand = hand === 'left' ? 'right' : 'left';
 const target = timedPreparationLines(lesson);
 const priorPair = timedPreparationLines(paired);
 assert.deepEqual(target[hand], timedPreparationLines(separate)[hand], 'The moving hand needs its exact prepared attacks and releases');
 assert.deepEqual(target[otherHand], priorPair[otherHand], 'The other hand needs its exact prepared attacks and releases');
 assert.deepEqual(target[hand][0], priorPair[hand][0]);
 assert.equal(target[hand][0][2], target[otherHand][0][2], 'The opening is a prepared paired attack');
}

function assertWaltzUpbeatPreparation(lesson, required) {
 const [handoff, pulse] = required;
 assert.equal(required.length, 2);
 for (const candidate of [lesson, handoff, pulse]) {
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const target = timedPreparationLines(lesson);
 const earlyHandoff = timedPreparationLines(handoff);
 const earlyPulse = timedPreparationLines(pulse);
 const inBeats = (line, from, until, offset = 0) => line
  .filter(([, , beat]) => beat >= from && beat < until)
  .map(([midi, finger, beat, duration]) => [midi, finger, beat + offset, duration]);

 assert.equal(lesson.rhythm.steps[2].restBeforeBeats, 0.5, 'Both hands must release for the first half of beat three');
 assert.deepEqual(copy(lesson.rhythm.steps.slice(2, 4).map(s => [s.measure, s.beatInMeasure])),
  [[1, 2.5], [2, 0]], 'The prepared pickup must lead across the barline');
 for (const hand of ['left', 'right']) {
  assert.deepEqual(inBeats(target[hand], 0, 2), inBeats(earlyPulse[hand], 0, 2));
  assert.deepEqual(inBeats(target[hand], 3, 6), inBeats(earlyPulse[hand], 0, 3, 3));
  assert.deepEqual(inBeats(target[hand], 2, 4), inBeats(earlyHandoff[hand], 1.5, 3, 1),
   'The isolated attack and shared landing must keep the prepared notes, fingers and timing');
 }
}

function assertWaltzBassUpbeatPreparation(lesson, required) {
 const [passingBass, preparedPair] = required;
 assert.equal(required.length, 2);
 assert.equal(passingBass.handMode, 'left');
 assert.equal(preparedPair.handMode, 'split');
 for (const candidate of [lesson, passingBass, preparedPair]) {
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
 }
 assert.deepEqual(copy(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 assert.deepEqual(copy(passingBass.rhythm.timeSignature), copy(lesson.rhythm.timeSignature));
 const target = timedPreparationLines(lesson);
 const priorBass = timedPreparationLines(passingBass).left;
 const pair = timedPreparationLines(preparedPair);
 assert.equal(target.left.length, 4);
 assert.equal(target.right.length, 1, 'The right hand enters on the shared downbeat');
 assert.deepEqual(target.left.slice(0, 3), [...priorBass.slice(0, 2), priorBass[3]],
  'The bass onset, duration and fingers must match the passing-bass preparation');
 assert.deepEqual(target.left[3].slice(0, 3), priorBass[4].slice(0, 3));
 assert.equal(lesson.rhythm.steps[2].restBeforeBeats, 0.5);
 assert.deepEqual(copy(lesson.rhythm.steps.slice(2).map(step => [step.measure, step.beatInMeasure])),
  [[1, 2.5], [2, 0]]);
 for (const [hand, attack] of [['left', target.left[3]], ['right', target.right[0]]]) {
  const [midi, finger, , duration] = pair[hand][1];
  assert.deepEqual(attack, [midi, finger, 3, duration], 'The prepared pair must have the same pitches, fingers and duration');
 }
}

function assertWaltzBarlineHandoffPreparation(lesson, required) {
 const [upbeat, handoff] = required;
 assert.equal(required.length, 2);
 for (const candidate of [lesson, upbeat, handoff]) {
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const target = timedPreparationLines(lesson);
 const earlierUpbeat = timedPreparationLines(upbeat);
 const earlierHandoff = timedPreparationLines(handoff);
 assert.deepEqual(copy(lesson.rhythm.steps.slice(2, 5).map(s => [s.measure, s.beatInMeasure, s.restBeforeBeats])),
  [[1, 2, 0], [1, 2.5, 0], [2, 0, 0]], 'Both eighths and the next downbeat must keep a continuous count');
 assert.deepEqual(target.left.filter(([, , start]) => start !== 2), earlierUpbeat.left);
 assert.deepEqual(target.right, earlierUpbeat.right);
 for (const hand of ['left', 'right']) {
  const window = target[hand].filter(([, , start]) => start >= 2 && start <= 3);
  const ready = earlierHandoff[hand].filter(([, , start]) => start >= 1 && start <= 2)
   .map(([midi, finger, start, duration]) => [midi, finger, start + 1, duration]);
  assert.deepEqual(window, ready, 'The three barline attacks must retain the prepared pitches, fingers and timing');
 }
}

function assertWaltzBassHandoffPreparation(lesson, required) {
 const [bassUpbeat, earlierHandoff] = required;
 assert.equal(required.length, 2);
 for (const candidate of [lesson, bassUpbeat, earlierHandoff]) {
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const target = timedPreparationLines(lesson);
 const bass = timedPreparationLines(bassUpbeat);
 const source = timedPreparationLines(earlierHandoff);
 assert.deepEqual(target.left, bass.left, 'The left hand must retain the bass-upbeat preparation');
 const [midi, finger, start, duration] = source.right.find(([, , beat]) => beat === 2.5);
 assert.deepEqual(target.right, [[midi, finger, start - 0.5, duration], ...bass.right],
  'The right eighth must move to the opening half of beat three');
 assert.deepEqual(copy(lesson.rhythm.steps.slice(2).map(s => [s.measure, s.beatInMeasure, s.restBeforeBeats])),
  [[1, 2, 0], [1, 2.5, 0], [2, 0, 0]]);
}

function assertWaltzDelayedMelodyPreparation(lesson, required) {
 const [bassUpbeat, rightRest] = required;
 assert.equal(required.length, 2);
 for (const candidate of [lesson, bassUpbeat, rightRest]) {
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const target = timedPreparationLines(lesson);
 const bass = timedPreparationLines(bassUpbeat);
 const comparison = timedPreparationLines(rightRest);
 const [midi, finger, beat, duration] = bass.left.at(-1);
 assert.deepEqual(target.left, [...bass.left, [midi, finger, beat + 1, duration]], 'The bass retains its prepared approach and repeats C with the same finger');
 assert.deepEqual(target.right, bass.right.map(([pitch, digit, start, beats]) => [pitch, digit, start + 1, beats]),
  'The same right note must enter exactly one beat later');
 assert.ok(comparison.left.some(([, , start, length]) => start === 2 && length === 1));
 assert.equal(comparison.right.some(([, , start]) => start === 2), false);
 assert.ok(comparison.right.some(([, , start, length]) => start === 3 && length === 1));
 assert.equal(lesson.rhythm.steps[2].restBeforeBeats, 0.5, 'The eighth rest before the pickup stays in place');
}

function waltzHandFrame(candidate, index, hand) {
 const timing = candidate.rhythm.steps[index];
 const notes = app.stepMidiList(candidate.steps[index]);
 const paired = candidate.fingeringSpec.steps[index].map((finger, i) => [notes[i], finger.hand, finger.num]);
 return [copy(paired.filter(([, name]) => name === hand)), timing.startBeat, timing.durationBeats, timing.restBeforeBeats];
}

function assertWaltzDyadEntryPreparation(lesson, required) {
 const [bass, delayed, rightEighths] = required;
 assert.equal(required.length, 3);
 assert.equal(lesson.handMode, 'split');
 assert.equal(bass.handMode, 'left');
 assert.equal(bass.contentKind, 'exercise');
 assert.equal(delayed.contentKind, 'exercise');
 assert.equal(rightEighths.id, 'course04-06');
 assert.equal(Catalog.sectionOf('piano', rightEighths, app.themes), 'learning', 'The core eighth-note preparation must be in Learning');
 for (const candidate of [lesson, bass, delayed]) {
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.deepEqual([0,1,2].map(i => waltzHandFrame(lesson, i, 'left')), [0,1,2].map(i => waltzHandFrame(bass, i, 'left')),
  'The left waltz bar must retain exact pitches, fingers, attacks, releases and rests');
 const [notes, , length] = waltzHandFrame(rightEighths, 0, 'right');
 assert.deepEqual([0,1,2].map(i => waltzHandFrame(lesson, i, 'right')[0]), [[],notes,[]], 'Only the prepared right eighth enters');
 assert.equal(lesson.rhythm.steps[1].durationBeats, length);
 assert.equal(lesson.rhythm.steps[1].beatInMeasure, delayed.rhythm.steps.at(-1).beatInMeasure);
 assert.deepEqual(notes, waltzHandFrame(delayed, delayed.steps.length - 1, 'right')[0]);
}

function assertWaltzCommonBassPreparation(lesson, required) {
 const [leftBars, pairedFirstBar, rightEighths] = required;
 assert.equal(required.length, 3);
 assert.equal(lesson.handMode, 'split');
 assert.equal(leftBars.handMode, 'left');
 assert.equal(pairedFirstBar.handMode, 'split');
 assert.equal(rightEighths.id, 'course04-06');
 assert.equal(Catalog.sectionOf('piano', rightEighths, app.themes), 'learning');
 for (const candidate of [lesson, leftBars, pairedFirstBar]) {
  assert.equal(candidate.contentKind, 'exercise');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const frames = (candidate, hand) => Array.from(candidate.steps, (_, i) => waltzHandFrame(candidate, i, hand));
 assert.deepEqual(frames(lesson, 'left'), frames(leftBars, 'left'),
  'Both left-hand bars must keep the prepared pitches, fingers, attacks, releases and rests');
 const right = frames(lesson, 'right');
 assert.deepEqual(right.slice(0, 3), frames(pairedFirstBar, 'right'), 'The first right-hand entrance stays prepared');
 const [notes, , duration] = waltzHandFrame(rightEighths, 3, 'right');
 assert.deepEqual(right.slice(3).map(([keys]) => keys), [[], notes, []],
  'Only the second prepared right eighth enters in the second bar');
 assert.equal(lesson.rhythm.steps[4].beatInMeasure, 1);
 assert.equal(lesson.rhythm.steps[4].durationBeats, duration);
}

function assertWaltzRootFifthPreparation(lesson, required) {
 const [leftBars, pairedBars] = required;
 assert.equal(required.length, 2);
 assert.equal(lesson.handMode, 'split');
 assert.equal(leftBars.handMode, 'left');
 assert.equal(pairedBars.handMode, 'split');
 for (const candidate of [lesson, leftBars, pairedBars]) {
  assert.equal(candidate.contentKind, 'exercise');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const frames = (candidate, hand) => Array.from(candidate.steps, (_, i) => waltzHandFrame(candidate, i, hand));
 assert.deepEqual(frames(lesson, 'left'), frames(leftBars, 'left'),
  'The bass shift must preserve the prepared left pitches, fingers, attacks, releases and rests');
 const right = frames(lesson, 'right');
 assert.deepEqual(right.slice(0, 3), frames(pairedBars, 'right').slice(0, 3),
  'The first paired bar keeps its prepared right line');
 const [notes, beat, duration, restBefore] = right[1];
 assert.deepEqual(right[4], [notes, beat + 3, duration, restBefore], 'The right eighth repeats exactly one bar later');
 assert.deepEqual(right.map(([keys]) => keys.length), [0, 1, 0, 0, 1, 0]);
}

function assertWaltzPickupDyadPreparation(lesson, required) {
 const [opening, ending] = required;
 assert.equal(required.length, 2);
 for (const candidate of [lesson, opening, ending]) {
  assert.equal(candidate.contentKind, 'exercise');
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 6);
 for (const hand of ['left','right']) {
  const frames = candidate => Array.from(candidate.steps, (_, i) => waltzHandFrame(candidate, i, hand));
  const target = frames(lesson);
  assert.deepEqual(target.slice(0, 4), frames(opening).slice(0, 4), 'The pickup and separate bass must match the opening');
  assert.deepEqual(target.slice(4), frames(ending).slice(4), 'The second-beat dyad and its answer must match the ending');
 }
}

function assertWaltzSharedCadencePreparation(lesson, required) {
 const [left, paired] = required;
 assert.equal(required.length, 2);
 assert.equal(lesson.handMode, 'split');
 assert.equal(left.handMode, 'left');
 assert.equal(paired.handMode, 'split');
 for (const candidate of [lesson, left, paired]) {
  assert.equal(candidate.contentKind, 'exercise');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 const frames = (candidate, hand) => Array.from(candidate.steps, (_, i) => waltzHandFrame(candidate, i, hand));
 const leftLine = frames(lesson, 'left');
 assert.deepEqual(leftLine, frames(left, 'left'), 'The complete left cadence must match its prepared pitches, timing and fingers');
 assert.deepEqual(leftLine.map(([notes]) => notes.length), [1, 1, 1, 1, 3]);
 const right = frames(lesson, 'right');
 assert.deepEqual(right.map(([notes]) => notes.length), [0, 0, 0, 0, 1]);
 const [preparedKeys, preparedBeat] = frames(paired, 'right').at(-1);
 assert.deepEqual(right.at(-1), [preparedKeys, preparedBeat, 3, 0.25],
  'The prepared right downbeat must wait through the pause and share the full final measure');
}

function assertWaltzChordToBassPreparation(lesson, required) {
 const [cadence, sharedRest, bass] = required;
 assert.deepEqual(Array.from(required, candidate => candidate.id), [
  'detail-p-paired-waltz-shared-cadence-01',
  'detail-p-paired-waltz-shared-rest-01',
  'detail-p-paired-waltz-bass-upbeat-01'
 ]);
 for (const candidate of [lesson, cadence, sharedRest, bass]) {
  assert.equal(candidate.contentKind, 'exercise');
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 2);
 for (const [hand, notes] of [['left', 3], ['right', 1]]) {
  const closing = waltzHandFrame(cadence, cadence.steps.length - 1, hand);
  assert.equal(closing[0].length, notes);
  assert.deepEqual(closing.slice(1, 3), [3, 3]);
  assert.deepEqual(waltzHandFrame(lesson, 0, hand), [closing[0], 0, 2.5, 0],
   'The prepared chord must release together on the last eighth of the bar');
  const before = waltzHandFrame(sharedRest, 1, hand);
  const after = waltzHandFrame(sharedRest, 2, hand);
  assert.equal(before[0].length, 1);
  assert.equal(after[0].length, 1);
  assert.deepEqual(before.slice(1, 3), [1, 1]);
  assert.deepEqual(after.slice(1), [3, 1, 1], 'Both hands must have practiced the shared release');
 }
 const [preparedBass, onset, length] = waltzHandFrame(bass, 0, 'left');
 assert.equal(preparedBass.length, 1);
 assert.deepEqual([onset, length], [0, 1]);
 assert.deepEqual(waltzHandFrame(lesson, 1, 'left'), [preparedBass, 3, 1, 0.5],
  'The prepared bass must return on the next downbeat after half a beat of silence');
 assert.deepEqual(waltzHandFrame(lesson, 1, 'right'), [[], 3, 1, 0.5],
  'The right hand must stay released on the bass downbeat');
}

function assertWaltzRightAfterBassPreparation(lesson, required) {
 const [opening, delayed, handoff] = required;
 assert.deepEqual(Array.from(required, candidate => candidate.id), [
  'detail-p-paired-waltz-chord-to-bass-01',
  'detail-p-paired-waltz-delayed-melody-01',
  'detail-p-paired-waltz-eighth-handoff-01'
 ]);
 for (const candidate of [lesson, opening, delayed, handoff]) {
  assert.equal(candidate.contentKind, 'exercise');
  assert.equal(candidate.handMode, 'split');
  assert.equal(candidate.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(candidate.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 3);
 assert.equal(opening.steps.length, 2);
 for (const hand of ['left', 'right']) {
  for (const index of [0, 1]) {
   assert.deepEqual(waltzHandFrame(lesson, index, hand), waltzHandFrame(opening, index, hand),
    'The chord, shared rest and solo bass must match the prepared opening');
  }
 }
 const preparedEntry = waltzHandFrame(delayed, delayed.steps.length - 1, 'right');
 assert.equal(preparedEntry[0].length, 1);
 assert.deepEqual(preparedEntry.slice(1), [4, 1, 0]);
 assert.deepEqual(waltzHandFrame(lesson, 2, 'right'), preparedEntry,
  'The reply must keep the pitch, finger and second-beat timing');
 assert.deepEqual(waltzHandFrame(lesson, 2, 'left'), [[], 4, 1, 0],
  'The left hand must release the bass and stay silent during the reply');
 assert.deepEqual(waltzHandFrame(handoff, 1, 'left'), [[[48, 'left', 5]], 1, 0.5, 0]);
 assert.deepEqual(waltzHandFrame(handoff, 1, 'right'), [[], 1, 0.5, 0]);
 assert.deepEqual(waltzHandFrame(handoff, 2, 'left'), [[], 1.5, 0.5, 0]);
 assert.deepEqual(waltzHandFrame(handoff, 2, 'right'), [[[64, 'right', 3]], 1.5, 0.5, 0],
  'The earlier handoff must already alternate the two hands without overlap');
}

function assertWaltzSharedReturnPreparation(lesson, required) {
 const [opening, rest, chord] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-shared-rest-01',
  'detail-p-paired-waltz-shared-cadence-01'
 ]);
 for (const row of [lesson, opening, rest, chord]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 4);
 assert.equal(opening.steps.length, 3);
 for (const [hand, voices] of [['left', 3], ['right', 1]]) {
  for (let i = 0; i < opening.steps.length; i++) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The prepared chord, eighth rest, bass and separate reply retain their timing and fingers');
  }
  const before = waltzHandFrame(rest, 1, hand);
  const after = waltzHandFrame(rest, 2, hand);
  assert.equal(before[0].length, 1);
  assert.equal(after[0].length, 1);
  assert.deepEqual(before.slice(1, 3), [1, 1]);
  assert.deepEqual(after.slice(1), [3, 1, 1], 'The third beat is already prepared as an exact shared silence');
  const prepared = waltzHandFrame(chord, chord.steps.length - 1, hand);
  assert.equal(prepared[0].length, voices);
  assert.deepEqual(waltzHandFrame(lesson, 3, hand), [prepared[0], 6, 1, 1],
   'Both hands return to the prepared chord on the next downbeat after a full beat of silence');
 }
}

function assertWaltzDoubleReplyPreparation(lesson, required) {
 const [voicing, reply] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-altered-voicing-01',
  'detail-p-paired-waltz-right-rest-01'
 ]);
 for (const row of [lesson, voicing, reply]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 5);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1, 2]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(voicing, i, hand),
    'The opening and first reply keep their prepared pitches, fingers and timing');
  }
  const [notes, start, duration, priorRest] = waltzHandFrame(voicing, 3, hand);
  assert.deepEqual([start, duration, priorRest], [6, 1, 1]);
  assert.deepEqual(waltzHandFrame(lesson, 4, hand), [notes, 6, 1, 0.5],
   'Both hands keep the prepared voicing after an eighth rest');
 }
 for (const [i, length] of [[0, 1], [1, 0.5]]) {
  const [notes, start, duration] = waltzHandFrame(reply, i, 'right');
  assert.equal(notes.length, 1);
  assert.deepEqual([start, duration], [i, 1]);
  assert.deepEqual(waltzHandFrame(lesson, i + 2, 'right'), [notes, i + 4, length, 0],
   'The prepared right fingers play separate notes and release the second halfway through beat three');
 }
 assert.deepEqual(waltzHandFrame(lesson, 3, 'left'), [[], 5, 0.5, 0],
  'The left hand stays silent while the right finishes its reply');
}

function assertWaltzRightEntryPreparation(lesson, required) {
 const [opening, melody] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-chord-to-bass-01',
  'detail-p-paired-waltz-double-reply-01'
 ]);
 for (const row of [lesson, opening, melody]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 3);
 for (const hand of ['left', 'right']) {
  assert.deepEqual(waltzHandFrame(lesson, 0, hand), waltzHandFrame(opening, 0, hand),
   'The shared opening retains the prepared chord and release');
 }
 const [rightNotes, rightStart, rightDuration, rightRest] = waltzHandFrame(melody, melody.steps.length - 1, 'right');
 assert.equal(rightNotes.length, 1);
 assert.deepEqual([rightStart, rightDuration, rightRest], [6, 1, 0.5]);
 assert.deepEqual(waltzHandFrame(lesson, 1, 'right'), [rightNotes, 3, 1, 0.5],
  'The prepared upper note enters alone after the eighth rest');
 assert.deepEqual(waltzHandFrame(lesson, 1, 'left'), [[], 3, 1, 0.5],
  'The left hand waits during the first beat of the second bar');
 const [bassNotes, bassStart, bassDuration, bassRest] = waltzHandFrame(opening, 1, 'left');
 assert.equal(bassNotes.length, 1);
 assert.deepEqual([bassStart, bassDuration, bassRest], [3, 1, 0.5]);
 assert.deepEqual(waltzHandFrame(lesson, 2, 'left'), [bassNotes, 4, 1, 0],
  'The prepared bass enters on beat two with its original finger');
 assert.deepEqual(waltzHandFrame(lesson, 2, 'right'), [[], 4, 1, 0],
  'The right hand releases at the entrance of the bass');
}

function assertWaltzJoinedThirdPreparation(lesson, required) {
 const [opening, relocation, voicing] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-entry-01',
  'detail-p-left-waltz-eighth-relocate-01',
  'detail-p-paired-waltz-double-reply-01'
 ]);
 for (const row of [lesson, opening, relocation, voicing]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, row === relocation ? 'left' : 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 4);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The opening preserves the shared release and solitary melody');
  }
 }
 const [, prepareStart, prepareLength, prepareRest] = waltzHandFrame(relocation, 1, 'left');
 const [, landingStart, landingLength, landingRest] = waltzHandFrame(relocation, 2, 'left');
 assert.deepEqual([prepareStart, prepareLength, prepareRest, landingStart, landingLength, landingRest], [1, 0.5, 0, 2, 1, 0.5],
  'The left-hand preparation includes a real half-beat rest for moving');
 const [bass, bassStart, originalLength, bassRest] = waltzHandFrame(opening, 2, 'left');
 assert.equal(bass.length, 1);
 assert.deepEqual([bassStart, originalLength, bassRest], [4, 1, 0]);
 assert.deepEqual(waltzHandFrame(lesson, 2, 'left'), [bass, bassStart, prepareLength, bassRest],
  'The prepared bass keeps its pitch and finger and ends after one eighth');
 assert.deepEqual(waltzHandFrame(lesson, 2, 'right'), [[], bassStart, prepareLength, bassRest],
  'The melody releases for the bass entrance');
 for (const hand of ['left', 'right']) {
  const [notes, , length, rest] = waltzHandFrame(voicing, voicing.steps.length - 1, hand);
  assert.equal(notes.length, hand === 'left' ? 2 : 1);
  assert.deepEqual([length, rest], [landingLength, landingRest]);
  assert.deepEqual(waltzHandFrame(lesson, 3, hand), [notes, 5, length, rest],
   'Both hands use the prepared voicing with a new attack after the real rest');
 }
 assert.deepEqual(waltzHandFrame(lesson, 3, 'right')[0], waltzHandFrame(lesson, 1, 'right')[0],
  'The melody reattacks the same note with the same finger');
}

function assertWaltzBassMelodyThirdPreparation(lesson, required) {
 const [opening, shortReply, voicing] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-after-bass-01',
  'detail-p-paired-waltz-double-reply-01',
  'detail-p-paired-waltz-joined-third-01'
 ]);
 for (const row of [lesson, opening, shortReply, voicing]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 4);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The prepared opening keeps the shared rest and full solitary bass');
  }
 }
 const [thumb, start, length, rest] = waltzHandFrame(opening, 2, 'right');
 assert.deepEqual([thumb, start, length, rest], [[[60, 'right', 1]], 4, 1, 0]);
 const [reply, replyStart, shortLength, replyRest] = waltzHandFrame(shortReply, shortReply.steps.length - 2, 'right');
 const [, attackStart, attackLength, attackRest] = waltzHandFrame(shortReply, shortReply.steps.length - 1, 'right');
 assert.deepEqual([reply, replyStart, shortLength, replyRest, attackStart, attackLength, attackRest],
  [[[62, 'right', 2]], 5, 0.5, 0, 6, 1, 0.5], 'The rhythm preparation has a right eighth followed by a real rest');
 assert.deepEqual(waltzHandFrame(lesson, 2, 'right'), [thumb, start, shortLength, rest],
  'The short C keeps the prepared thumb and releases on the second half of beat two');
 assert.deepEqual(waltzHandFrame(lesson, 2, 'left'), [[], start, shortLength, rest],
  'The left hand has the whole second beat to move');
 for (const hand of ['left', 'right']) {
  const closing = waltzHandFrame(voicing, voicing.steps.length - 1, hand);
  assert.deepEqual(closing.slice(1), [5, attackLength, attackRest]);
  assert.deepEqual(waltzHandFrame(lesson, 3, hand), closing,
   'Both hands keep their prepared voicing after the half-beat rest');
 }
}

function assertWaltzRightDownbeatPreparation(lesson, required) {
 const [opening, release, melody] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-bass-melody-third-01',
  'detail-p-paired-waltz-left-rest-01',
  'course04-07'
 ]);
 for (const row of [lesson, opening, release, melody]) {
  assert.equal(Catalog.sectionOf('piano', row, app.themes), 'learning', 'Each preparation is classified as learning');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 for (const row of [lesson, opening, release]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
 }
 assert.equal(lesson.steps.length, 5);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1, 2, 3]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The first two bars retain the prepared contacts and release boundaries');
  }
 }
 assert.deepEqual(waltzHandFrame(release, 1, 'left'), [[[48, 'left', 5]], 1, 1, 0]);
 assert.deepEqual(waltzHandFrame(release, 2, 'left'), [[], 2, 1, 0],
  'The left-hand preparation releases at the entrance of the next solo note');
 assert.deepEqual(waltzHandFrame(release, 2, 'right'), [[[64, 'right', 3]], 2, 1, 0]);
 const [from, fromStart, fromLength, fromRest] = waltzHandFrame(melody, 7, 'right');
 const [to, toStart, toLength, toRest] = waltzHandFrame(melody, 8, 'right');
 assert.deepEqual([from, to, fromStart, fromLength, fromRest, toStart, toLength, toRest],
  [[[65, 'right', 4]], [[67, 'right', 5]], 7, 1, 0, 8, 1, 0], 'The melody preparation uses full consecutive F4 and G4');
 assert.deepEqual(waltzHandFrame(lesson, 3, 'right'), [from, 5, fromLength, 0.5]);
 assert.deepEqual(waltzHandFrame(lesson, 4, 'right'), [to, 6, toLength, 0],
  'The prepared little finger enters immediately at the next downbeat');
 assert.deepEqual(waltzHandFrame(lesson, 4, 'left'), [[], 6, toLength, 0],
  'The new downbeat contains no left-hand attack');
}

function assertWaltzLeftDownbeatPreparation(lesson, required) {
 const [opening, release, leftLine] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-bass-melody-third-01',
  'detail-p-paired-waltz-right-rest-01',
  'course03-06'
 ]);
 for (const row of [lesson, opening, release, leftLine]) {
  assert.equal(Catalog.sectionOf('piano', row, app.themes), 'learning', 'Each preparation is classified as learning');
 }
 for (const row of [lesson, opening, release]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.deepEqual(copy(leftLine.rhythm.timeSignature), { numerator: 4, denominator: 4 });
 assert.equal(lesson.steps.length, 5);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1, 2, 3]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The first two bars keep the joint left voicing and every earlier release');
  }
 }
 assert.deepEqual(waltzHandFrame(release, 1, 'right'), [[[62, 'right', 2]], 1, 1, 0]);
 assert.deepEqual(waltzHandFrame(release, 2, 'right'), [[], 2, 1, 0],
  'The right-hand preparation releases at the next solo left attack');
 assert.deepEqual(waltzHandFrame(release, 2, 'left'), [[[48, 'left', 5]], 2, 1, 0]);
 const [from, fromStart, fromLength, fromRest] = waltzHandFrame(leftLine, 10, 'left');
 const [to, toStart, toLength, toRest] = waltzHandFrame(leftLine, 11, 'left');
 assert.deepEqual([from, to, fromStart, fromLength, fromRest, toStart, toLength, toRest],
  [[[53, 'left', 2]], [[52, 'left', 3]], 11, 1, 0, 12, 1, 0], 'The left preparation uses consecutive F3 and E3');
 assert.deepEqual(waltzHandFrame(lesson, 3, 'left'), [[...from, [57, 'left', 1]], 5, fromLength, 0.5]);
 assert.deepEqual(waltzHandFrame(lesson, 4, 'left'), [to, 6, toLength, 0],
  'The prepared middle finger continues immediately at the next downbeat');
 assert.deepEqual(waltzHandFrame(lesson, 4, 'right'), [[], 6, toLength, 0],
  'The new downbeat contains no right-hand attack');
}

function assertWaltzLeftThenRightPreparation(lesson, required) {
 const [opening, rightNote, handoff] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-left-downbeat-01',
  'detail-p-paired-waltz-right-downbeat-01',
  'detail-p-paired-waltz-right-after-bass-01'
 ]);
 for (const row of [lesson, opening, rightNote, handoff]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 6);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1, 2, 3, 4]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The left downbeat and the ending before it keep all prepared boundaries');
  }
 }
 assert.deepEqual(waltzHandFrame(lesson, 4, 'right'), [[], 6, 1, 0], 'The right hand waits throughout the new downbeat');
 assert.deepEqual(waltzHandFrame(handoff, 1, 'left'), [[[43, 'left', 5]], 3, 1, 0.5]);
 assert.deepEqual(waltzHandFrame(handoff, 1, 'right'), [[], 3, 1, 0.5]);
 assert.deepEqual([waltzHandFrame(handoff, 2, 'left'), waltzHandFrame(handoff, 2, 'right')],
  [[[], 4, 1, 0], [[[60, 'right', 1]], 4, 1, 0]],
  'The timing preparation is a full left beat followed by a solo right answer');
 const [notes, start, length, rest] = waltzHandFrame(rightNote, rightNote.steps.length - 1, 'right');
 assert.deepEqual([notes, start, length, rest], [[[67, 'right', 5]], 6, 1, 0]);
 assert.deepEqual(waltzHandFrame(lesson, 5, 'right'), [notes, 7, length, rest],
  'The prepared G4 moves to the second beat');
 assert.deepEqual(waltzHandFrame(lesson, 5, 'left'), [[], 7, length, rest],
  'The left hand releases for the second beat');
}

function assertWaltzRightThenLeftPreparation(lesson, required) {
 const [opening, leftNote, handoff] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-downbeat-01',
  'detail-p-paired-waltz-left-downbeat-01',
  'detail-p-paired-waltz-right-entry-01'
 ]);
 for (const row of [lesson, opening, leftNote, handoff]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 6);
 for (const hand of ['left', 'right']) {
  for (let i = 0; i < opening.steps.length; i++) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The upper downbeat and the preceding events retain the preparation');
  }
 }
 assert.deepEqual(waltzHandFrame(lesson, 4, 'left'), [[], 6, 1, 0],
  'The left hand has the whole first beat to prepare in silence');
 assert.deepEqual([waltzHandFrame(handoff, 1, 'right'), waltzHandFrame(handoff, 1, 'left')],
  [[[[65, 'right', 4]], 3, 1, 0.5], [[], 3, 1, 0.5]]);
 assert.deepEqual([waltzHandFrame(handoff, 2, 'right'), waltzHandFrame(handoff, 2, 'left')],
  [[[], 4, 1, 0], [[[43, 'left', 5]], 4, 1, 0]], 'The timing preparation has a full right beat and a solo left answer');
 const [notes, start, length, rest] = waltzHandFrame(leftNote, leftNote.steps.length - 1, 'left');
 assert.deepEqual([notes, start, length, rest], [[[52, 'left', 3]], 6, 1, 0]);
 assert.deepEqual(waltzHandFrame(lesson, 5, 'left'), [notes, 7, length, rest],
  'The prepared E3 moves to the second beat with the same finger');
 assert.deepEqual(waltzHandFrame(lesson, 5, 'right'), [[], 7, length, rest],
  'The right hand releases for the left answer');
}

function assertWaltzRejoinThirdPreparation(lesson, required) {
 const [opening, chord, leftLine, rightLine] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-then-left-01',
  'detail-p-paired-waltz-joined-third-01', 'course03-06', 'course04-07'
 ]);
 for (const row of [lesson, opening, chord]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'split');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
  assert.deepEqual(copy(row.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 }
 assert.equal(lesson.steps.length, 7);
 for (const hand of ['left', 'right']) {
  for (let i = 0; i < opening.steps.length; i++) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand),
    'The full lead-in keeps its prepared notes and beat boundaries');
  }
  const [notes, start, length, rest] = waltzHandFrame(chord, chord.steps.length - 1, hand);
  assert.deepEqual([start, length, rest], [5, 1, 0.5]);
  assert.deepEqual(waltzHandFrame(lesson, 6, hand), [notes, 8, 1, 0],
   'The prepared joint voicing returns on beat three without a preceding rest');
 }
 assert.deepEqual([waltzHandFrame(leftLine, 4, 'left'), waltzHandFrame(leftLine, 5, 'left')],
  [[[[52, 'left', 3]], 4, 1, 0], [[[53, 'left', 2]], 5, 1, 0]],
  'The left preparation supplies the adjacent E3–F3 with fingers 3–2');
 assert.deepEqual([waltzHandFrame(rightLine, 8, 'right'), waltzHandFrame(rightLine, 9, 'right')],
  [[[[67, 'right', 5]], 8, 1, 0], [[[65, 'right', 4]], 9, 1, 0]],
  'The right preparation supplies the G4–F4 return with fingers 5–4');
}

function assertWaltzPairToCMajorPreparation(lesson, required) {
 const [opening, cadence, triad] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-left-waltz-common-bass-01', 'detail-p-left-waltz-cadence-01', 'detail-p-triads-02'
 ]);
 for (const row of [lesson, opening, cadence, triad]) {
  assert.equal(row.contentKind, 'exercise');
  assert.equal(row.handMode, 'left');
  assert.equal(row.learning.timingPrecision, 'beat-boundary-v2');
 }
 assert.deepEqual(copy(lesson.rhythm.timeSignature), { numerator: 3, denominator: 4 });
 assert.equal(lesson.steps.length, 4);
 for (let i = 0; i < 3; i++) {
  const [notes, start, length, rest] = waltzHandFrame(opening, i + 3, 'left');
  assert.deepEqual(waltzHandFrame(lesson, i, 'left'), [notes, start - 3, i === 2 ? 0.5 : length, i === 0 ? 0 : rest],
   'The prepared pair is shortened to an eighth on beat three');
 }
 assert.deepEqual(waltzHandFrame(lesson, 2, 'left'), [[[53, 'left', 2], [57, 'left', 1]], 2, 0.5, 0.5]);
 assert.deepEqual(waltzHandFrame(cadence, 2, 'left'), [[[53, 'left', 2], [55, 'left', 1]], 2, 0.5, 0.5]);
 const [chord, start, length, rest] = waltzHandFrame(cadence, 3, 'left');
 assert.deepEqual([start, length, rest], [3, 3, 0.5], 'The cadence prepares a chord after an eighth rest');
 assert.deepEqual(waltzHandFrame(triad, triad.steps.length - 1, 'left')[0], chord,
  'The triad preparation supplies the exact left-hand closing shape');
 assert.deepEqual(waltzHandFrame(lesson, 3, 'left'), [chord, 3, 1, 0.5],
  'The new voicing starts on the downbeat after an eighth rest with the prepared fingers');
}

function assertWaltzFAfterRestPreparation(lesson, required) {
 const [bar, release, returnMotion] = required;
 assert.deepEqual(Array.from(required, row => row?.id), ['course04-07', 'detail-p-eighth-rest-offbeat-right-01', 'detail-p-hearing-03']);
 assert.equal(lesson.handMode, 'right');
 const frame = (candidate, i) => waltzHandFrame(candidate, i, 'right');
 for (let i = 0; i < 3; i++) {
  const [notes, start, duration] = frame(bar, i + 3);
  assert.equal(start, 3 + i);
  assert.equal(duration, 1);
  assert.deepEqual(frame(lesson, i), [notes, i, i === 2 ? 0.5 : 1, 0], 'Use the prepared bar with F4 shortened');
 }
 assert.equal(frame(release, 1)[3], 0.5, 'The right hand has already counted an eighth rest');
 const [from, to] = [1, 2].map(i => frame(returnMotion, i)[0]);
 assert.deepEqual(frame(lesson, 2)[0], from, 'Keep the prepared F4 with right finger four');
 assert.deepEqual(frame(lesson, 3), [to, 3, 1, 0.5], 'Return with the prepared right thumb after the rest');
 assert.equal(lesson.rhythm.steps[3].beatInMeasure, 0);
}

function assertPairedWaltzFToCAfterRestPreparation(lesson, required) {
 const [opening, left, right] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-rejoin-third-01', 'detail-p-left-waltz-pair-to-c-major-01',
  'detail-p-right-waltz-f-to-c-after-rest-01'
 ]);
 assert.equal(lesson.handMode, 'split');
 assert.equal(lesson.steps.length, 4);
 for (const [hand, solo] of [['left', left], ['right', right]]) {
  for (let i = 0; i < 3; i++) {
   const [notes, start, length, rest] = waltzHandFrame(opening, opening.steps.length - 3 + i, hand);
   assert.deepEqual([start, length, rest], [6 + i, 1, 0]);
   assert.deepEqual(waltzHandFrame(lesson, i, hand), [notes, i, i === 2 ? 0.5 : 1, 0],
    'Use the prepared closing bar with the joint voicing shortened to an eighth');
  }
  const [notes, start, length] = waltzHandFrame(solo, 2, hand);
  assert.deepEqual([start, length], [2, 0.5]);
  assert.deepEqual(waltzHandFrame(lesson, 2, hand)[0], notes, 'Keep the exact solo release shape');
  assert.deepEqual(waltzHandFrame(lesson, 3, hand), waltzHandFrame(solo, 3, hand),
   'Begin with both prepared hand shapes after the same eighth rest');
 }
 assert.equal(lesson.rhythm.steps[3].beatInMeasure, 0);
}

function assertPairedWaltzReleaseLeftPreparation(lesson, required) {
 const [opening, melody] = required;
 assert.deepEqual(Array.from(required, row => row.id), ['detail-p-paired-waltz-f-to-c-after-rest-01', 'course04-07']);
 assert.equal(lesson.handMode, 'split');
 assert.equal(lesson.steps.length, 3);
 for (const hand of ['left', 'right']) {
  const [notes, start, duration, rest] = waltzHandFrame(opening, opening.steps.length - 1, hand);
  assert.deepEqual([start, duration, rest], [3, 1, 0.5]);
  assert.deepEqual(waltzHandFrame(lesson, 0, hand), [notes, 0, 1, 0], 'Start with the prepared quarter chord');
 }
 for (const i of [1, 2]) {
  assert.deepEqual(waltzHandFrame(lesson, i, 'left'), [[], i, 1, 0], 'Keep the two silent left-hand beats');
 }
 for (let i = 0; i < 3; i++) {
  assert.deepEqual(waltzHandFrame(lesson, i, 'right'), waltzHandFrame(melody, i, 'right'),
   'Keep the exact right-hand melody and its beat boundaries');
 }
}

function assertWaltzRightMelodyToGBassPreparation(lesson, required) {
 const [opening, bass] = required;
 assert.deepEqual(Array.from(required, row => row.id), ['detail-p-paired-waltz-c-major-right-continues-01', 'detail-p-paired-waltz-right-downbeat-01']);
 assert.equal(lesson.handMode, 'split');
 assert.equal(lesson.steps.length, 4);
 for (const hand of ['left', 'right']) {
  for (let i = 0; i < 3; i++) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(opening, i, hand), 'Keep the prepared complete first bar');
  }
 }
 const [notes, start, duration, rest] = waltzHandFrame(bass, 1, 'left');
 assert.deepEqual([start, duration, rest], [3, 1, 0.5]);
 assert.deepEqual(waltzHandFrame(lesson, 3, 'left'), [notes, 3, 1, 0], 'Place the prepared G2 on the new downbeat without a gap');
 assert.deepEqual(waltzHandFrame(lesson, 3, 'right'), [[], 3, 1, 0]);
 assert.equal(lesson.rhythm.steps[3].beatInMeasure, 0);
}

function assertWaltzGMajorBassTopMiddlePreparation(lesson, required) {
 const [passing, upbeat, scale] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-left-waltz-passing-bass-01',
  'detail-p-paired-waltz-bass-upbeat-01',
  'detail-p-g-major-split-left-01'
 ]);
 assert.equal(lesson.handMode, 'left');
 assert.equal(lesson.steps.length, 3);
 assert.deepEqual([0, 1, 2, 3, 4].map(i => waltzHandFrame(scale, i, 'left')[0]),
  [[[43, 'left', 5]], [[45, 'left', 4]], [[47, 'left', 3]], [[48, 'left', 2]], [[50, 'left', 1]]],
  'The earlier scale starts in the complete G2–D3 left-hand position');
 for (const i of [0, 1]) {
  assert.deepEqual(waltzHandFrame(lesson, i, 'left'), waltzHandFrame(passing, i, 'left'),
   'Keep the two prepared quarter notes');
 }
 const [middle, start, duration, rest] = waltzHandFrame(upbeat, 2, 'left');
 assert.deepEqual([start, duration, rest], [2.5, 0.5, 0.5]);
 assert.deepEqual(middle, waltzHandFrame(passing, 3, 'left')[0]);
 assert.deepEqual(waltzHandFrame(lesson, 2, 'left'), [middle, 2, 1, 0],
  'Place the prepared B2 on beat three for a full quarter');
}

function assertWaltzRightMelodyToBrokenGMajorPreparation(lesson, required) {
 const [lead, answer] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-melody-to-g-bass-01',
  'detail-p-left-waltz-g-major-bass-top-middle-01'
 ]);
 assert.equal(lesson.handMode, 'split');
 assert.equal(lesson.steps.length, 6);
 for (const i of [0, 1, 2, 3]) {
  for (const hand of ['left', 'right']) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(lead, i, hand),
    'Keep the complete first bar and prepared attack at the barline');
  }
 }
 for (const i of [0, 1, 2]) {
  const [notes, start, duration, rest] = waltzHandFrame(answer, i, 'left');
  assert.deepEqual(waltzHandFrame(lesson, i + 3, 'left'), [notes, start + 3, duration, rest],
   'Use the complete prepared left answer at the new downbeat');
  assert.deepEqual(waltzHandFrame(lesson, i + 3, 'right'), [[], start + 3, duration, rest]);
 }
}

function assertWaltzTwoCAfterFullBPreparation(lesson, required) {
 const [lead, arrival] = required;
 assert.deepEqual(Array.from(required, row => row.id), [
  'detail-p-paired-waltz-right-melody-to-broken-g-major-01',
  'detail-p-paired-waltz-bass-upbeat-01'
 ]);
 assert.equal(lesson.handMode, 'split');
 assert.equal(lesson.steps.length, 7);
 for (const hand of ['left', 'right']) {
  for (const i of [0, 1, 2, 3, 4, 5]) {
   assert.deepEqual(waltzHandFrame(lesson, i, hand), waltzHandFrame(lead, i, hand),
    'Keep both initial bars, including the full B2 quarter and right-hand rest');
  }
  const [notes, start, duration, rest] = waltzHandFrame(arrival, 3, hand);
  assert.deepEqual([start, duration, rest], [3, 1, 0]);
  assert.deepEqual(waltzHandFrame(lesson, 6, hand), [notes, 6, 1, 0],
   'The prepared two-C return sounds together on the new downbeat');
 }
 assert.deepEqual(waltzHandFrame(arrival, 2, 'left'), [[[47, 'left', 3]], 2.5, 0.5, 0.5]);
 assert.deepEqual(waltzHandFrame(lesson, 5, 'left'), [[[47, 'left', 3]], 5, 1, 0]);
}

function assertPreparedHandEvidence(lesson,preparation,lessons){
 if (lesson.learning.branch === 'left-waltz-g-major-bass-top-middle') {
  assertWaltzGMajorBassTopMiddlePreparation(lesson, lesson.learning.requires.map(id => lessons.find(candidate => candidate.id === id)));
  return;
 }
 if (lesson.learning.branch === 'right-waltz-f-to-c-after-rest') {
  assertWaltzFAfterRestPreparation(lesson, lesson.learning.requires.map(id => lessons.find(candidate => candidate.id === id)));
  return;
 }
 if(lesson.handMode!=='split'){
  assert.ok(['left','right'].includes(lesson.handMode));assert.equal(preparation.handMode,lesson.handMode,'Optional motor preparation must use the same hand');
  if (lesson.learning.branch === 'left-waltz-pair-to-c-major') {
   const required = lesson.learning.requires.map(id => lessons.find(candidate => candidate.id === id));
   assertWaltzPairToCMajorPreparation(lesson, required);
   return;
  }
  if (lesson.themeId === 'detail-p-left-waltz' && preparation.themeId === lesson.themeId) {
   if (lesson.learning.branch === 'left-waltz-approach-chord') {
    assertWaltzApproachChordPreparation(lesson, preparation);
    return;
   }
   const earlier = explicitWaltzBars(preparation);
   if (lesson.learning.branch === 'left-waltz-cadence') {
    assertWaltzCadencePreparation(lesson, earlier, lessons);
    return;
   }
   assert.ok(explicitWaltzBars(lesson).some(bar => earlier.includes(bar)),
    'At least one complete waltz bar must match the earlier pitches, fingers and durations');
   return;
  }
  explicitPreparationFrames(lesson,lesson.handMode);explicitPreparationFrames(preparation,preparation.handMode);return;
 }
 assert.equal(lesson.learning.coverageDomain,'coordination','Only explicitly declared paired coordination can combine prepared hands');
 const required=lesson.learning.requires.map(id=>{const l=lessons.find(x=>x.id===id);assert.ok(l,'Every declared preparation must exist');return l;});
 if (lesson.learning.branch === 'paired-waltz-two-c-after-full-b') {
  assertWaltzTwoCAfterFullBPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-right-melody-to-broken-g-major') {
  assertWaltzRightMelodyToBrokenGMajorPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-right-melody-to-g-bass') {
  assertWaltzRightMelodyToGBassPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-c-major-right-continues') {
  assertPairedWaltzReleaseLeftPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-f-to-c-after-rest') {
  assertPairedWaltzFToCAfterRestPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-dyad-entry') {
  assertWaltzDyadEntryPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-common-bass') {
  assertWaltzCommonBassPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-root-fifth') {
  assertWaltzRootFifthPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-pickup-dyad') {
  assertWaltzPickupDyadPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-shared-cadence') {
  assertWaltzSharedCadencePreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-chord-to-bass') {
  assertWaltzChordToBassPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-right-after-bass') {
  assertWaltzRightAfterBassPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-shared-return') {
  assertWaltzSharedReturnPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-double-reply') {
  assertWaltzDoubleReplyPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-right-entry') {
  assertWaltzRightEntryPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-joined-third') {
  assertWaltzJoinedThirdPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-bass-melody-third') {
  assertWaltzBassMelodyThirdPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-right-downbeat') {
  assertWaltzRightDownbeatPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-left-downbeat') {
  assertWaltzLeftDownbeatPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-left-then-right') {
  assertWaltzLeftThenRightPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-right-then-left') {
  assertWaltzRightThenLeftPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-rejoin-third') {
  assertWaltzRejoinThirdPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-altered-voicing') {
  const [returnLesson, newVoicing] = required;
  assert.deepEqual(Array.from(required, row => row.id), [
   'detail-p-paired-waltz-shared-return-01',
   'detail-p-paired-waltz-common-bass-01'
  ]);
  assert.equal(lesson.handMode, 'split');
  assert.deepEqual(copy(lesson.steps.slice(0,3)), copy(returnLesson.steps.slice(0,3)));
  const actual = lesson.steps.at(-1);
  const prepared = newVoicing.steps[4];
  assert.deepEqual(copy([actual.type, actual.keys, actual.raw]), copy([prepared.type, prepared.keys, prepared.raw]));
  assert.deepEqual(copy(lesson.fingeringSpec.steps.at(-1)), copy(newVoicing.fingeringSpec.steps[4]));
  assert.equal(lesson.rhythm.steps.at(-1).restBeforeBeats, 1);
  return;
 }
 for (const candidate of required) assert.equal(candidate.contentKind, 'exercise');
 if (lesson.learning.branch === 'paired-waltz-upbeat') {
  assertWaltzUpbeatPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-bass-upbeat') {
  assertWaltzBassUpbeatPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-barline-handoff') {
  assertWaltzBarlineHandoffPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-bass-handoff') {
  assertWaltzBassHandoffPreparation(lesson, required);
  return;
 }
 if (lesson.learning.branch === 'paired-waltz-delayed-melody') {
  assertWaltzDelayedMelodyPreparation(lesson, required);
  return;
 }
 if (lesson.steps.some(step => app.stepMidiList(step).length === 1)) {
  assertMixedWaltzPreparation(lesson, required);
  return;
 }
 const target=explicitPreparationFrames(lesson,'split');explicitPreparationFrames(preparation,preparation.handMode);
 const hands = ['left', 'right'];
 const paired = required.filter(l => l.handMode === 'split').map(l => explicitPreparationFrames(l, 'split'));
 assert.ok(paired.length > 0, 'A prior explicit paired coordination is also required');
 if (paired.length === required.length) {
  assert.ok(paired.length >= 2, 'A paired integration requires at least two earlier exercises');
  const transitions = target.slice(1).map((frame, i) => [target[i], frame]);
  assert.ok(transitions.every(transition => paired.some(frames => containsPreparedFrames(frames, transition, hands))),
   'Every adjacent pair must match both hands together in a declared earlier exercise');
  assert.ok(paired.every(frames => transitions.some(transition => containsPreparedFrames(frames, transition, hands))),
   'Each declared paired exercise must prepare a transition');
  return;
 }
 const startsOnPreparedPair = target.length > 1 &&
  paired.some(frames => containsPreparedFrames(frames.slice(-1), target.slice(0, 1), hands));
 for (const hand of hands) {
  const candidates = required.filter(l => l.handMode === hand);
  assert.ok(candidates.length > 0, 'Both separate hands must be prepared');
  const spans = candidates.map(l => explicitPreparationFrames(l, hand));
  if (spans.some(frames => containsPreparedFrames(frames, target, [hand]))) continue;
  assert.ok(startsOnPreparedPair && spans.some(frames => containsPreparedFrames(frames, target.slice(1), [hand])),
   'Exact own-hand pitches and fingers must already be prepared after the shared pair');
  assert.ok(hasEarlierHandLine(required, lessons, hand, target), 'The whole separate-hand phrase must already be prepared, including the join');
 }
}
function assertPreparationEdge(x){
  const {instrument,lesson,preparation,entry,preparationEntry,index,preparationIndex,historicalIds,canonicalRow,plan,lessons}=x;
  assert.ok(preparationIndex>=0&&preparationIndex<index,lesson.id+' needs '+preparation?.id);
  if(preparationEntry.branch==='common'||preparationEntry.branch===entry.branch)return;
  assert.equal(instrument,'piano','Guitar branch isolation remains unchanged');
  assert.ok(!historicalIds.has(lesson.id),lesson.id+' historical branch isolation remains unchanged');
  assert.equal(entry.stage,'p7');assert.equal(preparationEntry.stage,'p7');assert.equal(C.stages.p7.optional,true);
  assert.equal(lesson.contentKind,'exercise');assert.equal(preparation.contentKind,'exercise');
  assert.equal(canonicalRow.id,lesson.id,'Canonical identity must match the prepared exercise');
  assertPreparedHandEvidence(lesson,preparation,lessons);
  assert.deepEqual(copy(canonicalRow.requires),copy(lesson.learning.requires),'Canonical prerequisites must be explicitly declared');
  assert.ok(lesson.learning.requires.includes(preparation.id));
  const next=C.next(plan,'piano',lessons,lesson.id);
  if(next)assert.equal(plan.piano.find(e=>e.id===next.id).branch,entry.branch,'Next remains in its own navigation branch');
}
test('all learning lessons have a goal, preparation method, self-checks and primary references',()=>{
  const p=Catalog.available('piano','learning',app.lessons,app.themes),g=Catalog.available('guitar','learning',guitar.lessons,guitar.topics);assert.equal(p.length,learningCount);assert.equal(g.length,456);
  for(const l of [...p,...g]){assert.ok(l.learning?.goal,l.id);assert.ok(l.learning.practiceSteps.length>=3,l.id);assert.ok(l.learning.practiceSteps.every(step=>typeof step==='string'&&step.trim().length>0),l.id);assert.ok(l.learning.selfCheck.length>=3,l.id);assert.ok(l.learning.references.every(url=>url.startsWith('https://')),l.id);}
});
test('extension lessons are short focused exercises with explicit timing; pieces are not expanded',()=>{
  assert.equal(D.piano.length,56);assert.equal(D.guitar.length,36);
  const fresh=[...app.lessons,...guitar.lessons].filter(l=>l.id.startsWith('detail-'));assert.equal(fresh.length,D.piano.length+P.piano.length+D.guitar.length);
  for(const l of fresh){assert.equal(l.contentKind,'exercise');assert.ok(l.learning.requires.length);assert.ok((l.steps||l.notes).length<=24);}
  assert.equal(Catalog.available('piano','pieces',app.lessons,app.themes).length,148);assert.equal(Catalog.available('guitar','pieces',guitar.lessons,guitar.topics).length,257);
});
test('preparations precede lessons; historical branches stay independent and explicit same-hand optional prerequisites preserve scoped Next',()=>{
  const context={};vm.runInNewContext(fs.readFileSync(path.resolve(__dirname,'../curriculum-plan.js'),'utf8'),context);const plan=context.MUSIC_CURRICULUM_PLAN;
  const canonical=require('../service/course-registry.json');
  for(const [instrument,ls] of [['piano',app.lessons],['guitar',guitar.lessons]])for(const l of ls.filter(l=>l.learning?.after)){
    const entries=plan[instrument],i=entries.findIndex(e=>e.id===l.id);for(const id of l.learning.requires){const j=entries.findIndex(e=>e.id===id);assertPreparationEdge({instrument,lesson:l,preparation:ls.find(p=>p.id===id),entry:entries[i],preparationEntry:entries[j],index:i,preparationIndex:j,historicalIds:protectedPrerequisiteIds,canonicalRow:canonical.lessons.find(row=>row.id===l.id),plan,lessons:ls});}
  }
});

test('the third-bar reply retains the prepared right finger after the silent downbeat', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-left-then-right-01');
 assert.ok(lesson);
 const [opening, rightNote, handoff] = lesson.learning.requires.map(get);
 assertWaltzLeftThenRightPreparation(lesson, [opening, rightNote, handoff]);
 const early = copy(lesson);
 early.rhythm.steps[5].startBeat = 6;
 assert.throws(() => assertWaltzLeftThenRightPreparation(early, [opening, rightNote, handoff]), /moves to the second beat/);
 const changedFinger = copy(lesson);
 changedFinger.fingeringSpec.steps[5][0].num = 4;
 assert.throws(() => assertWaltzLeftThenRightPreparation(changedFinger, [opening, rightNote, handoff]), /moves to the second beat/);
 const rest = copy(handoff);
 rest.rhythm.steps[2].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzLeftThenRightPreparation(lesson, [opening, rightNote, rest]), /followed by a solo right answer/);
});

test('the prepared left reply keeps its middle finger and enters on beat two after G4', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-right-then-left-01');
 assert.ok(lesson);
 const [opening, leftNote, handoff] = lesson.learning.requires.map(get);
 assertWaltzRightThenLeftPreparation(lesson, [opening, leftNote, handoff]);
 const early = copy(lesson);
 early.rhythm.steps[5].startBeat = 6;
 assert.throws(() => assertWaltzRightThenLeftPreparation(early, [opening, leftNote, handoff]), /moves to the second beat/);
 const changedFinger = copy(lesson);
 changedFinger.fingeringSpec.steps[5][0].num = 4;
 assert.throws(() => assertWaltzRightThenLeftPreparation(changedFinger, [opening, leftNote, handoff]), /same finger/);
 const delayedPreparation = copy(handoff);
 delayedPreparation.rhythm.steps[2].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzRightThenLeftPreparation(lesson, [opening, leftNote, delayedPreparation]), /solo left answer/);
});

test('the rejoined chord preserves the prepared fingers, full pulse and adjacent left step', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-rejoin-third-01');
 assert.ok(lesson);
 const [opening, chord, leftLine, rightLine] = lesson.learning.requires.map(get);
 assertWaltzRejoinThirdPreparation(lesson, [opening, chord, leftLine, rightLine]);
 const split = copy(lesson);
 split.rhythm.steps[6].startBeat = 8.5;
 assert.throws(() => assertWaltzRejoinThirdPreparation(split, [opening, chord, leftLine, rightLine]), /returns on beat three/);
 const differentVoicing = copy(lesson);
 differentVoicing.fingeringSpec.steps[6][1].num = 2;
 assert.throws(() => assertWaltzRejoinThirdPreparation(differentVoicing, [opening, chord, leftLine, rightLine]), /prepared joint voicing/);
 const wrongPreparation = copy(leftLine);
 wrongPreparation.fingeringSpec.steps[5][0].num = 1;
 assert.throws(() => assertWaltzRejoinThirdPreparation(lesson, [opening, chord, wrongPreparation, rightLine]), /fingers 3–2/);
});

test('the prepared whole right-hand finish transfers directly to a lower left bass', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-right-melody-to-g-bass-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertWaltzRightMelodyToGBassPreparation(lesson, required);
 const shortenedE = copy(lesson);
 shortenedE.rhythm.steps[2].durationBeats = 0.5;
 assert.throws(() => assertWaltzRightMelodyToGBassPreparation(shortenedE, required), /complete first bar/);
 const extraRest = copy(lesson);
 extraRest.rhythm.steps[3].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzRightMelodyToGBassPreparation(extraRest, required), /G2 on the new downbeat/);
 const wrongBassFinger = copy(lesson);
 wrongBassFinger.fingeringSpec.steps[3][0].num = 4;
 assert.throws(() => assertWaltzRightMelodyToGBassPreparation(wrongBassFinger, required), /G2 on the new downbeat/);
});

test('the transfer across black-key groups keeps their prepared contacts at a new timed boundary', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-right-black-groups-pentatonic-shift-01');
 assert.ok(lesson);
 const [lower, upper] = lesson.learning.requires.map(get);
 const contacts = (row, limit) => copy(row.steps.slice(0, limit).map((step, i) => [
  app.stepMidiList(step), row.fingeringSpec.steps[i]
 ]));
 assert.deepEqual(contacts(lesson, 5), [...contacts(lower, 2), ...contacts(upper, 3)]);
 assert.deepEqual(copy(lesson.rhythm.steps.map(step => [
  step.sourceStartMs, step.sourceDurationMs, step.restBeforeBeats
 ])), [[0, 1250, 0], [1250, 625, 0], [2500, 1250, 0.5], [3750, 1250, 0], [5000, 1250, 0]]);
});

test('the two-C return follows a full left quarter with both prepared fingerings', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-two-c-after-full-b-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertWaltzTwoCAfterFullBPreparation(lesson, required);
 const shortened = copy(lesson);
 shortened.rhythm.steps[5].durationBeats = 0.5;
 assert.throws(() => assertWaltzTwoCAfterFullBPreparation(shortened, required), /full B2 quarter/);
 const shifted = copy(lesson);
 shifted.rhythm.steps[6].startBeat = 6.5;
 assert.throws(() => assertWaltzTwoCAfterFullBPreparation(shifted, required), /two-C return/);
 const altered = copy(lesson);
 altered.fingeringSpec.steps[6][1].num = 2;
 assert.throws(() => assertWaltzTwoCAfterFullBPreparation(altered, required), /two-C return/);
});

test('the waltz answer lands on the same bass and continues through the complete left bar', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-right-melody-to-broken-g-major-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertWaltzRightMelodyToBrokenGMajorPreparation(lesson, required);
 const heldE = copy(lesson);
 heldE.rhythm.steps[2].durationBeats = 1.5;
 assert.throws(() => assertWaltzRightMelodyToBrokenGMajorPreparation(heldE, required), /attack at the barline/);
 const gapAfterBass = copy(lesson);
 gapAfterBass.rhythm.steps[4].startBeat = 4.5;
 gapAfterBass.rhythm.steps[4].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzRightMelodyToBrokenGMajorPreparation(gapAfterBass, required), /prepared left answer/);
 const changedFinger = copy(lesson);
 changedFinger.fingeringSpec.steps[4][0].num = 2;
 assert.throws(() => assertWaltzRightMelodyToBrokenGMajorPreparation(changedFinger, required), /prepared left answer/);
});

test('a split-hand upbeat prepares the pitches but the new left bar puts B2 on beat three', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-left-waltz-g-major-bass-top-middle-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertWaltzGMajorBassTopMiddlePreparation(lesson, required);
 const late = copy(lesson);
 late.rhythm.steps[2].startBeat = 2.5;
 late.rhythm.steps[2].durationBeats = 0.5;
 late.rhythm.steps[2].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzGMajorBassTopMiddlePreparation(late, required), /B2 on beat three/);
 const changedFinger = copy(lesson);
 changedFinger.fingeringSpec.steps[2][0].num = 2;
 assert.throws(() => assertWaltzGMajorBassTopMiddlePreparation(changedFinger, required), /B2 on beat three/);
 const shortenedD = copy(lesson);
 shortenedD.rhythm.steps[1].durationBeats = 0.5;
 assert.throws(() => assertWaltzGMajorBassTopMiddlePreparation(shortenedD, required), /two prepared quarter notes/);
});

test('a prepared shared downbeat releases before the right hand finishes the waltz bar', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-c-major-right-continues-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertPairedWaltzReleaseLeftPreparation(lesson, required);
 const held = copy(lesson);
 held.rhythm.steps[0].durationBeats = 1.5;
 assert.throws(() => assertPairedWaltzReleaseLeftPreparation(held, required), /prepared quarter chord/);
 const extraLeft = copy(lesson);
 extraLeft.fingeringSpec.steps[1][0].hand = 'left';
 assert.throws(() => assertPairedWaltzReleaseLeftPreparation(extraLeft, required), /silent left-hand beats/);
 const wrongFinger = copy(lesson);
 wrongFinger.fingeringSpec.steps[2][0].num = 2;
 assert.throws(() => assertPairedWaltzReleaseLeftPreparation(wrongFinger, required), /exact right-hand melody/);
});

test('a paired waltz joins both prepared shapes only after the shared eighth rest', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-f-to-c-after-rest-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertPairedWaltzFToCAfterRestPreparation(lesson, required);
 const held = copy(lesson);
 held.rhythm.steps[2].durationBeats = 1;
 assert.throws(() => assertPairedWaltzFToCAfterRestPreparation(held, required), /shortened to an eighth/);
 const noRest = copy(lesson);
 noRest.rhythm.steps[3].restBeforeBeats = 0;
 assert.throws(() => assertPairedWaltzFToCAfterRestPreparation(noRest, required), /after the same eighth rest/);
 const wrongThumb = copy(lesson);
 wrongThumb.fingeringSpec.steps[3][2].num = 2;
 assert.throws(() => assertPairedWaltzFToCAfterRestPreparation(wrongThumb, required), /both prepared hand shapes/);
});

test('the right-hand waltz draws on the actual middle bar, a counted rest and the prepared return to C4', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-right-waltz-f-to-c-after-rest-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertWaltzFAfterRestPreparation(lesson, required);
 const heldF = copy(lesson);
 heldF.rhythm.steps[2].durationBeats = 1;
 assert.throws(() => assertWaltzFAfterRestPreparation(heldF, required), /F4 shortened/);
 const noRest = copy(lesson);
 noRest.rhythm.steps[3].restBeforeBeats = 0;
 assert.throws(() => assertWaltzFAfterRestPreparation(noRest, required), /thumb after the rest/);
 const wrongHand = copy(required[0]);
 wrongHand.fingeringSpec.steps[5][0].hand = 'left';
 assert.throws(() => assertWaltzFAfterRestPreparation(lesson, [wrongHand, ...required.slice(1)]), /prepared bar/);
});

test('the eighth rest separates the left pair and the prepared C major with a moved thumb', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-left-waltz-pair-to-c-major-01');
 assert.ok(lesson);
 const required = lesson.learning.requires.map(get);
 assertWaltzPairToCMajorPreparation(lesson, required);
 const heldPair = copy(lesson);
 heldPair.rhythm.steps[2].durationBeats = 1;
 assert.throws(() => assertWaltzPairToCMajorPreparation(heldPair, required), /shortened to an eighth/);
 const missingRest = copy(lesson);
 missingRest.rhythm.steps[3].restBeforeBeats = 0;
 assert.throws(() => assertWaltzPairToCMajorPreparation(missingRest, required), /downbeat after an eighth rest/);
 const changedFinger = copy(lesson);
 changedFinger.fingeringSpec.steps[3][2].num = 4;
 assert.throws(() => assertWaltzPairToCMajorPreparation(changedFinger, required), /prepared fingers/);
});

test('the new left downbeat preserves the prepared two-to-three move and stops the upper voice', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-left-downbeat-01');
 assert.ok(lesson);
 const [opening, release, leftLine] = lesson.learning.requires.map(get);
 assertWaltzLeftDownbeatPreparation(lesson, [opening, release, leftLine]);
 const delayed = copy(lesson);
 delayed.rhythm.steps[4].startBeat = 6.5;
 assert.throws(() => assertWaltzLeftDownbeatPreparation(delayed, [opening, release, leftLine]), /immediately at the next downbeat/);
 const wrongFinger = copy(leftLine);
 wrongFinger.fingeringSpec.steps[11][0].num = 4;
 assert.throws(() => assertWaltzLeftDownbeatPreparation(lesson, [opening, release, wrongFinger]), /consecutive F3 and E3/);
 const earlyRelease = copy(release);
 earlyRelease.rhythm.steps[2].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzLeftDownbeatPreparation(lesson, [opening, earlyRelease, leftLine]), /releases at the next solo left/);
 const wrongKind = { ...leftLine, contentKind: 'piece' };
 assert.throws(() => assertWaltzLeftDownbeatPreparation(lesson, [opening, release, wrongKind]), /classified as learning/);
});

test('the barline continuation preserves the prepared right finger and the release of accompaniment', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-right-downbeat-01');
 assert.ok(lesson);
 const [opening, release, melody] = lesson.learning.requires.map(get);
 assertWaltzRightDownbeatPreparation(lesson, [opening, release, melody]);
 const lateG = copy(lesson);
 lateG.rhythm.steps[4].startBeat = 6.5;
 assert.throws(() => assertWaltzRightDownbeatPreparation(lateG, [opening, release, melody]), /immediately at the next downbeat/);
 const shiftedRelease = copy(release);
 shiftedRelease.rhythm.steps[2].restBeforeBeats = 0.5;
 assert.throws(() => assertWaltzRightDownbeatPreparation(lesson, [opening, shiftedRelease, melody]), /releases at the entrance/);
 const wrongFinger = copy(melody);
 wrongFinger.fingeringSpec.steps[8][0].num = 3;
 assert.throws(() => assertWaltzRightDownbeatPreparation(lesson, [opening, release, wrongFinger]), /consecutive F4 and G4/);
 const wrongKind = { ...melody, contentKind: 'piece' };
 assert.throws(() => assertWaltzRightDownbeatPreparation(lesson, [opening, release, wrongKind]), /classified as learning/);
});

test('the short thumb reply uses the prepared opening and preserves the silent half beat', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-bass-melody-third-01');
 assert.ok(lesson);
 const [opening, shortReply, voicing] = lesson.learning.requires.map(get);
 assertWaltzBassMelodyThirdPreparation(lesson, [opening, shortReply, voicing]);
 const heldC = copy(lesson);
 heldC.rhythm.steps[2].durationBeats = 1;
 assert.throws(() => assertWaltzBassMelodyThirdPreparation(heldC, [opening, shortReply, voicing]), /short C keeps/);
 const filledRest = copy(shortReply);
 filledRest.rhythm.steps.at(-1).restBeforeBeats = 0;
 assert.throws(() => assertWaltzBassMelodyThirdPreparation(lesson, [opening, filledRest, voicing]), /right eighth followed by a real rest/);
 const wrongFinger = copy(voicing);
 wrongFinger.fingeringSpec.steps.at(-1).find(finger => finger.hand === 'right').num = 5;
 assert.throws(() => assertWaltzBassMelodyThirdPreparation(lesson, [opening, shortReply, wrongFinger]), /prepared voicing/);
});

test('the waltz arrival on beat three depends on a real rest and the prepared fingers', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-joined-third-01');
 assert.ok(lesson);
 const [opening, relocation, voicing] = lesson.learning.requires.map(get);
 assertWaltzJoinedThirdPreparation(lesson, [opening, relocation, voicing]);
 const noRest = copy(relocation);
 noRest.rhythm.steps[2].restBeforeBeats = 0;
 assert.throws(() => assertWaltzJoinedThirdPreparation(lesson, [opening, noRest, voicing]), /real half-beat rest/);
 const changedFinger = copy(voicing);
 changedFinger.fingeringSpec.steps.at(-1).find(finger => finger.hand === 'left').num = 3;
 assert.throws(() => assertWaltzJoinedThirdPreparation(lesson, [opening, relocation, changedFinger]), /prepared voicing/);
 const heldBass = copy(lesson);
 heldBass.rhythm.steps[2].durationBeats = 1;
 assert.throws(() => assertWaltzJoinedThirdPreparation(heldBass, [opening, relocation, voicing]), /ends after one eighth/);
});

test('the new waltz downbeat preserves the silent bass wait and both prepared fingers', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-right-entry-01');
 assert.ok(lesson);
 const [opening, melody] = lesson.learning.requires.map(get);
 assertWaltzRightEntryPreparation(lesson, [opening, melody]);
 const earlyBass = copy(lesson);
 earlyBass.rhythm.steps[2].startBeat = 3;
 assert.throws(() => assertWaltzRightEntryPreparation(earlyBass, [opening, melody]), /bass enters on beat two/);
 const noRest = copy(lesson);
 noRest.rhythm.steps[1].restBeforeBeats = 0;
 assert.throws(() => assertWaltzRightEntryPreparation(noRest, [opening, melody]), /after the eighth rest/);
 const changedFinger = copy(melody);
 changedFinger.fingeringSpec.steps.at(-1).find(finger => finger.hand === 'right').num = 5;
 assert.throws(() => assertWaltzRightEntryPreparation(lesson, [opening, changedFinger]), /prepared upper note/);
});

test('the short waltz reply needs the prepared fingers, silent eighth and identical joint voicing', () => {
 const get = id => app.lessons.find(row => row.id === id);
 const lesson = get('detail-p-paired-waltz-double-reply-01');
 assert.ok(lesson);
 const [voicing, reply] = lesson.learning.requires.map(get);
 assertWaltzDoubleReplyPreparation(lesson, [voicing, reply]);
 const wrongFinger = copy(reply);
 wrongFinger.fingeringSpec.steps[1].find(finger => finger.hand === 'right').num = 3;
 assert.throws(() => assertWaltzDoubleReplyPreparation(lesson, [voicing, wrongFinger]), /prepared right fingers/);
 const filledRest = copy(lesson);
 filledRest.rhythm.steps[3].durationBeats = 1;
 filledRest.rhythm.steps[4].restBeforeBeats = 0;
 assert.throws(() => assertWaltzDoubleReplyPreparation(filledRest, [voicing, reply]), /after an eighth rest/);
 const changedVoicing = copy(lesson);
 changedVoicing.fingeringSpec.steps[4][2].num = 5;
 assert.throws(() => assertWaltzDoubleReplyPreparation(changedVoicing, [voicing, reply]), /keep the prepared voicing/);
});

test('the waltz after a shared chord needs the prepared release and a lone downbeat bass', () => {
 const lesson = app.lessons.find(row => row.id === 'detail-p-paired-waltz-chord-to-bass-01');
 const required = lesson.learning.requires.map(id => app.lessons.find(row => row.id === id));
 assertWaltzChordToBassPreparation(lesson, required);
 const heldChord = copy(lesson);
 heldChord.rhythm.steps[0].durationBeats = 3;
 assert.throws(() => assertWaltzChordToBassPreparation(heldChord, required), /release together/);
 const noSilence = copy(lesson);
 noSilence.rhythm.steps[1].restBeforeBeats = 0;
 assert.throws(() => assertWaltzChordToBassPreparation(noSilence, required), /half a beat of silence/);
 const wrongBass = copy(lesson);
 wrongBass.fingeringSpec.steps[1][0].num = 4;
 assert.throws(() => assertWaltzChordToBassPreparation(wrongBass, required), /prepared bass/);
 const rightReturns = copy(lesson);
 rightReturns.fingeringSpec.steps[1].push({ hand: 'right', num: 1 });
 rightReturns.steps[1].keys.push(rightReturns.steps[0].keys.at(-1));
 assert.throws(() => assertWaltzChordToBassPreparation(rightReturns, required), /right hand must stay released/);
});

test('mixed waltz attacks require each prepared hand in its exact rhythm', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const lesson = get('detail-p-paired-waltz-eighth-bass-shift-01');
 assert.ok(lesson, 'Missing the split waltz under test');
 const [left, paired] = lesson.learning.requires.map(get);
 assertPreparedHandEvidence(lesson, left, app.lessons);
 assertPreparedHandEvidence(lesson, paired, app.lessons);
 const replace = altered => app.lessons.map(candidate => candidate.id === altered.id ? altered : candidate);
 const lateLeft = copy(left);
 lateLeft.rhythm.steps[1].durationBeats = 0.75;
 assert.throws(() => assertPreparedHandEvidence(lesson, lateLeft, replace(lateLeft)));
 const wrongLanding = copy(left);
 wrongLanding.fingeringSpec.steps[2][0].num = 4;
 assert.throws(() => assertPreparedHandEvidence(lesson, wrongLanding, replace(wrongLanding)));
 const lateRight = copy(paired);
 lateRight.rhythm.steps[2].startBeat = 1.75;
 lateRight.rhythm.steps[2].durationBeats = 0.25;
 assert.throws(() => assertPreparedHandEvidence(lesson, lateRight, replace(lateRight)));
 const doubled = copy(lesson);
 doubled.fingeringSpec.steps[3][1].hand = 'left';
 assert.throws(() => assertPreparedHandEvidence(doubled, left, app.lessons));
 assert.throws(() => assertPreparedHandEvidence({
  ...lesson, learning: { ...lesson.learning, requires: [left.id] }
 }, left, app.lessons));
});

test('prepared waltz pickup requires the original handoff and a complete pulse after the barline', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const lesson = get('detail-p-paired-waltz-upbeat-01');
 assert.ok(lesson, 'Missing the prepared waltz upbeat');
 const [handoff, pulse] = lesson.learning.requires.map(get);
 assertWaltzUpbeatPreparation(lesson, [handoff, pulse]);
 const displaced = copy(handoff);
 displaced.rhythm.steps[2].durationBeats = 0.25;
 displaced.rhythm.steps[3].restBeforeBeats = 0.25;
 assert.throws(() => assertWaltzUpbeatPreparation(lesson, [displaced, pulse]), /isolated attack/);
 const wrongPulse = copy(pulse);
 wrongPulse.fingeringSpec.steps[2][1].num = 2;
 assert.throws(() => assertWaltzUpbeatPreparation(lesson, [handoff, wrongPulse]));
});

test('bass upbeat retains the prepared left notes and matches the prepared pair', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const exercise = get('detail-p-paired-waltz-bass-upbeat-01');
 assert.ok(exercise, 'Missing the prepared bass upbeat');
 const [bass, pair] = exercise.learning.requires.map(get);
 assertWaltzBassUpbeatPreparation(exercise, [bass, pair]);
 const late = copy(bass);
 late.rhythm.steps[2].durationBeats = 0.625;
 late.rhythm.steps[3].startBeat = 2.625;
 late.rhythm.steps[3].durationBeats = 0.375;
 assert.throws(() => assertWaltzBassUpbeatPreparation(exercise, [late, pair]), /bass onset/);
 const changed = copy(pair);
 changed.fingeringSpec.steps[1][0].num = 5;
 assert.throws(() => assertWaltzBassUpbeatPreparation(exercise, [bass, changed]), /prepared pair/);
});

test('waltz barline handoff retains the prepared pair and both eighths', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const exercise = get('detail-p-paired-waltz-barline-handoff-01');
 assert.ok(exercise, 'Missing the barline handoff lesson');
 const [upbeat, handoff] = exercise.learning.requires.map(get);
 assertWaltzBarlineHandoffPreparation(exercise, [upbeat, handoff]);
 const wrongLeft = copy(handoff);
 wrongLeft.fingeringSpec.steps[1][0].num = 4;
 assert.throws(() => assertWaltzBarlineHandoffPreparation(exercise, [upbeat, wrongLeft]), /barline attacks/);
 const rightHolds = copy(handoff);
 rightHolds.rhythm.steps[2].durationBeats = 0.625;
 rightHolds.rhythm.steps[3].startBeat = 2.125;
 rightHolds.rhythm.steps[3].durationBeats = 0.875;
 assert.throws(() => assertWaltzBarlineHandoffPreparation(exercise, [upbeat, rightHolds]), /barline attacks/);
});

test('bass handoff retains the bass approach and moves the prepared right eighth earlier', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const exercise = get('detail-p-paired-waltz-bass-handoff-01');
 assert.ok(exercise, 'Missing the bass handoff lesson');
 const [bass, handoff] = exercise.learning.requires.map(get);
 assertWaltzBassHandoffPreparation(exercise, [bass, handoff]);
 const wrongBassDigit = copy(bass);
 wrongBassDigit.fingeringSpec.steps[2][0].num = 4;
 assert.throws(() => assertWaltzBassHandoffPreparation(exercise, [wrongBassDigit, handoff]), /retain the bass/);
 const wrongRight = copy(handoff);
 wrongRight.rhythm.steps[3].durationBeats = 0.25;
 wrongRight.rhythm.steps[4].restBeforeBeats = 0.25;
 assert.throws(() => assertWaltzBassHandoffPreparation(exercise, [bass, wrongRight]), /right eighth/);
});

test('delayed melody retains the prepared left approach and shifts the right attack by one beat', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const exercise = get('detail-p-paired-waltz-delayed-melody-01');
 assert.ok(exercise, 'Missing the delayed melody lesson');
 const [bass, rest] = exercise.learning.requires.map(get);
 assertWaltzDelayedMelodyPreparation(exercise, [bass, rest]);
 const wrongBass = copy(bass);
 wrongBass.fingeringSpec.steps[3][0].num = 4;
 assert.throws(() => assertWaltzDelayedMelodyPreparation(exercise, [wrongBass, rest]), /prepared approach/);
 const wrongRight = copy(bass);
 wrongRight.fingeringSpec.steps[3][1].num = 2;
 assert.throws(() => assertWaltzDelayedMelodyPreparation(exercise, [wrongRight, rest]), /one beat later/);
});

test('waltz dyad entry retains a prepared left bar and the right eighth', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const exercise = get('detail-p-paired-waltz-dyad-entry-01');
 assert.ok(exercise, 'Missing the waltz dyad entry lesson');
 const [bass, delayed, right] = exercise.learning.requires.map(get);
 assertWaltzDyadEntryPreparation(exercise, [bass, delayed, right]);
 const changedBass = copy(bass);
 changedBass.fingeringSpec.steps[1][0].num = 4;
 assert.throws(() => assertWaltzDyadEntryPreparation(exercise, [changedBass, delayed, right]), /left waltz bar/);
 const changedRight = copy(right);
 changedRight.fingeringSpec.steps[0][0].num = 2;
 assert.throws(() => assertWaltzDyadEntryPreparation(exercise, [bass, delayed, changedRight]), /right eighth/);
 const piece = { ...copy(right), contentKind: 'piece' };
 assert.throws(() => assertWaltzDyadEntryPreparation(exercise, [bass, delayed, piece]), /must be in Learning/);
});

test('shared-bass waltz preparation protects both left bars and the second right eighth', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const lesson = get('detail-p-paired-waltz-common-bass-01');
 assert.ok(lesson, 'Missing the shared-bass waltz lesson');
 const [leftBars, pairedFirstBar, rightEighths] = lesson.learning.requires.map(get);
 assertWaltzCommonBassPreparation(lesson, [leftBars, pairedFirstBar, rightEighths]);
 const changedLeft = copy(leftBars);
 changedLeft.fingeringSpec.steps[4][0].num = 3;
 assert.throws(() => assertWaltzCommonBassPreparation(lesson, [changedLeft, pairedFirstBar, rightEighths]), /Both left-hand bars/);
 const changedRight = copy(rightEighths);
 changedRight.fingeringSpec.steps[3][0].num = 2;
 assert.throws(() => assertWaltzCommonBassPreparation(lesson, [leftBars, pairedFirstBar, changedRight]), /second prepared right eighth/);
});

test('alternating-bass waltz preparation protects the left transfer and repeated right eighth', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const lesson = get('detail-p-paired-waltz-root-fifth-01');
 assert.ok(lesson, 'Missing the alternating-bass waltz lesson');
 const [leftBars, pairedBars] = lesson.learning.requires.map(get);
 assertWaltzRootFifthPreparation(lesson, [leftBars, pairedBars]);
 const wrongLeft = copy(leftBars);
 wrongLeft.fingeringSpec.steps[3][0].num = 2;
 assert.throws(() => assertWaltzRootFifthPreparation(lesson, [wrongLeft, pairedBars]), /prepared left pitches/);
 const wrongRight = copy(lesson);
 wrongRight.fingeringSpec.steps[4][2].num = 2;
 assert.throws(() => assertWaltzRootFifthPreparation(wrongRight, [leftBars, pairedBars]), /right eighth repeats/);
});

test('pickup-to-dyad preparation protects the separate C3 finger and the prepared shared release', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const lesson = get('detail-p-paired-waltz-pickup-dyad-01');
 assert.ok(lesson, 'Missing the waltz pickup-to-dyad lesson');
 const [opening, ending] = lesson.learning.requires.map(get);
 assertWaltzPickupDyadPreparation(lesson, [opening, ending]);
 const wrongBass = copy(opening);
 wrongBass.fingeringSpec.steps[3][0].num = 5;
 assert.throws(() => assertWaltzPickupDyadPreparation(lesson, [wrongBass, ending]), /separate bass must match/);
 const wrongRelease = copy(ending);
 wrongRelease.rhythm.steps[4].durationBeats = 1;
 assert.throws(() => assertWaltzPickupDyadPreparation(lesson, [opening, wrongRelease]), /dyad and its answer must match/);
});

test('shared waltz cadence preparation preserves the left triad and the right downbeat through the release', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const lesson = get('detail-p-paired-waltz-shared-cadence-01');
 assert.ok(lesson, 'Missing the shared waltz cadence');
 const [left, paired] = lesson.learning.requires.map(get);
 assertWaltzSharedCadencePreparation(lesson, [left, paired]);
 const wrongTriad = copy(left);
 wrongTriad.fingeringSpec.steps.at(-1)[1].num = 4;
 assert.throws(() => assertWaltzSharedCadencePreparation(lesson, [wrongTriad, paired]), /complete left cadence/);
 const wrongDownbeat = copy(paired);
 wrongDownbeat.fingeringSpec.steps.at(-1)[1].num = 2;
 assert.throws(() => assertWaltzSharedCadencePreparation(lesson, [left, wrongDownbeat]), /prepared right downbeat/);
});

test('optional cross-branch preparation rejects wrong hand,pieces,later or missing prerequisites,non-p7 stages,undeclared canonical links and historical exceptions',()=>{
  const context={};vm.runInNewContext(fs.readFileSync(path.resolve(__dirname,'../curriculum-plan.js'),'utf8'),context);const plan=context.MUSIC_CURRICULUM_PLAN,lesson=app.lessons.find(l=>l.id==='detail-p-b-major-thumb-first-left-01'),preparation=app.lessons.find(l=>l.id==='detail-p-b-major-thumb-fourth-left-01'),entry=plan.piano.find(e=>e.id===lesson.id),preparationEntry=plan.piano.find(e=>e.id===preparation.id),canonicalRow=require('../service/course-registry.json').lessons.find(l=>l.id===lesson.id);
  const base={instrument:'piano',lesson,preparation,entry,preparationEntry,index:plan.piano.indexOf(entry),preparationIndex:plan.piano.indexOf(preparationEntry),historicalIds:protectedPrerequisiteIds,canonicalRow,plan,lessons:app.lessons};assertPreparationEdge(base);
  for(const patch of [{instrument:'guitar'},{preparationIndex:-1},{preparationIndex:base.index},{preparation:{...preparation,handMode:'right'}},{preparation:{...preparation,contentKind:'piece'}},{entry:{...entry,stage:'p9'}},{preparationEntry:{...preparationEntry,stage:'p9'}},{canonicalRow:{...canonicalRow,requires:[]}},{historicalIds:new Set([...protectedPrerequisiteIds,lesson.id])}])assert.throws(()=>assertPreparationEdge({...base,...patch}));
});
test('paired optional preparation requires both exact own-hand groups,a prior dyad course and explicit canonical links;rejects malformed extensions',()=>{
 const context={};vm.runInNewContext(fs.readFileSync(path.resolve(__dirname,'../curriculum-plan.js'),'utf8'),context);const original=context.MUSIC_CURRICULUM_PLAN;
 const ids=['detail-p-fsharp-major-ascent-left-01','detail-p-fsharp-major-ascent-right-01','detail-p-e-major-connected-paired-ascent-01'],left=app.lessons.find(l=>l.id===ids[0]);
 const lesson={id:'synthetic-prepared-paired-guard',contentKind:'exercise',handMode:'split',steps:app.parsePattern('[QI] [WO] [EP]').steps,fingeringSpec:{steps:[[4,2],[3,3],[2,4]].map(([a,b])=>[{hand:'left',num:a},{hand:'right',num:b}])},learning:{requires:ids,coverageDomain:'coordination',nextLessonId:null}};
 const entry={id:lesson.id,stage:'p7',branch:'synthetic-prepared-paired-guard',preparation:ids},plan=copy(original);plan.piano.push(entry);const ls=[...app.lessons,lesson],canonicalRow={id:lesson.id,requires:ids};
 const base={instrument:'piano',lesson,preparation:left,entry,preparationEntry:plan.piano.find(e=>e.id===left.id),index:plan.piano.length-1,preparationIndex:plan.piano.findIndex(e=>e.id===left.id),historicalIds:protectedPrerequisiteIds,canonicalRow,plan,lessons:ls};
 assertPreparationEdge(base);
 const fakeOneHand={...lesson,handMode:'left'},badTarget=copy(lesson);badTarget.fingeringSpec.steps[1][1].hand='left';
 const badDigit=copy(lesson);badDigit.fingeringSpec.steps[0][0].num=0;const wrongPitch=copy(lesson);wrongPitch.steps=app.parsePattern('[qI] [WO] [EP]').steps;
 const malformedPrep=copy(left);malformedPrep.fingeringSpec.steps[0][0].num=6;
 const withoutRight=ids.filter(x=>x!==ids[1]),withoutPriorPair=ids.slice(0,2),unknown=[...ids,'missing-preparation-id'];
 const patches=[
  {instrument:'guitar'},{preparationIndex:-1},{preparationIndex:base.index},
  {lesson:fakeOneHand},{lesson:badTarget},{lesson:badDigit},{lesson:wrongPitch},
  {lesson:{...lesson,contentKind:'piece'}},{preparation:{...left,contentKind:'piece'}},
  {preparation:{...left,handMode:'right'}},{preparation:malformedPrep},
  {lesson:{...lesson,learning:{...lesson.learning,coverageDomain:'crossings'}}},
  {lesson:{...lesson,learning:{...lesson.learning,requires:withoutRight}},canonicalRow:{...canonicalRow,requires:withoutRight}},
  {lesson:{...lesson,learning:{...lesson.learning,requires:withoutPriorPair}},canonicalRow:{...canonicalRow,requires:withoutPriorPair}},
  {lesson:{...lesson,learning:{...lesson.learning,requires:unknown}},canonicalRow:{...canonicalRow,requires:unknown}},
  {canonicalRow:{...canonicalRow,id:'wrong-canonical-id'}},{canonicalRow:{...canonicalRow,requires:[]}},
  {entry:{...entry,stage:'p9'}},{preparationEntry:{...base.preparationEntry,stage:'p9'}},
  {historicalIds:new Set([...protectedPrerequisiteIds,lesson.id])}
 ];
 assert.equal(patches.length,20);for(const patch of patches)assert.throws(()=>assertPreparationEdge({...base,...patch}));
});

test('joined paired phrases require exact earlier transitions and an extension from a shared pair needs its whole hand line', () => {
 const get = id => app.lessons.find(lesson => lesson.id === id);
 const use = replacement => app.lessons.map(lesson => lesson.id === replacement.id ? replacement : lesson);
 const joined = get('detail-p-bflat-major-prepared-paired-joined-ascent-01');
 const [lower, middle] = joined.learning.requires.map(get);
 assertPreparedHandEvidence(joined, lower, app.lessons);
 const withoutSharedD = {
  ...middle, steps: middle.steps.slice(1), fingeringSpec: { ...middle.fingeringSpec, steps: middle.fingeringSpec.steps.slice(1) }
 };
 assert.throws(() => assertPreparedHandEvidence(joined, lower, use(withoutSharedD)), /Every adjacent pair/);

 const upper = get('detail-p-bflat-major-prepared-paired-upper-ascent-01');
 const completeLeft = copy(get('detail-p-bflat-major-ascent-left-01'));
 assertPreparedHandEvidence(upper, joined, app.lessons);
 const f = completeLeft.steps.findIndex(step => app.stepMidiList(step)[0] === 53);
 assert.ok(f >= 0);
 completeLeft.fingeringSpec.steps[f][0].num = 5;
 assert.throws(() => assertPreparedHandEvidence(upper, joined, use(completeLeft)), /The whole separate-hand phrase/);
});

test('a waltz dependency must supply a complete earlier bar with exact pitches, fingers and note lengths', () => {
 const original = app.lessons.find(l => l.id === 'detail-p-left-waltz-bass-01');
 const joined = app.lessons.find(l => l.id === 'detail-p-left-waltz-c-f-01');
 assertPreparedHandEvidence(joined, original, app.lessons);
 const heldLonger = copy(original), otherFingers = copy(original), wrongHand = copy(original);
 for (const i of [1, 4]) heldLonger.rhythm.steps[i].durationBeats = 0.75;
 for (const i of [1, 2, 4, 5]) otherFingers.fingeringSpec.steps[i][0].num = 2;
 wrongHand.fingeringSpec.steps[1][0].hand = 'right';
 assert.throws(() => assertPreparedHandEvidence(joined, heldLonger, app.lessons), /At least one complete waltz bar/);
 assert.throws(() => assertPreparedHandEvidence(joined, otherFingers, app.lessons), /At least one complete waltz bar/);
 assert.throws(() => assertPreparedHandEvidence(joined, wrongHand, app.lessons), /Every waltz key/);
});

test('the waltz cadence requires the earlier timing and both prepared chord shapes', () => {
 const cadence = app.lessons.find(l => l.id === 'detail-p-left-waltz-cadence-01');
 const earlier = app.lessons.find(l => l.id === 'detail-p-left-waltz-common-bass-01');
 assertPreparedHandEvidence(cadence, earlier, app.lessons);
 const wrongTiming = copy(earlier);
 for (const i of [1, 4]) wrongTiming.rhythm.steps[i].durationBeats = 0.75;
 assert.throws(() => assertPreparedHandEvidence(cadence, wrongTiming, app.lessons), /exact first-bar durations/);
 const alteredDyad = copy(cadence);
 for (const i of [1, 2]) alteredDyad.fingeringSpec.steps[i][0].num = 3;
 assert.throws(() => assertPreparedHandEvidence(alteredDyad, earlier, app.lessons), /bass and upper dyad/);
 const alteredChord = copy(cadence);
 alteredChord.fingeringSpec.steps[3][1].num = 4;
 assert.throws(() => assertPreparedHandEvidence(alteredChord, earlier, app.lessons), /closing chord pitches and fingers/);
 const shortened = copy(cadence);
 shortened.rhythm.steps[3].durationBeats = 2;
 assert.throws(() => assertPreparedHandEvidence(shortened, earlier, app.lessons), /full next 3\/4 measure/);
});

test('the pickup and final chord retain separate waltz preparations and an exact silence', () => {
 const lesson = app.lessons.find(l => l.id === 'detail-p-left-waltz-approach-chord-01');
 const bass = app.lessons.find(l => l.id === 'detail-p-left-waltz-passing-bass-01');
 const cadence = app.lessons.find(l => l.id === 'detail-p-left-waltz-cadence-01');
 assertPreparedHandEvidence(lesson, bass, app.lessons);
 assertPreparedHandEvidence(lesson, cadence, app.lessons);
 const alteredBass = copy(bass);
 alteredBass.rhythm.steps[3].startBeat = 2.25;
 assert.throws(() => assertPreparedHandEvidence(lesson, alteredBass, app.lessons), /preserve the earlier onset/);
 const alteredCadence = copy(cadence);
 alteredCadence.fingeringSpec.steps[3][1].num = 2;
 assert.throws(() => assertPreparedHandEvidence(lesson, alteredCadence, app.lessons), /match the prepared pitches, fingers and timing/);
 const noSilence = copy(lesson);
 noSilence.rhythm.steps[4].restBeforeBeats = 0;
 assert.throws(() => assertPreparedHandEvidence(noSilence, bass, app.lessons), /quarter beat of silence/);
});

test('piano corrective migration fixes all old learning exercises, once, preserving original music',()=>{
  const a=loadApp({unreviewed:true}),old=new Map(a.lessons.map(l=>[l.id,l.pattern]));assert.equal(a.lessons.length,492);
  assert.equal(a.installReviewedLessons(),true);assert.equal(a.lessons.filter(l=>l.lessonReview).length,344);assert.equal(a.lessons.length,pianoCount);
  for(const l of a.lessons)if(old.has(l.id)&&!['chordx04','chordx05'].includes(l.id))assert.equal(l.pattern,old.get(l.id));const snapshot=JSON.stringify(a.catalogSnapshot());assert.equal(a.installReviewedLessons(),false);assert.equal(JSON.stringify(a.catalogSnapshot()).replace(/"savedAt":"[^"]+"/g,''),snapshot.replace(/"savedAt":"[^"]+"/g,''));
});
test('edited notes, instructions and timing are not overwritten by the corrective migration',()=>{
  const a=loadApp({unreviewed:true}),l=a.lessons.find(l=>l.id==='course02-01');l.description='Моя редакция';l.pattern+=' t';const before=JSON.stringify(l);assert.equal(Q.repairPiano(l,B,adapter(a)),false);assert.equal(JSON.stringify(l),before);
  const g=loadGuitarCourse(undefined,{correct:false}),unit=g.lessons.find(l=>l.id==='t10-l02');unit.notes[0].fret=6;const note=copy(unit.notes);Q.repairGuitar(g,B);assert.deepEqual(copy(unit.notes),note);
});
test('new lesson metadata and corrected plans survive piano export/reload and keep edits',()=>{
  const a=loadApp(),l=a.lessons.find(l=>l.id==='detail-p-legato-01');l.title='Мой заголовок';const before=A.pianoSignature(l),snapshot=a.catalogSnapshot();assert.ok(a.applyCatalogSnapshot(snapshot));const restored=a.lessons.find(n=>n.id===l.id);assert.equal(A.pianoSignature(restored),before);assert.equal(restored.title,'Мой заголовок');assert.equal(restored.learning.articulation,'legato');assert.equal(a.lessons.length,pianoCount);
});
test('an existing pre-review piano snapshot migrates matching lessons and preserves custom edits',()=>{
  const original=loadApp({unreviewed:true}),snapshot=original.catalogSnapshot();snapshot.lessons.find(l=>l.id==='course02-02').description='Моя инструкция';const a=loadApp();a.applyCatalogSnapshot(snapshot);assert.equal(a.lessons.find(l=>l.id==='course02-02').description,'Моя инструкция');assert.equal(a.lessons.find(l=>l.id==='course02-02').lessonReview,null);assert.ok(a.lessons.find(l=>l.id==='course01-01').lessonReview);assert.ok(a.lessons.find(l=>l.id==='chordx04').pattern.includes('[psf]'));assert.equal(a.lessons.length,pianoCount);
});
test('continuous exercises have no conflicting phrase rests; held notes and authored etude durations are explicit',()=>{
  for(const id of ['course02-05','course03-05'])assert.ok(app.lessons.find(l=>l.id===id).rhythm.steps.every(s=>s.restBeforeBeats===0));
  for(const l of Catalog.available('piano','learning',app.lessons,app.themes)){assert.equal(l.rhythm.steps.length,l.steps.length);assert.ok(l.rhythm.steps.every(s=>s.durationBeats>0));if(l.rhythm.source==='project-technical-etude-v1')assert.match(l.learning.rhythmNotice,/не ритм оригинального/);}
  assert.match(app.lessons.find(l=>l.id==='course09-08').description,/паузы/);
});
test('independent reference: C-major crossings 3–1 right and 1–3 left, correct pitch/register',()=>{
  for(const [id,expected,digits,hand] of [['detail-p-cross-01',[64,65,64,65],[3,1,3,1],'right'],['detail-p-cross-03',[55,57,55,57],[1,3,1,3],'left']]){
    const l=app.lessons.find(l=>l.id===id);assert.deepEqual(Array.from(l.steps,s=>app.stepMidiList(s)[0]),expected);assert.deepEqual(Array.from(l.fingeringSpec.steps,s=>s[0].num),digits);assert.ok(l.fingeringSpec.steps.every(s=>s[0].hand===hand));
  }
  for(const l of app.lessons.filter(l=>l.id.startsWith('detail-p-')))assert.ok(app.ensureFingeringPlan(l).steps.every(s=>s.length),l.id);
});
test('register labels match actual endpoints and incomplete scales are labelled seven degrees',()=>{
  const t=app.themes.find(t=>t.order===28);assert.match(t.name,/C2–C7/);assert.match(app.themes.find(t=>t.order===40).name,/C5–C♯6/);
  for(const order of [37,38,39]){const theme=app.themes.find(t=>t.order===order),l=app.lessons.find(l=>l.themeId===theme.id);assert.match(l.title,/Семь ступеней/);assert.equal(new Set(l.steps.flatMap(app.stepMidiList)).size,7);}
});
test('A-minor lesson and its follow-up cadence contain A–C–E, not A–C–D',()=>{
  const l=app.lessons.find(l=>l.id==='chordx04');for(const s of l.steps.filter(s=>s.type==='chord'))assert.deepEqual(Array.from(app.stepMidiList(s)),[69,72,76]);
  assert.ok(l.steps.some(s=>app.stepMidiList(s).includes(76)));assert.ok(!l.steps.some(s=>app.stepMidiList(s).includes(74)));
  assert.ok(app.lessons.find(l=>l.id==='chordx05').steps.some(s=>JSON.stringify(app.stepMidiList(s))==='[69,72,76]'));
});
test('a user moving an unchanged exercise into pieces keeps their musical data',()=>{
  const a=loadApp({unreviewed:true}),l=a.lessons.find(l=>l.id==='chordx04');l.contentKind='piece';const old=l.pattern;a.installReviewedLessons();assert.equal(l.pattern,old);assert.equal(l.learning,undefined);
});
function connectedEvents(gap=0){return [{type:'on',midi:60,at:1000,source:'midi'},{type:'off',midi:60,at:2000-gap},{type:'on',midi:62,at:2000,source:'midi'},{type:'off',midi:62,at:3000}];}
test('legato rejects a gap that generic duration tolerance accepts, also rejects excessive overlap',()=>{
  const base={steps:[{midis:[60],startBeat:0,durationBeats:1},{midis:[62],startBeat:1,durationBeats:1}],bpm:60,targetBpm:60};assert.equal(A.assessPiano({...base,events:connectedEvents(180)}).clean,true);
  assert.equal(A.assessPiano({...base,events:connectedEvents(180),profile:'legato'}).clean,false);assert.equal(A.assessPiano({...base,events:connectedEvents(-200),profile:'legato'}).clean,false);assert.equal(A.assessPiano({...base,events:connectedEvents(30),profile:'legato'}).clean,true);
});
test('legato respects explicit rests and repeated-note releases; staccato requires a short sound',()=>{
  const rest={steps:[{midis:[60],startBeat:0,durationBeats:1},{midis:[62],startBeat:2,durationBeats:1}],bpm:60,targetBpm:60,profile:'legato',events:connectedEvents().map((e,i)=>i>1?{...e,at:e.at+1000}:e)};assert.equal(A.assessPiano(rest).clean,true);
  const base={steps:[{midis:[60],startBeat:0,durationBeats:.3}],bpm:60,targetBpm:60,profile:'staccato',events:connectedEvents().slice(0,2)};base.events[1].at=1300;assert.equal(A.assessPiano(base).clean,true);base.events[1].at=1600;assert.equal(A.assessPiano(base).clean,false);
});
test('actual event handler applies legato criteria and new lessons are challenge eligible',()=>{
  const clock={now:1000},a=loadApp({events:true,clock,storage:{getItem:()=>null,setItem(){}}});a.setTestLesson(a.lessons.find(l=>l.id==='detail-p-legato-01'));a.state.attemptMode='challenge';assert.equal(a.challengeEligible(),true);const beat=60000/a.state.lesson.rhythm.practiceBpm;
  a.state.lesson.rhythm.steps.forEach((s,i)=>{clock.now=1000+s.startBeat*beat;a.handleNoteOn(a.stepMidiList(a.state.lesson.steps[i])[0],'midi');clock.now+=(s.durationBeats*beat)-200;a.handleNoteOff(a.stepMidiList(a.state.lesson.steps[i])[0]);});assert.equal(a.state.completed,true);assert.equal(a.state.passed,false);assert.ok(a.state.assessment.articulationErrors);
});
test('long piano exercises practise 16 actions, can advance or play whole, and never create mastery',()=>{
  const a=loadApp({events:true}),l=a.lessons.find(l=>l.steps.length>64&&l.learning);a.setTestLesson(l);assert.equal(a.practiceRange().end,16);assert.equal(a.practiceRange().partial,true);a.state.stepIndex=15;const st=l.steps[15];for(const m of a.stepMidiList(st))a.handleNoteOn(m,'manual');assert.equal(a.state.completed,true);assert.equal(a.state.passed,false);assert.match(a.state.message,/Фрагмент упражнения/);
  a.setPracticeRange(16);assert.equal(a.state.stepIndex,16);assert.equal(a.state.playbackIndex,16);assert.equal(a.practiceRange().end,32);a.setPracticeRange(0,true);assert.equal(a.practiceRange().end,l.steps.length);
});
test('slides keep one finger and all hammer/pull transitions have feasible ordered fingers',()=>{
  for(const l of Catalog.available('guitar','learning',guitar.lessons,guitar.topics))for(let i=1;i<l.notes.length;i++){const n=l.notes[i],p=l.notes[i-1];if(n.string!==p.string)continue;if(n.technique==='slide')assert.equal(n.finger,p.finger,l.id);if(n.pick==='none'&&/hammer-on/.test(n.technique))assert.ok(n.finger>p.finger&&n.fret>p.fret,l.id);if(n.pick==='none'&&/pull-off/.test(n.technique))assert.ok(n.finger<p.finger&&n.fret<p.fret,l.id);}
  const mixed=[{string:3,fret:3,finger:3},{string:3,fret:5,finger:1,technique:'slide',pick:'none'},{string:3,fret:7,finger:1,technique:'hammer-on',pick:'none'},{string:3,fret:5,finger:3,technique:'pull-off',pick:'none'}];Q.repairLegato(mixed);assert.equal(mixed[0].finger,mixed[1].finger);assert.ok(mixed[2].finger>mixed[1].finger);assert.ok(mixed[3].finger<mixed[2].finger);
});
test('independent bend reference: G string fret 7 finger 3 stays fixed while D4 rises to Eb4/E4',()=>{
  for(const [id,target] of [['t10-l01',63],['t10-l02',64],['detail-g-bend-02',63],['detail-g-bend-03',64]]){const l=guitar.lessons.find(l=>l.id===id),n=l.notes.find(n=>n.pitchEffect==='bend-target');assert.ok(n,id);assert.equal(n.string,3);assert.equal(n.fret,7);assert.equal(n.finger,3);assert.equal(n.bendFromMidi,62);assert.equal(n.midi,target);assert.equal(n.bendSemitones,target-62);}
});
test('bend audio rises and releases rather than jumping frets; vibrato is a bounded periodic variation',()=>{
  const l=guitar.lessons.find(l=>l.id==='detail-g-bend-04');for(const n of l.notes.filter(n=>n.bendStartMidi!==undefined)){const p=Q.pitchEnvelope(n,2);assert.equal(p[0].frequency,440*2**((n.bendStartMidi-69)/12));assert.equal(p.at(-1).frequency,n.frequency);assert.ok(p.every((v,i)=>i===0||v.at>=p[i-1].at));}
  const p=Q.pitchEnvelope({midi:64,vibratoCents:25,vibratoRateHz:4},1);assert.ok(new Set(p.map(v=>v.frequency)).size>4);assert.ok(p.every(v=>v.frequency>=329.62&&v.frequency<=329.63*2**(25/1200)));
});
test('adding expressive pitch preserves the non-tempered frequency of natural harmonics',()=>{
  const harmonic=guitar.lessons.find(l=>l.id==='t31-l03').notes[0];assert.equal(Q.pitchEnvelope(harmonic,1)[0].frequency,harmonic.frequency);assert.equal(Q.pitchEnvelope(harmonic,1).at(-1).frequency,harmonic.frequency);
});
test('text editor round-trip preserves bend effects and prevents broken physical constraints',()=>{
  const original=copy(guitar.lessons.find(l=>l.id==='detail-g-bend-02').notes),edited=original.map(n=>Object.fromEntries(Object.entries(n).filter(([k])=>!/^bend|^pitchEffect|^notatedTargetFret/.test(k))));const restored=Q.preserveTechniqueNotes(original,edited);assert.equal(restored[1].bendFromMidi,62);assert.equal(restored[1].pitchEffect,'bend-target');assert.equal(restored[1].fret,7);edited[1].fret=8;assert.throws(()=>Q.preserveTechniqueNotes(original,edited),/позиция/);
  const slide=copy(guitar.lessons.find(l=>l.id==='detail-g-legato-01').notes);slide[1].finger=3;assert.throws(()=>Q.preserveTechniqueNotes(guitar.lessons.find(l=>l.id==='detail-g-legato-01').notes,slide),/одним пальцем/);
});
test('the actual guitar synthesizer schedules the bend frequency envelope',()=>{
  const a=loadGuitarApp(guitarRoot),calls=[];const param={setValueAtTime:(v,t)=>calls.push(['set',v,t]),linearRampToValueAtTime:(v,t)=>calls.push(['ramp',v,t]),exponentialRampToValueAtTime(){}};const node=()=>({frequency:param,Q:param,gain:param,connect(){return this;},start(){},stop(){},disconnect(){}});a.state.player.audioContext={createOscillator:node,createGain:node,createBiquadFilter:node};a.scheduleSynthVoice(guitar.lessons.find(l=>l.id==='detail-g-bend-02').notes[1],10,2,null,false);assert.ok(calls.some(c=>c[0]==='set'&&Math.abs(c[1]-293.6648)<.01));assert.ok(calls.some(c=>c[0]==='ramp'&&Math.abs(c[1]-311.127)<.01&&c[2]>10));
});
test('bend pitch tolerance and technique metadata invalidate old evidence without claiming mastery',()=>{
  const note={midi:63},base={notes:[note],hits:1,errors:0,cents:[28]};assert.equal(A.assessGuitar(base).pitchClean,true);assert.equal(A.assessGuitar({...base,pitchToleranceCents:20}).pitchClean,false);assert.equal(A.assessGuitar({...base,cents:[5],pitchToleranceCents:20}).mastered,false);
  const l=guitar.lessons.find(l=>l.id==='detail-g-bend-02'),other=copy(l);other.notes[1].bendStartMidi=61;assert.notEqual(A.guitarSignature(l),A.guitarSignature(other));const p=app.lessons.find(l=>l.id==='detail-p-legato-01'),q=copy(p);q.learning.articulation='standard';assert.notEqual(A.pianoSignature(p),A.pianoSignature(q));
});
test('new guitar beats, seconds, names, frequencies and polyphonic groups agree',()=>{
  for(const l of guitar.lessons.filter(l=>l.id.startsWith('detail-g-')))for(const n of l.notes){assert.ok(n.id&&n.note);assert.ok(Math.abs(n.frequency-440*2**((n.midi-69)/12))<.001);assert.equal(n.endBeat-n.startBeat,n.durationBeats);assert.ok(Math.abs(n.startSeconds-n.startBeat*60/l.originalBpm)<1e-6);assert.ok(n.endSeconds>n.startSeconds);}
  const chord=guitar.lessons.find(l=>l.id==='detail-g-chords-02');assert.equal(A.assessGuitar({notes:chord.notes,hits:chord.notes.length,errors:0,cents:chord.notes.map(()=>0)}).pitchClean,false);
});
test('materials distinguish finger numbering, authored rhythm and unverified ear training, and escape edits',()=>{
  const l=copy(app.lessons.find(l=>l.id==='detail-p-hearing-01'));l.learning.goal='<script>alert(1)</script>';const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');const html=D.materialHtml(l,'piano',esc);assert.match(html,/&lt;script&gt;/);assert.doesNotMatch(html,/<script>/);assert.match(html,/автоматического теста слуха/);assert.match(D.materialHtml(guitar.lessons.find(l=>l.id==='detail-g-pima-04'),'guitar',esc),/p — большой/);
});
test('all reproduced semantic errors have regressions and are absent after correction',()=>{assert.deepEqual(require('../tools/inspect-pedagogy.cjs').inspect().summary,{});});
