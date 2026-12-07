import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';
const js=fs.readFileSync('/home/claude/work/film/bundle.js');
http.createServer((q,r)=>{if(q.url.startsWith('/bundle.js')){r.writeHead(200,{'content-type':'text/javascript'});return r.end(js)}r.writeHead(200,{'content-type':'text/html'});r.end('<!doctype html><meta charset=utf-8><style>body{margin:0;overflow:hidden}</style><body><script src=/bundle.js></script>')}).listen(8124);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const size=process.env.SIZE||'960x540',[w,h]=size.split('x').map(Number);
const pg=await b.newPage({viewport:{width:w,height:h}});pg.on('console',m=>{const t=m.text();if(!/GL Driver|readback/.test(t))console.log(t.slice(0,300))});pg.on('pageerror',e=>console.log('ERR',e.stack.slice(0,600)));
let t=Date.now();await pg.goto('http://localhost:8124/?capture&size='+size,{timeout:400000});await pg.waitForFunction(()=>window.__film,null,{timeout:20000});console.log('build s',(Date.now()-t)/1000,await pg.evaluate(()=>[__papercraft.pieces,JSON.stringify(__papercraft.printStats(5))]));
const SH=await pg.evaluate(()=>__film.SH);
const want=process.argv[2]?process.argv[2].split(',').map(Number):SH.map((s,i)=>i);
await pg.evaluate(()=>__papercraft.restart());let cur=0;
for(const i of want){const f=Number(process.env.F||0.75),T=SH[i][0]+(SH[i][1]-SH[i][0])*f;await pg.evaluate(d=>__papercraft.step(d,20),T-cur);cur=T;await pg.screenshot({path:`st/s${String(i).padStart(2,'0')}.png`});}
console.log('done',(Date.now()-t)/1000);process.exit()
