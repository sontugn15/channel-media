"""Re-cut a 9:16 clip with a new opening. Usage: hook_clip.py in.mp4 start end "hook text" out.mp4 fontdir [crop_w]
Speech starts at frame 0; a 1 s push-in (1.12 -> 1.0) on the picture to stop the scroll; hook text visible from frame 0."""
import sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
src, ss, to, hook, out, FD = sys.argv[1:7]; CW = int(sys.argv[7]) if len(sys.argv) > 7 else 1600
CROPH = int(os.environ.get('CROP_H', '1080'))  # <1080 drops a burned-in VI line at the bottom of the 16:9 source
CH = round(1080 * CROPH / CW); CH -= CH % 2; TOP = 420 + (1080 - CH) // 2
W, H = 1080, 1920
im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
f = ImageFont.truetype(f"{FD}/Gelasio.ttf", 80); f.set_variation_by_axes([700])
lines, cur = [], ""
for w in hook.split():
    t = (cur + " " + w).strip()
    if d.textlength(t, font=f) < W - 120: cur = t
    else: lines.append(cur); cur = w
lines.append(cur); y = TOP - 40 - 96 * len(lines)
for ln in lines:
    d.text(((W - d.textlength(ln, font=f)) / 2, y), ln, font=f, fill=(244, 236, 218)); y += 96
fs = ImageFont.truetype(f"{FD}/OpenSans.ttf", 40); fs.set_variation_by_axes([100, 600])
cta = "Full video on YouTube: @themarginnotes0"
d.text(((W - d.textlength(cta, font=fs)) / 2, TOP + CH + 24), cta, font=fs, fill=(255, 222, 150))
ov = out + ".overlay.png"; im.save(ov)
dur = float(to) - float(ss)
x0 = (1920 - CW) // 2
fc = (f"[0:v]crop={CW}:{CROPH}:{x0}:0,scale={CW*2}:{CROPH*2},"
      f"zoompan=z='if(lt(on,30),1.12-0.12*on/30,1)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x{CH}:fps=30,split[a][b];"
      "[b]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.46[bg];"
      f"[bg][a]overlay=0:{TOP}[m];[m][1:v]overlay=0:0,format=yuv420p[v]")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", ss, "-to", to, "-i", src, "-loop", "1", "-i", ov,
                "-filter_complex", fc, "-map", "[v]", "-map", "0:a", "-shortest", "-c:v", "libx264", "-crf", "21", "-preset", "veryfast",
                "-maxrate", "7000k", "-bufsize", "14000k", "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
                "-af", f"afade=t=in:st=0:d=0.05,afade=t=out:st={max(0.0, dur - 0.4):.2f}:d=0.4", "-movflags", "+faststart", out], check=True)
