# usage: onset.py video t  -> prints refined speech start near t (end of the silence gap closest to t)
import sys, subprocess, numpy as np
v,t=sys.argv[1],float(sys.argv[2]); sr=16000; a0=max(0,t-1.0)
raw=subprocess.run(['ffmpeg','-v','error','-ss',str(a0),'-t','2.0','-i',v,'-ac','1','-ar',str(sr),'-af','highpass=f=200,lowpass=f=3500','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.float32); hop=160; n=len(x)//hop
e=np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)) for i in range(n)])
thr=max(e.max()*0.12, np.percentile(e,20)*2.5)
loud=e>thr; best=None
for i in range(1,n):
    if loud[i] and not loud[i-1]:
        # require >=80 ms quiet before
        if i>=8 and not loud[i-8:i].any():
            tt=a0+i*hop/sr
            if best is None or abs(tt-t)<abs(best-t): best=tt
print(round((best if best is not None else t)-0.04,2))
