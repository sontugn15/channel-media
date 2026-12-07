import {createRequire} from 'module';const {chromium}=createRequire('/home/claude/work/')('playwright-core');import fs from 'fs';
const FPS=15,[k,n]=process.argv.slice(2).map(Number);fs.mkdirSync('fr',{recursive:true});
const SH=[['beg',0,6.97],['li',6.97,13.87],['rule',13.87,23.23],['ghost',23.23,29.97]];
for(const [s,a,e] of SH){const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage({viewport:{width:480,height:270}});p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>1});
await p.goto(`http://localhost:8600/film/index.html?paused=1&nohud=1&mute=1&q=low&shot=${s}`);await p.waitForFunction(()=>window.__px,null,{polling:200});
await p.evaluate(async()=>{await __px.time(0);await __px.capture('final',1);__r.captureSettle=false});const t0=Date.now();let c=0;
for(let f=Math.ceil(a*FPS);f<e*FPS;f++){if(f%n!==k)continue;const d=await p.evaluate(async t=>{await __px.time(t);__r.settle(8,true);return await __r.captureDataURL('final',1)},f/FPS-a);fs.writeFileSync(`fr/${String(f).padStart(4,'0')}.png`,Buffer.from(d.split(',')[1],'base64'));c++}
console.log(s,c,(Date.now()-t0)/c|0,'ms');await b.close()}
