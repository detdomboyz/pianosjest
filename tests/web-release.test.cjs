'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {once}=require('node:events');
const {buildWeb,ASSETS}=require('../tools/build-web.cjs');
const {makeWebServer}=require('../tools/serve-web.cjs');
const {trainerQuery,trainerUrl}=require('../site-navigation.js');
const {loadApp}=require('./helpers/load-app.cjs');
const ROOT=path.resolve(__dirname,'..');
const OUT=fs.mkdtempSync(path.join(ROOT,'tmp','web-release-test-'));
const CONTENT_KEY='piano-blind-trainer-content-v20';
// Remove only this fixture after all tests; resolve the D: junction first.
test.after(()=>{
  const physical=fs.realpathSync(OUT);
  assert.equal(path.dirname(physical),fs.realpathSync(path.join(ROOT,'tmp')));
  assert.ok(path.basename(physical).startsWith('web-release-test-'));
  fs.rmSync(physical,{recursive:true,force:true});
});

test('shared-host service names cannot shadow another portal app through automatic Compose DNS aliases',()=>{
  const config=fs.readFileSync(path.join(ROOT,'deploy/shared-host/compose.yaml'),'utf8');
  const services=config.split(/^services:\s*$/m)[1].split(/^networks:\s*$/m)[0];
  const names=[...services.matchAll(/^  ([a-zA-Z0-9_-]+):\s*$/gm)].map(m=>m[1]);
  assert.ok(names.length>0);assert.ok(names.every(name=>name.startsWith('melodiajest-')),'Compose automatically advertises every service name, even with explicit network aliases');
  assert.match(services,/container_name: melodiajest-/);
  const aliases=[...services.matchAll(/aliases:\s*\[([^\]]*)\]/g)].flatMap(m=>m[1].split(',').map(s=>s.trim().replace(/^['"]|['"]$/g,'')));
  assert.ok(aliases.every(name=>!['web','app','gateway','db'].includes(name)));
});

test('public export contains only declared browser assets, never personal/native/server files',()=>{
  const release=buildWeb({outDir:OUT});
  assert.equal(release.storage,'browser');assert.equal(release.nativeCompanion,false);
  assert.deepEqual(fs.readdirSync(OUT).sort(),[...ASSETS,'web-runtime.js','web-release.json'].sort());
  for(const forbidden of ['trainer-content.json','midi-keyboard-settings.ini','server.cjs','midi-keyboard.ps1','AGENTS.md','.git'])assert.ok(!fs.existsSync(path.join(OUT,forbidden)));
  const html=fs.readFileSync(path.join(OUT,'index.html'),'utf8');
  assert.ok(html.indexOf('src="web-runtime.js"')<html.indexOf('src="chopin-theme.js"'));
  assert.throws(()=>buildWeb({outDir:ROOT}),/subdirectory/);
  fs.writeFileSync(path.join(OUT,'personal-draft.json'),'private');
  assert.throws(()=>buildWeb({outDir:OUT}),/Unexpected files/);
  fs.unlinkSync(path.join(OUT,'personal-draft.json'));
});

test('static preview rejects API mutations, native launch, source files and encoded traversal',async t=>{
  buildWeb({outDir:OUT});const server=makeWebServer({root:OUT});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));
  const base='http://127.0.0.1:'+server.address().port;
  for(const url of ['/','/piano-learning-ui.js','/web-runtime.js'])assert.equal((await fetch(base+url)).status,200);
  const image=await fetch(base+'/login-piano.webp');
  assert.equal(image.headers.get('content-type'),'image/webp');
  assert.equal(Buffer.from(await image.arrayBuffer()).subarray(8,12).toString(),'WEBP');
  const stickers=await fetch(base+'/stickers.svg');
  assert.equal(stickers.status,200);
  assert.equal(stickers.headers.get('content-type'),'image/svg+xml');
  assert.match(await stickers.text(),/<symbol id="play" viewBox="0 0 24 24"/);
  for(const name of ['altcha-3.2.2.min.js','altcha-ru-3.2.2.js']){
    const response=await fetch(base+'/'+name);
    assert.equal(response.status,200);
    assert.equal(response.headers.get('content-type'),'text/javascript; charset=utf-8');
  }
  assert.equal((await fetch(base+'/service/vendor/altcha-lib/pow.js')).status,404);
  for(const url of ['/api/content','/api/midi-keyboard/launch','/api/midi-bridge/events','/server.cjs','/trainer-content.json','/%2e%2e%2fserver.cjs'])assert.equal((await fetch(base+url)).status,404,url);
  for(const url of ['/api/content','/api/midi-keyboard/launch','/'])assert.equal((await fetch(base+url,{method:'POST',body:'{}'})).status,405,url);
});

test('friendly routes resolve directly, preserve the old query and only serve public files',async t=>{
  buildWeb({outDir:OUT,service:true});
  const server=makeWebServer({root:OUT});
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));
  const base='http://127.0.0.1:'+server.address().port;
  for(const [url,file] of [
    ['/account','account.html'],['/account?mode=register','account.html'],
    ['/trainer','trainer.html'],['/trainer/pieces','trainer.html'],['/trainer/pieces/mel201','trainer.html'],
    ['/trainer/lessons/course01-01?challenge=1','trainer.html'],['/trainer/library/entry-1','trainer.html'],
    ['/trainer/publications/entry-2','trainer.html']
  ]){
    const response=await fetch(base+url,{redirect:'manual'});
    assert.equal(response.status,200,url);
    assert.match(response.headers.get('content-type'),/^text\/html/,url);
    assert.equal(await response.text(),fs.readFileSync(path.join(OUT,file),'utf8'),url);
  }
  for(const [oldUrl,newUrl] of [
    ['/account.html?mode=register','/account?mode=register'],
    ['/account.html?network=choose','/account?network=choose'],
    ['/trainer.html?section=pieces&lesson=mel201','/trainer?section=pieces&lesson=mel201'],
    ['/trainer/pieces/mel201/?challenge=1','/trainer/pieces/mel201?challenge=1']
  ]){
    const response=await fetch(base+oldUrl,{redirect:'manual'});
    assert.equal(response.status,308,oldUrl);
    assert.equal(response.headers.get('location'),newUrl,oldUrl);
  }
  for(const url of ['/trainer/pieces/mel201/extra','/trainer/missing','/trainer/private/server.cjs']){
    assert.equal((await fetch(base+url,{redirect:'manual'})).status,404,url);
  }
});

test('trainer URLs restore the selected material and keep challenge and result options',()=>{
  const origin='https://melodiajest.ru';
  const legacy=new URL('/trainer.html?section=pieces&lesson=mel201&diagnostics=full#keys',origin);
  assert.equal(trainerUrl(trainerQuery(legacy),legacy.hash),'/trainer/pieces/mel201?diagnostics=full#keys');
  const deep=new URL('/trainer/lessons/course01-01?attempt=attempt-id&lesson=other',origin);
  assert.equal(trainerQuery(deep).get('lesson'),'course01-01');
  assert.equal(trainerQuery(deep).get('section'),'learning');
  assert.equal(trainerUrl(trainerQuery(deep)),'/trainer/lessons/course01-01?attempt=attempt-id');
  assert.equal(trainerUrl({lesson:'course01-01',challenge:'1'}),'/trainer/lessons/course01-01?challenge=1');
  assert.equal(trainerQuery(new URL('/trainer/publications/entry-2',origin)).get('publication'),'entry-2');
  assert.equal(trainerQuery(new URL('/trainer/library/entry-1',origin)).get('privateMelody'),'entry-1');
  assert.equal(trainerUrl({privateMelody:'entry-1',publication:'entry-2'}),'/trainer?privateMelody=entry-1&publication=entry-2');
  assert.equal(trainerUrl({section:'pieces',lesson:'моя/мелодия'}),'/trainer/pieces?lesson=%D0%BC%D0%BE%D1%8F%2F%D0%BC%D0%B5%D0%BB%D0%BE%D0%B4%D0%B8%D1%8F');
  assert.equal(trainerUrl({lesson:'piece\n'}),'/trainer?lesson=piece%0A');
  assert.equal(trainerUrl(),'/trainer');
});

test('the left rail identifies the specific destination on direct and legacy links',()=>{
  const {portalDestination}=require('../site-navigation.js');
  const origin='https://melodiajest.ru';
  for(const [path,destination] of [
    ['/#course','/#course'],['/#progress','/#progress'],['/?settings=1','/?settings=1'],
    ['/trainer/lessons/course01-01?challenge=1','/trainer/lessons'],
    ['/trainer/pieces/mel201?view=full','/trainer/pieces'],
    ['/trainer.html?section=pieces&lesson=mel201','/trainer/pieces'],
    ['/trainer/library/entry-1','/account#library'],
    ['/trainer/publications/entry-2','/account#public-music'],
    ['/account#preferences','/account#preferences'],
    ['/account#security','/account#profile'],
    ['/account?mode=register','/account#profile']
  ]) assert.equal(portalDestination(new URL(path,origin)),destination,path);
  assert.equal(portalDestination(new URL('/trainer',origin),'pieces'),'/trainer/pieces');
});

test('training pages keep distinct views and the lesson list starts closed',()=>{
  const {homeView,catalogStartsOpen}=require('../site-navigation.js');
  const origin='https://melodiajest.ru';
  assert.equal(homeView('#course'),'course');
  assert.equal(homeView('#progress'),'progress');
  assert.equal(homeView(''),'home');
  assert.equal(catalogStartsOpen(new URL('/trainer/lessons',origin),'learning'),false);
  assert.equal(catalogStartsOpen(new URL('/trainer/lessons/course01-01',origin),'learning'),false);
  assert.equal(catalogStartsOpen(new URL('/trainer/lessons/course01-01?challenge=1',origin),'learning'),false);
  assert.equal(catalogStartsOpen(new URL('/trainer/lessons/course01-01?attempt=11111111-1111-1111-1111-111111111111',origin),'learning'),false);
  assert.equal(catalogStartsOpen(new URL('/trainer/pieces',origin),'pieces'),true);
  assert.equal(catalogStartsOpen(new URL('/trainer/pieces/mel201',origin),'pieces'),false);
});

test('the result can re-open without taking space in the lesson toolbar',()=>{
  const css=fs.readFileSync(path.join(ROOT,'site-theme.css'),'utf8');
  assert.match(css,/\.portal-lesson-tools \[data-practice-panel="outcome"\]\s*\{[^}]*position:\s*fixed\s*;/);
});

test('lesson controls include the live counters and omit them for an unscored response',()=>{
  const serviceClient={storage:{getItem(){return null;}}};
  const app=loadApp({serviceClient,events:true});
  const lesson=app.lessons.find(item=>item.id==='course01-01');
  app.setTestLesson(lesson);
  const toolbar=app.portalHeroHtml(true).split('<div class="portal-lesson-toolbar">')[1];
  assert.ok(toolbar);
  assert.match(toolbar,/<section class="stats portal-practice-stats" aria-label="Ход занятия">/);
  const css=fs.readFileSync(path.join(ROOT,'site-theme.css'),'utf8');
  assert.match(css,/\.portal-lesson-toolbar \.portal-practice-stats\s*\{[^}]*margin:\s*0\s*;/);
  const counters=[...toolbar.matchAll(/<strong id="(stat-[^"]+)">([^<]+)<\/strong>/g)]
    .map(([,id,value])=>[id,value]);
  assert.deepEqual(counters,[
    ['stat-status','Ожидание'],['stat-elapsed','0.0 c'],
    ['stat-errors',`0 / ${lesson.maxErrors}`],['stat-rhythm','выкл.'],['stat-left','8']
  ]);
  assert.match(toolbar,/<small>Лимит<\/small><strong>50 c<\/strong>/);
  app.setTestLesson({...lesson,learning:{...lesson.learning,practiceType:'open-response'}});
  assert.doesNotMatch(app.portalHeroHtml(false),/portal-practice-stats|stat-elapsed/);
});

function midiPortalFixture(){
  const guide={hidden:true},guideBody={scrollTop:0,clientHeight:250};
  const trigger={dataset:{practicePanel:'guide'},focus(){},setAttribute(){}};
  const root={querySelectorAll:()=>[trigger],querySelector:()=>trigger,addEventListener(){}};
  const windowEvents=new Map(),documentEvents=new Map(),clock={now:100};
  const listen=(events,name,fn)=>events.set(name,[...(events.get(name)||[]),fn]);
  let focused=true;
  const document={
    getElementById:id=>({app:root,'trainer-guide':guide}[id]||null),
    querySelector:selector=>selector==='#trainer-guide .trainer-float-body'?guideBody:null,
    visibilityState:'visible',hasFocus:()=>focused,
    addEventListener:(name,fn)=>listen(documentEvents,name,fn),
  };
  const casio={id:'casio',name:'CASIO USB-MIDI',state:'connected',connection:'open'};
  const access={inputs:new Map([[casio.id,casio]])};
  const pending=new Map();
  let nextTimer=0;
  const timers={
    setTimeout(fn){pending.set(++nextTimer,fn);return nextTimer;},
    clearTimeout(id){pending.delete(id);},
    setInterval(){return 1;},clearInterval(){},
  };
  const serviceClient={storage:{getItem:()=>null},checkSession:async()=>{}};
  const app=loadApp({document,clock,events:true,serviceClient,timers,onWindowEvent:(name,fn)=>listen(windowEvents,name,fn),requestMIDIAccess:async()=>access});
  app.setTestLesson(app.lessons.find(lesson=>lesson.id==='course01-01'));
  const send=(status,midi,velocity,timeStamp=clock.now)=>casio.onmidimessage?.({data:[status,midi,velocity],timeStamp});
  const press=midi=>send(0x90,midi,76),release=midi=>send(0x90,midi,0);
  const chord=[41,42,43];
  return {app,guide,guideBody,casio,access,press,release,chord,clock,send,
    visibility(value){document.visibilityState=value;documentEvents.get('visibilitychange')?.forEach(fn=>fn());},
    focus(value){focused=value;windowEvents.get(value?'focus':'blur')?.forEach(fn=>fn());},
    flush(){
    const callbacks=[...pending.values()];
    pending.clear();
    callbacks.forEach(callback=>callback());
  }};
}

test('the guide chord opens and closes silently and MIDI scroll moves only the guide',async()=>{
  const {app,guide,guideBody,press,release,chord,flush}=midiPortalFixture();
  await app.connectMidi();
  assert.match(app.portalHeroHtml(true),/F2 \+ F♯2 \+ G2/);
  assert.match(app.portalGuideControlsHtml(),/Вверх <kbd>C3<\/kbd>.*Вниз <kbd>D3<\/kbd>/);
  chord.forEach(press);
  assert.equal(guide.hidden,false);
  release(chord[0]);
  press(chord[0]);
  assert.equal(guide.hidden,false,'a chord cannot toggle again before its keys are released');
  chord.forEach(release);
  press(50);
  press(50);
  release(50);
  assert.equal(guideBody.scrollTop,200);
  press(48);
  release(48);
  assert.equal(guideBody.scrollTop,0);
  chord.forEach(press);
  chord.forEach(release);
  flush();
  assert.equal(guide.hidden,true);
  assert.equal(app.state.started,false);
  assert.equal(app.state.errors,0);
  assert.equal(app.state.attemptEvents.length,0);
});

test('ordinary MIDI notes are played and the connect action comes back after unplugging',async()=>{
  const {app,casio,access,press,release,flush}=midiPortalFixture();
  assert.match(app.portalHeroHtml(true),/id="midi-btn"/);
  await app.connectMidi();
  assert.doesNotMatch(app.portalHeroHtml(true),/id="midi-btn"/);
  assert.match(app.portalMidiSettingsHtml(),/CASIO USB-MIDI/);
  const key=Object.keys(app.KEY_MAP).find(key=>app.KEY_MAP[key]===41);
  app.setTestLesson(app.makeLesson('low-f','test','Низкая F','',key+key));
  press(41);
  assert.equal(app.state.stepIndex,1,'an expected F2 is played immediately');
  release(41);
  press(42);
  assert.equal(app.state.errors,0);
  flush();
  assert.equal(app.state.errors,1,'an incomplete guide chord returns to normal note handling');
  casio.state='disconnected';
  access.inputs.delete(casio.id);
  access.onstatechange();
  assert.equal(casio.onmidimessage,null);
  assert.equal(app.state.active.size,0);
  assert.match(app.portalHeroHtml(false),/id="midi-btn"/);
  casio.state='connected';
  access.inputs.set(casio.id,casio);
  access.onstatechange();
  assert.doesNotMatch(app.portalHeroHtml(true),/id="midi-btn"/);
});

test('only the first target note starts the lesson and its recording',async()=>{
  const {app,press,release,clock}=midiPortalFixture();
  await app.connectMidi();
  for(let i=0;i<5;i++){
    press(74);
    release(74);
  }
  app.handleNoteOn(app.KEY_MAP.d,'d');
  app.handleNoteOff(app.KEY_MAP.d);
  app.handleNoteOn(62);
  assert.equal(app.state.active.has(62),true,'a warm-up note can still be played');
  assert.equal(app.state.started,false);
  assert.equal(app.state.stepIndex,0);
  assert.equal(app.state.timer,null);
  assert.equal(app.state.attemptBpm,0);
  assert.equal(app.state.errors,0);
  assert.equal(app.lessonStatusText(),'Ожидание');
  assert.equal(app.state.attemptEvents.length,0);

  clock.now+=100;
  press(60);
  assert.equal(app.state.started,true);
  assert.equal(app.state.startAt,clock.now);
  assert.equal(app.state.stepIndex,1);
  assert.equal(app.state.errors,0);
  assert.equal(app.lessonStatusText(),'Идёт урок');
  app.handleNoteOff(62);
  assert.equal(app.state.attemptEvents.length,1,'releasing a warm-up note is outside the recording');
  assert.equal(app.state.attemptEvents[0].midi,60);
  release(60);
  press(74);
  release(74);
  assert.equal(app.state.errors,1,'a wrong note during the lesson counts');
  assert.deepEqual(Array.from(app.state.attemptEvents,event=>[event.type,event.midi]),[
    ['on',60],['off',60],['on',74],['off',74]
  ]);
  app.resetLessonState();
  press(74);
  release(74);
  assert.equal(app.state.errors,0);
  assert.equal(app.state.attemptEvents.length,0);
});

test('any required note of an opening chord can start a memory attempt',async()=>{
  const {app,press,release}=midiPortalFixture();
  await app.connectMidi();
  app.setTestLesson(app.makeLesson('opening-chord','test','Аккорд','','[ty] u'));
  app.state.attemptMode='memory';
  press(65);
  assert.equal(app.state.started,false);
  assert.equal(app.state.errors,0);
  press(62);
  assert.equal(app.state.started,true);
  assert.equal(app.state.stepIndex,0);
  release(65);
  press(67);
  release(67);
  assert.equal(app.state.errors,1);
  press(60);
  assert.equal(app.state.stepIndex,1,'both required notes finish the chord');
  release(62);
  release(60);
  assert.deepEqual(Array.from(app.state.attemptEvents,event=>[event.type,event.midi]),[
    ['on',62],['on',67],['off',67],['on',60],['off',62],['off',60]
  ]);
});

test('a hidden lesson ignores 800 MIDI keypresses and remains ready when visible again',async()=>{
  const {app,casio,press,release,clock,visibility}=midiPortalFixture();
  await app.connectMidi();
  visibility('hidden');
  for(let i=0;i<800;i++){
    clock.now+=42;
    press(60);release(60);
  }
  assert.equal(app.state.stepIndex,0);
  assert.equal(app.state.attemptEvents.length,0);
  assert.equal(app.state.completed,false);
  assert.equal(casio.onmidimessage,null);
  visibility('visible');
  clock.now+=1;
  press(60);
  assert.equal(app.state.stepIndex,1);
  assert.equal(app.state.selectedInput,casio);
});

test('after focus returns the MIDI input drops delayed notes but plays fresh notes immediately',async()=>{
  const {app,press,release,clock,send,focus}=midiPortalFixture();
  await app.connectMidi();
  focus(false);
  const old=clock.now+500;
  clock.now+=30*60*1000;
  focus(true);
  for(let i=0;i<800;i++){
    send(0x90,60,76,old+i*10);
    send(0x80,60,0,old+i*10+5);
  }
  assert.equal(app.state.stepIndex,0);
  assert.equal(app.state.attemptEvents.length,0);
  clock.now+=1;
  press(60);
  send(0x80,60,0,old);
  assert.equal(app.state.active.has(60),true,'an old release cannot cut off a fresh note');
  release(60);
  assert.equal(app.state.stepIndex,1);
  assert.equal(app.state.active.size,0);
});

test('leaving a MIDI lesson cancels pending guide keys and clears an incomplete take',async()=>{
  const {app,guide,casio,chord,press,release,clock,focus,flush}=midiPortalFixture();
  await app.connectMidi();
  press(chord[0]);
  focus(false);
  flush();
  assert.equal(guide.hidden,true);
  assert.equal(app.state.attemptEvents.length,0);
  focus(true);
  clock.now+=1;
  app.state.playbackBpm=48;
  press(60);
  assert.equal(app.state.active.has(60),true);
  assert.equal(app.state.stepIndex,1);
  focus(false);
  assert.equal(app.state.active.size,0);
  assert.equal(app.state.stepIndex,0);
  assert.equal(app.state.started,false);
  assert.equal(app.state.attemptEvents.length,0);
  assert.equal(app.state.playbackBpm,48);
  assert.equal(app.state.selectedInput,casio);
  focus(true);
  clock.now+=1;
  release(60);
  assert.equal(app.state.attemptEvents.length,0);
  press(60);
  assert.equal(app.state.stepIndex,1);
});

test('the portal puts the score in one work area and keeps the current target accessible',()=>{
  const serviceClient={storage:{getItem(){return null;}}};
  const portal=loadApp({serviceClient,events:true});
  portal.setTestLesson(portal.lessons.find(lesson=>lesson.id==='course01-01'));
  const workspace=portal.practiceWorkbenchHtml(true);
  assert.match(workspace,/<section class="workbench" aria-label="Практика" data-score-size="half"><div class="stage">/);
  assert.match(workspace,/value="half" selected>По экрану</);
  assert.match(workspace,/data-practice-panel="target" aria-controls="trainer-target"[^>]*>.*<strong class="trainer-cue-pitches">C4<\/strong>/);
  assert.match(workspace,/id="feedback"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.match(workspace,/class="rhythm-hold-track"/);
  assert.doesNotMatch(workspace,/training-top|side-card/);
  portal.state.attemptMode='memory';
  assert.doesNotMatch(portal.practiceWorkbenchHtml(true),/data-practice-panel="target"|trainer-cue-pitches|data-score-step/);

  const local=loadApp({events:true});
  const original=local.practiceWorkbenchHtml(true);
  assert.match(original,/class="training-top"/);
  assert.match(original,/<aside class="side-card">[\s\S]*id="current-note-content"/);
});

test('service export builds its course hub and trainer from their canonical sources without a second music algorithm',()=>{
  const exported=buildWeb({outDir:OUT,service:true});assert.equal(exported.gameVersion,1);assert.equal(exported.personalProgress,'database-and-versioned-browser-history');assert.deepEqual(exported.sourceEntries,{'index.html':'learn.html','trainer.html':'index.html'});
  const {version,webVersion=version}=require('../package.json');
  const byVersion=new Intl.Collator('en',{numeric:true});
  assert.equal(exported.version,[version,webVersion].sort(byVersion.compare).at(-1));
  assert.equal(fs.readFileSync(path.join(OUT,'index.html'),'utf8'),fs.readFileSync(path.join(ROOT,'learn.html'),'utf8'));
  const original=fs.readFileSync(path.join(ROOT,'index.html'),'utf8')
    .replace('<script src="site-navigation.js"></script>','')
    .replace('<script src="chopin-theme.js">','<template id="trainer-program">\n<script src="chopin-theme.js">')
    .replace('</body>','</template>\n<script src="web-runtime.js"></script>\n<script src="site-navigation.js"></script>\n</body>')
    .replace('<head>','<head>\n  <base href="/">');
  assert.equal(fs.readFileSync(path.join(OUT,'trainer.html'),'utf8'),original);
  assert.match(original,/<base href="\/">[\s\S]*?<script src="web-runtime\.js">/);
  const runtime=fs.readFileSync(path.join(OUT,'web-runtime.js'),'utf8');
  assert.match(runtime,/serviceVersion:1,gameVersion:1/);
  assert.ok(runtime.includes('version:'+JSON.stringify(exported.version)));
  const account=fs.readFileSync(path.join(OUT,'account.html'),'utf8');
  const entry=account.match(/<aside class="auth-entry"[^>]*>[\s\S]*?<\/aside>/)?.[0]||'';
  assert.match(entry,/<img\b[^>]*src="login-piano\.webp"[^>]*width="\d+"[^>]*height="\d+"[^>]*alt=""/);
  assert.match(entry,/<a\b[^>]*href="\/trainer"[^>]*>[\s\S]*?Попробовать без входа<\/a>/);
  assert.match(account,/<button id="show-login"[^>]*>Войти<\/button>/);
  assert.match(account,/<button id="show-register"[^>]*>Вступить<\/button>/);
  assert.match(account,/id="network-sign-in"[^>]*>[\s\S]*?<span>Войти через SSO<\/span>/);
  const methods=account.slice(account.indexOf('id="portal-login"'),account.indexOf('id="auth-divider"'));
  assert.doesNotMatch(methods,/<details\b|id="(?:libreta|praicer)-sign-in"|Другие способы входа/);
  assert.equal((methods.match(/<button\b/g)||[]).length,3);
  assert.match(account,/id="libreta-link"[^>]*data-libreta-mode="link"/);
  assert.match(account,/id="praicer-link"[^>]*data-praicer-mode="link"/);
  const google=methods.match(/<button[^>]*data-libreta-mode="login"[^>]*data-provider="google"[^>]*>[\s\S]*?<\/button>/)?.[0]||'';
  const yandex=methods.match(/<button[^>]*data-libreta-mode="login"[^>]*data-provider="yandex"[^>]*>[\s\S]*?<\/button>/)?.[0]||'';
  assert.match(google,/<img src="data:image\/png;base64,iVBOR[^"]+"[^>]*alt="">/);
  assert.match(google,/<span data-label><span class="auth-provider-prefix">Войти через <\/span>Google<\/span>/);
  assert.match(yandex,/<svg[^>]*aria-hidden="true"[^>]*>[\s\S]*?fill="#FC3F1D"[\s\S]*?<\/svg>/);
  assert.match(yandex,/<span data-label><span class="auth-provider-prefix">Войти с <\/span>Яндекс ID<\/span>/);
  assert.match(account,/<div class="auth-captcha"[^>]*role="group"[^>]*aria-label="Проверка безопасности"/);
  const stickers=fs.readFileSync(path.join(OUT,'stickers.svg'),'utf8');
  const symbols=new Set([...stickers.matchAll(/<symbol id="([^"]+)"/g)].map(match=>match[1]));
  for(const name of ['index.html','trainer.html','account.html']){
    const page=fs.readFileSync(path.join(OUT,name),'utf8');
    assert.match(page,/href="stickers\.css"/,name);
    assert.match(page,/src="stickers\.js"/,name);
    for(const [,icon] of page.matchAll(/<use href="stickers\.svg#([^"]+)"/g)) assert.ok(symbols.has(icon),name+' uses sticker '+icon);
  }
});

test('phone overview defers the trainer and keeps the selected lesson in the full-mode link',async()=>{
  buildWeb({outDir:OUT,service:true});
  const runtime=fs.readFileSync(path.join(OUT,'web-runtime.js'),'utf8');
  const navigation=fs.readFileSync(path.join(OUT,'site-navigation.js'),'utf8');
  function boot(href,phone,trainer=true) {
    const scripts=[];
    const assigned={};
    const program={
      content:{
        querySelectorAll:()=>['chopin-theme.js','fingering.js'].map(src=>({getAttribute:()=>src})),
        querySelector:()=>({textContent:'/* trainer entry */'})
      },
      before(script){scripts.push(script);},
      replaceWith(script){assigned.main=script.textContent;}
    };
    const app={hidden:false,append(){}},overview={hidden:true},link={};
    const document={
      body:{dataset:{}},
      documentElement:{dataset:{}},
      getElementById:id=>({'trainer-program':trainer?program:null,app,'trainer-overview':overview,'trainer-open-full':link})[id],
      createElement:()=>({setAttribute(){}})
    };
    const scope=vm.createContext({document,location:{href},URL,URLSearchParams,window:{},matchMedia(query){assigned.media=query;return {matches:phone};}});
    vm.runInContext(runtime,scope);
    vm.runInContext(navigation,scope);
    return {scripts,assigned,app,overview,link,phoneOverview:document.documentElement.dataset.phoneOverview};
  }
  const lesson='https://melodiajest.ru/trainer/lessons/course01-01?challenge=1#notes';
  const mobile=boot(lesson,true);
  assert.match(mobile.assigned.media,/\(pointer: coarse\)/);
  assert.equal(mobile.app.hidden,true);
  assert.equal(mobile.overview.hidden,false);
  assert.equal(mobile.scripts.length,0);
  assert.equal(mobile.link.href,lesson.replace('#notes','&view=full#notes'));
  assert.equal(boot('https://melodiajest.ru/',true,false).phoneOverview,'');
  assert.equal(boot('https://melodiajest.ru/',false,false).phoneOverview,undefined);
  for(const entry of [boot(lesson,false),boot(mobile.link.href,true)]){
    assert.equal(entry.overview.hidden,true);
    assert.equal(entry.app.hidden,false);
    assert.deepEqual(entry.scripts.map(script=>[script.src,script.async]),[['chopin-theme.js',false],['fingering.js',false]]);
    entry.scripts[0].onload();
    assert.equal(entry.assigned.main,undefined);
    entry.scripts[1].onload();
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(entry.assigned.main,'/* trainer entry */');
  }
});

test('the pinned piano contains keys without display settings in both views',()=>{
  const serviceClient={storage:{getItem(){return null;},setItem(){throw Error('No personal writes');}}};
  const app=loadApp({serviceClient});
  app.state.showOctaveStart=true;
  app.state.keyboardSize=88;
  app.state.keyboardView='full';
  const panel=app.keyboardPanelHtml();
  assert.match(panel,/class="keyboard-panel" role="region" aria-label="Клавиши пианино"/);
  assert.doesNotMatch(panel,/<h[1-6]\b|Виртуальное пианино/);
  assert.doesNotMatch(panel,/keyboard-tools|keyboard-quick-size|keyboard-(focus|full)-view/);
  assert.doesNotMatch(panel,/octave-strip|octave-chip|начало октавы/);
  const [toolbar,keys]=panel.split('<div id="keyboard-root"');
  assert.doesNotMatch(toolbar,/oct-marker/);
  const octaveNames=html=>[...html.matchAll(/<span class="oct-marker">(C\d+)<\/span>/g)].map(match=>match[1]);
  assert.deepEqual(octaveNames(keys),['C1','C2','C3','C4','C5','C6','C7','C8']);
  assert.equal((panel.match(/\bdata-midi="/g)||[]).length,88);
  app.state.keyboardView='focus';
  app.state.keyboardOctave=60;
  assert.doesNotMatch(app.keyboardPanelHtml(),/keyboard-tools|keyboard-focus-octave/);
  assert.deepEqual(octaveNames(app.keyboardPanelHtml()),['C3','C4','C5']);
  app.state.showOctaveStart=false;
  assert.doesNotMatch(app.keyboardPanelHtml(),/oct-marker/);
  app.state.showOctaveStart=true;
  app.state.attemptMode='memory';
  assert.doesNotMatch(app.keyboardPanelHtml(),/keyboard-tools|oct-marker|data-midi=/);
});

test('exported piano view buttons pair readable text with the background in both states',()=>{
  buildWeb({outDir:OUT,service:true});
  const theme=fs.readFileSync(path.join(OUT,'site-theme.css'),'utf8');
  const rules=new Map([...theme.matchAll(/^\[data-portal-page="trainer"\] \.keyboard-tools \.btn([^{}]*?)\s*\{([^}]+)\}/gm)]
    .map(([,state,style])=>[state,style]));
  const unselected=rules.get('')||'';
  const selected=rules.get('[aria-pressed="true"]')||'';
  assert.match(unselected,/\bbackground:\s*var\(--surface-2\)/);
  assert.match(unselected,/(?:^|;)\s*color:\s*var\(--text\)/);
  assert.match(unselected,/-webkit-text-fill-color:\s*currentColor/);
  assert.match(selected,/\bbackground:\s*var\(--accent\)/);
  assert.match(selected,/(?:^|;)\s*color:\s*#211416\b/);
});

test('actual web app saves/loads private edits without calling any server API or native bridge',async()=>{
  const data=new Map();const storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};
  let requests=0,streams=0;
  const app=loadApp({web:true,events:true,storage,fetch:()=>{requests++;throw Error('No web API');},EventSource:function(){streams++;}});
  const lesson=app.lessons.find(l=>l.id==='course01-01');const old=lesson.description;
  lesson.description='Private edit saved by web release';await app.saveCatalog();
  assert.match(app.state.contentStatus,/Сохранено в этом браузере/);
  assert.ok([...data.values()].some(v=>v.includes('Private edit saved by web release')));
  lesson.description=old;await app.loadCatalog();
  assert.equal(app.lessons.find(l=>l.id===lesson.id).description,'Private edit saved by web release');
  app.connectMidiBridgeEvents();
  app.state.selectedInput={name:'test device',close(){throw Error('Do not close MIDI for native launch in web mode');}};
  await app.launchMidiKeyboardProgram();
  assert.match(app.state.message,/Дополнение для Windows будет доступно отдельно/);
  assert.equal(requests,0);assert.equal(streams,0);
});

test('web persistence reports a storage failure instead of claiming a successful save',async()=>{
  const app=loadApp({web:true,events:true,storage:{getItem:()=>null,setItem(){throw Error('Storage full');}}});
  await app.saveCatalog();assert.match(app.state.contentStatus,/Сохранение недоступно/);
});
