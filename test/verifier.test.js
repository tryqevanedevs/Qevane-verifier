import test from 'node:test';
import assert from 'node:assert/strict';
import { digest } from '@qevane/core';
import { verifyCapsule } from '../src/index.js';
const payload={format:'qevane.state-capsule/1',source:'synthetic-fixture',block:{number:42,authenticated:false},scope:['state'],coverage:{chainWitnesses:false},state:{value:1}};
const capsule={payload,algorithm:'SHA-256',integrity:digest(payload)};
test('valid digest is not chain authentication',()=>{
 const r=verifyCapsule(capsule,capsule.integrity);
 assert.equal(r.integrityValid,true);assert.equal(r.expectedDigestMatches,true);assert.equal(r.chainAuthenticated,false);
});
test('rejects tamper and an incorrect expected digest',()=>{
 assert.equal(verifyCapsule({...capsule,payload:{...payload,state:{value:2}}}).integrityValid,false);
 assert.equal(verifyCapsule(capsule,'0'.repeat(64)).expectedDigestMatches,false);
});
test('rejects malformed or unsupported envelope',()=>assert.equal(verifyCapsule({}).schemaValid,false));
