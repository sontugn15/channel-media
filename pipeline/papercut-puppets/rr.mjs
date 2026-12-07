import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import {spawn} from 'child_process';
const [k,n]=[+process.argv[2],+process.argv[3]],FPS=20;
const js=fs.readFileSync('bundle.js');http.createServer((q,r)=>{if(q.url.startsWith('/bundle.js')){r.writeHead(200,{'content-type':'text/javascript'});return r.end(js)}r.writeHead(200,{'content-type':'text/html'});r.end('<!doctype html><meta charset=utf-8><style>body{margin:0;overflow:hidden}</style><body><script src=/bundle.js></script>')}).listen(8300+k);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage({viewport:{width:1280,height:720}});await pg.goto(`http://localhost:${8300+k}/?capture&size=1280x720`,{timeout:400000});await pg.waitForFunction(()=>window.__film,null,{timeout:90000});
const END=await pg.evaluate(()=>__film.END),tot=Math.round(END*FPS),a=Math.floor(tot*k/n),z=Math.floor(tot*(k+1)/n);await pg.evaluate(t=>{__papercraft.restart();if(t)__papercraft.step(t,20)},a/FPS);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','16','-preset','veryfast','-pix_fmt','yuv420p',`p${k}.tmp.mp4`]);
for(let i=a;i<z;i++){await pg.evaluate(()=>__papercraft.step(1/20));ff.stdin.write(await pg.screenshot({type:'jpeg',quality:93}));if((i-a)%20==0)console.log(k,i-a,z-a,new Date().toTimeString().slice(0,8))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));fs.renameSync(`p${k}.tmp.mp4`,`p${k}.mp4`);process.exit()
