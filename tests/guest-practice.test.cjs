'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {record,score}=require('../guest-practice.js');

test('the trial distinguishes a late correct note, repeated input, and a missing beat', () => {
  const round={start:2000,beat:1000,taps:[null,null,null,null],extra:0};
  record(round,60,1010);
  record(round,60,2008);
  record(round,62,3020);
  record(round,64,4310);
  record(round,64,4340);
  const result=score(round);
  assert.deepEqual([result.notes,result.rhythm,result.states,round.extra],[3,2,['on','on','off','off'],1]);
  assert.match(result.feedback,/Ми на доле 3 прозвучала на 310 мс позже/);
});
