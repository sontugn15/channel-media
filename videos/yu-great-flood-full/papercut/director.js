// ---- new scenes for the full-length film (appended after the old scene functions) ----
const RIV=[[-80,300],[120,320],[300,372],[430,350],[540,392],[640,404],[760,380],[880,330],[980,250],[1080,170],[1220,140],[1360,170],[1430,250],[1440,380],[1452,520],[1470,610],[1560,650],[1700,630],[1840,660],[2000,700]];
const PLACES={jishi:[560,396,'Jishi Gorge · "Piled Stones"','#a8201f'],lajia:[660,404,'Lajia','#8e1420'],erlitou:[1560,650,'Erlitou','#163f5a'],sea:[1900,680,'the sea','#16485f']};
function mapScene(t,D,o){const fz=o.focus?PLACES[o.focus]:null;const z=fz?mix(1,o.zoom||1.8,ss(t,D*.15,D*.55)):1.02+.03*t/D;
 cam(fz?mix(960,fz[0],ss(t,D*.15,D*.55)):960,fz?mix(540,fz[1]+40,ss(t,D*.15,D*.55)):540,z);bg(g,'#eadcb6',.3);
 put(g,ridge('mapM','#b07a52',{seed:21,h:300}),-300,-40);put(g,ridge('mapM2','#8a5a42',{seed:7,h:240}),-500,40);
 g.fillStyle='#d6bb84';g.fillRect(-600,470,3200,1200);put(g,ridge('mapB','#cfae74',{seed:30,h:260}),-300,640);put(g,ridge('mapC','#b98f58',{seed:31,h:220}),-200,860);for(let i=0;i<9;i++)put(g,tree('#5a3a22',i%2?'#7f8f3f':'#5f7f3a',i+3),120+i*230+(i%2)*60,780+(i%3)*40,0,.28);
 const n=Math.max(2,Math.floor(RIV.length*cl(o.draw??1)));g.save();g.lineCap='round';g.lineJoin='round';
 for(const [w,c] of [[34,'#1c6274'],[20,'#4aa6a0']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();RIV.slice(0,n).forEach((p,i)=>i?g.lineTo(p[0],p[1]+Math.sin(t*2+i)*2):g.moveTo(p[0],p[1]));g.stroke()}g.restore();
 put(g,strip(['the Yellow River'],{f:30,col:'#16485f'}),1120,95,0,bk(t,.3,.8));
 (o.marks||[]).forEach((m,i)=>{const p=PLACES[m];const a=bk(t,.8+i*.9,1.3+i*.9);if(a<=0)return;const pu=1+.15*Math.sin(t*5);glow(g,p[0],p[1],90*pu,p[3],.5);put(g,rose(p[3],26),p[0],p[1],t,a*pu);put(g,strip([p[2]],{f:28,col:p[3]}),p[0]+(p[0]>1400?-20:40),p[1]-(i%2?-90:40),0,a*.9)});
 if(o.note&&t>D*.45)put(g,strip(o.note,{f:44,col:o.noteCol||'#8e1420'}),o.noteX||960,o.noteY||930,0,bk(t,D*.45,D*.45+.5))}
const millet=memo('millet',()=>mk([-30,-150,30,4],q=>{q.strokeStyle='#6f7a2a';q.lineWidth=4;q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(4,-80,18,-130);q.stroke();fill(q,z=>z.ellipse(20,-128,9,26,.5,0,TAU),'#e0b43a');fill(q,z=>{z.moveTo(0,-40);z.quadraticCurveTo(-30,-70,-26,-96);z.quadraticCurveTo(-12,-60,0,-50)},'#7f8f34')}));
function lifeScene(t,D){cam(860+120*t/D,560,1.08);bg(g,'#f0c98a',.35);sun(1500,220,.75,t,'#e8602a');flockSafe(t);
 put(g,ridge('lf1','#d6a060',{seed:5}),-260,250);put(g,ridge('lf2','#b07a48',{seed:14,h:330}),-300,450);
 waves(g,760,t,220,'#4aa6a0',30,6);waves(g,800,t,240,'#2a858c',-36,6,40);g.fillStyle='#c79a5a';g.fillRect(-300,840,2600,500);
 for(let i=0;i<4;i++){const x=300+i*430,y=930;put(g,house('#9c3a24',{k:'v'}),x,y,0,.62);const u=(t*.35+i*.27)%1;glow(g,x-40+Math.sin(t+i)*14,y-230-u*240,40,'#f7efe0',.35*(1-u))}
 for(let i=0;i<38;i++)put(g,millet,40+i*52+hs(i,3)*20,1080-hs(i,5)*40,Math.sin(t*1.6+i*.5)*.08,1.1+hs(i,6)*.3);
 const w1=mix(-200,1100,seg(t,0,D));fig(g,'woman',w1,1000,1.05,{...walk(t,.9),aN:[-.6,-1.2],aF:[-.4,-.6]});put(g,pot,w1+40,780,0,.7);
 fig(g,'vil',mix(1900,700,seg(t,0,D)),1010,1.0,{...walk(t,1),flip:1});fig(g,'v5',1250,1000,1.0,{lean:.35+.1*Math.sin(st(t)*5),aN:[-1+.4*Math.sin(st(t)*5),-.3],aF:[-1.1+.4*Math.sin(st(t)*5),-.3],tool:spade})}
const flockSafe=t=>flock(t,140,4,.55);
const noodles=memo('noodles',()=>mk([-130,-80,130,10],q=>{for(let i=0;i<70;i++){q.strokeStyle=['#f0c95a','#e3b440','#f6d878'][i%3];q.lineWidth=4;q.beginPath();let x=(hs(i,1)-.5)*200,y=-hs(i,2)*60;q.moveTo(x,y);for(let k=0;k<6;k++){x+=(hs(i*9+k,4)-.5)*70;y=Math.min(0,y+(hs(i*9+k,5)-.6)*30);q.lineTo(x,y)}q.stroke()}}));
function bowlScene(t,D,o={}){cam(960,560,1.15+.1*t/D);bg(g,'#4a2a20',.45);earthRoom();glow(g,960,640,520,'#ffcf8a',.25+.3*ss(t,1,2.5));
 g.fillStyle='#5f3626';g.fillRect(500,700,920,400);const lift=o.closed?0:eo(t,1.0,2.6);put(g,noodles,960,700,0,1.5);
 g.save();g.translate(960+lift*120,712-lift*300);g.rotate(lift*.35);put(g,bowl,0,0,0,4.6);g.restore();
 if(!o.closed&&t>2.8)put(g,strip(['millet noodles','about 4,000 years old'],{f:44,col:'#8e1420'}),960,330,0,bk(t,2.9,3.4));
 for(let i=0;i<20;i++){const u=(t*.15+hs(i,71))%1;glow(g,500+hs(i,72)*900,900-u*500,8,'#ffc06a',.5*(1-u))}}
function councilScene(t,D){cam(960,540,1.02+.05*t/D);bg(g,'#5a1230',.45);glow(g,960,330,760,'#ffb03a',.35);put(g,rose('#e0a52e',380),960,330,-t*.05,.9);
 fig(g,'king',960,600,1.35,{aN:[-.6,-.9],aF:[-.5,-.9],head:.1*Math.sin(t*.8)});
 const step=ss(t,D*.35,D*.55);const kinds=['vil','v3','gun','vil2'];kinds.forEach((k,i)=>{const x=360+i*400,fw=k==='gun';fig(g,k,x,fw?mix(1060,1000,step):1060,fw?mix(1.0,1.15,step):1.0,{flip:x>960,aN:[-.4,-.5],aF:[-.3,-.5],head:fw?-.15*step:.05})});
 if(t>D*.72)put(g,strip(['nine years'],{f:56,col:'#8e1420'}),1560,220,0,bk(t,D*.72,D*.72+.5))}
// --- clip lists: [fn, a, b, near-id]; new scenes use fn=(t,D)=>..., a=0, b=length
const O=(f,id)=>({f,id});
const SH=O(S_house,'house'),SC2=O(S_claim,'claim'),SF=O(S_flood,'flood'),SG=O(S_gun,'gun'),SW=O(S_wall,'wall'),SD=O(S_death,'death'),SCo=O(S_corpse,'corpse'),SY=O(S_yu,'yu'),SDo=O(S_door,'door'),SSe=O(S_sea,'sea'),SGo=O(S_gorge,'gorge'),SDa=O(S_dam,'dam'),SB=O(S_burst,'burst'),SL=O(S_lajia,'lajia'),SDu=O(S_doubt,'doubt'),SM=O(S_mirror,'mirror'),SE=O(S_end,'end');
const N=(fn)=>({f:fn,id:'new',nw:1});
const MAP=o=>N((t,D)=>mapScene(t,D,o));
const PLAN={
 house:[[SH,0,13.6]],
 claim:[[SC2,13.6,36]],
 valley:[[MAP({marks:['lajia'],focus:'lajia',zoom:1.7,draw:1}),0,7],[SL,198.4,205.3],[SH,0.3,4.6]],
 life:[[N(lifeScene),0,14],[N(bowlScene),0,6]],
 ordinary:[[N((t,D)=>bowlScene(t+6,D)),0,4],[SL,211.2,215.4]],
 quake:[[SH,4.0,13.6],[SL,221,224.8]],
 sand:[[SL,205.3,211.2],[SDa,168.3,170.9],[MAP({marks:['jishi','lajia'],focus:'lajia',zoom:1.6}),0,5]],
 flood:[[SF,35.5,50.2]],
 council:[[N(councilScene),0,9],[SC2,28.8,32.8]],
 gun:[[SG,50.2,59.4],[SC2,21.8,23.35]],
 steal:[[SC2,21.8,23.3],[SG,59.4,65.2]],
 wall:[[SW,65.2,73.6]],
 death:[[SD,73.6,86]],
 corpse:[[SCo,86,104]],
 yu:[[SY,104.1,112.3]],
 dragon:[[SY,112.3,123.5]],
 door:[[SY,108.4,110.5],[SDo,123.5,134.3]],
 jishi:[[MAP({marks:['jishi'],focus:'jishi',zoom:1.9,draw:1}),0,9]],
 sea:[[SSe,134.3,142.8]],
 slips:[[SSe,142.8,150.7],[SDu,242.2,245]],
 gorge:[[MAP({marks:['jishi','lajia'],focus:'jishi',zoom:2.0}),0,6],[SGo,150.7,168.3]],
 survey:[[SDa,168.3,170.9],[SGo,152,160],[N((t,D)=>{cam(960,560,1.05);gorge(t);fig(g,'geo',700,960,1.2,{...walk(t,.6)});fig(g,'geo',900,970,1.15,{lean:.3,aN:[-1,-.4],aF:[-1.2,-.3],tool:spade});mudline(1)}),0,5]],
 dam:[[SDa,171,184]],
 hold:[[SDa,182,187.3]],
 burst:[[SB,187.3,198.4]],
 lajia:[[MAP({marks:['jishi','lajia'],focus:'lajia',zoom:1.8,note:['25 km downstream']}),0,6],[SL,198.4,211.2]],
 dna:[[SL,215.5,224.8]],
 xia:[[MAP({marks:['jishi','erlitou'],draw:1,note:['1920 BC ?'],noteX:1500,noteY:900}),0,9],[SSe,137.2,142.8]],
 doubt:[[SDu,224.8,234.5]],
 doubt2:[[MAP({marks:['erlitou'],focus:'erlitou',zoom:1.6,note:['Erlitou begins ~1750 BC?'],noteCol:'#163f5a'}),0,6],[SDu,234.5,245]],
 verdict:[[SGo,160,168.3]],
 mirror:[[SM,245,261.8]],
 end:[[SE,261.8,272.6]],
 coda:[[N((t,D)=>bowlScene(t,D,{closed:1})),0,5],[SL,221,224.8],[SGo,163.8,168.3],[SE,272.6,278]]
};
const MAXSLOW={verdict:.9};
const scenes=TL.scenes.map(s=>{const a=s.from/30,b=(s.from+s.dur)/30,cl0=PLAN[s.id];const L=cl0.reduce((q,c)=>q+(c[2]-c[1]),0),D=b-a;let t=a;const clips=cl0.map((c,i)=>{const d=(c[2]-c[1])*D/L,o={o:c[0],oa:c[1],ob:c[2],a:t,b:t+d,i};t+=d;return o});return{id:s.id,a,b,ch:s.chapter,clips}});
const CAPFIX=[[/\bYoo\b/g,'Yu'],[/\bGoon\b/g,'Gun'],[/Lah-jyah/g,'Lajia'],[/Woo Ching-long/g,'Wu Qinglong'],[/Joo-rong/g,'Zhurong'],[/\bYow\b/g,'Yao'],[/Suh-mah Chyen/g,'Sima Qian'],[/Jee-shur/g,'Jishi'],[/Shee-rahng/g,'Xirang'],[/the Shah\b/g,'the Xia'],[/\bD N A\b/g,'DNA'],[/nineteen twenty B C/g,'1920 BC'],[/seventeen fifty B C/g,'1750 BC'],[/two thousand and (\w+)/g,(m,x)=>'20'+({five:'05',seven:'07',sixteen:'16'}[x]||x)]];
const fixCap=s=>CAPFIX.reduce((q,[r,w])=>q.replace(r,w),s);
const caps=TL.scenes.flatMap(s=>s.caps.map(c=>({a:c.from/30,b:c.to/30,t:fixCap(c.text)})));
