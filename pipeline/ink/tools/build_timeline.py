# usage: python3 pipeline/ink/tools/build_timeline.py videos/<slug>  -> out/voice.wav + src/timeline.json (+ prints chapter times)
import json, re, sys, numpy as np, soundfile as sf
VD=sys.argv[1]; OUT=sys.argv[2] if len(sys.argv)>2 else 'pipeline/ink/src/timeline.json'
FPS=30; LEAD=0.45; TAIL=0.75
d=json.load(open(f'{VD}/script.json')); durs=json.load(open(f'{VD}/out/durations.json'))
sr=24000
t=0.0; scenes=[]; voice=[]
for i,(s,dd) in enumerate(zip(d['scenes'],durs)):
    a,sr=sf.read(f'{VD}/out/a{i:02d}.wav')
    start=t; vstart=t+LEAD; length=LEAD+dd['dur']+TAIL
    if i==0: pass
    # captions: split into sentences / clauses, proportional timing
    parts=[p.strip() for p in re.split(r'(?<=[.?!])\s+',s['text']) if p.strip()]
    # further split long sentences at commas
    caps=[]
    for p in parts:
        if len(p)>95:
            sub=re.split(r'(?<=,)\s+',p); cur=''
            for x in sub:
                if len(cur)+len(x)>90 and cur: caps.append(cur); cur=x
                else: cur=(cur+' '+x).strip()
            if cur: caps.append(cur)
        else: caps.append(p)
    total=sum(len(c) for c in caps); ct=vstart; capl=[]
    for c in caps:
        cd=dd['dur']*len(c)/total
        capl.append({'text':c,'from':round(ct*FPS),'to':round((ct+cd)*FPS)})
        ct+=cd
    scenes.append({'id':s['id'],'comp':s.get('comp',s['id']),'chapter':s.get('chapter'),'from':round(start*FPS),'dur':round(length*FPS),'start_s':round(start,2),'caps':capl})
    voice.append((vstart,a))
    t+=length
total=t+1.0
mix=np.zeros(int(total*sr)+sr)
for vs,a in voice:
    i0=int(vs*sr); mix[i0:i0+len(a)]+=a
sf.write(f'{VD}/out/voice.wav',mix,sr)
json.dump({'fps':FPS,'total':round(total*FPS),'scenes':scenes},open(OUT,'w'),indent=1)
print('total s',round(total,1))
for s in scenes:
    if s['chapter']: print(f"{int(s['start_s']//60)}:{int(s['start_s']%60):02d} {s['chapter']}")
