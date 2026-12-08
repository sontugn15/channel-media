import sys;sys.path.insert(0,'/home/claude/opus/lemo-opuscar/core/audio')
import numpy as np,soundfile as sf,scipy.signal as sg,sfx as S,pluck as P,json
SR=S.SR;v,s0=sf.read('/home/claude/channel-media/videos/yu-great-flood/out/voice.wav');v=sg.resample_poly(v,SR//100,s0//100);N=len(v);m=np.zeros((N,2));fx=np.zeros((N,2));r=np.random.default_rng(5)
def add(b,x,t,g,pan=0):
    i=int(t*SR);
    if i>=N or i<0:return
    x=np.asarray(x)[:N-i]*g;b[i:i+len(x),0]+=x*np.sqrt(.5-pan/2);b[i:i+len(x),1]+=x*np.sqrt(.5+pan/2)
T={x['id']:x['from']/30 for x in json.load(open('timeline.json'))['scenes']};END=N/SR
K={};
def pl(i,p,d,vel=.7,**k):
    q=(i,p,d,vel,str(k))
    if q not in K:K[q]=S.norm(P.pluck(i,p,d,vel=vel,**k))
    return K[q]
Dm=[38,41,43,45,48];  # D minor pentatonic
scale=sorted([x+12*o for x in Dm for o in range(0,4)])
def phrase(a,b,step,reg,inst,g,dens=1,seed=1):
    q=np.random.default_rng(seed);t=a;i=reg
    while t<b-.4:
        if q.random()<dens:
            i=int(np.clip(i+q.choice([-2,-1,-1,1,1,2]),reg-3,reg+5));p=scale[min(i,len(scale)-1)]
            kw={}
            if q.random()<.25:kw['vib']=(5,.25,.8)
            add(m,pl(inst,p,2.6,.65,**kw),t,g,q.uniform(-.35,.35))
            if q.random()<.18:add(m,pl(inst,p+12,2,.5),t+.02,g*.5,.2)
        t+=step*q.choice([1,1,2])
def drone(a,b,n,g):
    t=np.arange(int((b-a)*SR))/SR;e=np.minimum(1,t/2)*np.minimum(1,(b-a-t)/2);f=440*2**((n-69)/12);x=sum(np.sin(2*np.pi*f*h*t+.3*np.sin(.7*t*h))/h**1.6 for h in(1,2,3,4,5));add(m,x*e,a,g)
def drum(a,b,step,g):
    t=a;k=0
    while t<b:add(m,S.thump(1,62 if k%4==0 else 84),t,g*(1 if k%4==0 else .55),.1);t+=step;k+=1
def gong(t,g,f=92):
    x=np.arange(int(5*SR))/SR;y=sum(a*np.sin(2*np.pi*f*k*x)*np.exp(-x*q) for k,a,q in[(1,1,.8),(1.51,.6,1.1),(2.13,.5,1.4),(2.77,.35,2),(3.9,.2,3)]);add(m,y,t,g)
W=[int(0)]
t=T
drone(0,14,38,.05);phrase(.6,13,1.1,6,'guqin',.16,.8,2)
drone(13.6,35,38,.05);phrase(14,35,.48,8,'pipa',.11,.75,3);phrase(14,35,1.0,3,'guqin',.16,.9,4);drum(21.8,35,.5,.16)
phrase(35.5,50,.42,9,'guqin',.12,.8,5);phrase(35.5,50,.9,3,'guqin',.15,.9,6);drone(35.5,50,43,.04)
phrase(50.2,73.4,.34,10,'pipa',.10,.8,7);phrase(50.2,73.4,.7,4,'guqin',.14,.9,8);drum(59.5,73.4,.56,.15)
drone(73.6,86,33,.08);drum(76.2,80.4,.42,.22);phrase(73.6,86,.9,2,'guqin',.16,.8,9)
drone(86,104,38,.06);phrase(86.5,97,1.5,7,'guqin',.15,.8,10);phrase(98.8,104,.22,11,'pipa',.10,.9,11)
phrase(104.2,123.4,.3,10,'pipa',.11,.85,12);phrase(104.2,123.4,.6,4,'guqin',.14,.9,13);drum(104.2,123.4,.6,.17)
phrase(123.6,134.2,.85,8,'guqin',.16,.85,14);drone(123.6,134.2,41,.04)
phrase(134.3,142.6,.28,11,'pipa',.11,.85,15);drum(137.2,142.6,.56,.18);phrase(143,150.6,1.3,6,'guqin',.15,.8,16)
drone(150.7,187,38,.045);phrase(150.8,187,.8,7,'guqin',.13,.8,17);phrase(168.4,187,.44,9,'pipa',.07,.6,18);drum(179.5,187,.7,.15)
drum(188.5,198,.33,.22);drone(187.4,198.4,31,.09);phrase(189,198,.26,8,'pipa',.10,.8,19)
drone(198.4,224.6,38,.045);phrase(198.5,220,1.0,7,'guqin',.14,.85,20);phrase(221.2,224.6,1.0,10,'guqin',.17,1,21)
phrase(225,244.8,.75,7,'guqin',.14,.8,22);drone(225,245,41,.04)
phrase(245.2,261.6,.5,8,'pipa',.10,.8,23);phrase(245.2,261.6,1.0,3,'guqin',.15,.9,24);drum(248.4,261,.8,.15)
phrase(261.8,277,.7,9,'guqin',.16,.85,25);drone(261.8,277.4,38,.05)
for x,g in[(14,.1),(35.5,.12),(73.7,.14),(80.5,.22),(98.7,.2),(101.8,.14),(137.3,.14),(188,.2),(245.1,.1),(276.9,.16)]:gong(x,g)
# --- sound effects
def noise(a,b,lo,hi,g,fi=1,fo=1,mod=0):
    n=S.bp(r.standard_normal(int((b-a)*SR)),lo,hi);n/=np.std(n);x=np.arange(len(n))/SR;e=np.minimum(1,x/fi)*np.minimum(1,np.maximum(0,(b-a-x))/fo)
    if mod:e*=.65+.35*np.sin(2*np.pi*mod*x)
    add(fx,n*e,a,g)
water=lambda a,b,g:(noise(a,b,120,900,g,mod=.35),noise(a,b,900,3500,g*.35,mod=.5))
noise(0,9,300,2500,.012,.5,1);  # fire hiss
for i in range(30):add(fx,S.click(1+r.random(),.3),r.uniform(.3,7),.04,r.uniform(-.5,0))
add(fx,S.rumble(3,1),5.9,.5);add(fx,S.rumble(2.5,1),7.1,.9)
for i in range(16):add(fx,S.thump(1,50+60*r.random()),7.2+i*.07+r.random()*.05,.35,r.uniform(-.5,.5))
water(14.4,18.2,.07);noise(15.8,18.3,60,300,.10,1.6,.2)
water(35.5,50.2,.035);water(50.2,53.2,.03);water(65.2,73.6,.04)
for a in(38.5,43,):add(fx,S.rumble(2,1),a,.25)
for x in(21.8,23.35,25,27.55):add(fx,S.clack(1,1),x,.25)
add(fx,S.thump(1,55),60.72,.7);[add(fx,S.clack(.7,.6),60.8+i*.16,.14) for i in range(12)]
[add(fx,S.clack(.7,.6),67.8+i*.14,.10) for i in range(12)];[add(fx,S.clack(.7,.6),71.2+i*.1,.10) for i in range(12)]
add(fx,S.whoosh(.35,1),80.25,.5);add(fx,S.thump(1,48),80.5,.9);add(fx,S.rumble(2,1),82.1,.8);water(82.2,86,.10)
[add(fx,S.heartbeat(1),94+i*1.0,.55) for i in range(3)];add(fx,S.whoosh(.4,1),97.15,.5);add(fx,S.ding(1),97.55,.15)
noise(98.6,101.5,2000,9000,.02,1.5,1)
water(104.1,123.5,.022);add(fx,S.rumble(2.5,1),112.5,.45);add(fx,S.roar(2.2,1),112.8,.18)
[add(fx,S.step(1),124+i*.36,.12) for i in range(8)];[add(fx,S.step(1),127+i*.3,.12) for i in range(7)];[add(fx,S.step(1),132.6+i*.3,.12) for i in range(5)];noise(129.1,134.3,1200,6000,.012)
water(134.3,137.2,.05);water(150.7,168.3,.018)
add(fx,S.rumble(3.4,1),172.5,.9);add(fx,S.thump(1,40),175.4,1);water(179.5,187,.02)
add(fx,S.rumble(4,1),187.3,1);water(187.6,198.5,.11);noise(187.7,197,40,200,.12,1,3)
add(fx,S.rumble(2,1),202.9,.5);water(205.4,209,.04);noise(208.9,211.2,1200,6000,.02)
water(225,228,.025);[add(fx,S.rumble(2,1),x,.6) for x in(253.6,259.9)];[water(x,x+2.2,.06) for x in(253.6,259.9)]
water(261.8,269.4,.04);noise(269.4,272.6,300,2500,.012);add(fx,S.rumble(1.6,1),272.8,.5);water(274,278,.025)
tt=[x['from']/30 for x in json.load(open('timeline.json'))['scenes']][1:]
for x in tt:add(fx,S.whoosh(.4,1),x-.25,.12)
ir=r.standard_normal((int(2.2*SR),2))*np.exp(-np.arange(int(2.2*SR))/SR*3)[:,None];wet=np.stack([sg.fftconvolve(m[:,c],ir[:,c])[:N] for c in(0,1)],1);wet*=np.std(m)/np.std(wet);m=m+wet*.35
v=v/np.max(np.abs(v));v=S.compress(v,.25,3);v/=np.max(np.abs(v));e=np.abs(v);e=sg.lfilter([1-np.exp(-1/(SR*.18))],[1,-np.exp(-1/(SR*.18))],e);d=np.clip(e/.05,0,1);vr=np.sqrt(np.mean(v[e>.03]**2));
m*=vr*.30/np.sqrt(np.mean(m**2));fx=np.tanh(fx*.9)*.5;print('rms',vr,np.sqrt(np.mean(fx**2)))
out=v[:,None]*.9+m*(1-.45*d)[:,None]+fx*(1-.6*d)[:,None];out=S.limit(out[:,0]) if 0 else out/np.max(np.abs(out))*.95;sf.write('mix0.wav',out,SR)
