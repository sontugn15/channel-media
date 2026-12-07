import numpy as np,soundfile as sf,json
V='/home/claude/channel-media/videos/shadow-test/out/';sr=48000
v,s0=sf.read(V+'voice.wav');import scipy.signal as ss
v=ss.resample_poly(v,2,1);N=len(v);m=np.zeros((N,2));r=np.random.default_rng(2)
T={x['id']:x['from']/30 for x in json.load(open('timeline.json'))['scenes']}
def pluck(f,d=3.2,br=.5,bend=0):
    n=int(d*sr);p=int(sr/f);b=r.uniform(-1,1,p);b=ss.lfilter([br,1-br],[1],b);y=np.zeros(n);y[:p]=b
    a=np.zeros(p+2);a[0]=1;a[p]=-.4985;a[p+1]=-.4985
    y=ss.lfilter([1],a,np.r_[b,np.zeros(n-p)]);y*=np.exp(-np.arange(n)/sr*.9)
    if bend: t=np.arange(n)+np.sin(np.arange(n)/sr*2*np.pi*5.2)*bend*np.minimum(1,np.arange(n)/sr*3);y=np.interp(t,np.arange(n),y)
    return y/np.max(np.abs(y))
def gong(f=96,d=4.5):
    t=np.arange(int(d*sr))/sr;y=sum(a*np.sin(2*np.pi*f*k*t*(1+.004*np.exp(-t*3)))*np.exp(-t*q) for k,a,q in[(1,1,.8),(1.51,.6,1.1),(2.13,.5,1.4),(2.77,.35,2),(3.9,.2,3)]);return y/np.max(np.abs(y))
def clap():
    t=np.arange(int(.12*sr))/sr;return (np.sin(2*np.pi*1250*t)+.6*np.sin(2*np.pi*2010*t))*np.exp(-t*60)
def add(y,t,g,pan=.5):
    i=int(t*sr)
    if i>=N:return
    y=y[:N-i]*g;m[i:i+len(y),0]+=y*np.sqrt(1-pan);m[i:i+len(y),1]+=y*np.sqrt(pan)
A=110*2**(np.array([0,3,5,7,10,12,15,17,19,22,24])/12)
t=.3;idx=5
while t<N/sr-3:
    cold=T['ghost']<t<T['reveal'];idx=int(np.clip(idx+r.choice([-2,-1,-1,1,1,2]),0,10))
    f=A[idx]*(1 if not cold else .5);add(pluck(f,bend=r.choice([0,9,16])),t,.12,r.uniform(.35,.65))
    if r.random()<.22: add(pluck(A[max(0,idx-4)]/2),t+.02,.12)
    if T['li']<t<T['mage']: t+=r.choice([.24,.24,.48])
    elif cold: t+=r.choice([.9,1.4,1.9])
    else: t+=r.choice([.42,.6,.84,1.2])
for k,g in[('beg',.14),('mage',.16),('ghost',.2),('reveal',.16)]: add(gong(),T[k]+.02,g)
for k in('mage','rule'):
    x=T[k]
    for d in(.0,.28,.48,.62,.72,.8): add(clap(),x-.85+d,.10,.6)
n=r.standard_normal(N);b,a=ss.butter(2,[60/24000,240/24000],'band');w=ss.lfilter(b,a,n);w/=np.max(np.abs(w));tt=np.arange(N)/sr;env=np.clip((tt-T['ghost'])/2,0,1)*np.clip((T['reveal']-tt)/2,0,1);m+=(w*env*.10)[:,None]
ir=r.standard_normal((int(1.8*sr),2))*np.exp(-np.arange(int(1.8*sr))/sr*3.4)[:,None];wet=np.stack([ss.fftconvolve(m[:,c],ir[:,c])[:N] for c in(0,1)],1);wet/=np.max(np.abs(wet));m=m+wet*.10
out=m*.9+(v/np.max(np.abs(v))*.8)[:,None];out/=np.max(np.abs(out))*1.05;sf.write('mix0.wav',out,sr)
