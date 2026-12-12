'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{once}=require('node:events'),{makeServer}=require('../tools/serve.cjs');
const ROOT=path.resolve(__dirname,'../..'),OUT=path.join(ROOT,'dist/next'),manifest=JSON.parse(fs.readFileSync(path.join(OUT,'next-release.json'),'utf8'));
test('actual Next production export contains all three working routes with only piano-reading UI and no old catalog data',()=>{
 assert.equal(manifest.next,'15.5.27');assert.equal(manifest.react,'19.3.0');assert.equal(manifest.registeredLessons,0);assert.equal(manifest.serverEndpoints,false);for(const p of ['index.html','reading/treble/index.html','reading/bass/index.html']){const html=fs.readFileSync(path.join(OUT,p),'utf8');assert.match(html,/MelodiaJest/);assert.match(html,/_next\/static/);assert.doesNotMatch(html,/api\/content|midi-keyboard\/launch|midi-bridge\/events|trainer-content\.json|course10-08|fav-hachiko/);}const treble=fs.readFileSync(path.join(OUT,'reading/treble/index.html'),'utf8'),bass=fs.readFileSync(path.join(OUT,'reading/bass/index.html'),'utf8');assert.match(treble,/Правая рука/);assert.match(bass,/Левая рука/);assert.match(treble,/C4, D4, D4, E4/);assert.match(bass,/C3, D3, D3, E3/);
});
test('Next export manifest and font license describe exact static files without stale build output',()=>{
 function list(dir,prefix=''){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(path.join(dir,e.name),prefix+e.name+'/'):[prefix+e.name]);}
 assert.deepEqual(list(OUT).sort(),[...Object.keys(manifest.files),'next-release.json'].sort());for(const [name,info]of Object.entries(manifest.files)){const bytes=fs.readFileSync(path.join(OUT,name));assert.equal(bytes.length,info.bytes);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),info.sha256);}assert.equal(manifest.files['Bravura.woff2'].sha256,'e68df66446e3ffa6f474ce9eb2949e938102406f12d8f40ad8754398c50f55d4');assert.match(fs.readFileSync(path.join(OUT,'OFL-Bravura.txt'),'utf8'),/SIL OPEN FONT LICENSE/);
});
test('Next export includes the shared sticker sprite and credits',()=>{
 assert.deepEqual(fs.readFileSync(path.join(OUT,'stickers.svg')),fs.readFileSync(path.join(ROOT,'stickers.svg')));
 assert.match(fs.readFileSync(path.join(OUT,'sticker-notices.txt'),'utf8'),/Solar Bold Duotone by 480 Design/);
 for(const name of ['index.html','reading/treble/index.html','reading/bass/index.html']){
  assert.match(fs.readFileSync(path.join(OUT,name),'utf8'),/<use href="\/stickers\.svg#[a-z-]+"/,name);
 }
});
test('Next preview serves only manifest resources, hashes inline hydration and denies APIs, source, writes and traversal',async t=>{
 const server=makeServer();server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));const base='http://127.0.0.1:'+server.address().port;
 for(const p of ['/','/reading/treble/','/reading/bass/','/Bravura.woff2'])assert.equal((await fetch(base+p)).status,200,p);const page=await fetch(base+'/reading/treble/'),csp=page.headers.get('content-security-policy');assert.match(csp,/script-src 'self' 'sha256-/);assert.doesNotMatch(csp,/script-src[^;]*unsafe-inline/);for(const p of ['/api/content','/api/midi-keyboard/launch','/api/midi-bridge/events','/server.cjs','/trainer-content.json','/package.json','/src/ReadingScreen.tsx','/.next/server/app/page.js','/%2e%2e%2fpackage.json','/reading%5c..%5cpackage.json'])assert.equal((await fetch(base+p)).status,404,p);assert.equal((await fetch(base+'/',{method:'POST',body:'{}'})).status,405);const head=await fetch(base+'/reading/bass/',{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');
});
test('opaque-origin QA sandbox is explicit, local and not enabled on the normal preview',async t=>{
 const server=makeServer({opaqueOriginQa:true});server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));const r=await fetch('http://127.0.0.1:'+server.address().port+'/reading/treble/');assert.match(r.headers.get('content-security-policy'),/^sandbox allow-scripts;/);assert.match(r.headers.get('content-security-policy'),new RegExp('script-src http://127\\.0\\.0\\.1:'+server.address().port));assert.equal(r.headers.get('access-control-allow-origin'),'*');
});
