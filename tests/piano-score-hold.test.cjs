'use strict';

const assert=require('node:assert/strict');
const test=require('node:test');
const {loadApp}=require('./helpers/load-app.cjs');
const {grade}=require('../service/game-grade.cjs');
const experience=require('../portal-experience.js');
const course=require('../service/course-registry.json');

function practice(lessonId='course01-01'){
  const clock={now:100};
  const pending=new Map(),listeners=new Map();
  let nextTimer=0;
  const timers={
    setTimeout(callback,delay){
      const id=++nextTimer;
      pending.set(id,{callback,at:clock.now+delay});
      return id;
    },
    clearTimeout(id){pending.delete(id);},
    setInterval(){return 1;},
    clearInterval(){}
  };
  const app=loadApp({events:true,clock,timers,onWindowEvent:(name,fn)=>listeners.set(name,fn),
    serviceClient:{storage:{getItem(){return null;}}}});
  const lesson=app.lessons.find(item=>item.id===lessonId);
  app.setTestLesson(lesson);
  app.state.scoreFollow=false;
  function advance(ms){
    const end=clock.now+ms;
    for(;;){
      const next=[...pending].filter(([,timer])=>timer.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
      if(!next)break;
      const [id,timer]=next;
      pending.delete(id);
      clock.now=timer.at;
      timer.callback();
    }
    clock.now=end;
  }
  return {app,lesson,advance,listeners,view:(step=0)=>app.scoreHoldAt(step,clock.now),rest:(step=4)=>app.scoreRestAt(step,clock.now)};
}

function playLeftToRest({app,advance},{rhythmCheck=true,release=true}={}){
  app.state.rhythmCheck=rhythmCheck;
  const beat=60000/54;
  for(let i=0;i<4;i++){
    app.handleNoteOn(48,'midi');
    advance(beat);
    if(i<3||release)app.handleNoteOff(48);
  }
  return beat;
}

test('the first beat of bar two fills during silence and cues the next note at the existing tempo',()=>{
  const session=practice('course01-02');
  const {app,advance,rest}=session;
  assert.match(app.scoreViewHtml(),/data-rest-step="4" data-rest-offset="0" data-rest-span="1"/);
  assert.equal(rest(),null);
  const beat=playLeftToRest(session);
  advance(beat/2);
  assert.equal(rest().status,'counting');
  assert.ok(Math.abs(rest().elapsedMs-beat/2)<.01);
  advance(beat/2+.01);
  assert.equal(rest().status,'ready');
  assert.equal(app.state.rhythmErrors,0);
  app.handleNoteOn(48,'midi');
  assert.equal(rest().status,'good');
  assert.equal(app.state.stepIndex,5);
  assert.equal(app.state.rhythmErrors,0);
  advance(1510);
  assert.equal(rest(),null);
});

test('early, late and noisy entries mark each pause once while the lesson keeps accepting notes',()=>{
  for(const [kind,status] of [['early','early'],['late','late'],['extra','sound'],['held','sound']]){
    const session=practice('course01-02');
    const {app,advance,rest}=session;
    const beat=playLeftToRest(session,{release:kind!=='held'});
    if(kind==='early')advance(beat*.4);
    if(kind==='late')advance(beat*1.5);
    if(kind==='extra'||kind==='held'){
      advance(beat/2);
      if(kind==='extra'){app.handleNoteOn(49,'midi');app.handleNoteOff(49);}
      else app.handleNoteOff(48);
      assert.equal(rest().status,'sound');
      advance(beat/2+.01);
    }
    app.handleNoteOn(48,'midi');
    assert.equal(rest().status,status,kind);
    assert.equal(app.state.stepIndex,5,kind);
    assert.equal(app.state.rhythmErrors,1,kind);
  }
});

test('pauses still give visual feedback with rhythm checking off and reset with the attempt',()=>{
  const session=practice('course01-02');
  const {app,advance,rest}=session;
  const beat=playLeftToRest(session,{rhythmCheck:false});
  advance(beat*.4);
  app.handleNoteOn(48,'midi');
  assert.equal(rest().status,'early');
  assert.equal(app.state.rhythmErrors,0);
  app.resetLessonState();
  advance(beat*3);
  assert.equal(rest(),null);
  assert.equal(app.state.stepIndex,0);
});

test('a rest crossing barlines uses a single clock and fills its pieces in order',()=>{
  const {app,lesson,advance,rest}=practice('course01-02');
  app.setTestLesson({...lesson,steps:lesson.steps.slice(0,2),rhythm:{
    ...lesson.rhythm,bpm:60,practiceBpm:60,timeSignature:{numerator:3,denominator:4},
    steps:[
      {startBeat:0,durationBeats:2.5,measure:1,beatInMeasure:0,restBeforeBeats:0},
      {startBeat:6.5,durationBeats:1,measure:3,beatInMeasure:.5,restBeforeBeats:4}
    ]
  }});
  const parts=[...app.scoreViewHtml().matchAll(/data-rest-step="1" data-rest-offset="([\d.]+)" data-rest-span="([\d.]+)"/g)]
    .map(([,offset,span])=>[Number(offset),Number(span)]);
  assert.deepEqual(parts,[[0,.5],[.5,3],[3.5,.5]]);
  app.handleNoteOn(48,'midi');
  advance(2500);
  app.handleNoteOff(48);
  advance(3700);
  assert.equal(rest(1).elapsedMs,3700);
  assert.equal(rest(1).status,'counting');
  advance(300);
  assert.equal(rest(1).status,'ready');
  app.handleNoteOn(48,'midi');
  assert.equal(rest(1).status,'good');
});

test('the MIDI challenge grades the same quarter rest by entry, release and unwanted notes',()=>{
  const row=course.lessons.find(item=>item.id==='course01-02');
  const beat=60000/row.bpm;
  function take(kind){
    const events=row.steps.flatMap((step,index)=>{
      const start=step.startBeat-(kind==='early'&&index===4?.65:0);
      const end=start+step.durationBeats+(kind==='held'&&index===3?.65:0);
      return [{type:'on',midi:48,at:start*beat,source:'midi'},{type:'off',midi:48,at:end*beat,source:'midi'}];
    });
    if(kind==='extra')events.push({type:'on',midi:49,at:beat*4.4,source:'midi'},{type:'off',midi:49,at:beat*4.6,source:'midi'});
    events.sort((a,b)=>a.at-b.at);
    return grade(row,events,'challenge',events.at(-1).at,false);
  }
  const correct=take('correct');
  assert.equal(correct.assessment.clean,true);
  assert.equal(correct.metrics.pulse,100);
  for(const kind of ['early','held','extra'])assert.equal(take(kind).assessment.clean,false,kind);
});

test('the played card measures a short release as the next card becomes the target',()=>{
  const {app,advance,view}=practice();
  assert.match(app.scoreViewHtml(),/1111 мс/);
  assert.match(app.scoreViewHtml(),/допуск удержания ± 333 мс/);
  app.handleNoteOn(60,'t');
  advance(420);
  assert.equal(app.state.stepIndex,1);
  assert.equal(view().status,'holding');
  assert.equal(view().elapsedMs,420);
  app.handleNoteOff(60);
  assert.equal(view().status,'short');
  assert.equal(app.state.errors,0);
  app.handleNoteOn(60,'t');
  advance(1000);
  app.handleNoteOff(60);
  assert.equal(view(1).status,'good');
  advance(600);
  assert.equal(view(),null);
  assert.equal(view(1).status,'good');
});

test('a late release is visible before releasing the key and a reset discards the old hold',()=>{
  const {app,advance,view}=practice();
  app.handleNoteOn(60,'midi');
  advance(1400);
  assert.equal(view().status,'holding');
  advance(75);
  assert.equal(view().status,'long');
  app.resetLessonState();
  app.handleNoteOff(60);
  advance(2000);
  assert.equal(view(),null);
  assert.equal(app.state.stepIndex,0);
});

test('the last timed card stays available until its real release',()=>{
  const {app,lesson,advance,view}=practice();
  const last=lesson.steps.length-1;
  for(let index=0;index<last;index++){
    app.handleNoteOn(60,'t');
    advance(1111);
    app.handleNoteOff(60);
  }
  app.handleNoteOn(60,'t');
  advance(900);
  assert.equal(app.state.awaitingRelease,true);
  assert.equal(app.state.completed,false);
  assert.equal(view(last).elapsedMs,900);
  app.handleNoteOff(60);
  assert.equal(app.state.completed,true);
  assert.equal(view(last).status,'good');
});

test('a chord uses each attack and its own release time',()=>{
  const {app,advance,view}=practice('course01-07');
  app.handleNoteOn(48,'midi');
  advance(70);
  assert.equal(view(),null);
  app.handleNoteOn(60,'midi');
  advance(130);
  assert.equal(view().elapsedMs,130);
  app.handleNoteOff(48);
  assert.equal(view().status,'short');
  advance(150);
  assert.equal(view().elapsedMs,200);
  app.handleNoteOff(60);
  assert.equal(view().status,'short');
});

test('a tied note starts once, continues in the next measure and is hidden in memory mode',()=>{
  const {app,lesson,advance,view}=practice('detail-p-barline-hold-right-01');
  const index=3;
  app.state.stepIndex=index;
  const midi=app.stepMidiList(lesson.steps[index])[0];
  app.handleNoteOn(midi,'midi');
  advance(650);
  assert.equal(view(index).elapsedMs,650);
  const score=app.scoreViewHtml();
  assert.match(score,/data-score-step="3"[^<]*>[^]*?data-hold-offset="0" data-hold-span="0.5"/);
  assert.match(score,/data-score-continuation="3"[^<]*>[^]*?data-hold-offset="0.5" data-hold-span="0.5"/);
  app.state.attemptMode='memory';
  assert.doesNotMatch(app.scoreViewHtml(),/data-score-step|data-hold-offset|rhythm-hold-track/);
});

test('losing a computer key release clears the indicator without inventing a MIDI release',()=>{
  const {app,advance,listeners,view}=practice();
  listeners.get('keydown')({key:'t',code:'KeyT',preventDefault(){}});
  advance(400);
  listeners.get('blur')();
  assert.equal(app.state.active.has(60),false);
  assert.equal(view(),null);
  assert.equal(app.state.attemptEvents.length,1);
  assert.equal(app.state.attemptEvents[0].type,'on');
});

test('duration feedback agrees with the current MIDI tolerance and a more accurate take earns more XP',()=>{
  const {app}=practice();
  for(const timingPrecision of [undefined,'beat-boundary-v1','beat-boundary-v2']){
    const bpm=50,beatMs=60000/bpm,durationBeats=2;
    const timing=app.scoreHoldTiming(durationBeats,beatMs,timingPrecision);
    for(const delta of [-timing.toleranceMs-1,-timing.toleranceMs,0,timing.toleranceMs,timing.toleranceMs+1]){
      const releasedAt=timing.durationMs+delta;
      const events=[{type:'on',midi:60,at:0,source:'midi'},{type:'off',midi:60,at:releasedAt,source:'midi'}];
      const plan={bpm,timingPrecision,steps:[{midis:[60],startBeat:0,durationBeats}]};
      const result=grade(plan,events,'challenge',releasedAt,false);
      const hold=app.scoreHoldView({...timing,notes:[{at:0,releasedAt}]},releasedAt);
      assert.equal(hold.status==='good',result.assessment.clean);
      assert.equal(hold.status==='short',delta < -timing.toleranceMs);
    }
  }
  const row=course.lessons.find(item=>item.id==='course01-01');
  function take(shorten){
    const beat=60000/row.bpm;
    const events=row.steps.flatMap(step=>[
      {type:'on',midi:60,at:step.startBeat*beat,source:'midi'},
      {type:'off',midi:60,at:(step.startBeat+step.durationBeats-shorten)*beat,source:'midi'}
    ]);
    return grade(row,events,'challenge',events.at(-1).at,false);
  }
  const exact=take(0),accepted=take(.2);
  assert.equal(exact.metrics.holds,100);
  assert.equal(exact.assessment.clean,true);
  assert.equal(accepted.assessment.clean,true);
  const award=result=>experience.award({clean:result.assessment.clean,quality:result.quality});
  assert.equal(award(exact),100);
  assert.ok(award(accepted)<award(exact));
  assert.equal(experience.improvement(award(accepted),award(exact)).delta,award(exact)-award(accepted));
});
