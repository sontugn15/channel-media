import {chromium} from 'playwright-core';import {spawn} from 'child_process';import fs from 'fs';
const [k,n]=[+process.argv[2],+process.argv[3]],FPS=24;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const pg=await b.newPage({viewport:{width:1920,height:1080}});await pg.goto('file:///home/claude/work/shadow/index.html');await pg.waitForFunction(()=>window.FILM);
const END=await pg.evaluate(()=>FILM.END),tot=Math.round(END*FPS),a=Math.floor(tot*k/n),z=Math.floor(tot*(k+1)/n);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p',`p${k}.tmp.mp4`]);
for(let i=a;i<z;i++){await pg.evaluate(t=>draw(t),i/FPS);ff.stdin.write(await pg.screenshot({type:'jpeg',quality:93}));if(i%60==0)console.log(k,i-a,z-a)}
ff.stdin.end();await new Promise(r=>ff.on('close',r));fs.renameSync(`p${k}.tmp.mp4`,`p${k}.mp4`);process.exit()
