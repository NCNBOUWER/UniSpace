import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {checkManifest,verifyReference} from '../src/release-check.mjs';
const bytes=Buffer.from('synthetic reference fixture');
function sample(){return {schema:'unispace.release.review/1',productOwner:'NCNBOUWER/UniSpace',kind:'offline-review-candidate',authority:'none',
 distribution:{owner:'NCNBOUWER/UniSpace',terms:'unapproved',newDistribution:false},gates:{hostAcceptance:false,peerReadback:false,mobileAcceptance:false,ownerAccepted:false},
 entry:{id:'black-hole',state:'pending',path:null,sha256:null},reference:{id:'S91',owner:'achillesromer-coder/LightSpeed',commit:'a'.repeat(40),path:'UniSpace/CGX.cgx',availability:'existing-upstream-reference-only',bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')},dependencies:[
 {repo:'NCNBOUWER/CGX.AI',role:'baseline',commit:'b'.repeat(64),acceptance:'verified-offline-candidate'},
 {repo:'NCNBOUWER/CGX.CCC',role:'applied',commit:'c'.repeat(64),acceptance:'verified-offline-candidate'}]};}
test('reference bytes reopen, no grant or new distribution',async()=>{const r=await verifyReference(sample(),[bytes.subarray(0,4),bytes.subarray(4)]);assert.equal(r.verified,'reference-bytes-only');assert.equal(r.authority,'none');assert.equal(r.newDistribution,false);});
test('different bytes and lengths fail closed',async()=>{const alt=Buffer.from(bytes);alt[0]^=1;await assert.rejects(verifyReference(sample(),[alt]),/digest mismatch/);await assert.rejects(verifyReference(sample(),[bytes.subarray(1)]),/size mismatch/);});
test('reject invented entry point, swapped role or approval',()=>{let m=sample();m.entry.path='unapproved.html';assert.throws(()=>checkManifest(m),/boundary/);m=sample();m.dependencies[0].role='applied';assert.throws(()=>checkManifest(m),/dependency/);m=sample();m.gates.ownerAccepted=true;assert.throws(()=>checkManifest(m),/boundary/);});
