import { digest } from '@qevane/core';
import { timingSafeEqual } from 'node:crypto';
const hex = /^[0-9a-f]{64}$/i;
export function verifyCapsule(capsule, expectedDigest) {
  const p = capsule?.payload;
  const schemaValid = Boolean(p && p.format === 'qevane.state-capsule/1' &&
    ['rpc-observation','synthetic-fixture'].includes(p.source) &&
    p.block && Number.isSafeInteger(p.block.number) && p.block.number >= 0 &&
    p.block.authenticated === false && Array.isArray(p.scope) &&
    p.scope.every(v=>['state','code','dependencies'].includes(v)) &&
    p.coverage?.chainWitnesses === false && capsule.algorithm === 'SHA-256' &&
    typeof capsule.integrity === 'string' && hex.test(capsule.integrity));
  if (!schemaValid) return {schemaValid:false,integrityValid:false,expectedDigestMatches:null,chainAuthenticated:false};
  let actual;
  try { actual = digest(p); } catch { return {schemaValid:true,integrityValid:false,expectedDigestMatches:null,chainAuthenticated:false}; }
  const match = (a,b)=>typeof b==='string' && hex.test(b) && timingSafeEqual(Buffer.from(a,'hex'),Buffer.from(b,'hex'));
  return {schemaValid:true,integrityValid:match(actual,capsule.integrity),expectedDigestMatches:expectedDigest===undefined?null:match(actual,expectedDigest),actualDigest:actual,chainAuthenticated:false};
}
