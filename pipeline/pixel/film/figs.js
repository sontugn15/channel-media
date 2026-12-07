// robed figures for lit pixel-art films. H px tall, rest space u forward / v up.
import { createFigure, rampFrom } from './engine/pixelcore.js';
const R=(a,n=6)=>rampFrom(a,n);
export const RAMP={skin:R([0x5a3024,0x9a6048,0xd49a78,0xf0c8a4,0xffe6cc]),ink:R([0x0c0a12,0x1c1826,0x30293c,0x4a4056,0x6c6078]),
 red:R([0x300a10,0x681820,0xa02a2a,0xcc4a38,0xea7a52]),gold:R([0x4a2c0c,0x8a5a18,0xc89030,0xeec058,0xfff0a8]),
 blue:R([0x101c38,0x20406a,0x3a6c98,0x68a0c0,0xa8d4e0]),white:R([0x4a4658,0x827e90,0xb8b4bc,0xe0dcdc,0xfffaf0]),
 pink:R([0x5a2040,0x98405e,0xd47088,0xf0a4ac,0xffdcd4]),jade:R([0x0c2c2c,0x1c5448,0x348a6c,0x68bc90,0xb4ecc0]),hair:R([0x08060c,0x14101a,0x241c2a,0x3a2e40],4)};
/** kind: emperor | magician | dancer */
export function createRobed(kind,H=64){
 const C={emperor:{robe:'ink',trim:'red',sl:'ink'},magician:{robe:'blue',trim:'white',sl:'blue'},dancer:{robe:'pink',trim:'jade',sl:'white'}}[kind],h=H/64;
 const gold=(n)=>({ramp:RAMP[n]});
 const fig=createFigure({size:[kind==='dancer'?190:120,H+44],outline:0x0a0810,root:[kind==='dancer'?95:60,H+36],light:[kind==='dancer'?.6:.8,-.5],parts:{
  ribF:{ramp:RAMP[C.sl],dim:1},slF:{ramp:RAMP[C.sl],dim:1},handF:gold('skin'),tail:{ramp:RAMP.hair},robe:{ramp:RAMP[C.robe],base:2,pattern:(u,v)=>(v<4*h?2:0)+((Math.abs(((u*1.0+v*.12)%9+9)%9)<1.2&&v<34*h)?-1:0)},
  hemT:{ramp:RAMP[C.trim]},panel:{ramp:RAMP[C.trim],pattern:(u,v)=>(Math.floor(v/5)%2?1:0)},sash:{ramp:RAMP.gold},neck:gold('skin'),head:gold('skin'),hair:{ramp:RAMP.hair},beard:{ramp:kind==='magician'?RAMP.white:RAMP.hair},hat:{ramp:RAMP.ink},hatG:{ramp:RAMP.gold,flat:true},bead:{ramp:RAMP.gold,flat:true,seam:false},cheek:{ramp:[0xe08878,0xe89080],flat:true,seam:false},ribN:{ramp:RAMP[C.sl]},slN:{ramp:RAMP[C.sl]},cuff:{ramp:RAMP[C.trim]},handN:gold('skin')}}),P=fig.part;
 const pose={hn:[14,30],hf:[12,30],bow:0,sway:0,sit:0,walk:0,face:1,nod:0,rt:0};
 const pol=(a,id)=>fig.poly(a.map(p=>p[0]*h),a.map(p=>p[1]*h),a.length,id);
 function sleeve(sx,sy,hand,id,hid,rib,cuff){const [hx,hy]=hand,mx=(sx+hx)/2-1,my=(sy+hy)/2-2;
  fig.capsule(sx*h,sy*h,mx*h,my*h,4*h,4.6*h,id);fig.capsule(mx*h,my*h,hx*h,hy*h,4.6*h,4*h,id);
  if(kind==='dancer'){const n=15;let x=hx,y=hy;const d=hx>=0?1:-1;for(let i=0;i<n;i++){const k=i/n,nx=x+d*(3.1-k*.6),ny=y+Math.sin(pose.rt*2.1-i*.55+(id===P.slN?0:1.7))*2.6-k*1.6;fig.capsule(x*h,y*h,nx*h,ny*h,(3.4-k*1.4)*h,(3.3-k*1.5)*h,rib);x=nx;y=ny}}
  else{ // deep hanging court sleeve
   pol([[mx-2,my+2],[hx+1,hy+3],[hx+2,hy-13],[hx-5,hy-15],[mx-5,my-6]],id);if(cuff)pol([[hx,hy+3],[hx+2.4,hy+3],[hx+3,hy-13],[hx,hy-14]],P.cuff)}
  if(kind!=='dancer')fig.capsule((hx+2)*h,hy*h,(hx+5)*h,(hy+.5)*h,1.9*h,1.5*h,hid)}
 return {fig,pose,draw(b,x,y){
  const s=pose.sit,dy=-s*16, bx=v=>pose.bow*(v-30)*.5*(v>30?1:0);
  fig.begin({turn:pose.face});
  const SV=49+dy,su=bx(49),w=Math.sin(pose.walk)*2.2*(pose.walk?1:0);
  sleeve(su+3,SV-2,[pose.hf[0],pose.hf[1]+dy],P.slF,P.handF,P.ribF,false);
  if(kind==='dancer')pol([[su-4,SV+10],[su+1,SV+6],[su-3,SV-14],[su-9-pose.sway,SV-24]],P.tail);
  const sw=pose.sway;
  if(s>.5){pol([[su-6,SV+1],[su+4,SV+2],[su+8,SV-12],[16,16],[21,12],[20,0],[-14,0],[-11,10],[su-9,SV-14]],P.robe)}
  else pol([[su-6,SV+1],[su+4,SV+2],[su+8,SV-10],[5,28],[10+w,12],[15+w+sw,0],[-16-w+sw*1.6,0],[-10,14],[-7,28],[su-9,SV-12]],P.robe);
  if(s<=.5)pol([[-16-w+sw*1.6,3],[15+w+sw,3],[15+w+sw,0],[-16-w+sw*1.6,0]],P.hemT);
  if(s<=.5)pol([[3,28],[7,28],[12+w,4],[5+w,4]],P.panel);
  pol([[-7+su*.4,30+dy*.9],[6.5+su*.4,30+dy*.9],[6.5+su*.4,26.5+dy*.9],[-7+su*.4,26.5+dy*.9]],P.sash);
  pol([[su-2,SV+3],[su+5,SV+2],[su+7,SV-9],[su+4.5,SV-9]],P.hemT);
  const hu=su+1.5+bx(60)*.3,hv=57+dy+pose.nod;
  fig.capsule(su*h,SV*h,hu*h,(hv-3)*h,2.4*h,2.2*h,P.neck);
  fig.ellipse(hu*h,hv*h,5.6*h,6.6*h,P.head);fig.capsule((hu+5)*h,(hv-1)*h,(hu+6)*h,(hv-1.4)*h,1.1*h,.9*h,P.head);
  fig.ellipse((hu-2.4)*h,(hv+1.4)*h,4.4*h,6*h,P.hair);pol([[hu-5,hv+3],[hu+4.8,hv+3],[hu+3.6,hv+7],[hu-3,hv+7.5]],P.hair);
  if(kind==='dancer'){fig.ellipse((hu-4)*h,(hv+8)*h,3.8*h,3.4*h,P.hair);fig.ellipse((hu+.5)*h,(hv+9.5)*h,3.4*h,3*h,P.hair);fig.capsule((hu-7)*h,(hv+9)*h,(hu+4)*h,(hv+7)*h,.8*h,.8*h,P.hatG);fig.ellipse((hu+3)*h,(hv-2)*h,1.1*h,1*h,P.cheek)}
  if(kind==='emperor'){fig.capsule((hu+4)*h,(hv-5)*h,(hu+5)*h,(hv-11)*h,1.6*h,.8*h,P.beard);
   pol([[hu-4,hv+6],[hu+4,hv+6],[hu+3.4,hv+10],[hu-3.6,hv+10]],P.hat);pol([[hu-4.4,hv+5],[hu+4.4,hv+5],[hu+4.4,hv+6.6],[hu-4.4,hv+6.6]],P.hatG);
   pol([[hu-9,hv+12],[hu+11,hv+10.4],[hu+11,hv+8.4],[hu-9,hv+10]],P.hat);
   for(const o of [10,8,-8.4])for(let i=0;i<4;i++){const q=Math.sin(pose.rt*2+i*.5)*.3*i;fig.capsule((hu+o+q)*h,(hv+7.4-i*2.6)*h,(hu+o+q)*h,(hv+6.8-i*2.6)*h,.7*h,.7*h,P.bead)}}
  if(kind==='magician'){pol([[hu+1,hv-3],[hu+6,hv-3],[hu+5,hv-19],[hu+3,hv-17]],P.beard);pol([[hu-5,hv+4],[hu+5,hv+4],[hu+3.6,hv+17],[hu-5,hv+15]],P.hat);pol([[hu-5.6,hv+4],[hu+5.4,hv+4],[hu+5.4,hv+6],[hu-5.6,hv+6]],P.hatG)}
  sleeve(su-1,SV-2,[pose.hn[0],pose.hn[1]+dy],P.slN,P.handN,P.ribN,true);
  fig.finish();fig.draw(b,Math.round(x),Math.round(y));
  const o=[0,0];fig.at((hu+3.2)*h,(hv+.6)*h,o);b.rect(Math.round(x+o[0]),Math.round(y+o[1]),1,2,0x0a0810);
 }};
}
