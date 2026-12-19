'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

const trainer=fs.readFileSync('index.html','utf8');
const sticker=trainer.match(/<template id="lesson-celebration-sticker">([\s\S]*?)<\/template>/)?.[1];

function webpChunks(base64){
  const image=Buffer.from(base64,'base64');
  assert.equal(image.toString('ascii',0,4),'RIFF');
  assert.equal(image.toString('ascii',8,12),'WEBP');
  const chunks=[];
  for(let offset=12;offset<image.length;){
    const type=image.toString('ascii',offset,offset+4);
    const size=image.readUInt32LE(offset+4);
    const start=offset+8;
    assert.ok(start+size<=image.length);
    chunks.push([type,image.subarray(start,start+size)]);
    offset=start+size+(size%2);
  }
  return chunks;
}

test('the result embeds the Noto animation with an unlimited loop and no Unicode glyph',()=>{
  assert.ok(sticker);
  assert.doesNotMatch(sticker,/🎉|https?:/);
  const image=sticker.match(/<img src="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/);
  assert.ok(image);
  const chunks=webpChunks(image[1]);
  const animation=chunks.find(([type])=>type==='ANIM')?.[1];
  assert.ok(animation);
  assert.equal(animation.readUInt16LE(4),0);
  assert.equal(chunks.filter(([type])=>type==='ANMF').length,42);
});

test('the reduced-motion source is a still frame from the same sticker set',()=>{
  const source=sticker?.match(/<source media="\(prefers-reduced-motion: reduce\)" srcset="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/);
  assert.ok(source);
  const chunks=webpChunks(source[1]);
  assert.ok(chunks.some(([type])=>['VP8 ','VP8L'].includes(type)));
  assert.ok(!chunks.some(([type])=>type==='ANIM'||type==='ANMF'));
});
