import { createApp, setFrame, bakeScene, blockoutScene, hexToLinear, rampFrom, Z, STEP, shapeOf, formOf, materialOf, paintSurface } from './engine/pixelcore.js';
import { createRobed, RAMP } from './figs.js';
const q=new URLSearchParams(location.search),SH=q.get('shot')||'beg',SET=(SH==='beg'||SH==='li')?'palace':'hall';
const plan=await (await fetch(`./${SET}.plan.json`)).json();
const [W,H]=plan.size;setFrame(W,H);
if(SH==='li'){plan.light.key.color='#ffc0a0';plan.light.key.intensity=1.1}
const B=blockoutScene(plan,{view:[W,H],paint:{shapeOf,formOf,materialOf,paintSurface}});
const ENV=B.stack.apply({...B.env,palette:null,bloom:{halo:0},lights:{dither:.02},grade:{contrast:1.06,saturation:.95}});
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,k)=>a+(b-a)*k;
const hx=(a,b,k)=>{let r=0;for(const s of [16,8,0])r|=Math.round(mix((a>>s)&255,(b>>s)&255,k))<<s;return r};
let rs=7;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const col=(h,m)=>hexToLinear(h).map(v=>v*m);
let T=0;
const light=(r,x,y,rad,c,m,soft)=>m>.01&&r.addLight({name:'l'+x+'_'+y,x,y,radius:rad,color:hexToLinear(c),intensity:m,kind:'point',...(soft?{soft:true}:{})});
const st=(z,emis=0,o={})=>({z,occ:0,emis,outline:null,shade:'flat',emisGI:null,...o});
// --- people
const emp=createRobed('emperor',74),mag=createRobed('magician',74),dan=createRobed('dancer',78);
// --- palace
const CLUST=[];for(const [cx,cy,n,rx,ry] of [[36,50,330,54,34],[96,78,230,46,26],[14,104,170,36,26],[78,32,150,40,20]])for(let i=0;i<n;i++){const a=rnd()*6.283,k=Math.sqrt(rnd());CLUST.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k,1.5+rnd()*2.4,clamp(.5-(Math.sin(a)*k)*.4+(rnd()-.5)*.4),rnd()*6])}
CLUST.sort((a,b)=>a[3]-b[3]);
const FALL=[...Array(46)].map(()=>[rnd()*560-40,rnd()*300,8+rnd()*14,rnd()*6,12+rnd()*16]);
const STARS=[...Array(90)].map(()=>[rnd()*480|0,rnd()*120|0,rnd()]);
const MAPLE=SH==='li'?[0x6a2848,0xa84a70,0xd8809a,0xf4b4bc,0xffe4e0]:[0x4a1420,0x7c2028,0xb03a30,0xd86038,0xf09a50];
function palace(r,t){const b=r.batch,wind=Math.sin(t*1.1)*.7+Math.sin(t*2.3+1)*.3;
 b.style(st(.985,60,{emisGI:0}));for(const [x,y,s] of STARS)if(Math.hypot(x-155,y-53)>34&&s>.15+.1*Math.sin(t*2+s*40))b.pixel(x,y,s>.8?0xffffff:0x8890d0);
 b.style(st(.97,50,{emisGI:0}));for(const [x,y,rr] of [[146,44,5],[160,60,6]])b.circle(x,y,rr,0xf0e2bc);
 // clouds across the moon
 r.fx.style({});for(let i=0;i<3;i++){const x=((i*170+t*5)%620)-120,y=58+i*16;for(let k=0;k<5;k++)r.fx.ellipse(x+k*22,y+Math.sin(k*2+i)*3,30-k*2,4,0x8088c8,.10)}
 // canopy
 b.style(st(Z.FRONT??.12,0,{shade:'round'}));
 for(const c of CLUST)b.circle(Math.round(c[0]+wind*(1.2+Math.sin(c[4]+t*1.7)*.8)),Math.round(c[1]+Math.sin(c[4]+t)*.6),c[2],MAPLE[Math.min(4,c[3]*5|0)]);
 // marble balustrade
 const bz=Z.ACTOR+.02;b.style(st(Z.ACTOR+.01,0,{shade:'bevel'}));
 for(let x=96;x<484;x+=32){b.rect(x,213,5,22,0x9a94ac);b.rect(x-1,210,7,4,0xb4aec4)}b.rect(94,217,390,3,0xa8a2b8);b.rect(94,228,390,3,0x8c86a0);for(let x=100;x<484;x+=8)if((x-96)%32>6)b.rect(x,220,2,8,0x7c7690);
 // lantern tassels + swinging lights
 for(const x of [203,461]){b.style(st(Z.PROP,0));b.line(x+.5,134,x+.5,150,1,0x281418);b.rect(x-3,147,7,3,0xd9a545);b.rect(x-3,167,7,2,0xd9a545);b.line(x+.5,169,x+.5+wind,178,1,0xe0603a);
  light(r,x,160,64,0xff8a4a,.55+.04*Math.sin(t*7+x),true)}
 light(r,332,178,56,0xffb060,.4,true);
 b.style(st(Z.FRONT??.1,SH==='li'?20:0));for(const [x,y,v,p,d] of FALL){const yy=(y+v*t*1.3)%300,xx=((x+d*t+Math.sin(t*1.6+p)*9)%560+560)%560-40;b.rect(Math.round(xx),Math.round(yy),Math.sin(t*4+p)>0?2:1,Math.sin(t*4+p)>0?1:2,MAPLE[2+(p|0)%3])}
 b.style(st(Z.HERO));
 if(SH==='beg'){const k=ss(.6,4.2,t),x=mix(410,262,k),go=k>0&&k<1;emp.pose.face=-1;emp.pose.walk=go?t*6:0;emp.pose.rt=t;emp.pose.sway=wind*.8;emp.pose.bow=.1+.45*ss(4.4,5.4,t);
  const rch=ss(4.5,5.6,t);emp.pose.hn=[mix(11,17,rch),mix(31,52,rch)];emp.pose.hf=[mix(10,20,rch),mix(31,50,rch)];emp.pose.bow=.12-.25*rch;emp.pose.nod=rch*1.5;emp.draw(b,x,256)}
 else{const u=t;dan.pose.rt=u*1.7;dan.pose.sway=Math.sin(u*2)*2.4;dan.pose.face=Math.cos(u*.75)>=0?1:-1;const a=Math.sin(u*1.5);dan.pose.hn=[16+3*a,44+14*a];dan.pose.hf=[-15+2*a,44-12*a];dan.pose.bow=.12*Math.sin(u*1.5+1);dan.pose.walk=u*4;
  dan.draw(b,268+Math.sin(u*.8)*24,254);light(r,268,200,90,0xffc0a8,.45,true);emp.pose.face=-1;emp.pose.hn=[8,30];emp.pose.hf=[8,30];emp.pose.rt=t;emp.draw(b,404,246)}
}
// --- hall
const SX=238,SY=54,SW=186,SHH=132;
function ghost(b,t){ // silhouette on silk, penumbra = nested tones
 const a=ss(1.0,2.6,t);if(a<.02)return;
 const sit=ss(2.5,3,t)*(1-ss(3.3,3.7,t)),wk=Math.max(0,t-3.8),gx=SX+96-wk*14,gy=SY+SHH-4+sit*22,blur=mix(7,2.2,a)+.8*Math.sin(t*3);
 const K=[[1,0xd99a4e],[.5,0xa8663a],[0,0x5c2c24]];
 for(const [g,c] of K){const e=g*blur,cc=hx(0xf2bd6a,c,a*.95);b.style(st(Z.PROP-.02-(1-g)*.004,Math.round(mix(78,48,a*(1-g))),{emisGI:0}));
  const w=Math.sin(wk*5)*2,s=Math.sin(t*1.8)*3,up=(v)=>gy-v;
  const cl=p=>b.poly(p.map((v,i)=>i%2?clamp(v,SY,SY+SHH):clamp(v,SX,SX+SW)),cc);
  b.ellipse(gx-1,up(86),6+e*.6,8+e*.6,0,cc);b.circle(gx+3,up(96),4.5+e*.5,cc);b.circle(gx-3,up(98),4+e*.5,cc);b.line(gx-10,up(99),gx+12,up(95),1.5+e*.4,cc);
  cl([gx-9-e,up(74),gx+9+e,up(74),gx+7+e,up(52),gx+20+w+s+e,up(0),gx-18+w+s*.6-e,up(0),gx-7-e,up(52)]);b.rect(gx-4-e*.4,up(82),8+e*.8,10,cc);
  // sleeve arms: one raised to the cheek, one trailing
  b.capsule(gx-7,up(71),gx-20,up(64),4+e*.6,4+e*.6,cc);b.capsule(gx-20,up(64),gx-16,up(80),4+e*.6,5+e*.6,cc);
  cl([gx-22-e,up(82),gx-12+e,up(80),gx-15+e,up(44),gx-26+s-e,up(40)]);
  cl([gx+2,up(74),gx+10+e,up(73),gx+28+s+e,up(36),gx+14+s-e,up(30),gx+4,up(60)]);}
}
const FL=[[221.5,164],[439.5,164]];
function hall(r,t,g){const b=r.batch;
 const rule=SH==='rule';
 const drop=rule?ss(.3,1.7,t):1,l1=rule?ss(1.9,2.3,t):1,l2=rule?ss(2.5,2.9,t):1,glow=rule?ss(2.2,3.4,t):1,fk=.06*Math.sin(t*9)+.04*Math.sin(t*23);
 // moonlit lattice window, left back wall
 b.style(st(Z.PROP+.004,46));b.rect(40,52,62,86,0x4a66b8);b.style(st(Z.PROP+.002,0));
 for(let x=40;x<=102;x+=12)b.rect(x,50,2,90,0x3a1a20);for(let y=52;y<=140;y+=14)b.rect(38,y,66,2,0x3a1a20);b.rect(36,48,70,4,0x7a3026);b.rect(36,138,70,4,0x7a3026);b.rect(36,48,4,94,0x7a3026);b.rect(102,48,4,94,0x7a3026);
 light(r,120,205,70,0xffa860,.5*glow);
 // silk
 if(drop>.01){const h=Math.round(SHH*drop);for(let y=0;y<h;y+=4){const k=(y/SHH),c0=hx(0xd0b48c,0xf6c672,glow),sh=.5-.5*Math.cos((k-.55)*3.4);b.style(st(Z.PROP-.01,Math.round(mix(4,86-34*sh+4*fk*10,glow))));b.rect(SX,SY+y,SW,Math.min(4,h-y),hx(c0,0x9a5a30,sh*.6+(y%8?.03:0)))}
  b.style(st(Z.PROP-.012,Math.round(50*glow)));for(let i=0;i<5;i++)b.rect(SX+12+i*40+Math.round(Math.sin(t*.9+i)*1),SY,1,h,hx(0xb8946a,0xe0a458,glow));
  b.style(st(Z.PROP-.014,0));b.rect(SX-2,SY+h-3,SW+4,4,0x6a3c20)}
 if(SH==='ghost')ghost(b,t);
 // lamps
 FL.forEach(([x,y],i)=>{const l=i?l2:l1;if(l<.02)return;const f=1+fk*(i?1:-1);b.style(st(Z.ACTOR+.01,118,{emisGI:60}));const hh=10*l*f;b.ellipse(x,y-hh/2,2.6*l,hh/2,0,0xffb050);b.style(st(Z.ACTOR+.005,128,{emisGI:60}));b.ellipse(x,y-hh*.36,1.4*l,hh*.28,0,0xfff0b8);light(r,x,y-8,96,0xff9c50,.62*l*f,true)});
 light(r,331,200,110,0xffb468,.38*glow,true);light(r,331,120,150,0xffc070,.18*glow,true);light(r,80,190,110,0x7a94ff,.35);
 // hanging lanterns, unlit until rule
 for(const x of [186]){b.style(st(Z.PROP-.005,Math.round(20+60*l1)));b.ellipse(x,46,7,9,0,0xd8452e);b.style(st(Z.PROP-.006,0));b.rect(x-4,36,8,2,0xd9a545);b.rect(x-4,54,8,2,0xd9a545);b.line(x,24,x,36,1,0x201014);b.line(x,56,x,64,1,0xd9a545)}
 // wine and meat appear on the table are baked; steam
 r.fx.style({});for(let i=0;i<4;i++){const k=(t*.35+i/4)%1;r.fx.ellipse(355+Math.sin(k*6+i)*3,188-k*26,3+k*4,3+k*3,0xffe0c0,.10*(1-k)*glow)}
 // incense motes
 for(let i=0;i<26;i++){const k=(i*37.7+t*4*(1+i%3*.4))%150;r.fx.pixel(Math.round(190+((i*71)%270)+Math.sin(t+i)*4),Math.round(210-k),0xffc880,.5*glow)}
 // side curtains in front
 const cur=(x0,dir,w0,w1)=>{for(let i=0;i<w0;i++){const k=i/w0,edge=(y)=>1;const f=Math.sin(i*.62+Math.sin(t*.8)*.25),c=hx(0x3c0c16,0x9c2a2c,clamp(.45+.5*f));const bot=270-(0);const wl=Math.round(Math.sin(t*.9+i*.1)*1);
   b.style(st(Z.FRONT??.1,0));const x=x0+dir*i;const hh=k<.45?250:mix(250,40,Math.pow((k-.45)/.55,.6));b.rect(x+wl,0,1,hh,c);b.rect(x+wl,hh,1,3,0xc08a3a)}};
 cur(0,1,40);cur(479,-1,34);
 b.style(st(Z.HERO));
 if(rule){const a=ss(1.5,2.1,t)*(1-ss(3,3.6,t));const mx=mix(206,470,0)+mix(0,0,0);
  const x=t<2.35?mix(178,196,ss(1.2,1.9,t)):mix(196,186,ss(3,3.8,t));mag.pose.face=(t>5.2)?-1:1;const pt=ss(5.3,6,t);const lift=t<1.7?1-ss(1.2,1.7,t):0;mag.pose.hn=[mix(mix(13,24,lift),22,a),mix(mix(30,60,lift),46,a)];mag.pose.hf=[11,30];if(pt>0){mag.pose.hn=[mix(13,24,pt),mix(30,44,pt)]}mag.pose.bow=.08;mag.pose.rt=t;mag.draw(b,x,252);
  emp.pose.face=1;emp.pose.rt=t;emp.pose.hn=[11,28];emp.pose.hf=[10,28];emp.pose.nod=-1.5*ss(6.2,6.6,t)*(1-ss(6.9,7.3,t));emp.draw(b,96,256)}
 else{const rs=ss(2.8,4,t),x=96+30*rs;emp.pose.face=1;emp.pose.rt=t;emp.pose.bow=.15*rs;emp.pose.walk=rs>0&&rs<1?t*6:0;emp.pose.hn=[mix(11,24,rs),mix(28,44,rs)];emp.pose.hf=[mix(10,20,rs),mix(28,42,rs)];emp.draw(b,x,256);
  mag.pose.face=-1;mag.pose.rt=t;const h=ss(3.6,4.2,t);mag.pose.hn=[mix(11,22,h),mix(30,46,h)];mag.pose.hf=[10,30];mag.draw(b,196,254)}
}
const scene=(app)=>({camera:{x:B.first[0],y:B.first[1]},
 enter(){const baked=bakeScene({layers:B.stack.layers,stages:B.stages,view:[W,H],size:B.size,seed:B.seed});app.renderer.setEnvironment(ENV);app.setLayers(baked)},
 update(){},time(t){T=t},render(r){(SET==='palace'?palace:hall)(r,T)}});
const app=await createApp({canvas:document.getElementById('view'),width:W,height:H,seed:B.seed,rendererOptions:{depth:B.stack.depth},scenes:{main:scene},initial:'main'});
window.__r=app.renderer;app.start();
