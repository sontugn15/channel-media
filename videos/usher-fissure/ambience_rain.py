# usage: python3 pipeline/ink/tools/ambience.py videos/<slug>  (drone + wind under the voice; change chords/wind per video)
import sys, numpy as np, soundfile as sf
VD=sys.argv[1]
from scipy.signal import butter, lfilter
sr=24000; v,_=sf.read(f'{VD}/out/voice.wav'); N=len(v); t=np.arange(N)/sr
rng=np.random.default_rng(9)
def lp(x,f): b,a=butter(2,f/(sr/2)); return lfilter(b,a,x)
def bp(x,lo,hi): b,a=butter(2,[lo/(sr/2),hi/(sr/2)],btype='band'); return lfilter(b,a,x)
# drone: slow-moving chords (Dm -> Bb -> F -> C), soft saw filtered
chords=[[65.41,98.0,155.56],[51.91,103.83,155.56],[43.65,87.31,138.59],[49.0,98.0,123.47]]
drone=np.zeros(N); seg=20*sr
for k in range(0,N,seg):
    ch=chords[(k//seg)%4]; n=min(seg,N-k); tt=np.arange(n)/sr
    env=np.minimum(1,np.minimum(tt/4,(n/sr-tt)/4))
    s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2.003*f*tt)+0.12*np.sin(2*np.pi*3.01*f*tt) for f in ch)
    drone[k:k+n]+=s*env
drone=lp(drone,900)*(0.75+0.25*np.sin(2*np.pi*t/23))
# wind: filtered noise with gusts
wn=rng.standard_normal(N)
gust=0.5+0.5*np.sin(2*np.pi*t/11+1)*np.sin(2*np.pi*t/7.3)
wind=bp(wn,250,1400)*(0.35+0.65*gust**2)
wind=wind+0.6*lp(wn,180)
rain=bp(rng.standard_normal(N),2500,7000)*0.5  # soft steady rain hiss
wind=wind+rain
def norm(x): return x/np.max(np.abs(x))
mus=norm(drone)*10**(-23/20)+norm(wind)*10**(-27/20)
fade=np.minimum(1,np.minimum(t/3,(N/sr-t)/4))
mix=v/np.max(np.abs(v))*0.89+mus*fade
mix=mix/np.max(np.abs(mix))*0.95
sf.write(f'{VD}/out/final_audio.wav',mix,sr)
print(N/sr)
