"""Cut a 9:16 clip from a finished 16:9 video. Usage: make_vertical.py in.mp4 start end hook out.mp4"""
import sys, subprocess
from PIL import Image, ImageDraw, ImageFont
src, ss, to, hook, out = sys.argv[1:6]
FD = "/usr/share/fonts/truetype/google-fonts/ofl"
W, H = 1080, 1920
im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
f = ImageFont.truetype(f"{FD}/gelasio/Gelasio[wght].ttf", 76); f.set_variation_by_axes([700])
words, lines, cur = hook.split(), [], ""
for w in words:
    t = (cur + " " + w).strip()
    if d.textlength(t, font=f) < W - 140: cur = t
    else: lines.append(cur); cur = w
lines.append(cur); y = 260
for ln in lines:
    d.text(((W - d.textlength(ln, font=f)) / 2, y), ln, font=f, fill=(240, 232, 214)); y += 92
fs = ImageFont.truetype(f"{FD}/opensans/OpenSans[wdth,wght].ttf", 40); fs.set_variation_by_axes([100, 600])
cta = "Full video on YouTube: @wowfactory-l3v"
d.text(((W - d.textlength(cta, font=fs)) / 2, 1560), cta, font=fs, fill=(214, 182, 120))
im.save("/tmp/vert_overlay.png")
fc = ("[0:v]crop=1080:1080:100:0,split[a][b];"
      "[b]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.25[bg];"
      "[bg][a]overlay=0:420[m];[m][1:v]overlay=0:0,format=yuv420p[v]")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", ss, "-to", to, "-i", src, "-loop", "1", "-i", "/tmp/vert_overlay.png",
                "-filter_complex", fc, "-map", "[v]", "-map", "0:a", "-shortest", "-c:v", "libx264", "-crf", "24", "-preset", "veryfast",
                "-maxrate", "4000k", "-bufsize", "8000k", "-c:a", "aac", "-b:a", "128k", "-af", "afade=t=out:st=0:d=0", out], check=True)
