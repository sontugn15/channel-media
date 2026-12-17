"""Cut a long 16:9 video into vertical TikTok parts (Part 1/2/3) with burned-in Vietnamese subtitles.
Usage: make_parts.py in.mp4 parts.json fontdir outdir [crop_w]
parts.json: {"slug", "parts": [{"n", "start", "end", "hook", "end_en", "end_vi", "vi": [[from_s, to_s, text], ...]}]}
(vi times are in the SOURCE video's seconds; take them from the video's timeline.json captions).
Layout per part: "PART n / N" + hook above the picture, English captions already burned into the picture (crop 1600),
"Full video on YouTube" line under it, Vietnamese line under that (DejaVu Sans, libass), end card in the last 4 s.
Speech starts at frame 0 with a 1 s push-in, like hook_clip.py."""
import sys, json, os, subprocess
from PIL import Image, ImageDraw, ImageFont
src, spec, FD, outdir = sys.argv[1:5]; CW = int(sys.argv[5]) if len(sys.argv) > 5 else 1600
S = json.load(open(spec)); N = len(S["parts"]); os.makedirs(outdir, exist_ok=True)
CROPH = int(os.environ.get('CROP_H', '1080'))  # <1080 drops a burned-in VI line at the bottom of the 16:9 source
CH = round(1080 * CROPH / CW); CH -= CH % 2; TOP = 420 + (1080 - CH) // 2
W, H = 1080, 1920

def ts(t):
    t = max(0.0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

for p in S["parts"]:
    n, ss, to = p["n"], float(p["start"]), float(p["end"]); dur = to - ss
    base = os.path.join(outdir, f"{S['slug']}-part{n}")
    # overlay: part label + hook above the picture, CTA under it
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(f"{FD}/Gelasio.ttf", 74); f.set_variation_by_axes([700])
    lines, cur = [], ""
    for w in p["hook"].split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) < W - 120: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); y = TOP - 40 - 88 * len(lines)
    fl = ImageFont.truetype(f"{FD}/OpenSans.ttf", 42); fl.set_variation_by_axes([100, 800])
    lab = f"PART {n} / {N}"
    d.text(((W - d.textlength(lab, font=fl)) / 2, y - 70), lab, font=fl, fill=(255, 205, 110))
    for ln in lines:
        d.text(((W - d.textlength(ln, font=f)) / 2, y), ln, font=f, fill=(244, 236, 218)); y += 88
    fs = ImageFont.truetype(f"{FD}/OpenSans.ttf", 40); fs.set_variation_by_axes([100, 600])
    cta = "Full video on YouTube: @themarginnotes0"
    d.text(((W - d.textlength(cta, font=fs)) / 2, TOP + CH + 24), cta, font=fs, fill=(255, 222, 150))
    ov = base + ".overlay.png"; im.save(ov)
    # Vietnamese subtitles + end card (ASS)
    ev = [f"Dialogue: 0,{ts(a - ss)},{ts(min(b, to) - ss)},VI,,0,0,0,,{txt}" for a, b, txt in p["vi"] if b > ss and a < to]
    e0 = max(0.0, dur - 4.0)
    ev.append(f"Dialogue: 1,{ts(e0)},{ts(dur)},END,,0,0,0,,{{\\fad(250,0)}}{p['end_en']}\\N{{\\fs38\\b0\\c&H00FFFFFF&}}{p['end_vi']}")
    ass = base + "-vi.ass"
    open(ass, "w", encoding="utf-8").write(f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: VI,DejaVu Sans,44,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,0,0,1,3,0,8,100,100,{TOP + CH + 104},1
Style: END,DejaVu Sans,48,&H0096DEFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,0,0,1,3,0,8,90,90,1640,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(ev) + "\n")
    x0 = (1920 - CW) // 2
    fc = (f"[0:v]fps=30,crop={CW}:{CROPH}:{x0}:0,scale={CW*2}:{CROPH*2},"
          f"zoompan=z='if(lt(on,30),1.12-0.12*on/30,1)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x{CH}:fps=30,split[a][b];"
          "[b]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.46[bg];"
          f"[bg][a]overlay=0:{TOP}[m];[m][1:v]overlay=0:0,ass={ass},format=yuv420p[v]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{ss}", "-to", f"{to}", "-i", src, "-loop", "1", "-i", ov,
                    "-filter_complex", fc, "-map", "[v]", "-map", "0:a", "-shortest", "-c:v", "libx264", "-crf", os.environ.get("CRF", "22"), "-preset", "veryfast",
                    "-maxrate", os.environ.get("MAXRATE", "6000k"), "-bufsize", "12000k", "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
                    "-af", f"afade=t=in:st=0:d=0.05,afade=t=out:st={max(0.0, dur - 0.5):.2f}:d=0.5", "-movflags", "+faststart",
                    base + ".mp4"], check=True)
    print("done", base + ".mp4", round(dur, 1), "s")
