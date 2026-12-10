import { readFileSync } from 'node:fs';
import { verifyCapsule } from './index.js';
try {
 const result=verifyCapsule(JSON.parse(readFileSync(process.argv[2] || 0,'utf8')),process.argv[3]);
 console.log(JSON.stringify(result,null,2));
 if(!result.schemaValid || !result.integrityValid || result.expectedDigestMatches===false) process.exitCode=1;
} catch(e){console.error(e.message);process.exitCode=1;}
