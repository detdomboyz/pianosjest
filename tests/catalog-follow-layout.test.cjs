'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {loadApp}=require('./helpers/load-app.cjs');

// This boundary models a row whose height/position changes after layout.
// The actual shipped follow function runs; real rendering is checked in browser.
function fixture(){
 const frames=[];let offset=420,top=0,writes=0,currentSide,currentActive,geometryReads=0;
 const active={getBoundingClientRect(){geometryReads++;return{top:100+offset-top,bottom:180+offset-top,height:80};}};
 const side={style:{},scrollHeight:600,clientHeight:200,get scrollTop(){return top;},set scrollTop(v){top=v;writes++;},getBoundingClientRect(){return{top:100,bottom:300,height:200};},querySelector(){return currentActive;}};
 currentSide=side;currentActive=active;
 const root={innerHTML:''};const doc={documentElement:{style:{setProperty(){}}},getElementById:id=>id==='app'?root:null,querySelector:s=>s==='.lessons'?currentSide:null,querySelectorAll:()=>[],addEventListener(){}};
 const app=loadApp({document:doc,requestAnimationFrame:fn=>{frames.push(fn);return frames.length;},serviceClient:{storage:{getItem(){return null;},setItem(){throw Error('No private writes');}},status(){return{user:null,locked:false};}},timers:{setTimeout(){return 0;},clearTimeout(){}}});
 app.state.keyWidthMode='manual';app.state.sidebarFollow=true;app.state.sidebarFollowPending=true;
 const flush=()=>{let count=0;while(frames.length){assert.ok(count++<3,'Follow correction must be bounded');frames.shift()();}};
 return{app,side,active,frames,root,flush,grow(){offset=560;side.scrollHeight=800;},replaceSide(){currentSide={};},replaceActive(){currentActive={};},writes:()=>writes,geometryReads:()=>geometryReads,inside(){const r=active.getBoundingClientRect();return r.top>=100&&r.bottom<=300;}};
}

test('late offscreen row growth is corrected after layout and the selected row remains visible',()=>{
 const f=fixture();f.app.restoreSidebarPosition();assert.equal(f.side.scrollTop,360);
 f.grow();assert.equal(f.inside(),false);f.flush();
 assert.equal(f.inside(),true);assert.equal(f.side.scrollTop,f.app.state.sidebarScroll);
});
test('a row that stays visible receives no unnecessary second scroll write',()=>{
 const f=fixture();f.app.restoreSidebarPosition();const n=f.writes();f.flush();assert.equal(f.writes(),n);assert.equal(f.inside(),true);
});
test('a collapsed catalogue leaves the selected row to be followed on opening',()=>{
 const f=fixture();f.side.clientHeight=0;f.app.restoreSidebarPosition();
 assert.equal(f.writes(),0);assert.equal(f.app.state.sidebarFollowPending,true);
 f.side.clientHeight=200;f.app.restoreSidebarPosition();f.flush();
 assert.equal(f.inside(),true);assert.equal(f.app.state.sidebarFollowPending,false);
});
test('the portal catalog gets the rendered keyboard height on mount and resize',()=>{
 const keyboard={offsetHeight:260},measurements=new Map(),events=new Map();
 const root={querySelector(selector){return selector==='.layout > .keyboard-panel'?keyboard:null;}};
 const document={documentElement:{style:{setProperty:(name,value)=>measurements.set(name,value)}},
  getElementById:id=>id==='app'?root:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}};
 const serviceClient={storage:{getItem(){return null;},setItem(){throw Error('No private writes');}},status(){return{user:null,locked:false};}};
 const app=loadApp({document,serviceClient,onWindowEvent:(name,fn)=>events.set(name,fn)});
 app.state.keyWidthMode='manual';app.bindAfterRender();
 assert.equal(measurements.get('--portal-keyboard-height'),'260px');
 keyboard.offsetHeight=295;events.get('resize')();
 assert.equal(measurements.get('--portal-keyboard-height'),'295px');
});

function resizeFixture(){
 const keyboard={offsetHeight:185},score={getBoundingClientRect:()=>({top:302})};
 const writes=[],frames=[],events=new Map(),reloadButton={};
 const root={
  innerHTML:'<main>Текущий урок</main>',
  querySelector(selector){
   if(selector.startsWith('.layout > .keyboard-panel'))return keyboard;
   if(selector==='#score-view')return score;
   if(selector==='[data-trainer-reload]')return reloadButton;
   return null;
  }
 };
 let onResize,observed,reloads=0;
 const document={
  documentElement:{style:{setProperty:(name,value)=>writes.push([name,value])}},
  getElementById:id=>id==='app'?root:null,
  querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}
 };
 const app=loadApp({
  document,viewport:{width:1440,height:790},
  location:{search:'',protocol:'http:',reload(){reloads++;}},
  console:{error(){}},
  serviceClient:{storage:{getItem:()=>null,setItem(){}},status:()=>({user:null,locked:false})},
  onWindowEvent:(name,fn)=>events.set(name,fn),
  requestAnimationFrame:fn=>frames.push(fn),
  ResizeObserver:class {
   constructor(callback){onResize=callback;}
   observe(target){observed=target;}
  }
 });
 app.state.keyWidthMode='manual';
 return {app,keyboard,root,writes,frames,events,reloadButton,reloads:()=>reloads,notify:()=>onResize([{target:observed}])};
}

test('piano resizing defers layout writes to one frame and keeps matching measurements',()=>{
 const f=resizeFixture();
 f.app.bindAfterRender();
 assert.deepEqual(f.writes,[['--portal-keyboard-height','185px'],['--portal-score-room','291px']]);
 f.keyboard.offsetHeight=170;
 f.notify();
 f.notify();
 assert.equal(f.writes.length,2,'ResizeObserver callback must not change its own layout');
 assert.equal(f.frames.length,1);
 f.frames.shift()();
 assert.deepEqual(f.writes.slice(2),[['--portal-keyboard-height','170px'],['--portal-score-room','306px']]);
 f.notify();
 f.frames.shift()();
 assert.equal(f.writes.length,4,'unchanged geometry must not be written again');
});

test('a window error leaves the current lesson and keyboard in place',()=>{
 const f=resizeFixture();
 const content=f.root.innerHTML;
 f.events.get('error')?.({message:'ResizeObserver loop completed with undelivered notifications.'});
 assert.equal(f.root.innerHTML,content);
 f.events.get('error')?.({message:'An unrelated exception in a listener'});
 assert.equal(f.root.innerHTML,content);
});

test('an error before the trainer starts offers to reload',()=>{
 const f=resizeFixture();
 f.app.reportTrainerStartupError(Error('initial data unavailable'));
 assert.match(f.root.innerHTML,/role="alert".*Не удалось открыть тренажёр/s);
 f.reloadButton.onclick();
 assert.equal(f.reloads(),1);
});

test('a stale follow callback cannot scroll a replaced sidebar',()=>{
 const f=fixture();f.app.restoreSidebarPosition();f.grow();const n=f.writes();f.replaceSide();f.flush();assert.equal(f.writes(),n);
});
test('a stale follow callback cannot use a row replaced by search results',()=>{
 const f=fixture();f.app.restoreSidebarPosition();f.grow();const n=f.writes();f.replaceActive();f.flush();assert.equal(f.writes(),n);
});
test('a changed filter cancels the pending follow correction',()=>{
 const f=fixture();f.app.restoreSidebarPosition();f.grow();const n=f.writes();f.app.state.lessonFilter='левая';f.flush();assert.equal(f.writes(),n);
});
test('memory mode prevents a pending callback from reading the old lesson geometry',()=>{
 const f=fixture();f.app.restoreSidebarPosition();f.grow();f.app.state.attemptMode='memory';const n=f.geometryReads();f.flush();assert.equal(f.geometryReads(),n);
});
test('disabling follow cancels a pending post-layout scroll',()=>{
 const f=fixture();f.app.restoreSidebarPosition();f.grow();const n=f.writes();f.app.state.sidebarFollow=false;f.flush();assert.equal(f.writes(),n);
});
test('account invalidation blocks a pending follow callback even if an old row reference survives',()=>{
 const f=fixture();f.app.restoreSidebarPosition();f.grow();f.app.handleServiceAccountChange();const n=f.geometryReads();f.flush();assert.equal(f.geometryReads(),n);assert.match(f.root.innerHTML,/Аккаунт или сессия изменились/);
});

test('automatic keyboard fitting preserves the catalog/search DOM and updates its own width controls',()=>{
 const input={id:'lesson-search',selectionStart:4,selectionEnd:4},body={},width={value:'60'},value={textContent:'60px'},note={textContent:'',classList:{add(){}}};
 let rootWrites=0,keyboardWrites=0;const saved=[];
 const keyboard={clientWidth:720,get innerHTML(){return'';},set innerHTML(v){assert.match(v,/class="piano"/);keyboardWrites++;}};
 const root={get innerHTML(){return'';},set innerHTML(v){rootWrites++;doc.activeElement=body;}};
 const doc={activeElement:input,documentElement:{style:{setProperty(){}}},addEventListener(){},querySelector(){return null;},querySelectorAll(){return[];},getElementById(id){return({'app':root,'keyboard-root':keyboard,'lesson-search':input,'key-width':width,'key-width-value':value,'keyboard-fit-status':note})[id]||null;}};
 const app=loadApp({document:doc,storage:{getItem(){return null;},setItem(key,text){saved.push({key,data:JSON.parse(text)});}}});
 app.state.keyWidth=60;app.state.keyWidthMode='auto';app.state.keyWidthInitialized=false;
 assert.equal(app.autoFitKeyboardWidth(false),true);
 assert.equal(rootWrites,0,'Fitting the keyboard must not replace search/results/player');assert.equal(doc.activeElement,input);assert.equal(input.selectionStart,4);
 assert.equal(keyboardWrites,1);assert.equal(width.value,String(app.state.keyWidth));assert.equal(value.textContent,app.state.keyWidth+'px');assert.match(note.textContent,new RegExp(String(app.state.keyWidth)+'px'));
 assert.equal(saved.at(-1).data.keyWidth,app.state.keyWidth,'The saved fit must contain the actual fitted width');
 assert.equal(app.autoFitKeyboardWidth(false),false);assert.equal(keyboardWrites,1);assert.equal(rootWrites,0);
});

test('fitting the pinned piano to the viewport gives the score back the scrollbar height',()=>{
 const sizes=new Map([['--portal-keyboard-height','185px'],['--portal-score-room','291px']]);
 let fitted=false;
 const keyboard={clientWidth:1524,set innerHTML(value){assert.match(value,/class="piano"/);fitted=true;}};
 const panel={get offsetHeight(){return fitted?170:185;}};
 const score={getBoundingClientRect:()=>({top:302})};
 const root={querySelector(selector){return {'.layout > .keyboard-panel':panel,'#score-view':score}[selector]||null;}};
 const document={
  documentElement:{style:{setProperty:(name,value)=>sizes.set(name,value)}},
  getElementById:id=>({app:root,'keyboard-root':keyboard}[id]||null),
  querySelector:()=>null,
  querySelectorAll:()=>[],
  addEventListener(){},
 };
 const serviceClient={storage:{getItem:()=>null,setItem(){}}};
 const app=loadApp({document,serviceClient,viewport:{width:1560,height:790}});
 app.state.keyWidth=60;
 assert.equal(app.autoFitKeyboardWidth(false),true);
 assert.equal(sizes.get('--portal-keyboard-height'),'170px');
 assert.equal(sizes.get('--portal-score-room'),'306px');
});
