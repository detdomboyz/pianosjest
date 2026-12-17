'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const P=require('../catalog-personalization.js');
const Adapter=require('../piano-catalog-adapter.js');
function base(){return {version:7,savedAt:'2026-11-08',themes:[{id:'t',name:'Свои ноты',order:1}],lessons:[{id:'a',themeId:'t',title:'Фраза',description:'Полный разбор',pattern:'t y u',order:1,contentKind:'piece',rhythm:{version:1,bpm:48,steps:[{startBeat:0,durationBeats:1},{startBeat:1,durationBeats:2},{startBeat:4,durationBeats:1}]},fingeringSpec:{hand:'right',fingers:[1,2,3]},extension:{keep:[3,1,2]}},{id:'b',themeId:'t',title:'Ответ',description:'Разбор',pattern:'u y t',order:2,contentKind:'piece'}],extra:{opaque:'🎹'}};}
const copy=x=>JSON.parse(JSON.stringify(x));
const overlay=(b,c)=>P.create(b,c,{baseRelease:'23.5.61'});
test('a title-only customization stores no duplicated notes, rhythm or fingers',()=>{const b=base(),c=copy(b);c.lessons[0].title='Личная подпись';const p=overlay(b,c);assert.deepEqual(p.lessons.patches[0].fields.map(x=>x.key),['title']);assert.ok(!JSON.stringify(p).includes('startBeat'));const result=P.apply(b,p);assert.ok(result.ok);assert.deepEqual(result.snapshot,c);assert.deepEqual(Adapter.project(result.snapshot.lessons[0]).music,Adapter.project(b.lessons[0]).music);});
test('custom notes, rhythm, fingers, metadata and new personal IDs survive an exact round trip',()=>{const b=base(),c=copy(b);c.lessons[0].pattern='y t u';c.lessons[0].rhythm.steps[1].durationBeats=.5;c.lessons[0].fingeringSpec.fingers=[2,1,3];c.lessons[0].extension.keep=[2,3,1];c.lessons.push({id:'personal-new',themeId:'t',title:'Моё',description:'Точное',pattern:'u t y',contentKind:'piece',order:3});const p=overlay(b,c);const result=P.apply(b,JSON.parse(JSON.stringify(p)));assert.ok(result.ok);assert.deepEqual(result.snapshot,c);assert.deepEqual(Adapter.project(result.snapshot.lessons[0]),Adapter.project(c.lessons[0]));});
test('a new built-in lesson is appended without losing private edits or the chosen order',()=>{const b=base(),c=copy(b);c.lessons.reverse();c.lessons[0].title='Личный ответ';const p=overlay(b,c),next=copy(b);next.lessons.push({id:'c',themeId:'t',title:'Новый урок',description:'Другая задача',pattern:'t u y',contentKind:'exercise',order:3});const result=P.apply(next,p);assert.ok(result.ok);assert.deepEqual(result.snapshot.lessons.map(x=>x.id),['b','a','c']);assert.equal(result.snapshot.lessons[0].title,'Личный ответ');});
test('unrelated source corrections are retained; changed fields conflict instead of overwriting a user’s music',()=>{const b=base(),c=copy(b);c.lessons[0].title='Личная подпись';const p=overlay(b,c),next=copy(b);next.lessons[0].description='Уточнение автора курса';let result=P.apply(next,p);assert.ok(result.ok);assert.equal(result.snapshot.lessons[0].description,'Уточнение автора курса');next.lessons[0].title='Исправленный заголовок';result=P.apply(next,p);assert.equal(result.ok,false);assert.equal(result.snapshot,null);assert.equal(result.conflicts[0].id,'a');assert.equal(result.conflicts[0].key,'title');assert.equal(next.lessons[0].title,'Исправленный заголовок');assert.equal(c.lessons[0].title,'Личная подпись');});
test('a source update that already contains an identical correction needs no destructive rebase',()=>{const b=base(),c=copy(b);c.lessons[0].title='Совпавшая правка';const result=P.apply(c,overlay(b,c));assert.ok(result.ok);assert.deepEqual(result.snapshot,c);});
test('private removals do not delete source records and do not hide future lessons',()=>{const b=base(),c=copy(b);c.lessons.shift();const p=overlay(b,c);assert.deepEqual(p.lessons.removed,['a']);const next=copy(b);next.lessons.push({id:'new',themeId:'t',title:'Новое',description:'',pattern:'t',contentKind:'exercise'});const result=P.apply(next,p);assert.ok(result.ok);assert.deepEqual(result.snapshot.lessons.map(x=>x.id),['b','new']);assert.equal(b.lessons.length,2);});
test('colliding personal IDs, removed sources and dangling theme references fail as explicit conflicts',()=>{const b=base(),c=copy(b);c.lessons.push({id:'new',themeId:'t',title:'Своё',description:'',pattern:'t',contentKind:'piece'});const p=overlay(b,c),next=copy(b);next.lessons.push({id:'new',themeId:'t',title:'Чужое новое',description:'',pattern:'u',contentKind:'exercise'});assert.equal(P.apply(next,p).conflicts[0].code,'PERSONAL_CATALOG_ID_CONFLICT');const changed=copy(b);changed.lessons[0].title='Личное';const gone=copy(b);gone.lessons.shift();assert.equal(P.apply(gone,overlay(b,changed)).conflicts[0].code,'PERSONAL_CATALOG_BASE_MISSING');const dangling=copy(b);dangling.lessons[0].themeId='missing';assert.equal(P.apply(b,overlay(b,dangling)).conflicts[0].code,'PERSONAL_CATALOG_THEME_MISSING');});
test('malformed overlays cannot inject prototype fields, duplicate IDs or unsupported versions',()=>{const b=base(),p=overlay(b,b);assert.throws(()=>P.validate({...p,version:2}));const duplicate=copy(p);duplicate.lessons.order.push('a');assert.throws(()=>P.validate(duplicate));const attack=copy(p);attack.lessons.patches=[{id:'a',fields:[{key:'__proto__',before:{present:false},after:{present:true,value:{polluted:true}}}]}];assert.throws(()=>P.validate(attack));assert.equal({}.polluted,undefined);});

test('students see source exercises and can still save their repertoire without losing earlier private edits',()=>{
  const official=base();
  official.themes.push({id:'c',name:'Курс',order:2,contentKind:'exercise'});
  official.lessons.push({id:'lesson',themeId:'c',title:'Официальный урок',pattern:'q w',contentKind:'exercise'});
  const personal=copy(official);
  personal.lessons.find(row=>row.id==='lesson').title='Старый личный черновик';
  personal.lessons.find(row=>row.id==='lesson').contentKind='piece';
  personal.lessons.push({id:'private',themeId:'c',title:'Прежнее личное упражнение',pattern:'w q',contentKind:'exercise'});
  personal.lessons.find(row=>row.id==='a').title='Личная мелодия';
  const publicView=P.withCourse(personal,official,official);
  assert.equal(publicView.lessons.find(row=>row.id==='lesson').title,'Официальный урок');
  assert.ok(!publicView.lessons.some(row=>row.id==='private'));
  assert.equal(publicView.lessons.find(row=>row.id==='a').title,'Личная мелодия');
  const edited=copy(publicView);
  edited.lessons.find(row=>row.id==='a').title='Обновлённая мелодия';
  const next=P.withCourse(edited,personal,official);
  assert.equal(next.lessons.find(row=>row.id==='lesson').title,'Старый личный черновик');
  assert.ok(next.lessons.some(row=>row.id==='private'));
  assert.equal(next.lessons.find(row=>row.id==='a').title,'Обновлённая мелодия');
});
