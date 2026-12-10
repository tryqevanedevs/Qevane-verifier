import test from 'node:test';
import assert from 'node:assert/strict';
import { digest } from '@qevane/core';
import { verifyCapsule } from '../src/index.js';
const p={format:'qevane.state-capsule/1',source:'synthetic-fixture',block:{number:42,authenticated:false},scope:['state'],coverage:{chainWitnesses:false},state:{value:1}};
const check=payload=>verifyCapsule({payload,algorithm:'SHA-256',integrity:digest(payload)});
test('self-consistent hashes do not make malformed scopes valid',()=>{
  assert.equal(check({...p,scope:['state','state']}).schemaValid,false);
  assert.equal(check({...p,scope:['code']}).schemaValid,false);
  assert.equal(check({...p,state:null}).schemaValid,false);
});
test('rejects false authentication and malformed optional hashes',()=>{
  assert.equal(check({...p,block:{...p.block,authenticated:true}}).schemaValid,false);
  assert.equal(check({...p,block:{...p.block,hash:'0x1234'}}).schemaValid,false);
  assert.equal(check({...p,block:{...p.block,chainId:-1}}).schemaValid,false);
});
test('accepts baseline envelope while preserving trust boundary',()=>{
  assert.equal(check(p).integrityValid,true);
  assert.equal(check(p).chainAuthenticated,false);
});
