# Flannan Isles ambience: A-minor drone (Am F Dm E), surf breaking on rock, gusting wind.
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
VD=sys.argv[1]; sr=24000; v,_=sf.read(f'{VD}/out/voice.wav'); N=len(v); t=np.arange(N)/sr
rng=np.random.default_rng(1900)
def lp(x,f): b,a=butter(2,f/(sr/2)); return lfilter(b,a,x)
def bp(x,lo,hi): b,a=butter(2,[lo/(sr/2),hi/(sr/2)],btype='band'); return lfilter(b,a,x)
chords=[[55.0,110.0,164.81,261.63],[43.65,87.31,174.61,220.0],[73.42,146.83,174.61,220.0],[41.2,82.41,164.81,207.65]]
drone=np.zeros(N); seg=20*sr
for k in range(0,N,seg):
    ch=chords[(k//seg)%4]; n=min(seg,N-k); tt=np.arange(n)/sr
    env=np.minimum(1,np.minimum(tt/5,(n/sr-tt)/5))
    s=sum((0.6 if i==3 else 1)*(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*2.002*f*tt)) for i,f in enumerate(ch))
    drone[k:k+n]+=s*env
drone=lp(drone,700)*(0.7+0.3*np.sin(2*np.pi*t/29))
wn=rng.standard_normal(N)
# surf: swells every ~9-13 s, sharp rise, long hiss tail
surf_env=np.zeros(N); p=2.0
while p<N/sr:
    i0=int(p*sr); L=int(7*sr); tt=np.arange(min(L,N-i0))/sr
    surf_env[i0:i0+len(tt)]+=np.where(tt<0.8,tt/0.8,np.exp(-(tt-0.8)/1.8))*rng.uniform(0.6,1.0)
    p+=rng.uniform(9,13)
surf=lp(wn,500)*surf_env+0.5*bp(wn,1500,5000)*surf_env**2
gust=0.5+0.5*np.sin(2*np.pi*t/13+2)*np.sin(2*np.pi*t/5.9)
wind=bp(rng.standard_normal(N),300,1200)*(0.3+0.7*gust**2)
def norm(x): return x/np.max(np.abs(x))
mus=norm(drone)*10**(-24/20)+norm(surf)*10**(-25/20)+norm(wind)*10**(-30/20)
fade=np.minimum(1,np.minimum(t/3,(N/sr-t)/4))
mix=v/np.max(np.abs(v))*0.89+mus*fade
mix=mix/np.max(np.abs(mix))*0.95
sf.write(f'{VD}/out/final_audio.wav',mix,sr); print(N/sr)
