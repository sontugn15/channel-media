import re,sys,subprocess
f=sys.argv[1]
subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=320:-1,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=/tmp/y.txt','-f','null','-'])
v=[float(x) for x in re.findall(r'YAVG=([\d.]+)',open('/tmp/y.txt').read())]
sp=[i for i in range(1,len(v)-1) if abs(v[i]-v[i-1])>4 and abs(v[i+1]-v[i])>4 and (v[i]-v[i-1])*(v[i+1]-v[i])<0]
print(f, len(v),'spikes',len(sp))
