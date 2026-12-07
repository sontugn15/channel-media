import {chromium} from 'playwright-core';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const pg=await b.newPage({viewport:{width:1920,height:1080}});pg.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));pg.on('console',m=>console.log(m.text()));
await pg.goto('file:///home/claude/work/shadow/index.html');await pg.waitForFunction(()=>window.FILM);const {T}=await pg.evaluate(()=>FILM);
const L=process.argv[2]?process.argv[2].split(','):['beg:.4','beg:.85','li:.3','li:.6','mage:.3','mage:.85','rule:.3','rule:.85','ghost:.3','ghost:.56','ghost:.9','ask:.3','ask:.6','reveal:.3','reveal:.95'];
let i=0,tt=Date.now();for(const q of L){const[s,f]=q.split(':');await pg.evaluate(t=>draw(t),T[s].a+T[s].d*+f);await pg.screenshot({path:`st/${String(i++).padStart(2,'0')}.png`})}console.log('ms/frame',(Date.now()-tt)/L.length);process.exit()
