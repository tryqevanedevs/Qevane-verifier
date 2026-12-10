import { digest } from '@qevane/core';
import { timingSafeEqual } from 'node:crypto';
const hex = /^[0-9a-f]{64}$/i;
const integer = v => Number.isSafeInteger(v) && v >= 0;
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
function validScope(p) {
  return Array.isArray(p.scope) && new Set(p.scope).size === p.scope.length && p.scope.every(k => ['state','code','dependencies'].includes(k) && object(p[k]));
}
function validBlock(block) {
  if (!object(block) || !integer(block.number) || block.authenticated !== false) return false;
  if (block.chainId !== undefined && !integer(block.chainId)) return false;
  if (block.timestamp !== undefined && !integer(block.timestamp)) return false;
  for (const key of ['hash','stateRoot','receiptsRoot']) {
    if (block[key] !== undefined && (typeof block[key] !== 'string' || !/^0x[0-9a-f]{64}$/i.test(block[key]))) return false;
  }
  return true;
}
export function verifyCapsule(capsule, expectedDigest) {
  const p = capsule?.payload;
  const schemaValid = Boolean(p && p.format === 'qevane.state-capsule/1' &&
    ['rpc-observation','synthetic-fixture'].includes(p.source) &&
    validBlock(p.block) && validScope(p) &&
    object(p.coverage) && p.coverage.chainWitnesses === false && capsule.algorithm === 'SHA-256' &&
    typeof capsule.integrity === 'string' && hex.test(capsule.integrity));
  if (!schemaValid) return {schemaValid:false,integrityValid:false,expectedDigestMatches:null,chainAuthenticated:false};
  let actual;
  try { actual = digest(p); } catch { return {schemaValid:true,integrityValid:false,expectedDigestMatches:null,chainAuthenticated:false}; }
  const match = (a,b)=>typeof b==='string' && hex.test(b) && timingSafeEqual(Buffer.from(a,'hex'),Buffer.from(b,'hex'));
  return {schemaValid:true,integrityValid:match(actual,capsule.integrity),expectedDigestMatches:expectedDigest===undefined?null:match(actual,expectedDigest),actualDigest:actual,chainAuthenticated:false};
}
