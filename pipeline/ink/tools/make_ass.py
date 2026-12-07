# usage: python pipeline/ink/tools/make_ass.py pipeline/ink/src/timeline.json videos/<slug>/out/captions.ass
# Captions + chapter labels from timeline.json as an .ass file, for burning onto a video that was not rendered by
# Remotion (the papercraft lane): ffmpeg -i in.mp4 -vf "ass=captions.ass" ...  Same look as the ink videos:
# Cardo-like serif, cream, dark outline, bottom centre; chapter label top-left in caps.
import json, sys
tl = json.load(open(sys.argv[1], encoding='utf-8')); FPS = 30
def ts(fr):
    s = max(0, fr) / FPS; h = int(s // 3600); m = int(s % 3600 // 60)
    return f"{h}:{m:02d}:{s % 60:05.2f}"
head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Georgia,50,&H00E8F2F6,&H000000FF,&H00101010,&H80000000,0,0,0,0,100,100,0,0,1,3,1,2,180,180,66,1
Style: Chap,Arial,24,&H00DCE9EF,&H000000FF,&H00101010,&H80000000,1,0,0,0,100,100,6,0,1,2,0,7,72,72,56,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
lines = []
for s in tl['scenes']:
    if s.get('chapter'):
        lines.append(f"Dialogue: 0,{ts(s['from'] + 8)},{ts(s['from'] + 135)},Chap,,0,0,0,,{{\\fad(400,700)}}{{\\c&H1E32C8&}}▍{{\\c&HDCE9EF&}} {s['chapter'].upper()}")
    for c in s['caps']:
        lines.append(f"Dialogue: 0,{ts(c['from'])},{ts(c['to'] + 4)},Cap,,0,0,0,,{{\\fad(150,0)}}{c['text']}")
open(sys.argv[2], 'w', encoding='utf-8').write(head + "\n".join(lines) + "\n")
print(len(lines), 'events ->', sys.argv[2])
