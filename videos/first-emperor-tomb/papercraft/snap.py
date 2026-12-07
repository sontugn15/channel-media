import json,numpy as np,soundfile as sf
V='/home/claude/channel-media/videos/first-emperor-tomb/out/'
d=json.load(open('timeline.json'));drift=[]
v,sr=sf.read(V+'voice.wav');h=sr//100
e=np.sqrt(np.convolve(v**2,np.ones(h*3)/(h*3),'same'))[::h];q=e<0.009
gaps=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]: j+=1
        if j-i>=7: gaps.append((i/100,j/100))
        i=j
    else: i+=1
for s in d['scenes']:
    a,b=s['from']/30,(s['from']+s['dur'])/30
    G=[g for g in gaps if a+0.6<g[0] and g[1]<b-0.6]; cs=s['caps'];n=len(cs)-1
    # DP: choose n increasing gaps minimising time error, preferring long gaps
    bd=[c['to']/30 for c in cs[:-1]]
    INF=1e9;m=len(G)
    if m<n: print('few',s['id'],m,n);continue
    D=[[INF]*(m+1) for _ in range(n+1)];P=[[0]*(m+1) for _ in range(n+1)]
    for k in range(m+1): D[0][k]=0
    for x in range(1,n+1):
        for k in range(1,m+1):
            g=G[k-1];cost=abs((g[0]+g[1])/2-bd[x-1])-2.0*min(.6,g[1]-g[0])
            t=D[x-1][k-1]+cost
            if t<D[x][k-1]: D[x][k]=t;P[x][k]=1
            else: D[x][k]=D[x][k-1]
    x,k=n,m;sel=[]
    while x: 
        if P[x][k]: sel.append(G[k-1]);x-=1
        k-=1
    sel=sel[::-1]
    for y,g in enumerate(sel):
        drift.append(abs(g[1]-bd[y]));cs[y]['to']=round(g[0]*30)+3;cs[y+1]['from']=round(g[1]*30)-3
json.dump(d,open('timeline_cap.json','w'))
print('drift max',max(drift),'mean',np.mean(drift))
for s in d['scenes']:
    if s['id'] in('night','morning','houses','left'):
        for c in s['caps']: print(round(c['from']/30,2),round(c['to']/30,2),c['text'])
