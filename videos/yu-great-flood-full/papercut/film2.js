import * as K from './kit.js';
const {W,H,TAU,cl,mix,seg,ss,eo,ei,bk,hs,shade,lerpc,memo,mk,put,bg,glow,dark,ridge,waves,cloud,tree,fig,walk,spade,sword,pair,drawPair,wall,dragon,turtle,mud,house,rose,strip,cutText,wrap,fill,trace,bigwave,cut,P,Pl,sawRow,crescentRows,swirl,inset,within}=K;
const TL=await (await fetch('timeline.json')).json();await document.fonts.load('600 46px Fraunces');
const g=document.getElementById('c').getContext('2d');
// extra shots: [from,to, x,y (world focus), zoom a, zoom b]
const SHOTS=[[1.2,4.4,1060,600,2.0,2.2],[10.2,13.3,1060,560,1.6,1.8],[19.6,21.7,960,500,1.5,1.2],[40.2,43.3,740,860,1.75,1.95],[46.6,49.9,1220,830,1.7,1.5],[51.5,53.2,1000,470,1.4,1.55],[57.0,59.2,1150,600,1.5,1.65],[68.2,69.7,420,700,1.7,1.85],[70.0,71.3,1500,760,1.6,1.7],[77.6,79.4,860,540,1.45,1.6],[90.4,92.2,700,560,2.0,2.15],[102.4,103.9,960,420,1.45,1.6],[106.0,108.3,680,560,1.45,1.6],[113.4,114.9,1250,470,1.55,1.75],[119.8,121.4,900,700,1.25,1.35],[126.0,126.85,700,640,1.8,1.9],[130.9,132.4,850,760,1.45,1.6],[139.3,140.8,960,430,1.5,1.62],[154.2,156.6,620,740,2.1,2.3],[203.4,205.2,700,900,1.5,1.7],[213.6,215.4,1060,560,1.7,1.85],[222.5,224.6,1060,560,1.55,1.85],[235.6,238.9,960,420,1.9,2.1],[240.0,242.1,1130,480,1.6,1.75],[264.4,266.6,260,470,2.0,2.2],[270.6,272.5,620,620,1.6,1.8]];
let CT=0;
const cam=(x,y,z,r=0)=>{for(const s of SHOTS)if(CT>=s[0]&&CT<s[1]){const u=(CT-s[0])/(s[1]-s[0]);x=s[2]+u*24;y=s[3];z=mix(s[4],s[5],u);break}r+=Math.sin(CT*.35)*.006;x+=Math.sin(CT*.5)*12;y+=Math.cos(CT*.43)*8;z*=1.02;g.setTransform(1,0,0,1,0,0);g.translate(W/2,H/2);g.rotate(r);g.scale(z,z);g.translate(-x,-y)};
const shk=(t,a)=>[(hs(Math.floor(t*24),1)-.5)*a,(hs(Math.floor(t*24),2)-.5)*a];
const st=t=>Math.floor(t*12)/12;
const rain=(t,a=.3,col='#dfe9f2')=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();for(let i=0;i<110;i++){const x=(hs(i,1)*2400+t*240)%2300-200,y=(hs(i,2)*1400+t*(1100+500*hs(i,3)))%1300-120;g.moveTo(x,y);g.lineTo(x-14,y+54)}g.stroke();g.restore()};
const scraps=(t,n,cols,v=80)=>{g.save();g.setTransform(1,0,0,1,0,0);for(let i=0;i<n;i++){const x=(hs(i,4)*2100+Math.sin(t*1.2+i)*50+t*20)%2000-40,y=(hs(i,5)*1300+t*v*(.6+hs(i,6)))%1180-60;g.fillStyle=cols[i%cols.length];g.save();g.translate(x,y);g.rotate(t*2+i);g.scale(1,Math.cos(t*4+i));g.fillRect(-6,-4,12,8);g.restore()}g.restore()};
const bw=(x,y,s,flip,t,c=['#2f8f93','#1c6274'])=>{g.save();g.translate(x,y);g.scale(flip?-s:s,s);put(g,bigwave(c[0]),-260,-60+Math.sin(t*3)*14);g.fillStyle=c[0];g.fillRect(-4200,-520,3320,1000);put(g,bigwave(c[1]),-620,190+Math.sin(t*3+1)*16,0,.9);g.fillStyle=c[1];g.fillRect(-4600,-260,3200,900);g.restore()};
const moon=(x,y,r,col='#f6e3b0')=>put(g,memo('moon'+col,()=>mk([-110,-110,110,110],q=>{fill(q,z=>z.arc(0,0,100,0,TAU),col);q.strokeStyle=shade(col,-.14);q.lineWidth=5;for(const [a,b,c] of [[-30,-20,26],[34,30,18],[30,-46,12]]){q.beginPath();q.arc(a,b,c,0,TAU);q.stroke()}})),x,y,0,r/100);
const sun=(x,y,s,t,col='#e8402a')=>put(g,rose(col,200),x,y,t*.06,s);
// ---------------- underground house
const earthRoom=(t,fall,bone)=>{const strata=memo('strata',()=>mk([0,0,2300,1300],q=>{const cs=['#8a5230','#74422a','#94602f','#5f3626','#82502e','#6b3d29'];for(let i=0;i<14;i++){const p=[];for(let x=0;x<=2300;x+=60)p.push([x,i*96+Math.sin(x*.004+i*1.7)*22+(hs(i*40+x,3)-.5)*14]);fill(q,z=>trace(z,p.concat([[2300,1300],[0,1300]])),cs[i%6]);q.fillStyle=shade(cs[i%6],-.24);for(let k=0;k<40;k++){q.beginPath();q.ellipse(hs(k,i)*2300,i*96+30+hs(k,i+30)*50,3+hs(k,i+9)*9,3,0,0,TAU);q.fill()}}cut(q,z=>{z.moveTo(560,930);z.lineTo(560,560);z.bezierCurveTo(600,250,1640,250,1690,560);z.lineTo(1690,930);z.closePath()})},{ss:1,z:2}));put(g,strata,-190,-60)};
const pot=memo('pot',()=>mk([-60,-100,60,10],q=>{const p=P([[-30,0],[-52,-40],[-40,-76],[-24,-86],[-30,-96],[30,-96],[24,-86],[40,-76],[52,-40],[30,0]],true,.4,3);fill(q,z=>trace(z,p),'#c9612c');within(q,p,()=>{sawRow(q,[[-60,-40],[60,-40]],14,10,1)});swirl(q,0,-64,10,1.4,4)}));
const bowl=memo('bowl',()=>mk([-50,-50,50,10],q=>{const p=P([[-24,-44],[24,-44],[24,-44],[44,0],[44,0],[-44,0],[-44,0]],true,.4,3);fill(q,z=>trace(z,p),'#d8843a');sawRow(q,[[-44,-6],[44,-6]],10,9,1)}));
function S_house(T){const t=T;const fall=seg(T,7.15,8.7),dig=ss(T,9.0,9.9);const [sx,sy]=fall>0&&fall<1?shk(T,26*(1-fall)):T>5.9&&T<7.15?shk(T,(T-5.9)*8):[0,0];
 cam(980+sx,610+sy+mix(0,30,seg(T,0,13)),mix(1.3,1.16,ss(T,0,6.5))+.25*ss(T,9.2,13.4));bg(g,'#3a1f3c',.5);
 const flick=1+.06*Math.sin(T*9)*Math.sin(T*3.3);if(T<9.2){glow(g,700,820,520*flick,'#ff9a3c',.75*(1-fall));glow(g,960,700,700,'#ff8a3c',.35*(1-fall))}
 if(T<9.6){g.save();g.fillStyle='#4a2a3a';g.fillRect(360,930,1200,400);g.restore();
  // hearth
  for(let k=0;k<5;k++){const h=(60+30*Math.sin(T*11+k*2))*(1-fall);g.fillStyle=['#ffcf5a','#ff8a2a','#e8402a','#ffb03a','#ff6a2a'][k];g.beginPath();g.moveTo(660+k*18,930);g.quadraticCurveTo(650+k*20,930-h*.6,672+k*16,930-h*1.5);g.quadraticCurveTo(694+k*18,930-h*.5,700+k*14,930);g.fill()}
  put(g,pot,560+40,930,0,1.1);put(g,bowl,1380,930);put(g,pot,1500,930,.02,.8);
  const red=pair('#e0342a','#f0b23a',false);drawPair(g,980,934,1.62,red,Math.sin(T*2));}
 else{g.fillStyle='#5f3626';g.fillRect(200,300,1500,640)}
 if(dig>0){g.save();g.globalAlpha=dig;g.fillStyle='#6b4630';g.fillRect(300,250,1300,700);const bn=pair('#efe2c4','#d9c498',true);drawPair(g,980,934,1.62,bn,0);g.save();g.translate(1400,930);g.rotate(Math.PI);put(g,bowl,0,40);g.restore();g.strokeStyle='rgba(255,240,210,.5)';g.lineWidth=2;g.setLineDash([10,10]);for(let x=560;x<1700;x+=180){g.beginPath();g.moveTo(x,280);g.lineTo(x,930);g.stroke()}for(let y=390;y<930;y+=180){g.beginPath();g.moveTo(560,y);g.lineTo(1690,y);g.stroke()}g.setLineDash([]);g.restore()}
 if(T<9.6){const fy=ei(T,7.15,8.0);for(let i=0;i<46;i++){const x=520+hs(i,1)*900,d=hs(i,2)*.5,k=Math.max(0,fy*1.5-d);const y=Math.min(930-hs(i,7)*560*seg(T,7.4,8.6),300+k*k*760);if(k>0||0){put(g,memo('clod'+i%6,()=>mk([-90,-70,90,70],q=>{const p=[];for(let a=0;a<9;a++)p.push([Math.cos(a/9*TAU)*(50+36*hs(a,i)),Math.sin(a/9*TAU)*(40+24*hs(a,i+5))]);fill(q,z=>trace(z,Pl(p,true,1,3)),['#8a5230','#74422a','#5f3626'][i%3])})),x,y,k*3*(hs(i,9)-.5),1.1)}}
  const dust=seg(T,7.6,8.6);if(dust>0){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=dust;g.drawImage(K.ground('#5f3626',.3),0,0);g.restore()}}
 if(dust0(T)>0){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=dust0(T);g.drawImage(K.ground('#5f3626',.3),0,0);g.restore()}
 cam(980+sx,610+sy+mix(0,30,seg(T,0,13)),mix(1.3,1.16,ss(T,0,6.5))+.25*ss(T,9.2,13.4));
 if(T<8.6||T>9)earthRoom();if(T>9.2)glow(g,990,760,620,'#ffd08a',.28*ss(T,10.8,12.4));}
const dust0=T=>T>=8.6&&T<9.9?1-seg(T,9.1,9.9):0;
// ---------------- claim: four emblems
const casket=memo('casket',()=>mk([-150,-130,150,30],q=>{fill(q,z=>trace(z,Pl([[-130,-70],[130,-70],[110,20],[-110,20]],true,.6,3)),'#a8201f');sawRow(q,[[-110,14],[110,14]],14,12,1);for(let k=-2;k<3;k++)K.rosette(q,k*44,-28,17,6);}));
const soil=(t)=>{const s=1+.06*Math.sin(t*4);glow(g,0,0,220,'#ffcf6a',.8);put(g,mud(),0,46,0,s*1.0)};
function S_claim(T){const seq=[[14,18.1],[18.1,21.7],[21.7,28.7],[28.7,32.8],[32.8,36]];
 if(T<18.2){const k=seg(T,13.6,18);cam(960+k*120,540,1.05);bg(g,'#e9b872',.35);sun(1500,250,.8,T,'#d8452a');put(g,ridge('a','#c08a4a',{seed:3}),-200,330);put(g,ridge('b','#8a5a3a',{seed:8,h:360}),-320,520);
  for(let i=0;i<4;i++)put(g,house('#9c3a24',{k:'v'}),1080+i*230,900-(i%2)*24,0,.5);g.fillStyle='#6a3a24';g.fillRect(-300,930,2700,400);bw(mix(-1150,1350,seg(T,14.0,18.6)**1.5),1000,.95,0,T);return}
 if(T<21.8){const k=seg(T,18.2,21.8);cam(960,540,1+.05*k);bg(g,'#7a1522',.4);put(g,rose('#e0a52e',420),960,500,T*.12,bk(T,18.2,19.2));put(g,rose('#c22a24',200),960,500,-T*.2,1.05*bk(T,18.5,19.5));const q=cutText('YU',150,'#fff1d6');return}
 if(T<28.8){const cs=[21.8,23.35,25.0,27.55,28.8],i=T<cs[1]?0:T<cs[2]?1:T<cs[3]?2:3,a=cs[i],b=T-a,pop=.8+.2*bk(T,a,a+.35);cam(960,540,pop+.03*b);
  if(i===0){bg(g,'#f0cf8a',.35);for(let k=0;k<3;k++)put(g,cloud('#e8a07a'),300+k*660,820+(k%2)*60,0,1.8);put(g,casket,960,720,0,1.6);g.save();g.translate(960,560);g.scale(1.7,1.7);soil(T);g.restore();}
  if(i===1){bg(g,'#1d1026',.4);glow(g,960,640,700,'#e8402a',.5);put(g,ridge('f','#4a2350',{seed:5}),-200,620);fig(g,'fire',680,850,1.35,{aN:[-1.9,-.4],lean:.15,tool:z=>{z.rotate(2.6);z.translate(0,0);sword(z)}});fig(g,'gun',1260,860,1.3,{flip:1,rot:.35,aN:[-2.2,-.5],aF:[-1.6,-.4],head:-.4});}
  if(i===2){bg(g,'#18224a',.4);moon(1500,220,80);put(g,ridge('c2','#2f3a72',{seed:6}),-200,560);const op=ss(T,25.5,26.6);glow(g,960,700,600*op+60,'#ffd27a',.9);fig(g,'gunD',1260,800,1.5,{rot:-Math.PI/2,aN:[.25,-.1],aF:[.1,0]});fig(g,'yu',960,800-60*op,1.15*op+.01,{aN:[-2.6,-.2],aF:[-2.4,-.2],lN:-.2,lF:.2})}
  if(i===3){bg(g,'#7fb3a0',.35);const pth=u=>[200+u*1400+Math.sin(u*9-b*5)*60*(1-u),620-u*200+Math.sin(u*8-b*5)*150];dragon(g,pth,T,{s:1.35})}
  return}
 {const k=seg(T,28.8,36);cam(960,540,1.0);bg(g,'#bfe0d8',.25);const br=ss(T,32.9,33.5);const wq=T>32.9;
  put(g,ridge('s1','#e0b08a',{seed:4}),-200,330);put(g,ridge('s2','#c98a62',{seed:9,h:360}),-260,520);
  if(!wq){const n=cutText('?',560,'#c9261f');put(g,n,960,720,Math.sin(T*2)*.05,bk(T,28.9,29.5));for(let i=0;i<2;i++)fig(g,i?'vil':'vil2',i?1420:500,980,1.35,{flip:i,aN:[-1.2+.35*Math.sin(st(T)*7+i*2),-.7],aF:[-.5,-.8],head:.08*Math.sin(st(T)*6+i)})}
  else{wall(g,960,960,1+15*eo(T,32.9,34),'#5f7482',0,2.1,.024);glow(g,960,600,700,'#c9261f',.18)}}}
// ---------------- flood
const nest=(x,y,s,t,i)=>{put(g,tree('#4a2a1c',i%2?'#3f7a4a':'#5a8a3a',i+2),x,y,Math.sin(t*1.3+i)*.02,s);put(g,memo('nest',()=>mk([-90,-40,90,50],q=>{fill(q,z=>{z.ellipse(0,6,80,30,0,0,Math.PI)},'#8a5a2a');fill(q,z=>z.rect(-80,0,160,12),'#8a5a2a');sawRow(q,[[-74,10],[74,10]],18,10,-1)})),x,y-300*s,0,s*1.5);for(let k=0;k<2;k++)fig(g,['woman','vil','v5','vil2','v3','v4'][(i*2+k)%6],x-30*s+k*64*s,y-300*s+60*s,s*.62,{flip:k,aN:[-2.2+.3*Math.sin(st(t)*5+k),-.3],aF:[-.4,-.4]})};
function S_flood(T){const k=seg(T,35.5,50.2),L=T-35.5;cam(900+k*140,560-70*ss(T,38,46),1.06);bg(g,'#e8a95a',.4);sun(1380,230,.85,T,'#d8452a');for(let i=0;i<4;i++)put(g,cloud('#8a5a6a'),(i*560+T*22)%2400-200,150+(i%2)*90,0,1.3);
 const rise=mix(980,470,ss(T,36.4,47));put(g,ridge('fa','#c27a4a',{seed:3}),-200,260);waves(g,rise-110,T,300,'#4aa6a0',30,10);put(g,ridge('fb','#8f5540',{seed:11,h:300}),-260,520);
 if(T<44){for(let i=0;i<3;i++)put(g,house('#b03a28',{k:'f'}),420+i*480,930-(i%2)*30,(i-1)*.06*ss(T,40,44),.8)}
 waves(g,rise+10,T,260,'#2a858c',-44,12,60);
 const sh=ss(T,43.2,45);for(let i=0;i<4;i++)nest(260+i*480,1180-40*(i%2)-mix(0,90,sh),1.0,T,i);
 waves(g,rise+190,T,240,'#1c6274',64,14,20);waves(g,rise+340,T,210,'#16485f',-80,14,90);waves(g,rise+470,T,190,'#102f4a',100,12,40);rain(T,.35)}
// ---------------- gun steals
function S_gun(T){
 if(T<53.2){const k=seg(T,50.2,53.2);cam(960,540,1.04+.05*k);bg(g,'#e8a95a',.4);sun(960,300,1.5,T,'#f2cf6a');fig(g,'gun',960,960,2.1,{aN:[-.5-.2*k,-.9],aF:[-.4,-1],head:.22*ss(T,50.8,52)});waves(g,830,T,260,'#2a858c',50,10);waves(g,930,T,220,'#16485f',-60,10,50);rain(T,.25);return}
 cam(960,mix(1040,540,ss(T,53.2,55.2)),1);bg(g,'#f3d896',.35);const cc=['#f7ead0','#eab39a','#d98a7a'];
 put(g,rose('#e0a52e',420),960,400,T*.05,1.15);for(let r=0;r<7;r++)for(let i=0;i<6;i++)put(g,cloud(cc[Math.min(2,r)]),i*400-80+Math.sin(T*.6+i+r)*26+(r%2)*180,640+r*150,0,1.5+r*.2);
 const got=ss(T,63.1,63.7);if(T<63.9){put(g,casket,960,650,0,1.5)}
 if(T<59.4||T>63){const ly=mix(500,520,0);g.save();const hx=mix(960,1200,got),hy=mix(530,430,got);g.translate(hx,hy);g.scale(1.4,1.4);soil(T);g.restore();
  const wx=mix(2200,1300,eo(T,56.5,58.6));if(T>56.5)fig(g,'gun',wx,960,1.5,{flip:1,aN:[mix(-.8,-1.9,got),-.3],aF:[-.9,-.3],head:.1,lean:-.06,rot:got*.05})}
 else{// demonstration: a handful becomes a wall
  bg(g,'#e8a95a',.4);cam(960,540,1);sun(1500,240,.7,T,'#d8452a');const n=12*eo(T,60.7,63);const hy=mix(150,930,ei(T,59.5,60.7));if(T<60.75){g.save();g.translate(960,hy);soil(T);g.restore()}else{for(let j=0;j<3;j++)wall(g,960+(j-1)*560,960,Math.max(0,n-(j!==1?2.2:0)),'#b5662c',0,1.45)}g.fillStyle='#7a4a26';g.fillRect(-200,956,2400,300);if(T>60.7&&T<61.6)for(let i=0;i<14;i++){const a=i/14*TAU,r=eo(T,60.7,61.6)*420;put(g,cloud('#d9a56a'),960+Math.cos(a)*r,920+Math.sin(a)*r*.2,0,.5*(1-seg(T,60.9,61.6)))}}}
function S_wall(T){const r=ss(T,66.8,68.6)*.5+ss(T,69.9,71)*.5,w=ss(T,67.8,69.4)*.5+ss(T,71.2,72.4)*.5;cam(960,600-130*w,1.0-.06*w);bg(g,'#f0b866',.35);sun(380,190,.8,T,'#d8452a');put(g,ridge('fa','#c27a4a',{seed:3}),-300,320);
 const y=mix(900,520,r);g.save();g.beginPath();g.rect(700,-600,1800,2200);g.clip();for(let i=0;i<4;i++)waves(g,y+i*110,T,[300,250,220,190][i],['#2a858c','#1c6274','#16485f','#102f4a'][i],-70-20*i,12,i*60);g.restore();
 g.fillStyle='#8a5a2e';g.fillRect(-400,1000,1500,500);wall(g,960,1030,9+13*w,'#b5662c',0,1.6,.017);fig(g,'gun',380,1010,1.4,{aN:[-2.2-.3*Math.sin(T*2),-.2],aF:[-1.9,-.3],head:-.15});for(let i=0;i<3;i++)fig(g,['vil2','v3','v5'][i],90+i*-120+260*(i==2),1010,.8,{aN:[-2.4+.5*Math.sin(st(T)*8+i),-.2],aF:[-2.2,-.3],dy:-10*Math.abs(Math.sin(st(T)*6+i))})}
// ---------------- death
const fmt=(c='#3a1f45')=>memo('fmt'+c,()=>mk([-700,-620,700,300],q=>{const T0=P([[-680,300],[-680,300],[-420,40],[-200,-160],[-190,-200],[-40,-420],[0,-470],[50,-430],[200,-200],[230,-150],[430,50],[680,300],[680,300]],true,1,3);fill(q,z=>trace(z,T0),c);within(q,T0,()=>{q.strokeStyle=shade(c,.16);for(let i=0;i<34;i++){const x=(hs(i,1)-.5)*1100,y=-380+i*20;q.lineWidth=4;for(let k=-3;k<4;k++){q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+k*10,y+30,x+k*26,y+58-Math.abs(k)*6);q.stroke()}}})},{ss:1.2}));
function S_death(T){
 if(T<76.1){const k=seg(T,73.6,76.1);cam(960,540,1.02+.06*k);bg(g,'#5a1230',.45);glow(g,960,360,800,'#ffb03a',.4);put(g,rose('#e0a52e',420),960,380,-T*.05,.95);fig(g,'king',960,820,1.7,{head:.18*ss(T,74.6,75.4),aN:[-.9,-.6],aF:[-.7,-.5]});for(let i=0;i<5;i++){const mis=i===3;put(g,casket,240+i*360,900,0,.95);if(!mis){g.save();g.translate(240+i*360,820);g.scale(.7,.7);glow(g,0,0,120,'#ffcf6a',.9);put(g,rose(['#2a858c','#e8402a','#3f7a4a','#000','#d98a2a'][i],60),0,0,T,.9);g.restore()}else if(T>74.6){glow(g,240+i*360,830,170,'#e8201a',.6+.3*Math.sin(T*9))}}for(let i=0;i<6;i++)put(g,cloud('#b8506a'),i*400-60,1010,0,1.3);return}
 if(T<82){const k=seg(T,76.1,82),hit=80.5;const [sx,sy]=T>hit&&T<hit+.6?shk(T,30*(1-seg(T,hit,hit+.6))):[0,0];cam(960+sx,560+sy,1.0+.12*ss(T,78,80.4));bg(g,'#1d1026',.45);glow(g,300,500,900,'#e8402a',.35+.08*Math.sin(T*6));put(g,ridge('d','#2f1838',{seed:7}),-260,380);put(g,fmt(),1060,900);
  const fx=mix(-300,690,eo(T,76.6,79));for(let i=0;i<9;i++){const a=T*6+i*1.4;glow(g,fx-80+Math.cos(a)*90-i*40,800+Math.sin(a)*60,150,'#ff7a1c',.4)}
  const dn=ei(T,hit-.25,hit);fig(g,'fire',fx,mix(950,800,ss(T,77,79)),1.35,{lean:.1+.2*dn,aN:[mix(-2.7,-1.1,dn)*ss(T,78.6,79.6),-.2],aF:[-.5,-.6],tool:z=>{z.rotate(2.9);sword(z)}});
  const fl=ss(T,hit,hit+.9);g.save();g.translate(1180,700);g.rotate(fl*1.2);fig(g,T>hit+.3?'gunD':'gun',0,0,1.25,{flip:1,aN:[-1.4-.8*fl,-.4],aF:[-1.2-.5*fl,-.4],head:-.3*fl});g.restore();if(T>hit&&T<hit+.22)dark(g,'#fff1d6',.8*(1-seg(T,hit,hit+.22)));return}
 {const b=seg(T,82.1,84.2);const [sx,sy]=shk(T,18*(1-seg(T,83.5,85.5)));cam(960+sx,580+sy,1);bg(g,'#c9783a',.45);put(g,ridge('fa','#8f5540',{seed:3}),-300,320);g.fillStyle='#8a5a2e';g.fillRect(-400,1000,3000,500);g.save();g.translate(1920,0);g.scale(-1,1);wall(g,960,1030,20,'#b5662c',ei(T,82.2,84),1.6,.017);g.restore();bw(mix(2900,300,seg(T,82.1,86)**1.3),1030,1,1,T);if(T>82.1){/* broken */}rain(T,.4)}}
// ---------------- corpse
function S_corpse(T){const yr=seg(T,88.8,94),se=Math.min(2.999,yr*3),si=Math.floor(se),gr=['#18224a','#3a2a5a','#14304a'];const cut_=ss(T,97.6,98.2),op=ss(T,98.7,100.6);
 const z=1.05+.15*ss(T,86,94)+.35*ss(T,94,97)-.3*ss(T,99,101.5);cam(960,540+60*ss(T,94,97),z);bg(g,T<88.8?'#18224a':T>94?'#18224a':gr[si],.45);
 const ma=T<88.8?.2:yr*3%1;const mx=mix(200,1720,ma),my=330-Math.sin(ma*Math.PI)*190;if(T<97)moon(T>94?1500:mx,T>94?220:my,80);put(g,ridge('c','#2b3568',{seed:6}),-260,420);put(g,fmt('#46559e'),960,1060,0,1.25,1.0);
 const beat=.5+.5*Math.sin(T*4.2);const gl=ss(T,93.8,95.5);glow(g,960,560,mix(60,420,gl)+60*beat*gl+500*op,'#ffb84a',gl*(.55+.3*beat));
 // the god lying on the peak, head to the left
 const lie=(sgn,o)=>{g.save();g.translate(960,600);g.rotate(o);fig(g,'gunD',190,24,1.25,{rot:-Math.PI/2+.04,aN:[.25,-.1],aF:[.1,0],head:.1});g.restore()};
 if(op<=0){g.save();lie(0,0);if(gl>0){g.globalCompositeOperation='lighter';g.globalAlpha=gl*(.5+.4*beat);put(g,rose('#ffcf5a',60),930,568,T,.9)}g.restore()}
 else{g.save();g.beginPath();g.rect(0,0,948-op*10,1200);g.clip();g.translate(-op*190,op*10);g.translate(960,640);g.rotate(-op*.35);g.translate(-960,-640);lie(0,0);g.restore();g.save();g.beginPath();g.rect(950+op*10,0,1200,1200);g.clip();g.translate(op*190,op*10);g.translate(960,640);g.rotate(op*.35);g.translate(-960,-640);lie(0,0);g.restore();
  for(let k=0;k<16;k++){g.save();g.translate(960,560);g.rotate(k*TAU/16+T*.15);g.globalCompositeOperation='lighter';g.globalAlpha=.13*op;g.fillStyle='#ffb03a';g.beginPath();g.moveTo(0,0);g.lineTo(1200,-40);g.lineTo(1200,40);g.fill();g.restore()}
  fig(g,'yu',960,790-30*op,mix(.1,1.0,bk(T,99,101.2)),{aN:[-2.7,-.1],aF:[-2.5,.1],lN:-.15,lF:.2,head:-.1})}
 if(T>96.2&&T<98.8){const d=ei(T,97.0,97.55);g.save();g.translate(960,mix(-420,150,d)-30*(T<97?ss(T,96.2,97):1));g.scale(1.05,1.05);sword(g);g.restore();if(T>97.5&&T<97.8)dark(g,'#fff1d6',.7*(1-seg(T,97.5,97.8)))}
 if(T>88.8&&T<94){if(si===0)scraps(T,60,['#eef2ff','#cfd8f4'],120);if(si===1)scraps(T,50,['#f2a0b4','#e87a94'],90);if(si===2)scraps(T,50,['#e8842a','#c9432a'],100)}
 if(T>101.6){g.setTransform(1,0,0,1,0,0);put(g,cutText('YU',230,'#f0b429'),1480,330,0,bk(T,101.8,102.3))}}
// ---------------- yu digs, dragon, turtle
function S_yu(T){
 if(T<108.4){const k=seg(T,104.1,108.4);cam(960+80*k,560,1.04);bg(g,'#a8c79a',.35);put(g,ridge('y1','#7fa87a',{seed:3}),-260,330);put(g,ridge('y2','#4f7f64',{seed:9,h:340}),-300,520);waves(g,820,T,240,'#2a858c',40,8);g.fillStyle='#6f5a34';g.fillRect(-200,960,2600,400);for(let i=0;i<4;i++){g.save();g.translate(980+i*260,985);g.rotate([.3,-.2,.9,.1][i]);wall(g,0,0,[4,6,3,5][i],'#a05a2c',0,.75);g.restore()}const w=T<106?walk(T,.9):{};fig(g,'yu',mix(200,560,ss(T,104.1,106)),985,1.75,{...w,head:T>106.4?.12*Math.sin(st(T)*3):0,tool:spade,...(T>=106?{aN:[-.35,-.6],aF:[-.5,-.6]}:{aF:[.1,-.5],aN:[-.35,-.6]})});return}
 if(T<112.3){const k=ss(T,110.2,112);cam(960,540,1.0+.06*seg(T,108.4,112.3));bg(g,'#a8c79a',.35);put(g,ridge('y1','#7fa87a',{seed:3}),-260,260);
  // left blocked lake, earth, and channel opening
  for(let i=0;i<3;i++){g.save();g.beginPath();g.rect(-200,0,900,1200);g.clip();waves(g,560+i*130,T,[240,210,190][i],['#2a858c','#1c6274','#16485f'][i],50,8,i*50);g.restore()}
  put(g,memo('land2',()=>mk([0,0,1500,800],q=>{const p=P([[0,800],[0,800],[20,200],[40,40],[120,0],[700,60],[1480,140],[1500,140],[1500,800],[1500,800]],true,1,3);fill(q,z=>trace(z,p),'#7a8f42');within(q,p,()=>crescentRows(q,0,40,1500,800,36,9))})),640,480);if(k>0){g.save();g.beginPath();g.moveTo(630,560);for(let x=0;x<=1500*k;x+=25)g.lineTo(640+x,580+x*.19+Math.sin(x*.009)*26);for(let x=1500*k;x>=0;x-=25)g.lineTo(640+x,740+x*.22+Math.sin(x*.008)*30);g.lineTo(630,760);g.closePath();g.fill();g.clip();g.fillStyle='#2a858c';g.fillRect(0,0,2400,1300);waves(g,580,T,120,'#3fa09c',-240,6);waves(g,680,T,100,'#2a858c',-300,6,30);waves(g,760,T,110,'#1c6274',-280,6,30);g.restore()}
  const d=st(T)*5;fig(g,'yu',900+500*k,640+60*k,1.15,{lean:.25+.12*Math.sin(d),aN:[-1.1+.5*Math.sin(d),-.3],aF:[-1.2+.5*Math.sin(d),-.3],lN:-.35,lF:.35,tool:spade});return}
 {const L=T-112.3,x0=mix(-500,2500,seg(T,112.3,119)),tu=T>118.4;cam(960,560,1.0);bg(g,'#d9d79a',.35);sun(1480,220,.7,T,'#e8602a');put(g,ridge('y1','#8fae6a',{seed:3}),-260,330);put(g,ridge('y3','#6f8f4a',{seed:13,h:300}),-300,520);g.fillStyle='#8a6a3a';g.fillRect(-300,760,2700,600);
  // river follows tail
  const rx=tu?2400:x0-260;g.save();g.beginPath();g.moveTo(-200,800);for(let x=-200;x<rx;x+=40)g.lineTo(x,820+Math.sin(x*.006)*40);for(let x=rx;x>-200;x-=40)g.lineTo(x,960+Math.sin(x*.006)*40);g.fill();g.clip();g.fillStyle='#2a858c';g.fillRect(-200,700,2800,500);waves(g,830,T,150,'#3fa09c',-200,6);waves(g,900,T,140,'#1f7480',-240,6,40);g.restore();
  if(!tu){const pth=u=>{const x=x0-260+u*1300;return[x,mix(850,430,Math.pow(u,.6))+Math.sin(u*9-L*4)*95*Math.min(1,u*3)]};dragon(g,pth,T,{s:1.25});if(T>115.6){const d=st(T)*6;fig(g,'yu',x0-520,930,1.0,{...walk(T,1.2),tool:spade,lean:.15,aN:[-.9,-.5],aF:[-.8,-.5]})}}
  else{const tx=mix(-260,1250,seg(T,118.4,123.6));put(g,turtle(),tx,940+4*Math.sin(st(T)*8),Math.sin(st(T)*4)*.03,1.9);put(g,mud(),tx-10,680+4*Math.sin(st(T)*8),0,1.5);fig(g,'yu',tx+560,950,1.5,{...walk(T,.9),tool:spade,aN:[-.35,-.6],aF:[.1,-.5]});for(let i=0;i<7;i++){const x=300+i*260;if(x<tx-150)put(g,mud(),x,830,0,.5*bk(T,118.4,119+i*.5))}}
 }}
// ---------------- the door
function S_door(T){const p=T<127?0:T<129.2?1:2,cols=[['#f0c98a','#d8452a','#b98a5a'],['#e08a5a','#ffb06a','#8a5a4a'],['#1c2450','#f6e3b0','#2f3a66']][T<125.9?0:T<127.4?0:p];const ngt=p===2&&T>129;
 const st0=[123.5,127.0,129.0],a=T<126.9?123.6:T<129.1?126.9:129.1;cam(960,560,1+.12*ss(T,129.4,132.4)*(1));const c=T<126.9?cols:T<129.1?['#e08a5a','#ffb06a','#8a5a4a']:['#1c2450','#f6e3b0','#2f3a66'];bg(g,c[0],.4);if(T<129.1)sun(T<126.9?400:1560,T<126.9?220:430,.55,T,c[1]);else{moon(420,220,70);for(let i=0;i<40;i++){g.fillStyle='#f6e3b0';g.globalAlpha=.4+.4*Math.sin(T*2+i);g.fillRect(hs(i,1)*1920,hs(i,2)*480,4,4)}g.globalAlpha=1}
 put(g,ridge('dr',c[2],{seed:5}),-300,420);g.fillStyle=shade(c[2],-.35);g.fillRect(-300,940,2600,400);
 const hx=1120,hy=950,s=1.95;const lit=T>129.1;g.fillStyle=lit?'#ffca6a':'#f7e6c0';g.beginPath();g.arc(hx-76*s,hy-92*s,66*s,0,TAU);g.fill();g.fillStyle=lit?'#a8521c':'#4a2018';g.fillRect(hx+66*s,hy-146*s,84*s,150*s);
 if(lit){g.save();g.beginPath();g.arc(hx-76*s,hy-92*s,60*s,0,TAU);g.clip();g.globalAlpha=.92;fig(g,'woman',hx-100*s,hy+40,1.0,{aN:[-.9,-1.1],aF:[-.8,-1.1],head:.3+.05*Math.sin(T*3)});put(g,memo('baby',()=>mk([-50,-30,60,40],q=>{fill(q,z=>{z.ellipse(-6,10,40,20,.1,0,TAU);z.moveTo(54,0);z.arc(36,0,20,0,TAU)},'#f0b23a');swirl(q,-10,10,12,1.5,4)})),hx-78*s+10,hy-58*s,.12*Math.sin(st(T)*14),1.2);g.restore()}
 put(g,house(lit?'#8a2430':'#b03a28',{k:'d'}),hx,hy,0,s);if(lit)glow(g,hx-76*s,hy-92*s,420,'#ffb04a',.5+.08*Math.sin(T*5));
 let x;if(T<126.9)x=mix(-200,700,seg(T,123.6,126.9));else if(T<129.1)x=mix(-100,2100,seg(T,126.9,129.1));else if(T<132.5)x=mix(-150,640,ss(T,129.1,130.8));else x=mix(640,2100,ei(T,132.5,134.6));
 const stop=T>130.8&&T<132.5,rch=ss(T,131,131.6)*(1-ss(T,132.1,132.5));fig(g,'yu',x,1010,1.45,stop?{aN:[-1.2*rch-.2,-.3],aF:[.1,-.4],head:.05-.2*rch+.3*ss(T,132,132.4)}:{...walk(T,T<126.9?1:1.3),tool:spade,aN:[-.35,-.6],aF:[.1,-.5]});if(ngtRain(T))rain(T,.25)}
const ngtRain=T=>T>129.1;
// ---------------- sea, king, empty slips
function S_sea(T){
 if(T<137.2){const k=seg(T,134.3,137.2);cam(960,540,1.12-.1*k);bg(g,'#f6c98a',.35);sun(960,430,1.15,T,'#e8502a');for(let i=0;i<5;i++)waves(g,480+i*110,T,[150,180,220,260,300][i],['#6fc0b4','#4aa6a0','#2a858c','#1c6274','#16485f'][i],(i%2?-1:1)*(30+i*14),8,i*50);const land=memo('lnd',()=>mk([0,0,900,900],q=>{const p=P([[0,120],[200,130],[420,220],[560,420],[700,620],[860,900],[0,900]],true,1,3);fill(q,z=>trace(z,p),'#4f7f3f');within(q,p,()=>crescentRows(q,0,160,900,900,34,9))}));put(g,land,-60,420);g.save();g.translate(1980,420);g.scale(-1,1);put(g,land,0,0);g.restore();for(let i=0;i<5;i++)put(g,memo('bird',()=>mk([-40,-30,40,20],q=>fill(q,z=>{z.moveTo(-38,-18);z.quadraticCurveTo(-14,-24,0,0);z.quadraticCurveTo(14,-24,38,-18);z.quadraticCurveTo(14,-8,0,12);z.quadraticCurveTo(-14,-8,-38,-18)},'#fff6e4'))),500+i*190+k*120,200+(i%2)*70-k*30,0,1,.7+.3*Math.sin(T*9+i));return}
 if(T<142.8){const k=seg(T,137.2,142.8);cam(960,540,1.06-.05*k);bg(g,'#8e1b22',.45);put(g,rose('#e0a52e',420),960,420,T*.07,1.2);glow(g,960,430,700,'#ffcf6a',.35);const cr=ss(T,138,138.8);fig(g,'king',960,900,1.9,{aN:[-.6,-.9],aF:[-.5,-.9]});g.fillStyle='#5a0f1a';g.fillRect(-200,890,2400,400);for(let i=0;i<8;i++){const l=i<4,x=l?120+i*180:1180+(i-4)*180,b=ss(T,139.2,140.2);fig(g,['vil','vil2','v3','v4','v5'][i%5],x,1060,.95,{flip:!l,lean:b*.9,head:b*.2,aN:[-1.2*b-.2,-.6],aF:[-1.2*b,-.6]})}for(let i=0;i<5;i++)if(T>140)put(g,cutText(['XIA'][0],10,'#fff'),-99,-99);if(T>141)put(g,cutText('XIA',190,'#fff1d6'),1560,300,0,bk(T,141,141.5));scraps(T,50,['#f0b429','#e8402a','#fff1d6'],120);return}
 {cam(960,540,1.04+.04*seg(T,142.8,150.7));bg(g,'#4a3426',.45);glow(g,960,400,900,'#ffcf8a',.3);const slip=memo('slip',()=>mk([-44,0,44,640],q=>{fill(q,z=>z.rect(-40,0,80,630),'#d9b878');cut(q,z=>z.rect(-40,90,80,5));cut(q,z=>z.rect(-40,520,80,5));q.strokeStyle='#b8945a';q.lineWidth=2;for(let k=0;k<5;k++){q.beginPath();q.moveTo(-30+k*15,0);q.lineTo(-30+k*15+4,630);q.stroke()}}));for(let i=0;i<15;i++){const e=bk(T,143+i*.07,143.5+i*.07);put(g,slip,210+i*107,200+(1-e)*-900+6*Math.sin(T+i),Math.sin(T*.8+i)*.01)}if(T>144.4&&T<150){const q=cutText('?',300,'#a8201f');const x=mix(300,1600,ss(T,145,149.4));g.save();g.globalAlpha=.9;g.lineWidth=18;g.strokeStyle='#7a1522';g.beginPath();g.arc(x,520,130,0,TAU);g.stroke();g.lineWidth=30;g.beginPath();g.moveTo(x+96,616);g.lineTo(x+200,730);g.stroke();g.restore();glow(g,x,520,180,'#fff1d6',.35)}}}
// ---------------- science: the gorge
const cliff=(id,col,flip)=>memo('cl'+id+col,()=>mk([0,0,1000,1400],q=>{const p=Pl([[0,0],[420,0],[470,160],[440,300],[560,420],[540,560],[660,700],[640,840],[760,980],[860,1180],[960,1400],[0,1400]],true,3,5);fill(q,z=>trace(z,p),col);within(q,p,()=>{q.strokeStyle=shade(col,-.16);for(let k=0;k<16;k++){q.lineWidth=5+3*hs(k,2);q.beginPath();for(let x=0;x<1000;x+=40)q.lineTo(x,60+k*86+Math.sin(x*.008+k)*16+(hs(x+k,3)-.5)*12);q.stroke()}})},{ss:1.1,z:2}));
function gorge(T,o={}){bg(g,o.sky||'#bfe0d8',.25);put(g,ridge('s1','#e0b08a',{seed:4}),-260,200);put(g,ridge('s2','#c98a62',{seed:9,h:360}),-200,330);
 if(o.back)o.back();g.save();put(g,cliff('L','#b5623a'),-200,60);g.translate(2120,60);g.scale(-1,1);put(g,cliff('R','#a0522f'),0,0);g.restore();}
const mudline=(a,full=1)=>{for(let k=0;k<4;k++){const y=520+k*34;g.strokeStyle='#f6ecd0';g.lineWidth=[22,9,15,7][k];g.globalAlpha=a;g.beginPath();const xl=-200+[560,548,560,580][k];for(let x=0;x<=xl*a;x+=30)g.lineTo(x,y+Math.sin(x*.02+k)*4);g.stroke();g.beginPath();for(let x=0;x<=xl*a;x+=30)g.lineTo(1920-x+(0),y+Math.sin(x*.02+k)*4);g.stroke()}g.globalAlpha=1};
const dashes=(y,a)=>{g.save();g.strokeStyle='#c9261f';g.lineWidth=6;g.setLineDash([26,18]);g.globalAlpha=a;g.beginPath();g.moveTo(300,y);g.lineTo(1620,y);g.stroke();g.restore()};
function S_gorge(T){const zz=1.0+.5*ss(T,158.8,162)-.5*ss(T,163.4,165);cam(mix(960,620,ss(T,158.8,162)*(1-ss(T,163.4,165))),mix(540,600,ss(T,158.8,162)*(1-ss(T,163.4,165))),zz);gorge(T,{back(){const lk=ss(T,164,166.6);g.fillStyle='#3f9ab0';if(lk>0){g.save();g.beginPath();g.rect(200,mix(950,490,lk),1500,900);g.clip();waves(g,mix(950,490,lk),T,170,'#5fb0bc',20,5);waves(g,mix(1040,600,lk),T,190,'#3f93a6',-26,5,40);waves(g,mix(1100,730,lk),T,200,'#2f7a94',30,5,10);waves(g,mix(1150,860,lk),T,200,'#246480',-30,5,10);g.restore()}else{waves(g,930,T,120,'#3f93a6',50,4);waves(g,1000,T,130,'#2f7a94',-60,4)}}});
 mudline(ss(T,155,156)*1+.0001);if(T<163.6){const BY=880;const x=mix(1650,560,ss(T,151,155));const bt=x;put(g,memo('boat',()=>mk([-170,-40,170,50],q=>{const p=P([[-160,-30],[-110,30],[110,30],[160,-30],[60,-6],[-60,-6]],true,.5,3);fill(q,z=>trace(z,p),'#8a4a2a');inset(q,p,5,2.4,'#8a4a2a')})),x,BY+4*Math.sin(T*2),.02*Math.sin(T*1.6),1);fig(g,'geo',x-10,BY-4+4*Math.sin(T*2),.85,{flip:1,aN:[-2.1*ss(T,156.6,157.4)-.2,-.2],aF:[-.3,-.6],head:-.2*ss(T,156.6,157.4)});}
 waves(g,895,T,120,'#2f7a94',60,4,30);waves(g,960,T,130,'#246480',-50,4,10);
 dashes(505,ss(T,163.9,164.8));if(T>163.9)put(g,strip(['the old lake'],{f:40,col:'#a8201f'}),960,480,0,bk(T,164,164.5))}
// dam: broken state b
function damScene(T,o){const [sx,sy]=o.shake?shk(T,o.shake):[0,0];g.translate(sx,sy);bg(g,o.sky||'#c4e0d4',.28);put(g,ridge('s2','#c98a62',{seed:9,h:360}),-260,150);put(g,ridge('dm2','#9aa05a',{seed:12,h:320}),-300,480);
 // side view: lake on left, dam at 1080, dry bed right
 const ly=mix(960,o.ltop||330,o.lake);const spill=o.brk||0;g.save();g.beginPath();g.rect(-500,-400,1640+spill*4000,2000);g.clip();for(let i=0;i<5;i++)waves(g,ly+spill*130+i*120,T,[230,220,210,200,190][i],['#6fc0c8','#4aa0b4','#2f7f9a','#246480','#1b4c68'][i],spill>0?-500*spill-60:(i%2?-18:18),spill?26:5,i*50);g.restore();
 g.fillStyle='#8a7a5a';g.fillRect(-500,1000,3400,500);}
const slide=memo('slide',()=>mk([-420,-760,420,60],q=>{const p=Pl([[-400,40],[-300,-300],[-190,-520],[-60,-700],[60,-720],[170,-560],[290,-330],[400,40]],true,4,3);fill(q,z=>trace(z,p),'#6a5a50');within(q,p,()=>{for(let k=0;k<70;k++){q.fillStyle=['#7d6c60','#574840','#8f7a66'][k%3];q.beginPath();const x=(hs(k,1)-.5)*760,y=-hs(k,2)*700+30,r=14+hs(k,3)*34;for(let a=0;a<6;a++)q.lineTo(x+Math.cos(a+k)*r*(.7+.5*hs(a,k)),y+Math.sin(a+k)*r*.8);q.fill()}})},{ss:1.2,z:1.5}));
const MT=()=>memo('mtn',()=>mk([-600,-1000,600,60],z=>{const p=Pl([[-560,50],[-400,-400],[-250,-700],[-60,-930],[80,-960],[260,-640],[420,-300],[580,50]],true,3,4);fill(z,w=>trace(w,p),'#8a5a72');within(z,p,()=>crescentRows(z,-600,-900,600,0,44,9))},{ss:1.1}));
function S_dam(T){if(T<170.9){const k=seg(T,168.4,170.9);cam(960,540,1.03+.04*k);bg(g,'#d9c9a4',.3);const it=[['#6d8290','silt'],['#8a5230','bone'],['#2f7f9a','charcoal']];for(let i=0;i<9;i++){const a=i*TAU/9+.4,e=eo(T,168.5+i*.1,169.8+i*.1),R=mix(1200,250,e);g.save();g.translate(960+Math.cos(a)*R,540+Math.sin(a)*R*.8);g.rotate((1-e)*4+a+1.57);g.fillStyle=['#6d8290','#a3b3b8','#8a5230','#2f7f9a','#c9261f','#5f7482','#d98a2a','#246480','#7e95a3'][i];g.beginPath();g.moveTo(-100,-110);g.lineTo(100,-110);g.lineTo(36,160);g.lineTo(-36,160);g.fill();g.restore()}put(g,rose('#5f7482',200),960,540,0,.6*bk(T,170,170.6));return}
 const q=seg(T,173.5,175.9),fallen=ei(T,174.4,175.5),lake=ss(T,179.5,186.2),shake=T>172.6&&T<175.9?26*Math.sin(Math.PI*seg(T,172.6,176)):0;cam(960,520,1+.04*seg(T,176,186));damScene(T,{lake:mix(.12,1,lake),shake,ltop:360});
 // mountain the slide comes from
 const mt=MT();put(g,mt,1640,1030);const _u=0&&memo('mt',()=>mk([-600,-1000,600,60],z=>{const p=Pl([[-560,50],[-400,-400],[-250,-700],[-60,-930],[80,-960],[260,-640],[420,-300],[580,50]],true,3,4);fill(z,w=>trace(w,p),'#8a5a72');within(z,p,()=>crescentRows(z,-600,-900,600,0,44,9))},{ss:1.1}));
 if(T>173)put(g,slide,mix(1640,1090,fallen),mix(640,1030,fallen)+ (fallen?0:(hs(Math.floor(T*24),3)-.5)*10),mix(.04,0,fallen),mix(.62,1,fallen));if(fallen>0&&T<177.4)for(let i=0;i<16;i++)put(g,cloud('#cbb99a'),1090+(hs(i,1)-.5)*1000*seg(T,175,177),1000-hs(i,2)*260*seg(T,175,177),0,1.3*(1-seg(T,175.6,177.4)));
 if(T>176.2&&T<180.8){const e=eo(T,176.3,178);g.save();g.globalAlpha=1-seg(T,180.2,180.8);g.strokeStyle='#c9261f';g.lineWidth=8;g.beginPath();g.moveTo(600,1000);g.lineTo(600,1000-700*e);g.moveTo(570,1000-700*e);g.lineTo(630,1000-700*e);g.moveTo(570,1000);g.lineTo(630,1000);g.stroke();put(g,cutText('200 m',140,'#c9261f'),360,690,0,bk(T,177,177.6));g.restore()}
 if(T>180.2){for(let i=0;i<9;i++){const e=bk(T,180.4+i*.45,180.8+i*.45);if(e>0){put(g,memo('mn',()=>mk([-40,-40,40,40],z=>{fill(z,w=>w.arc(0,0,36,0,TAU),'#c9261f');swirl(z,0,0,20,1.6,4)})),1300+(i%3)*95+0,150+Math.floor(i/3)*95,0,e*(i>5?.75:1),e*(i>5?.75:1),i>5?.55:1)}}if(T>181)put(g,strip(['6 to 9 months'],{f:42,col:'#8e1420'}),1395,500,0,bk(T,181,181.5))}}
function S_burst(T){const b=seg(T,187.4,191),brk=ei(T,187.5,189.6),[sx,sy]=T>187.3?shk(T,24*(1-seg(T,190,197))):[0,0];cam(960+sx+brk*120,520+sy,1.04);damScene(T,{lake:1,brk:ss(T,187.6,190.5),ltop:360,sky:'#d9b48a'});
 const mt=MT();put(g,mt,1640+brk*200,1030);
 if(T<191)for(let k=0;k<7;k++){g.save();const v=brk*(500+k*260);g.translate(1090+v*1.4,1030-brk*200*(k%3)+brk*brk*500);g.rotate(brk*(k-3)*.8);g.beginPath();g.rect(-420+k*120,-780,124,900);g.clip();if(brk<=0)g.rect(-420,-780,900,900);g.drawImage(slide.c,slide.x0,slide.y0,slide.w,slide.h);g.restore()}
 if(T>188){bw(mix(-900,1250+(T-191)*60,eo(T,188,191.4)),1030,1.02,0,T,['#2f7f9a','#1b4c68']);for(let i=0;i<40;i++){const a=(T*.9+hs(i,1))%1;put(g,rose('#f2f7f4',60),mix(-100,2300,a),560+hs(i,2)*300-Math.sin(a*Math.PI)*340*hs(i,3),a*9,.2+.4*hs(i,4))}}
 g.setTransform(1,0,0,1,0,0);if(T>189.2&&T<193.5){put(g,strip(['~480,000 cubic metres','every second'],{f:92,col:'#a8201f'}),960,420,0,bk(T,189.9,190.4))}if(T>193.6)put(g,strip(['one of the biggest floods','in 10,000 years'],{f:74,col:'#163f5a'}),960,400,0,bk(T,193.8,194.3))}
// ---------------- village again
function S_lajia(T){
 if(T<205.3){const k=seg(T,198.4,205.3);cam(960+60*k,540,1.03);bg(g,'#e6d7b4',.3);put(g,ridge('s1','#c7b48a',{seed:4}),-260,200);put(g,ridge('v2','#a08a5a',{seed:12,h:300}),-260,420);waves(g,700,T,120,'#4aa0b4',-40,4);waves(g,760,T,130,'#2f7f9a',-50,4,30);g.fillStyle='#8a5a34';g.fillRect(-300,830,2700,600);const c=ss(T,203,204.4);for(let i=0;i<5;i++){const x=260+i*350;put(g,house('#a8442a',{k:'l'}),x,900+(i%2)*40+c*40,[.3,-.4,.5,-.2,.35][i]*c,.8,.8*(1-c*.55))}if(c>0){g.strokeStyle='#2a1410';g.lineWidth=14*c;for(let i=0;i<4;i++){g.beginPath();for(let j=0;j<9;j++)g.lineTo(200+i*480+(hs(i*9+j,2)-.5)*110,850+j*50*c);g.stroke()}}const pin=bk(T,199.4,199.9);if(T<203)put(g,strip(['the village, 16 miles downstream'],{f:44,col:'#8e1420'}),960,360,0,pin);const [sx]=[0];return}
 if(T<211.2){const k=ss(T,205.6,209),sd=ss(T,206,208.6),rn=ss(T,208.8,210.4);cam(960,540,1.04);bg(g,'#8a5a34',.3);const cs=['#a0703f','#8a5a34','#74482c','#93673c','#6b4028'];for(let i=0;i<5;i++){g.fillStyle=cs[i];g.beginPath();g.moveTo(-100,360+i*150);for(let x=-100;x<2100;x+=50)g.lineTo(x,360+i*150+Math.sin(x*.005+i)*16);g.lineTo(2100,1300);g.lineTo(-100,1300);g.fill()}g.save();g.fillStyle='#bcd6dc';g.fillRect(-100,-100,2200,470);g.restore();
  const cr=(x,w)=>{g.beginPath();g.moveTo(x-w,360);for(let j=1;j<9;j++)g.lineTo(x-w*(1-j/9)+(hs(j+x,3)-.5)*46,360+j*78);for(let j=8;j>0;j--)g.lineTo(x+w*(1-j/9)+(hs(j+x,3)-.5)*46+10,360+j*78);g.lineTo(x+w,360);g.closePath()};for(const [x,w] of [[460,90],[980,130],[1480,80]]){g.fillStyle='#2a1a14';cr(x,w);g.fill();g.save();cr(x,w);g.clip();g.fillStyle='#14141c';g.fillRect(x-200,mix(1060,340,sd),400,900);for(let i=0;i<60;i++){g.fillStyle=i%3?'#3a3a48':'#5a6a6a';const yy=mix(1060,340,sd)+hs(i,4)*700;g.fillRect(x-w+hs(i,5)*w*2,yy,7,7)}g.restore()}
  const wy=mix(-900,200,ss(T,205.5,206.4))+500*ss(T,208.4,209.6);if(T<209.8){g.save();g.beginPath();g.rect(0,0,1920,370);g.clip();for(let i=0;i<3;i++)waves(g,wy-120+i*80,T,[200,180,160][i],['#4a6a78','#34505f','#22343f'][i],-500,14,i*60);g.restore()}put(g,strip(['black flood sand'],{f:42,col:'#14141c'}),980,720,0,bk(T,207,207.5));if(T>208.9){rain(T,.5,'#2f7f9a');put(g,strip(['no rainy season in between'],{f:42,col:'#246480'}),960,300,0,bk(T,209.2,209.7))}return}
 if(T<215.5||T>221){const k=T<215.5?seg(T,211.2,215.5):seg(T,221,224.8);cam(960,600,T<215.5?1.12+.06*k:1.3+.12*k);bg(g,T<215.5?'#3a1f3c':'#2a1838',.5);glow(g,980,760,700,'#ffb05a',T<215.5?.4:.5+.35*ss(T,222.4,223.6));if(T>222.4){for(let q=0;q<1;q++)put(g,rose('#8e1b22',420),980,690,T*.05,.95*ss(T,222.4,223.4))}g.fillStyle='#4a2a3a';g.fillRect(200,930,1600,400);drawPair(g,960,934,1.3,pair('#e0342a','#f0b23a',false),Math.sin(T*2));if(T<215.5)put(g,strip(['“mother and child”'],{f:50,col:'#8e1420'}),960,390,0,bk(T,213.4,213.9));return}
 {cam(960,540,1.04);bg(g,'#efe6d2',.25);const A=[3,1,0,2,3,0,1,2,0,3,1,2],Bb=[3,1,2,2,3,0,0,2,1,3,0,1],c=['#c9261f','#2f7f9a','#d98a2a','#4f7f3f'];for(let r=0;r<2;r++){const y=r?690:300;put(g,strip([r?'the child':'the woman'],{f:40,col:r?'#b9781a':'#a8201f',pad:70}),215,y+65);for(let i=0;i<12;i++){const e=bk(T,216+i*.12+r*.2,216.4+i*.12+r*.2);const d=A[i]!==Bb[i],k=d&&T>219.6?1+.18*Math.sin(T*9):1;put(g,memo('bp'+(r?Bb:A)[i],()=>mk([-44,-70,44,70],q=>{const cc=c[(r?Bb:A)[i]];fill(q,z=>z.rect(-40,-66,80,132),cc);swirl(q,0,-26,20,1.6,5);crescentRows(q,-40,0,40,60,14,5)})),500+i*113,y+35,0,e*k);if(r&&T>219.4){g.strokeStyle=d?'#c9261f':'#9aa39a';g.lineWidth=d?12:4;g.beginPath();if(d){g.moveTo(500+i*113-24,475);g.lineTo(500+i*113+24,545);g.moveTo(500+i*113+24,475);g.lineTo(500+i*113-24,545)}else{g.moveTo(500+i*113,460);g.lineTo(500+i*113,570)}g.stroke()}}}}}
// ---------------- doubts
function S_doubt(T){
 if(T<228){const k=seg(T,224.8,228);cam(960,540,1.05);bg(g,'#163f5a',.4);for(let i=0;i<3;i++)waves(g,620+i*130,T,[260,220,190][i],['#2f7f9a','#246480','#1b4c68'][i],50*(i%2?-1:1),10,i*40);put(g,cutText('?',620,'#c9261f'),960,740,.04*Math.sin(T*2),bk(T,224.9,225.5));return}
 if(T<234.5){const k=ss(T,229,230.6),k2=ss(T,230.9,232),k3=ss(T,232.2,233.6);cam(960,540,1);bg(g,'#c4e0d4',.28);put(g,ridge('s2','#c98a62',{seed:9,h:360}),-260,150);put(g,ridge('dm2','#9aa05a',{seed:12,h:320}),-300,480);const y=mix(380,800,k);g.save();g.beginPath();g.rect(-200,0,1260,1400);g.clip();for(let i=0;i<4;i++)waves(g,y+i*110,T,[220,200,190,180][i],['#6fc0c8','#4aa0b4','#2f7f9a','#246480'][i],14,5,i*50);g.restore();put(g,slide,1090,1030,0,1,mix(1,.5,k));g.fillStyle='#8a7a5a';g.fillRect(-300,1000,3000,500);dashes2(380,1-.3*k);
  if(T>230.8){const q=cutText('1920 BC',120,'#8e1420');put(g,q,1560,380,.1*Math.sin(T*16)*(1-seg(T,232,233)),bk(T,230.9,231.3));const z=cutText('?',150,'#c9261f');put(g,z,1840,385,0,bk(T,231.6,232))}if(k3>0){waves2(T,k3)}return}
 if(T<242.2){const k=seg(T,234.5,242.2);cam(960,540,1.03+.04*k);bg(g,'#5a1230',.45);put(g,rose('#a8324a',420),960,470,T*.05,1.2);const c=T>239.2;fig(g,'king',T>239.2?620:960,920,1.8,{aN:[T>239.2?-1.3:-.6,-.5],aF:[-.5,-.9]});if(c){const e=ss(T,239.3,240.2);fig(g,'yu',1250,930,1.5,{aN:[-.4,-.3]});const rb=memo('robe',()=>0);g.save();g.globalAlpha=1;g.translate(0,mix(-900,0,eo(T,239.6,240.8)));fig(g,'king',1250,935,1.62,{flip:1,aN:[-.4,-.4]});g.restore()}g.fillStyle='#3a0a1e';g.fillRect(-200,905,2400,300);return}
 {cam(960,540,1.02+.06*seg(T,242.2,245));bg(g,'#101426',.3);// the Yu-shaped hole
  const hole=memo('hole',()=>{const [c,q]=K.canvas(W,H);const g0=K.ground('#a8201f',.4);const [m,z]=K.canvas(W,H);fig(z,'yu',960,900,1.85,{aN:[-2.4,-.2],aF:[-2,-.3],lN:-.2,lF:.25});q.drawImage(g0,0,0);q.globalCompositeOperation='destination-out';for(let i=0;i<3;i++)q.drawImage(m,0,0);return c});g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=20;g.shadowOffsetX=8;g.shadowOffsetY=12;glow(g,960,540,700,'#2f5a9a',.5);g.drawImage(hole,0,0);g.restore()}}
const dashes2=(y,a)=>{g.save();g.strokeStyle='#c9261f';g.lineWidth=6;g.setLineDash([26,18]);g.globalAlpha=a;g.beginPath();g.moveTo(0,y);g.lineTo(960,y);g.stroke();g.restore()};
const waves2=(T,k)=>{g.save();g.beginPath();g.rect(1300,700,900,500);g.clip();waves(g,mix(1050,940,k),T,90,'#4aa0b4',-80,4);g.restore()};
// ---------------- mirror
function half(T,myth,wr,hold,br){const by=940;if(myth){bg0('#e8a95a');sun(560,230,.6,T,'#d8452a')}else{bg0('#e6e3d4');}
 const y=mix(900,470,wr*.7+hold*.3)+br*90;g.save();g.beginPath();g.rect(-100,0,570+br*2600,1300);g.clip();for(let i=0;i<4;i++)waves(g,y+i*120,T,[210,190,170,160][i],myth?['#2a858c','#1c6274','#16485f','#102f4a'][i]:['#6fc0c8','#4aa0b4','#2f7f9a','#246480'][i],br>0?-300:18,br>0?20:6,i*50);g.restore();g.fillStyle=myth?'#8a5a2e':'#8a7a5a';g.fillRect(-100,by,1200,400);wall(g,480,by,15*wr,myth?'#b5662c':'#6a7f8c',br,.95,.03);}
const bg0=c=>g.drawImage(K.ground(c,.3),0,0);
function S_mirror(T){const wr=eo(T,249,251.4),hd=ss(T,251.8,253.4),br=ei(T,253.7,255.4),wm=eo(T,255.4,257.8),hm=ss(T,258.2,259.8),bm=ei(T,260,261.7),fold=ss(T,245.3,247);
 g.setTransform(1,0,0,1,0,0);bg(g,'#2a1838',.3);const rw=seg(T,0,1);
 g.save();g.translate(960,0);g.scale(mix(.05,1,fold),1);g.beginPath();g.rect(0,0,960,1080);g.clip();half(T,false,wr,hd,br);g.restore();
 g.save();g.translate(960,0);g.scale(-mix(.05,1,fold),1);g.beginPath();g.rect(0,0,960,1080);g.clip();half(T,true,wm,hm,bm);g.restore();
 g.save();const gr=g.createLinearGradient(930,0,990,0);gr.addColorStop(0,'rgba(20,0,10,0)');gr.addColorStop(.5,'rgba(20,0,10,.6)');gr.addColorStop(1,'rgba(20,0,10,0)');g.fillStyle=gr;g.fillRect(930,0,60,1080);g.restore();
 if(T>248.2)put(g,strip(['the rock'],{f:48,col:'#34505f'}),1440,150,0,bk(T,248.4,248.9));if(T>247)put(g,strip(['the myth'],{f:48,col:'#8e1420'}),480,150,0,bk(T,255,255.5));if(T>246&&T<261.8&&fold>=1){const u0=seg(T,256.5,261.8);}}
// ---------------- end
function S_end(T){
 if(T<269.4){const k=seg(T,261.8,269.4);cam(900+90*k,540,1.04);bg(g,'#e08a4a',.4);sun(1360,330,1.2,T,'#f2cf6a');put(g,ridge('e1','#b0603e',{seed:3}),-260,300);for(let i=0;i<4;i++)waves(g,640+i*110,T,[280,240,210,190][i],['#2a858c','#1c6274','#16485f','#102f4a'][i],-120-40*i,16,i*50);const hill=memo('hill',()=>mk([0,0,1300,800],q=>{const p=P([[0,60],[200,40],[420,90],[640,240],[860,480],[1100,700],[1280,800],[0,800]],true,1,3);fill(q,z=>trace(z,p),'#2a1420');within(q,p,()=>crescentRows(q,0,90,1300,800,40,10))}));put(g,hill,-200,560);fig(g,'vil2',120,640,1.05,{aN:[-.2,-.3]});fig(g,'woman',300,650,1.0,{aN:[-.1,-.3]});const pt=ss(T,266.8,267.6);fig(g,'vil',-60,640,1.0,{aN:[-1.5*pt-.1,-.1]});fig(g,'woman',420,690,.6,{aN:[-.2,-.2]});rain(T,.2);return}
 if(T<272.6){cam(960,540,1.05+.06*seg(T,269.4,272.6));bg(g,'#1c2450',.45);moon(1500,210,80);glow(g,960,880,800,'#ff9a3c',.6+.05*Math.sin(T*8));g.fillStyle='#14142c';g.fillRect(-200,930,2400,400);for(let k=0;k<5;k++){const h=90+40*Math.sin(T*10+k*2);g.fillStyle=['#ffcf5a','#ff8a2a','#e8402a','#ffb03a','#ff6a2a'][k];g.beginPath();g.moveTo(910+k*20,940);g.quadraticCurveTo(900+k*22,940-h*.6,922+k*18,940-h*1.6);g.quadraticCurveTo(946+k*18,940-h*.5,952+k*14,940);g.fill()}fig(g,'vil',520,980,1.5,{aN:[-1.3+.35*Math.sin(st(T)*4),-.5],aF:[-.8,-.7],head:.06*Math.sin(st(T)*5)});for(let i=0;i<4;i++)fig(g,['v5','vil2','v3','woman'][i],1180+i*150,990,.72-.04*(i%2),{flip:1,aN:[-.3,-.8],head:-.1});return}
 {const k=ss(T,274.2,276.6),b=ei(T,272.8,274.1);cam(960,540,1.0+.03*seg(T,272.6,278));bg(g,'#bcd39a',.3);sun(960,210,.75,T,'#e8602a');put(g,ridge('y1','#8fae6a',{seed:3}),-260,180);
  put(g,memo('fld',()=>mk([0,0,2400,800],q=>{q.fillStyle='#6b8f3f';q.fillRect(0,0,2400,800);q.strokeStyle='#55782f';for(let r=0;r<12;r++)for(let i=0;i<40;i++){const s=14+r*5;q.lineWidth=2+r*.4;q.beginPath();q.arc(i*s*2.2+(r%2)*s,14+r*r*4.4+r*14,s,Math.PI*1.1,Math.PI*1.9);q.stroke()}},{ss:1})),-200,520);
  // winding river opens to the front
  g.save();const p=memo('rv',()=>0);const yy=y=>960+Math.sin((y-520)*.012)*260*(1-(y-520)/900),ww=y=>30+(y-520)*.42;const end=mix(540,1120,k);g.beginPath();for(let y=520;y<end;y+=12)g.lineTo(yy(y)-ww(y),y);for(let y=end;y>520;y-=12)g.lineTo(yy(y)+ww(y),y);g.closePath();g.clip();g.fillStyle='#2a858c';g.fillRect(0,400,1920,800);for(let i=0;i<6;i++)waves(g,540+i*95,T,60+i*26,['#6fc0b4','#4aa6a0','#3f9aa0','#2a858c','#22747f','#1c6274'][i],(i%2?-1:1)*40,3,i*30);g.restore();
  if(T<274.4)wall(g,960,700,9,'#b5662c',b,1.1);for(let i=0;i<16;i++){const x=hs(i,1)*1920,y=600+hs(i,2)*420;if(Math.abs(x-960)>380+(y-600)*.6){put(g,memo('sprout',()=>mk([-30,-70,30,10],q=>{fill(q,z=>{z.moveTo(0,6);z.quadraticCurveTo(-30,-20,-24,-60);z.quadraticCurveTo(-4,-40,0,6);z.quadraticCurveTo(30,-20,24,-60);z.quadraticCurveTo(4,-40,0,6)},'#d8b12e')})),x,y,Math.sin(T*2+i)*.1,1.3*bk(T,274.6+i*.08,275.2+i*.08))}}fig(g,'yu',400,960,1.35,{tool:spade,aN:[-.35,-.6],aF:[-.2,-.5],head:.05*Math.sin(T)});
  if(T>276.6){const a=ss(T,276.8,277.4);dark(g,'#12060c',a*.55);g.save();g.globalAlpha=a;g.setTransform(1,0,0,1,0,0);put(g,strip(['The Margin Notes'],{f:96,col:'#8e1420'}),960,590);g.restore()}}}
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

// paper transition: a serrated sheet crosses the cut
const sheet=c=>memo('sh'+c,()=>mk([-60,0,2180,1080],q=>{const p=[];for(let y=-20;y<=1100;y+=24)p.push([(y/24%2)*30,y]);const r=[];for(let y=1100;y>=-20;y-=24)r.push([2080+(y/24%2)*30,y]);fill(q,z=>trace(z,p.concat(r)),c);for(let i=0;i<9;i++)for(let j=0;j<5;j++)K.cloudCut(q,200+i*220,130+j*210,40,5,i,j%2?1:-1)},{ss:.8}));
// depth: soft near layers, light and living things per scene
const close=T=>SHOTS.some(s=>T>=s[0]&&T<s[1]);
function corner(p,x,y,s,fx,T,sw=.02){g.save();g.translate(x,y);g.scale(fx?-s:s,s);g.rotate(Math.sin(T*.8)*sw);g.drawImage(p.c,p.x0,p.y0,p.w,p.h);g.restore()}
const petals=(T,cols,n=26)=>{for(let i=0;i<n;i++){const sp=.6+hs(i,62),x=(hs(i,61)*2200+T*60*sp+Math.sin(T+i)*40)%2100-80,y=(hs(i,63)*1300+T*70*sp)%1200-60,s=6+hs(i,64)*9;g.save();g.translate(x,y);g.rotate(T*1.5+i);g.fillStyle=cols[i%cols.length];g.globalAlpha=.9;g.beginPath();g.ellipse(0,0,s,s*.55*Math.abs(Math.cos(T*2+i))+1.5,0,0,TAU);g.fill();g.restore()}};
const flock=(T,y,n=5,s=.6)=>{for(let i=0;i<n;i++){const x=(T*46+i*130+(i%2)*30)%2600-300,yy=y+(i%3)*54+Math.sin(T*1.4+i)*12;put(g,K.crane(),x,yy,-.06,s,s*(.82+.18*Math.sin(T*7+i)))}};
const lightb=(a,fx)=>{g.save();g.globalCompositeOperation='screen';g.globalAlpha=a;if(fx){g.translate(W,0);g.scale(-1,1)}const p=K.beam();g.drawImage(p.c,-100,-60,1900,1300);g.restore()};
const jump=(T,x,y,per,ph)=>{const u=((T+ph)%per)/1.3;if(u<1)put(g,K.carp(),x+u*260,y-Math.sin(u*Math.PI)*260,-1+u*2,.9)};
function near(id,T){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';const dx=Math.sin(T*.25)*40,c=close(T);
 const pine=(col)=>{if(!c){corner(K.nPine(col),-40+dx,-30,1,0,T);corner(K.nPine(col),1960-dx,-60,.8,1,T)}},reed=col=>{if(!c){corner(K.nReed(col),-60+dx*1.3,1110,1,0,T,.03);corner(K.nReed(col),1980-dx*1.3,1120,.9,1,T,.03)}},bl=(b,f2)=>{if(!c){corner(K.nBloss(b,f2),-50+dx,-40,1.1,0,T);corner(K.nBloss(b,f2),1970-dx,-70,.9,1,T)}},rock=col=>{corner(K.nRock(col),-60+dx,40,1.15,0,T,0);corner(K.nRock(col),1980-dx,40,1.15,1,T,0)};
 if(id==='house'){for(let i=0;i<24;i++){const u=(T*.12+hs(i,71))%1;glow(g,500+hs(i,72)*900,900-u*600,9,'#ffc06a',.6*(1-u)*(T<9?1:.35))}}
 if(id==='claim'){if(T<18.2){pine('#3a1a14');}if(T>27.5&&T<28.8){petals(T,['#fff0e0','#f7b7a0'])}if(T>28.8){flock(T,150,4,.5)}}
 if(id==='flood'){pine('#24201a');jump(T,500,640,4.2,0);jump(T,1250,600,5.1,2);}
 if(id==='gun'){if(T>53.2&&(T<59.4||T>63)){for(let i=0;i<3;i++){const p=K.nCloud('#fff4e0');g.save();g.globalAlpha=.8;g.drawImage(p.c,-300+((i*900+T*70)%2700)-200,880+(i%2)*60,900,400);g.restore()}flock(T,170,5,.7);lightb(.35)}else if(T<53.2){jump(T,260,900,3,1)}else lightb(.25,1)}
 if(id==='wall'){pine('#4a2418');lightb(.3);if(!c)flock(T,120,3,.5)}
 if(id==='death'){for(let i=0;i<46;i++){const u=(T*.3+hs(i,81))%1;g.fillStyle=['#ffb03a','#ff6a2a','#ffd87a'][i%3];g.globalAlpha=(1-u)*.9;g.fillRect(hs(i,82)*1920+Math.sin(T*2+i)*30,1080-u*1000,5,5)}g.globalAlpha=1;if(T>76&&T<82)rock('#120818')}
 if(id==='corpse'){pine('#0c1030');if(T<94)for(let i=0;i<14;i++){glow(g,(hs(i,91)*1920+Math.sin(T*.7+i)*90),400+hs(i,92)*560+Math.cos(T*.9+i)*40,24,'#d8ff9a',.5+.4*Math.sin(T*3+i))}}
 if(id==='yu'){T<112.3?reed('#2f5a2a'):bl('#4a2a1c','#f29aae');petals(T,['#f7b7c0','#fff0e8','#f29aae']);lightb(.22);if(!c)flock(T,110,4,.6)}
 if(id==='door'){T<129.1?bl('#4a2a1c',T<126.9?'#f29aae':'#f2b27a'):pine('#080c20');if(T<129.1)petals(T,['#f7b7c0','#fff0e8'])}
 if(id==='sea'){if(T<137.2){pine('#3a2418');flock(T,130,5,.8);lightb(.3);jump(T,420,700,2.4,0);jump(T,1300,760,2.9,1)}else if(T<142.8){corner(K.nBloss('#3a0a10','#f2b23a'),-60,-40,1.1,0,T);corner(K.nBloss('#3a0a10','#f2b23a'),1980,-40,1.1,1,T);lightb(.2)}}
 if(id==='gorge'){if(!c)flock(T,130,4,.45);lightb(.25,1)}
 if(id==='dam'&&T>171){pine('#33414a');}
 if(id==='lajia'){if(T<205.3)reed('#7a6a2a');else if(T>211.2&&(T<215.5||T>221))for(let i=0;i<24;i++){const u=(T*.1+hs(i,71))%1;glow(g,400+hs(i,72)*1100,980-u*700,12,'#ffc06a',.6*(1-u))}}
 if(id==='doubt'&&T>234.5&&T<242.2){corner(K.nBloss('#24061a','#d88aa0'),-60,-40,1.1,0,T);corner(K.nBloss('#24061a','#d88aa0'),1980,-40,1.1,1,T)}
 if(id==='end'){if(T<269.4){pine('#24101a');}else if(T<272.6){pine('#070a20');for(let i=0;i<26;i++){const u=(T*.3+hs(i,81))%1;glow(g,960+(hs(i,82)-.5)*360,900-u*600,10,'#ffb03a',.8*(1-u))}}else{bl('#4a2a1c','#f29aae');petals(T,['#f7b7c0','#fff0e8']);flock(T,120,4,.6);lightb(.25)}}
 g.globalAlpha=1}
const TC=['#8e1420','#d98a2a','#16485f','#4f7f3f','#5a1230'];
const CUTS=[];scenes.forEach((s,k)=>s.clips.forEach((c,j)=>{if(k===0&&j===0)return;const p=j?s.clips[j-1]:scenes[k-1].clips.at(-1);if(j&&!p.o.nw&&!c.o.nw&&p.o===c.o&&Math.abs(p.ob-c.oa)<.05)return;if(c.o.id==='burst')return;CUTS.push(c.a)}));
function draw(T){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';let i=scenes.findIndex(s=>T<s.b);if(i<0)i=scenes.length-1;const s=scenes[i];const c=s.clips.find(c=>T<c.b)||s.clips.at(-1);
 const D=c.b-c.a,rate=(c.ob-c.oa)/D,u=Math.max(0,T-c.a);g.save();
 if(c.o.nw){CT=-99;c.o.f(c.oa+u*rate,c.ob-c.oa)}else{const oT=Math.min(c.ob-.001,c.oa+u*rate);CT=oT;c.o.f(oT);near(c.o.id,oT)}
 g.restore();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 CUTS.forEach((x,k)=>{const q=(T-x)/.36;if(Math.abs(q)<1)put(g,sheet(TC[k%5]),-q*2150-60,0)});
 if(s.ch&&T>s.a+.6&&T<s.a+4.4){const e=ss(T,s.a+.6,s.a+1)*(1-ss(T,s.a+4,s.a+4.4));const st0=strip([s.ch],{f:36,col:'#12060c'});put(g,st0,mix(-200,60,e)+st0.w/2,118)}
 for(const cp of caps)if(T>=cp.a&&T<cp.b){const st0=strip(wrap(cp.t),{f:44,col:'#7a0f1c'}),d=T-cp.a;put(g,st0,960,1052-(d<.08?12:d<.16?4:0))}
 const f=1-seg(T,0,.35)+seg(T,window.DUR-.6,window.DUR);if(f>0)dark(g,'#000',cl(f))}
window.CAPS=caps.map(c=>({a:c.a,b:c.b,n:wrap(c.t).length,t:c.t}));window.DUR=TL.total/30;window.draw=draw;window.render=draw;draw(2);window.READY=true;
window.thumb=()=>{g.setTransform(1,0,0,1,0,0);bg(g,'#f0b04a',.4);sun(1330,330,1.35,1,'#d8361f');put(g,ridge('fa','#c2703a',{seed:3}),-200,560);const pth=u=>[640+u*760,mix(800,330,Math.pow(u,.8))+Math.sin(u*9.4+.9)*100*(1-u*.8)];dragon(g,pth,1,{s:1.25});bw(330,1060,1.02,0,0);fig(g,'yu',1560,1070,1.35,{tool:spade,flip:1,aN:[-.35,-.6],aF:[-2.2,-.3],head:-.15});const t1=strip(['WAS IT REAL?'],{f:170,col:'#a8101c',pad:130});put(g,t1,700,1050,-.03)};
