'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const P=require('../piano-preparation.js'),S=require('../piano-preparation-store.js'),F=require('../piano-preparation-fragment.js'),C=require('../piano-preparation-capture.js'),A=require('../practice-assessment.js'),{loadApp}=require('./helpers/load-app.cjs');
const copy=x=>JSON.parse(JSON.stringify(x)),app=loadApp(),NOW=Date.now(),LEGACY='music-learning-piano-v1';
function environment(){const map=new Map(),queues=new Map(),access=[],storage={getItem(k){access.push(['read',k]);return map.get(k)??null;},setItem(k,v){access.push(['write',k]);map.set(k,v);}},locks={request(name,options,work){assert.ok([S.LOCK_NAME,S.fragments.LOCK_NAME,require('../piano-progress-store.js').LOCK_NAME].includes(name));assert.equal(options.mode,'exclusive');const job=(queues.get(name)||Promise.resolve()).then(()=>work({name}));queues.set(name,job.catch(()=>{}));return job;}};return {map,queues,storage,locks,access};}
function actual(){
 const e=environment(),clock={now:0},listeners=new Map();
 const timers={setInterval:()=>1,clearInterval(){}};
 const a=loadApp({events:true,web:true,clock,timers,storage:e.storage,locks:e.locks,onWindowEvent:(k,f)=>listeners.set(k,f)});
 return {...e,a,clock,listeners};
}
function events(r,n=0){const beat=60000/r.targetBpm,start=1000+n*100000,base=r.steps[0].startBeat;return r.steps.flatMap(s=>[{type:'on',source:'midi',midi:s.midis[0],at:start+(s.startBeat-base)*beat},{type:'off',midi:s.midis[0],at:start+(s.startBeat-base+s.durationBeats)*beat}]).sort((a,b)=>a.at-b.at||(a.type==='off'?-1:1));}
function input(r,n=0,mode='challenge'){const list=events(r,n);return {full:false,requirement:r,mode,bpm:r.targetBpm,observedUntil:list.at(-1).at,assisted:false,observationInterrupted:false,timedOut:false,errors:0,events:list};}
function send(e,list){for(const ev of list){e.clock.now=ev.at;if(ev.type==='on')e.a.handleNoteOn(ev.midi,'midi');else e.a.handleNoteOff(ev.midi);}}
function select(e,id='course02-06',mode='challenge'){const lesson=e.a.lessons.find(l=>l.id===id);e.a.setTestLesson(lesson);assert.equal(e.a.setPreparationScope('fragment'),true);e.a.setAttemptMode(mode);return {lesson,selection:e.a.activePreparationFragment(),requirement:e.a.activePreparationFragment().requirement};}

test('published UI profiles match both actual reading requirements and reject changed musical editions without altering sources',()=>{
 const plans=JSON.parse(fs.readFileSync('docs/piano-lesson-backlog.json','utf8')).lessons.filter(p=>p.assessmentProtocol?.kind==='notation-to-key');assert.deepEqual([...F.TARGET_IDS],plans.map(p=>p.preparationFragments[0].lessonId));
 for(const plan of plans){const id=plan.preparationFragments[0].lessonId,source=app.lessons.find(l=>l.id===id),selected=F.prepare(source),r=P.compile(plan,app.lessons).requirements[2];assert.deepEqual(selected.requirement,r);assert.deepEqual([...selected.preparationIds],plan.requires);assert.equal(Object.isFrozen(selected.requirement.steps[0].midis),true);const changed=copy(source);changed.title='Личное название';changed.description='Личная запись';assert.deepEqual(F.prepare(changed).requirement,r);changed.rhythm.steps[0].durationBeats=.5;assert.equal(F.prepare(changed),null);assert.equal(F.prepare(app.lessons.find(l=>l.id==='course02-02')),null);}
});

test('the actual five-note challenge waits for its final release, saves only a fragment and preserves every legacy/private/archive byte',async()=>{
 for(const id of F.TARGET_IDS){const e=actual(),{lesson,requirement:r}=select(e,id),raw='\n {"private.mine":{"note":"PRIVATE","history":{"old":{"keep":true}}}} \n';e.map.set(LEGACY,raw);e.a.loadLearningProgress();const old=copy(e.a.state.learningProgress),fingerprint=A.pianoSignature(lesson),list=events(r);send(e,list.slice(0,-1));assert.equal(e.a.state.completed,false);assert.equal(e.a.state.awaitingRelease,true);assert.equal(e.map.has(S.fragments.STORAGE_KEY),false);send(e,list.slice(-1));await e.a.fragmentCapture.settled();assert.equal(e.a.state.passed,true);assert.equal(e.a.state.completed,true);assert.equal(e.a.state.stepIndex,5);assert.equal(e.a.visibleStepCount(),5);assert.equal(lesson.steps.length,16);assert.equal(A.pianoSignature(lesson),fingerprint);assert.equal(e.map.get(LEGACY),raw);assert.deepEqual(copy(e.a.state.learningProgress),old);assert.equal(e.map.has(S.STORAGE_KEY),false);const h=S.fragments.parse(e.map.get(S.fragments.STORAGE_KEY),Date.now());assert.equal(h.entries.length,1);assert.deepEqual(h.entries[0].requirement,copy(r));assert.equal(h.entries[0].attempt.mode,'challenge');assert.equal(e.a.fragmentCapture.readiness(r).cleanTakes,1);}
});

test('three real routed attempts including hidden memory update only confirmed fragment progress; reset before saving does not mutate events',async()=>{
 const e=actual();let r;for(let n=0;n<3;n++){({requirement:r}=select(e,'course03-06',n===2?'memory':'challenge'));send(e,events(r,n));e.a.resetLessonState();await e.a.fragmentCapture.settled();}const h=S.fragments.parse(e.map.get(S.fragments.STORAGE_KEY),Date.now());assert.equal(h.entries.length,3);const view=e.a.fragmentCapture.readiness(r);assert.equal(view.status,'met');assert.equal(view.cleanTakes,3);assert.equal(view.memory,true);assert.equal(view.retained,false);assert.equal(e.map.has(LEGACY),false);assert.equal(h.entries[0].attempt.events.length,10);assert.notEqual(h.entries[0].attempt.events[0].at,h.entries[1].attempt.events[0].at);
});

test('missing repeated-key release, insufficient duration, manual input and disclosed/interrupted attempts never write either progress',async()=>{
 for(const mutation of ['missing-off','short','manual','assisted','interrupted']){const e=actual(),{requirement:r}=select(e),list=events(r);if(mutation==='missing-off')list.splice(3,1);if(mutation==='short')list[1].at=list[0].at+40;for(const ev of list){e.clock.now=ev.at;if(ev.type==='on')e.a.handleNoteOn(ev.midi,mutation==='manual'?'t':'midi');else e.a.handleNoteOff(ev.midi);if(mutation==='assisted')e.a.state.attemptAssisted=true;if(mutation==='interrupted')e.a.state.attemptObservationInterrupted=true;}await e.a.fragmentCapture.settled();assert.equal(e.a.state.passed,false,mutation);assert.equal(e.map.has(S.fragments.STORAGE_KEY),false,mutation);assert.equal(e.map.has(LEGACY),false,mutation);assert.equal(e.map.has(S.STORAGE_KEY),false,mutation);}
});

test('scope is locked after the first attack and freezes exact range/edition/mode/tempo; altered editions fail without parent credit',async()=>{
 const e=actual(),{requirement:r}=select(e),list=events(r);send(e,list.slice(0,1));assert.equal(e.a.setPreparationScope('whole'),false);assert.equal(e.a.state.preparationAttempt.requirement.range.lastStep,4);assert.equal(e.a.state.preparationAttempt.mode,'challenge');assert.equal(e.a.state.preparationAttempt.bpm,56);assert.equal(Object.isFrozen(e.a.state.preparationAttempt),true);assert.match(e.a.preparationScopeHtml(),/disabled/);e.a.state.lesson.rhythm.steps[0].durationBeats=.5;send(e,list.slice(1));await e.a.fragmentCapture.settled();assert.equal(e.a.state.passed,false);assert.equal(e.map.has(LEGACY),false);assert.equal(e.map.has(S.fragments.STORAGE_KEY),false);e.a.resetLessonState();assert.equal(e.a.activePreparationFragment(),null);assert.match(e.a.preparationScopeHtml(),/изменённой редакции/);
});

test('changing the actual selected MIDI input during a fragment interrupts observation before its final release',async()=>{
 const e=actual(),{requirement:r}=select(e),list=events(r);
 const first={id:'training-midi',state:'connected',connection:'open'};
 const second={id:'different-device',state:'connected',connection:'open'};
 e.a.state.midiAccess={inputs:new Map([[first.id,first],[second.id,second]])};
 e.a.selectMidiInput(first.id,false);
 for(const event of list.slice(0,-1)){
  e.clock.now=event.at;
  const pressed=event.type==='on';
  first.onmidimessage({data:[pressed?0x90:0x80,event.midi,pressed?80:0]});
 }
 e.a.selectMidiInput(second.id,false);
 assert.equal(first.onmidimessage,null);
 assert.equal(e.a.state.attemptObservationInterrupted,true);
 const last=list.at(-1);
 e.clock.now=last.at;
 second.onmidimessage({data:[0x80,last.midi,0]});
 await e.a.fragmentCapture.settled();
 assert.equal(e.a.state.passed,false);
 assert.equal(e.map.has(LEGACY),false);
 assert.equal(e.map.has(S.fragments.STORAGE_KEY),false);
});

test('normal full mode, other lessons and piece navigation retain their original range, tempo and legacy behavior',async()=>{
 const e=actual(),catalogBefore=copy(e.a.catalogSnapshot());delete catalogBefore.savedAt;const {lesson}=select(e),during=copy(e.a.catalogSnapshot());delete during.savedAt;assert.deepEqual(during,catalogBefore);assert.equal(e.a.setPreparationScope('whole'),true);assert.equal(e.a.practiceRange().end,16);assert.equal(e.a.state.playbackBpm,62);assert.equal(e.a.visibleStepCount(),16);assert.equal(e.a.activePreparationFragment(),null);const r=P.compile({id:'full-parent',hand:'right',requires:[lesson.id]},[lesson]).requirements[0];send(e,events(r));assert.equal(e.a.state.passed,true);assert.equal(e.a.state.learningProgress[lesson.id].cleanTakes,1);assert.equal(e.map.has(S.fragments.STORAGE_KEY),false);e.a.resetLessonState();assert.equal(e.a.setPreparationScope('fragment'),true);e.a.selectLesson('course03-02');assert.equal(e.a.activePreparationFragment(),null);assert.equal(e.a.visibleStepCount(),10);e.a.setContentSection('pieces');assert.equal(e.a.activePreparationFragment(),null);assert.equal(e.a.state.attemptMode,'practice');
});

test('compact/expanded/hidden material and all memory DOM paths protect the bounded preparation rather than exposing its parent notes',()=>{
 const e=actual();select(e);e.a.state.learningMaterialMode='compact';let material=e.a.learningMaterialHtml();assert.match(material,/C4–E4/);assert.doesNotMatch(material,/Послушай пять равных/);e.a.state.learningMaterialMode='expanded';material=e.a.learningMaterialHtml();assert.match(material,/Техническая адаптация проекта/);assert.match(material,/пять равных четвертей/);assert.doesNotMatch(material,/F4|G4/);e.a.state.learningMaterialMode='hidden';assert.equal(e.a.learningMaterialHtml(),'');e.a.state.learningMaterialMode='expanded';e.a.state.attemptMode='memory';assert.equal(e.a.learningMaterialHtml(),'');assert.doesNotMatch(e.a.preparationScopeHtml(),/C4|D4|E4|56|<select|five/);assert.doesNotMatch(e.a.currentNoteHtml(),/C4|D4|E4/);assert.doesNotMatch(e.a.scoreViewHtml(),/data-score-step|C4|D4|E4/);e.a.state.attemptMode='practice';assert.equal((e.a.scoreViewHtml().match(/data-score-step="[0-9]+"/g)||[]).length,5);assert.doesNotMatch(e.a.currentNoteHtml(),/F4|G4/);
});

test('fragment save failure remains recoverable with unload protection and both raw journals; exact retry never re-grades the parent',async()=>{
 const e=actual(),{requirement:r}=select(e),raw=' {"private":"keep archived history"} ';e.map.set(LEGACY,raw);const set=e.storage.setItem;e.storage.setItem=(k,v)=>{if(k===S.fragments.STORAGE_KEY)throw Error('quota');set(k,v);};send(e,events(r));await e.a.fragmentCapture.settled();assert.equal(e.a.state.passed,true);assert.equal(e.a.fragmentCapture.snapshot().pendingCount,1);assert.equal(e.a.fragmentCapture.readiness(r).cleanTakes,0);assert.match(e.a.preparationLogHtml(),/Не удалось сохранить|Повторить сохранение/);let prevented=false;e.listeners.get('beforeunload')({preventDefault(){prevented=true;}});assert.equal(prevented,true);await e.a.preparePreparationExport();let bundle=JSON.parse(e.a.state.preparationExportText);assert.equal(bundle.schemaVersion,2);assert.equal(bundle.journals.fragments.recoveryEntries.length,1);assert.equal(bundle.journals.whole.storageStatus,'ready');assert.equal(bundle.legacy.raw,raw);e.storage.setItem=set;await e.a.fragmentCapture.retry();assert.equal(e.map.get(LEGACY),raw);assert.equal(e.a.state.preparationExportText,'');assert.equal(e.a.fragmentCapture.readiness(r).cleanTakes,1);await e.a.preparePreparationExport();bundle=JSON.parse(e.a.state.preparationExportText);assert.equal(bundle.journals.fragments.recoveryEntries.length,0);assert.equal(bundle.journals.fragments.storedHistory.entries.length,1);prevented=false;e.listeners.get('beforeunload')({preventDefault(){prevented=true;}});assert.equal(prevented,false);
});

test('combined export retains a corrupt raw fragment history and reports an incomplete copy without changing whole or legacy data',async()=>{
 const e=actual();e.map.set(S.fragments.STORAGE_KEY,'{BROKEN-ARCHIVE');e.map.set(LEGACY,' RAW-LEGACY ');await e.a.preparePreparationExport();const bundle=JSON.parse(e.a.state.preparationExportText);assert.equal(bundle.completeCopy,false);assert.equal(bundle.journals.whole.storageStatus,'ready');assert.equal(bundle.journals.fragments.storageStatus,'unavailable');assert.equal(bundle.journals.fragments.storedHistoryRaw,'{BROKEN-ARCHIVE');assert.equal(bundle.legacy.raw,' RAW-LEGACY ');assert.equal(e.map.get(S.fragments.STORAGE_KEY),'{BROKEN-ARCHIVE');assert.equal(e.map.get(LEGACY),' RAW-LEGACY ');
});

test('a changing journal during combined export is detected before an obsolete JSON copy reaches the UI',async()=>{
 const e=actual(),original=e.a.fragmentCapture.exportJournal;e.a.fragmentCapture.exportJournal=async()=>{const source=e.a.lessons.find(l=>l.id==='detail-p-release-01'),r=P.compile({id:'full-release',hand:'right',requires:[source.id]},[source]).requirements[0];e.a.setTestLesson(source);e.a.setAttemptMode('challenge');send(e,events(r));await e.a.preparationCapture.settled();return original();};await e.a.preparePreparationExport();assert.equal(e.a.state.preparationExportText,'');assert.match(e.a.state.preparationExportNotice,/изменился во время копирования/);
});

test('a stored ID collision never hides the different unsaved performance from recovery export',async()=>{
 const e=environment(),source=app.lessons.find(l=>l.id==='course02-06'),r=F.prepare(source).requirement,store=S.fragments.create(e),first={schemaVersion:1,attemptId:'collision',requirementKey:r.key,capturedAt:NOW,...input(r)};assert.equal((await store.append({requirement:r,attempt:first},{now:NOW})).status,'saved');const capture=C.createFragments({store,now:()=>NOW,id:()=>first.attemptId});assert.equal((await capture.capture(source,input(r,1))).status,'unsaved');const exported=await capture.exportJournal();assert.equal(exported.storedHistory.entries.length,1);assert.equal(exported.recoveryEntries.length,1);assert.equal(capture.snapshot().pendingCount,1);assert.notEqual(exported.recoveryEntries[0].attempt.events[0].at,first.events[0].at);
});

test('fragment producer refuses practice, wrong scope, copied or stale requirements and any unreviewed source edition',async()=>{
 const e=environment(),source=app.lessons.find(l=>l.id==='course02-06'),r=F.prepare(source).requirement,capture=C.createFragments({store:S.fragments.create(e),now:()=>NOW,id:()=>String(Math.random())});for(const change of [i=>i.mode='practice',i=>i.full=true,i=>i.requirement.key+='stale',i=>i.requirement.targetBpm=1]){const i=copy(input(r));change(i);assert.equal((await capture.capture(source,i)).status,'not-recorded');}const changed=copy(source);changed.fingeringSpec.steps[0][0].num=2;assert.equal((await capture.capture(changed,input(r))).status,'not-recorded');assert.equal(e.map.size,0);
});
