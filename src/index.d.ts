export interface VerificationResult {schemaValid:boolean;integrityValid:boolean;expectedDigestMatches:boolean|null;actualDigest?:string;chainAuthenticated:false}
export function verifyCapsule(capsule:unknown,expectedDigest?:string):VerificationResult;
