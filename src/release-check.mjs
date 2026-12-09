import {createHash} from 'node:crypto';
const hex=/^[0-9a-f]{64}$/;
export function checkManifest(m) {
 if(m?.schema!=='unispace.release.review/1'||m.productOwner!=='NCNBOUWER/UniSpace'||m.kind!=='offline-review-candidate'||m.authority!=='none'||
 m.distribution?.owner!==m.productOwner||m.distribution.terms!=='unapproved'||m.distribution.newDistribution!==false||
 !['hostAcceptance','peerReadback','mobileAcceptance','ownerAccepted'].every(k=>m.gates?.[k]===false)||
 m.entry?.id!=='black-hole'||m.entry.state!=='pending'||m.entry.path!==null||m.entry.sha256!==null)
  throw Error('Invalid review-only release boundary');
 const r=m.reference;
 if(r?.id!=='S91'||r.owner!=='achillesromer-coder/LightSpeed'||!(/^[0-9a-f]{40}$/.test(r.commit))||r.path!=='UniSpace/CGX.cgx'||
 r.availability!=='existing-upstream-reference-only'||!hex.test(r.sha256)||!Number.isSafeInteger(r.bytes)||r.bytes<1||r.bytes>32*1024*1024)
  throw Error('Invalid reference pin');
 if(!Array.isArray(m.dependencies)||m.dependencies.length!==2)throw Error('Expected two dependencies');
 for(const [role,repo] of [['baseline','NCNBOUWER/CGX.AI'],['applied','NCNBOUWER/CGX.CCC']]){
  const a=m.dependencies.filter(d=>d?.role===role);
  if(a.length!==1||a[0].repo!==repo||!hex.test(a[0].commit)||a[0].acceptance!=='verified-offline-candidate')
   throw Error('Invalid dependency pin for '+role);
 }
 return r;
}
export async function verifyReference(m,chunks) {
 const r=checkManifest(m),h=createHash('sha256');let count=0;
 for await(const b of chunks){
  if(!(b instanceof Uint8Array))throw Error('Expected reference bytes');
  count+=b.length;if(count>r.bytes)throw Error('Reference size mismatch');h.update(b);
 }
 if(count!==r.bytes)throw Error('Reference size mismatch');
 const hash=h.digest('hex');if(hash!==r.sha256)throw Error('Reference digest mismatch');
 return {schema:'unispace.release.readback/1',artifact:r.id,bytes:count,sha256:hash,verified:'reference-bytes-only',newDistribution:false,runtimeExecuted:false,authority:'none'};
}
