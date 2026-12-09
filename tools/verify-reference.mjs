import {createReadStream,readFileSync,writeFileSync,lstatSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {checkManifest,verifyReference} from '../src/release-check.mjs';
const pins={baseline:'7afed7668764f9bd09edf360a1b9999fb6e30a14d34c910c77a785d209d59a86',applied:'1fc85b14964a315b9167b13c8c9db564cb6f4d1abc6dd4af1f531d5c0c92014d'};
try{
 const [baseline,applied,carrier,out,...extra]=process.argv.slice(2);
 if(!baseline||!applied||!carrier||!out||extra.length)throw Error('Expected CGX_AI_CHECKOUT CGX_CCC_CHECKOUT REFERENCE_FILE NEW_RECEIPT.ft5');
 const run=(repo,...args)=>execFileSync('git',['--no-lazy-fetch','-C',repo,...args],{encoding:'utf8',maxBuffer:2621440});
 for(const [role,repo] of Object.entries({baseline,applied})){
  if(run(repo,'rev-parse','HEAD').trim()!==pins[role])throw Error('Checkout is not at the pinned '+role+' revision');
 }
 const code=run(baseline,'show',pins.baseline+':src/reference.mjs');
 const {FiveTritObject:F,sha256}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
 const body=readFileSync(new URL('../release/reference.ft5',import.meta.url),'utf8'),m=F.decode(body),r=checkManifest(m);
 for(const dep of m.dependencies)if(dep.commit!==pins[dep.role])throw Error('Manifest and verifier pins differ');
 const cccAtlas=F.decode(run(applied,'show',pins.applied+':library/atlas.ft5'));
 if(cccAtlas.baseline?.revision!==pins.baseline)throw Error('CCC depends on a different baseline');
 const st=lstatSync(carrier);if(!st.isFile()||st.size!==r.bytes)throw Error('Reference size or type mismatch');
 const result=await verifyReference(m,createReadStream(carrier));
 writeFileSync(out,F.encode({...result,manifestDigest:sha256(body),baseline:pins.baseline,applied:pins.applied}),{flag:'wx',mode:0o600});
 console.log('Verified S91 reference bytes and both dependency pins. No release or execution.');
}catch(e){console.error('UniSpace:',e.message);process.exitCode=1;}
