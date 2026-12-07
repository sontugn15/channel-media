import json
W,H=480,270
def sh(id,plane,tone,form='flat',box=None,out=None,**k):
    d=dict(id=id,plane=plane,tone=tone,form=form,**k)
    if box: d['box']=[round(box[0]/W,4),round(box[1]/H,4),round(box[2]/W,4),round(box[3]/H,4)]
    if out: d['outline']=[[round(x/W,4),round(y/H,4)] for x,y in out]
    return d
def lamp(x,y,r,c,plane='play'): return dict(x=x/W,y=y/H,radius=r/H,color=c,plane=plane)
def roof(id,plane,cx,y,w,h,tone):  # upturned eaves
    return sh(id,plane,tone,{'kind':'plane','pitch':38},out=[(cx-w*.30,y),(cx+w*.30,y),(cx+w*.38,y+h*.55),(cx+w*.5,y+h*.82),(cx+w*.56,y+h*.6),(cx+w*.57,y+h*.74),(cx+w*.5,y+h),(cx-w*.5,y+h),(cx-w*.57,y+h*.74),(cx-w*.56,y+h*.6),(cx-w*.5,y+h*.82),(cx-w*.38,y+h*.55)],pattern={'kind':'scales','cell':.018},cast='none')
# ---------------- palace, night
A=dict(size=[W,H],scene=[1,1],planes=['mid','far'],backdrop=True,light=dict(key=dict(azimuth=55,elevation=40,behind=False,color='#a8b8f0',intensity=.75),fill=dict(near=.36,far=.42),haze=dict(color='#3a3f78',from_=.2,to=.6)),regions=[])
A['light']['haze']={'color':'#434a86','from':.18,'to':.6}
s=[sh('sky','sky','#1c2258',box=(0,0,W,190)),sh('sky2','sky','#2f3276',box=(0,96,W,50)),sh('sky3','sky','#4d4390',box=(0,140,W,60)),
 sh('moon','sky','#fff2c8',box=(128,26,54,54),kind='ellipse',role='light',emis=115),
 sh('rangeA','far','#3a4078','relief',out=[(0,150),(36,112),(64,132),(110,86),(150,128),(196,104),(236,138),(290,98),(338,134),(392,92),(436,128),(480,104),(480,215),(0,215)]),
 sh('rangeB','mid','#2c4a66','relief',out=[(0,176),(50,150),(92,172),(140,142),(190,176),(240,160),(300,178),(380,150),(430,172),(480,150),(480,226),(0,226)]),
 sh('terrace','play','#5c5670',{'kind':'plane','pitch':58,'horizon':.62},box=(0,206,W,64),pattern={'kind':'panels','cell':.05},cast='none'),
 sh('plinth','play','#7d7484','flat',box=(196,190,272,22),pattern={'kind':'courses','cell':.026},cast='none'),
 sh('wall','play','#7c2c28','flat',box=(214,134,236,56),pattern={'kind':'boards','cell':.03},cast='none')]
for i in range(5):
    x=222+i*48
    if i!=2: s.append(sh(f'win{i}','play','#ffc868','flat',box=(x+2,146,28,36),pattern={'kind':'weave','cell':.024},role='light',emis=96))
    else: s.append(sh('door','play','#2a1420','flat',box=(x-2,142,36,48),role='opening'))
for i in range(6): s.append(sh(f'col{i}','play','#a83830',{'kind':'round','of':'cylinder'},box=(211+i*47,130,8,62),cast='none'))
s+=[sh('beam','play','#2f7a6c','flat',box=(206,124,252,11),pattern={'kind':'panels','cell':.03},cast='none'),roof('roof1','play',332,84,296,44,'#2e6e66'),
 sh('wall2','play','#96342a','flat',box=(266,62,132,24),pattern={'kind':'boards','cell':.03},cast='none')]
for i in range(4): s.append(sh(f'uwin{i}','play','#ffc868','flat',box=(276+i*31,67,18,13),role='light',emis=96))
s+=[roof('roof2','play',332,24,190,40,'#2e6e66'),sh('ridge','play','#d9a545','flat',box=(282,20,100,6),cast='none'),
 sh('trunk','fore','#241620','relief',out=[(20,270),(30,220),(22,170),(44,120),(36,70),(44,66),(54,118),(90,92),(94,98),(50,138),(36,176),(46,222),(50,270)]),
 sh('lanA','play','#ff7a4a',{'kind':'round','of':'sphere'},box=(196,150,14,17),kind='ellipse',role='light',emis=110),sh('lanB','play','#ff7a4a',{'kind':'round','of':'sphere'},box=(454,150,14,17),kind='ellipse',role='light',emis=110)]
A['shapes']=s;A['light']['lamps']=[lamp(203,158,60,'#ff9a5a'),lamp(461,158,60,'#ff9a5a'),lamp(332,178,50,'#ffb060')]
A['motion']=[]
json.dump(A,open('film/palace.brief.json','w'))
# ---------------- hall
B=dict(size=[W,H],scene=[1,1],planes=['mid'],backdrop=False,regions=[],motion=[])
s=[sh('back','mid','#8a4a52','flat',box=(0,0,W,214),pattern={'kind':'panels','cell':.1}),
 sh('floor','play','#54363e',{'kind':'plane','pitch':60,'horizon':.5},box=(0,208,W,62),pattern={'kind':'boards','cell':.05},cast='none',reflect=.35,gloss=.4),
 sh('rug','play','#7a2a30',{'kind':'plane','pitch':60,'horizon':.5},out=[(180,216),(452,216),(474,262),(150,262)],pattern={'kind':'weave','cell':.03},cast='none'),
 sh('lintel','play','#7a3026','flat',box=(0,0,W,22),pattern={'kind':'panels','cell':.06},cast='none'),sh('lint2','play','#c08a3a','flat',box=(0,20,W,4),cast='none'),
 sh('frameT','play','#8a3426','flat',box=(228,44,206,10),pattern={'kind':'panels','cell':.03},cast='none'),sh('frameB','play','#8a3426','flat',box=(228,186,206,10),pattern={'kind':'panels','cell':.03},cast='none'),
 sh('frameL','play','#8a3426','flat',box=(228,44,10,170),cast='none'),sh('frameR','play','#8a3426','flat',box=(424,44,10,170),cast='none')]
for i,x in enumerate((8,196,446)): s.append(sh(f'post{i}','play','#b03a2a',{'kind':'round','of':'cylinder'},box=(x,22,20,194),cast='none'));
for i,x in enumerate((4,192,442)): s.append(sh(f'foot{i}','play','#8f8794','flat',box=(x,206,28,12),cast='none'))
s+=[sh('drA','play','#1f6a58',{'kind':'flat','ridged':{'along':'u','period':.045,'profile':'round'}},box=(112,24,58,140),edge={'kind':'scallop','amp':.01,'cell':.04},cast='none'),
 sh('drA2','play','#d0993c','flat',box=(112,24,58,10),cast='none'),
 sh('stand1','play','#6a4426',{'kind':'round','of':'cylinder'},box=(219,170,5,52),cast='none'),sh('bowl1','play','#a8743a','flat',box=(211,164,21,7),cast='none'),
 sh('stand2','play','#6a4426',{'kind':'round','of':'cylinder'},box=(437,170,5,52),cast='none'),sh('bowl2','play','#a8743a','flat',box=(429,164,21,7),cast='none'),
 sh('ttop','play','#b8442e','flat',box=(286,206,96,7),cast='none'),sh('tl1','play','#8a3020','flat',box=(292,213,7,22),cast='none'),sh('tl2','play','#8a3020','flat',box=(369,213,7,22),cast='none'),
 sh('jar','play','#2a6a5c',{'kind':'round','of':'sphere'},box=(304,188,17,18),kind='ellipse',cast='none'),sh('jarn','play','#2a6a5c','flat',box=(309,182,7,8),cast='none'),sh('dish','play','#c9b48a','flat',box=(340,200,30,6),cast='none'),sh('meat','play','#a8653a','relief',box=(344,191,22,11),kind='ellipse',cast='none'),
]
B['shapes']=s;B['light']=dict(key=dict(azimuth=120,elevation=50,behind=False,color='#8f9fe0',intensity=.55),fill=dict(near=.4,far=.4),haze={'color':'#2a1c38','from':.05,'to':.3},lamps=[],mirrors=[])
json.dump(B,open('film/hall.brief.json','w'))
