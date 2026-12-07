import json,textwrap
d=json.load(open('timeline_cap.json'))
ts=lambda f:(lambda s:f"{int(s//3600)}:{int(s%3600//60):02d}:{s%60:05.2f}")(f/30)
o="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: C,Cardo,58,&H00E8F2F6,&H0,&H00101820,&H90000000,-1,0,0,0,100,100,0,0,1,3.5,2,2,220,220,56,1
Style: H,DM Sans,28,&H00E8F2F6,&H0,&H00101820,&H90000000,-1,0,0,0,100,100,5,0,1,2.5,1,7,72,72,56,1

[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
for s in d['scenes']:
    if s['chapter']: o+=f"Dialogue: 0,{ts(s['from']+8)},{ts(s['from']+135)},H,,0,0,0,,{{\\fad(400,700)}}{{\\c&H1E32C8&}}| {{\\c&HE8F2F6&}}{s['chapter'].upper()}\n"
    for c in s['caps']: o+=f"Dialogue: 0,{ts(c['from'])},{ts(c['to'])},C,,0,0,0,,{{\\fad(120,60)}}{c['text']}\n"
open('caps.ass','w').write(o)
for s in d['scenes']:
    if s['id'] in('night','houses','left'):
        for c in s['caps']: print(round(c['from']/30,2),round(c['to']/30,2),c['text'])
