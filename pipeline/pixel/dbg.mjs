import {createRequire} from 'module';const {chromium}=createRequire('/home/claude/work/')('playwright-core');import fs from 'fs';
const [proj,q,out,...ts]=process.argv.slice(2);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage({viewport:{width:480,height:270}});p.setDefaultTimeout(280000);const t0=Date.now();const log=(...a)=>console.log((Date.now()-t0)/1e3,...a);
p.on('console',m=>{if(!/GPU stall/.test(m.text()))log(m.text().slice(0,400))});p.on('pageerror',e=>log('ERR',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>1});
await p.goto(`http://localhost:${process.env.PORT||8600}/${proj}/index.html?paused=1&nohud=1&mute=1&q=${q}&shot=${process.env.SHOT||"beg"}`);
await p.waitForFunction(()=>window.__px,null,{polling:200});log('px');
for(const t of ts){const r=await p.evaluate(async t=>{const a=performance.now();await __px.time(t);const c=performance.now();if(window.FAST){}const d=await (window.CAP?window.CAP():__px.capture("final",3));return [c-a,performance.now()-c,d]},+t);log('t',t,'time ms',r[0]|0,'cap ms',r[1]|0);fs.writeFileSync(out+'_'+t+'.png',Buffer.from(r[2].split(',')[1],'base64'))}
await b.close();
