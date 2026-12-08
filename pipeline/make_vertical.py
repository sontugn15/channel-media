"""Cut a 9:16 clip from a finished 16:9 video. Usage: make_vertical.py in.mp4 start end hook out.mp4 [crop_w]
crop_w (default 1080) = width of the 16:9 frame kept; use ~1600 for videos with burned-in subtitles (ink/Remotion style)."""
import sys, subprocess
from PIL import Image, ImageDraw, ImageFont
src, ss, to, hook, out = sys.argv[1:6]; CW = int(sys.argv[6]) if len(sys.argv) > 6 else 1080
CH = round(1080 * 1080 / CW); TOP = 420 + (1080 - CH) // 2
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
cta = "Full video on YouTube: @themarginnotes0"
# just under the video frame: lower down, YouTube Shorts and TikTok draw the title/caption over it (seen 2026-12-08)
d.text(((W - d.textlength(cta, font=fs)) / 2, TOP + CH + 24), cta, font=fs, fill=(255, 222, 150))
im.save("/tmp/vert_overlay.png")
fc = (f"[0:v]crop={CW}:1080:{(1920 - CW) // 2 if CW > 1080 else 100}:0,scale=1080:{CH},split[a][b];"
      "[b]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.46[bg];"
      f"[bg][a]overlay=0:{TOP}[m];[m][1:v]overlay=0:0,format=yuv420p[v]")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", ss, "-to", to, "-i", src, "-loop", "1", "-i", "/tmp/vert_overlay.png",
                "-filter_complex", fc, "-map", "[v]", "-map", "0:a", "-shortest", "-c:v", "libx264", "-crf", "21", "-preset", "veryfast",
                "-maxrate", "7000k", "-bufsize", "14000k", "-c:a", "aac", "-b:a", "128k", "-af", f"afade=t=in:st=0:d=0.15,afade=t=out:st={max(0.0, float(to) - float(ss) - 0.4):.2f}:d=0.4", out], check=True)
