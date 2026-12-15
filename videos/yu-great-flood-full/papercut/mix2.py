import sys;sys.path.insert(0,'/home/claude/opus/lemo-opuscar/core/audio')
import numpy as np,soundfile as sf,scipy.signal as sg,sfx as S,pluck as P,json
VD='/home/claude/channel-media/videos/yu-great-flood-full'
SR=S.SR;v,s0=sf.read(VD+'/out/voice.wav');v=sg.resample_poly(v,SR//100,s0//100);N=len(v);m=np.zeros((N,2));fx=np.zeros((N,2));r=np.random.default_rng(5)
def add(b,x,t,g,pan=0):
    i=int(t*SR)
    if i>=N or i<0:return
    x=np.asarray(x)[:N-i]*g;b[i:i+len(x),0]+=x*np.sqrt(.5-pan/2);b[i:i+len(x),1]+=x*np.sqrt(.5+pan/2)
TL=json.load(open(VD+'/timeline.json'));SC=[(s['id'],s['from']/30,(s['from']+s['dur'])/30,s.get('chapter')) for s in TL['scenes']]
K={}
def pl(i,p,d,vel=.7,**k):
    q=(i,p,d,vel,str(k))
    if q not in K:K[q]=S.norm(P.pluck(i,p,d,vel=vel,**k))
    return K[q]
scale=sorted([x+12*o for x in [38,41,43,45,48] for o in range(0,4)])
def phrase(a,b,step,reg,inst,g,dens=1,seed=1):
    q=np.random.default_rng(seed);t=a;i=reg
    while t<b-.4:
        if q.random()<dens:
            i=int(np.clip(i+q.choice([-2,-1,-1,1,1,2]),reg-3,reg+5));p=scale[min(i,len(scale)-1)]
            kw={'vib':(5,.25,.8)} if q.random()<.25 else {}
            add(m,pl(inst,p,2.6,.65,**kw),t,g,q.uniform(-.35,.35))
        t+=step*q.choice([1,1,2])
def drone(a,b,n,g):
    t=np.arange(int((b-a)*SR))/SR;e=np.minimum(1,t/2)*np.minimum(1,(b-a-t)/2);f=440*2**((n-69)/12);x=sum(np.sin(2*np.pi*f*h*t+.3*np.sin(.7*t*h))/h**1.6 for h in(1,2,3,4,5));add(m,x*e,a,g)
def drum(a,b,step,g):
    t=a;k=0
    while t<b:add(m,S.thump(1,62 if k%4==0 else 84),t,g*(1 if k%4==0 else .55),.1);t+=step;k+=1
def gong(t,g,f=92):
    x=np.arange(int(5*SR))/SR;y=sum(a*np.sin(2*np.pi*f*k*x)*np.exp(-x*q) for k,a,q in[(1,1,.8),(1.51,.6,1.1),(2.13,.5,1.4),(2.77,.35,2),(3.9,.2,3)]);add(m,y,t,g)
def noise(a,b,lo,hi,g,fi=1,fo=1,mod=0):
    n=S.bp(r.standard_normal(int((b-a)*SR)),lo,hi);n/=np.std(n);x=np.arange(len(n))/SR;e=np.minimum(1,x/fi)*np.minimum(1,np.maximum(0,(b-a-x))/fo)
    if mod:e*=.65+.35*np.sin(2*np.pi*mod*x)
    add(fx,n*e,a,g)
water=lambda a,b,g:(noise(a,b,120,900,g,mod=.35),noise(a,b,900,3500,g*.35,mod=.5))
CALM={'house','valley','life','ordinary','council','yu','jishi','sea','slips','gorge','survey','verdict','end','coda','dna','door'}
DRUM={'claim','gun','steal','dragon','dam','xia','doubt','doubt2','mirror','lajia'}
WATER={'flood':.04,'wall':.035,'dam':.03,'hold':.02,'burst':.11,'sea':.03,'gorge':.02,'dragon':.02,'yu':.02,'verdict':.015}
ROOT={'death':33,'corpse':36,'burst':31,'quake':33,'hold':36,'doubt':41,'doubt2':41,'dna':41}
for k,(id,a,b,ch) in enumerate(SC):
    sd=10+k*3;root=ROOT.get(id,38 if k%3 else 43)
    drone(a,b+.3,root,.05 if id in CALM else .065)
    if id in CALM:phrase(a+.3,b,1.0+.3*(k%2),6+(k%3),'guqin',.15,.8,sd)
    else:phrase(a+.3,b,.45,9,'pipa',.10,.8,sd);phrase(a+.3,b,.95,4,'guqin',.14,.9,sd+1)
    if id in DRUM:drum(a+2,b-.5,.5+.08*(k%3),.15)
    if ch:gong(a,.14)
    if id in WATER:water(a,b,WATER[id])
    if k:add(fx,S.whoosh(.4,1),a-.25,.12)
D={id:(a,b) for id,a,b,ch in SC}
a,b=D['quake'];add(fx,S.rumble(3,1),a+1.0,.7);add(fx,S.rumble(2.5,1),a+2.4,.9);[add(fx,S.thump(1,50+60*r.random()),a+2.6+i*.08,.3,r.uniform(-.5,.5)) for i in range(14)];noise(a+2,a+8,40,200,.08,1,3)
a,b=D['house'];noise(a,a+9,300,2500,.012,.5,1);add(fx,S.rumble(2.5,1),a+6,.6)
a,b=D['death'];add(fx,S.whoosh(.35,1),a+4,.4);add(fx,S.thump(1,48),a+6.5,.8);add(fx,S.rumble(2,1),a+9,.7)
a,b=D['dam'];add(fx,S.rumble(3.4,1),a+1,.8);add(fx,S.thump(1,40),a+3,.9)
a,b=D['burst'];add(fx,S.rumble(4,1),a+.2,1);noise(a+.4,b-2,40,200,.12,1,3);gong(a+.3,.2,70)
a,b=D['corpse'];[add(fx,S.heartbeat(1),a+8+i*1.0,.5) for i in range(3)]
a,b=D['door'];[add(fx,S.step(1),a+4+i*.36,.12) for i in range(10)]
ir=r.standard_normal((int(2.2*SR),2))*np.exp(-np.arange(int(2.2*SR))/SR*3)[:,None];wet=np.stack([sg.fftconvolve(m[:,c],ir[:,c])[:N] for c in(0,1)],1);wet*=np.std(m)/np.std(wet);m=m+wet*.35
v=v/np.max(np.abs(v));v=S.compress(v,.25,3);v/=np.max(np.abs(v));e=np.abs(v);e=sg.lfilter([1-np.exp(-1/(SR*.18))],[1,-np.exp(-1/(SR*.18))],e);d=np.clip(e/.05,0,1);vr=np.sqrt(np.mean(v[e>.03]**2))
m*=vr*.30/np.sqrt(np.mean(m**2));fx=np.tanh(fx*.9)*.5
out=v[:,None]*.9+m*(1-.45*d)[:,None]+fx*(1-.6*d)[:,None];out=out/np.max(np.abs(out))*.95;sf.write(VD+'/out/mix.wav',out,SR);print('ok',N/SR)
