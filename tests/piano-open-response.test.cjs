'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),UI=require('../piano-learning-ui.js'),{loadApp}=require('./helpers/load-app.cjs');
const Open=()=>require('../piano-open-response.js'),plain=x=>JSON.parse(JSON.stringify(x));
const timers={setTimeout(){return 0;},clearTimeout(){},setInterval(){return 0;},clearInterval(){}};
function fixtureLesson(app){const l=plain(app.lessons.find(x=>x.id==='course02-02'));l.id='open-response-contract-fixture';l.handMode='right';l.learning={...l.learning,machineCheck:'practice',practiceType:'open-response',practiceProtocol:{kind:'open-response-v1',version:1,hand:'right',midis:[60,62,64],fingers:[1,2,3],targetMidi:60,questionBeats:4,restBeats:4,answerBeats:4}};return l;}
test('open response validates explicit manual metadata without mutating it and freezes its context',()=>{
 const app=loadApp({events:true,timers}),l=fixtureLesson(app),before=JSON.stringify(l),o=Open(),c=o.prepare(l);assert.equal(o.declared(l),true);assert.equal(c.manualOnly,true);assert.equal(c.supported,true);assert.deepEqual(c.midis,[60,62,64]);assert.deepEqual(c.fingers,[1,2,3]);assert.equal(c.targetMidi,60);assert.equal(c.hand,'right');assert.equal(c.answerBeats,4);assert.ok(Object.isFrozen(c)&&Object.isFrozen(c.midis)&&Object.isFrozen(c.fingers));assert.equal(JSON.stringify(l),before);const left=plain(l);left.handMode=left.learning.practiceProtocol.hand='left';left.learning.practiceProtocol.midis=[48,50,52];left.learning.practiceProtocol.fingers=[5,4,3];left.learning.practiceProtocol.targetMidi=48;assert.equal(o.prepare(left).supported,true);
});
test('malformed and future declared protocols fail closed while unrelated lessons remain ordinary',()=>{
 const app=loadApp({events:true,timers}),o=Open(),original=fixtureLesson(app);const changes=[l=>delete l.learning.practiceProtocol,l=>l.learning.practiceProtocol.kind='open-response-v2',l=>l.learning.practiceProtocol.version=2,l=>l.learning.machineCheck='piano-midi',l=>l.learning.practiceProtocol.midis=[60,60,64],l=>l.learning.practiceProtocol.targetMidi=61,l=>l.learning.practiceProtocol.fingers=[1,2],l=>l.learning.practiceProtocol.fingers=[1,0,3],l=>l.learning.practiceProtocol.hand='both',l=>l.learning.practiceProtocol.restBeats=0,l=>l.learning.practiceProtocol.answerBeats=Infinity,l=>l.learning.practiceProtocol.midis=[-1,62,64]];
 for(const change of changes){const l=plain(original);change(l);assert.equal(o.declared(l),true);const c=o.prepare(l);assert.equal(c.manualOnly,true);assert.equal(c.supported,false);assert.equal(c.midis,undefined);assert.equal(c.targetMidi,undefined);}
 const other=plain(original);delete other.learning.practiceType;other.learning.practiceProtocol={kind:'some-other-practice'};assert.equal(o.declared(other),false);assert.equal(o.prepare(other),null);assert.equal(o.prepare(app.lessons.find(l=>l.id==='course02-02')),null);assert.equal(o.prepare(null),null);
});
test('actual open-response MIDI,bridge,keyboard and virtual inputs do not create fixed-pattern attempts',()=>{
 for(const source of ['midi','midi-bridge','kbd','virtual']){const app=loadApp({events:true,timers}),l=fixtureLesson(app);app.setTestLesson(l);const before=JSON.stringify(app.state.learningProgress);for(const midi of [64,62,60,60,62,64,62,60,61]){app.handleNoteOn(midi,source);assert.equal(app.state.active.has(midi),true);app.handleNoteOff(midi);assert.equal(app.state.active.has(midi),false);}assert.equal(app.state.errors,0,source);assert.equal(app.state.stepIndex,0,source);assert.equal(app.state.started,false,source);assert.equal(app.state.completed,false,source);assert.equal(app.state.attemptEvents.length,0,source);assert.equal(app.state.attemptBpm,0,source);assert.equal(app.state.timer,null,source);assert.equal(app.completeLesson(),false,source);assert.equal(JSON.stringify(app.state.learningProgress),before,source);assert.match(app.currentNoteHtml(),/Свободный ответ/);}
});
test('an unsupported declared response and a forced challenge mode cannot start or award a result',()=>{
 const app=loadApp({events:true,timers}),l=fixtureLesson(app);l.learning.practiceProtocol.version=99;app.setTestLesson(l);app.state.attemptMode='challenge';const before=JSON.stringify(app.state.learningProgress);app.handleNoteOn(64,'midi');app.handleNoteOff(64);assert.equal(app.challengeEligible(),false);assert.equal(app.state.started,false);assert.equal(app.state.errors,0);assert.equal(app.state.attemptEvents.length,0);assert.equal(app.completeLesson(),false);assert.equal(app.state.completed,false);assert.equal(JSON.stringify(app.state.learningProgress),before);assert.match(app.currentNoteHtml(),/недоступ|поврежд|не поддерж/i);assert.doesNotMatch(app.currentNoteHtml(),/C4|D4|E4/);
});
test('an ordinary prepared lesson checks notes from its first correct press',()=>{
 const app=loadApp({events:true,timers});
 app.setTestLesson(app.lessons.find(l=>l.id==='course02-02'));
 assert.equal(app.challengeEligible(),true);
 app.handleNoteOn(61,'midi');
 app.handleNoteOff(61);
 assert.equal(app.state.errors,0);
 assert.equal(app.state.stepIndex,0);
 app.handleNoteOn(60,'midi');
 app.handleNoteOff(60);
 assert.equal(app.state.stepIndex,1);
 app.handleNoteOn(61,'midi');
 app.handleNoteOff(61);
 assert.equal(app.state.errors,1);
 assert.equal(app.state.stepIndex,1);
});
test('the actual keyboard suppresses fixed targets during free input and the display escapes labels',()=>{
 const keyboard={innerHTML:''},root={innerHTML:''},doc={documentElement:{style:{setProperty(){}}},addEventListener(){},getElementById:id=>({'app':root,'keyboard-root':keyboard})[id]||null,querySelector(){return null;},querySelectorAll(){return[];}};
 const app=loadApp({document:doc,timers});app.state.keyWidthMode='manual';const l=fixtureLesson(app);app.setTestLesson(l);app.handleNoteOn(64,'midi');assert.match(keyboard.innerHTML,/data-midi="64"/);assert.doesNotMatch(keyboard.innerHTML,/ current-finger| future-finger| finger-future| expected/);app.handleNoteOff(64);assert.equal(app.state.active.size,0);const html=UI.openResponseHtml(Open().prepare(l),['<img src=x onerror=alert(1)>','D4','E4'],'C4');assert.match(html,/Свободный ответ/);assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img'));assert.match(html,/самостоятельно/);
});
