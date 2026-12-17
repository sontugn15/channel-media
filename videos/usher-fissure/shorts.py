import json, subprocess, os
caps=[c for s in json.load(open('/home/claude/channel-media/pipeline/ink/src/timeline.json'))['scenes'] for c in s['caps']]
SRC='/home/claude/channel-media/videos/usher-fissure/final.mp4'
hdr=open('/home/claude/channel-media/videos/flannan-isles-coat/hook-clip2-vi.ass').read().split('[Events]')[0].replace(',1428,1',',1390,1')
def ts(x): return f"0:{int(x//60):02d}:{x%60:05.2f}"
jobs=[(128.14,160.6,'The House of Usher was falling apart on page two','usher-short1'),
 (278.13,310.6,"Her coffin went into an old gunpowder vault",'usher-short2'),
 (328.46,366.6,'No moon, no lightning, yet the house was glowing','usher-short3'),
 (367.38,408.2,'The sounds in the House of Usher were not a ghost','usher-short4'),
 (506.24,544.0,"Poe's zigzag crack is a real sign of a sinking house",'usher-short5')]
env=dict(os.environ,CROP_H='966')
for ss,to,hook,name in jobs:
    r=[]
    for c in caps:
        a=c['from']/30; b=c['to']/30+0.13
        if b>ss+0.4 and a<to-0.4: r.append([max(0,a-ss),min(to,b)-ss,c['vi']])
    for i in range(len(r)-1): r[i][1]=min(r[i][1],r[i+1][0]-0.02)
    open(f'{name}.ass','w').write(hdr+"[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+"".join(f"Dialogue: 0,{ts(a)},{ts(b)},VI,,0,0,0,,{x}\n" for a,b,x in r))
    subprocess.run(['python3','/home/claude/channel-media/pipeline/hook_clip.py',SRC,str(ss),str(to),hook,f'{name}-base.mp4','/tmp/claude-0/fonts','1600'],check=True,env=env)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{name}-base.mp4','-vf',f'ass={name}.ass','-c:v','libx264','-crf','21','-preset','veryfast','-maxrate','7000k','-bufsize','14000k','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',f'{name}.mp4'],check=True)
    print(name,'ok',len(r),flush=True)
