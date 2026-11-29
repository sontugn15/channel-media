import json, os, random, subprocess, math, sys
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont, ImageFilter

D = os.path.abspath(sys.argv[1])  # folder holding script.json
TTS = os.environ.get("TTS_DIR", "/home/claude/tts")
W, H, FPS = 1920, 1080, 30
S = json.load(open(f"{D}/script.json"))
SERIF = "/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf"
SERIF_I = "/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf"
SANS = "/usr/share/fonts/truetype/google-fonts/ofl/opensans/OpenSans[wdth,wght].ttf"
GOLD = (214, 182, 120); CREAM = (240, 232, 214); GREEN = (90, 255, 150)
os.makedirs(f"{D}/out", exist_ok=True)

def art(kind, seed):
    rnd = random.Random(seed)
    big = Image.new("RGB", (int(W*1.15), int(H*1.15)))
    bw, bh = big.size
    y = np.linspace(0, 1, bh)[:, None]
    if kind == "ashes":
        top, bot = np.array([46, 44, 42]), np.array([18, 18, 18])
    else:
        top, bot = np.array([8, 14, 32]), np.array([2, 4, 10])
    grad = (top*(1-y) + bot*y)[:, None, :].repeat(bw, 1).astype(np.uint8)
    big = Image.fromarray(grad.reshape(bh, bw, 3))
    d = ImageDraw.Draw(big, "RGBA")
    hz = int(bh*0.62)
    if kind != "ashes":
        for _ in range(220):  # stars
            x, yy = rnd.randrange(bw), rnd.randrange(hz-40)
            a = rnd.randrange(40, 160); r = rnd.choice([1, 1, 1, 2])
            d.ellipse([x-r, yy-r, x+r, yy+r], fill=(255, 255, 240, a))
        d.rectangle([0, hz, bw, bh], fill=(3, 8, 18, 255))
        for i in range(160):  # water ripples
            yy = hz + int((i/160)**1.6*(bh-hz))
            x = rnd.randrange(bw); L = rnd.randrange(30, 220)
            d.line([x, yy, x+L, yy], fill=(80, 110, 160, rnd.randrange(10, 45)), width=1)
    else:
        d.rectangle([0, hz, bw, bh], fill=(30, 29, 27, 255))
        for _ in range(900):
            x, yy = rnd.randrange(bw), rnd.randrange(bh)
            d.point((x, yy), fill=(120, 118, 112, rnd.randrange(20, 70)))
        # billboard eyes
        cx, cy = int(bw*0.72), int(bh*0.3)
        d.rectangle([cx-330, cy-110, cx+330, cy+110], outline=(110, 105, 95, 120), width=3)
        for ox in (-150, 150):
            d.ellipse([cx+ox-95, cy-45, cx+ox+95, cy+45], outline=(150, 140, 120, 140), width=4)
            d.ellipse([cx+ox-32, cy-32, cx+ox+32, cy+32], fill=(60, 80, 110, 150))
    if kind == "mansion":
        mx = int(bw*0.62)
        pts = [(mx-420, hz), (mx-420, hz-170), (mx-300, hz-260), (mx-180, hz-170), (mx-180, hz-330),
               (mx+180, hz-330), (mx+180, hz-170), (mx+300, hz-260), (mx+420, hz-170), (mx+420, hz)]
        d.polygon(pts, fill=(6, 8, 14, 255))
        for r in range(4):
            for c in range(14):
                if rnd.random() < .8:
                    x = mx-390+c*58; yy = hz-150+r*35 if c in (0,1,2,11,12,13) else hz-300+r*70
                    d.rectangle([x, yy, x+22, yy+30], fill=(255, 205, 120, rnd.randrange(120, 230)))
                    d.line([x+11, hz+10+r*20, x+11, hz+60+r*30], fill=(255, 205, 120, 35), width=6)
    if kind in ("light", "water"):
        lx, ly = (int(bw*0.78), hz-6) if kind == "light" else (int(bw*0.5), hz-6)
        d.line([lx-160, ly+10, lx+40, ly+10], fill=(14, 18, 26, 255), width=10)  # dock
        glow = Image.new("RGBA", big.size, (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
        for r, a in ((140, 25), (80, 50), (40, 110), (14, 230)):
            g.ellipse([lx-r, ly-r, lx+r, ly+r], fill=(*GREEN, a))
        for i in range(40):  # reflection
            yy = ly+20+i*9; L = max(4, 70-i)
            g.line([lx-L, yy, lx+L, yy], fill=(*GREEN, max(8, 90-i*2)), width=3)
        glow = glow.filter(ImageFilter.GaussianBlur(6))
        big = Image.alpha_composite(big.convert("RGBA"), glow).convert("RGB")
    return big

def wrap(text, font, maxw, d):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur+" "+w).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def overlay(sc):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    # left vignette for legibility
    v = np.zeros((H, W), np.uint8); v[:] = (np.clip(1-np.linspace(0, 1, W)*1.25, 0, 1)*170).astype(np.uint8)
    im.putalpha(Image.fromarray(v)); im2 = Image.new("RGBA", (W, H), (0, 0, 0, 255)); im2.putalpha(Image.fromarray(v))
    im = im2; d = ImageDraw.Draw(im)
    k = sc["kind"]; x0, maxw = 150, 1000
    if k == "quote":
        f = ImageFont.truetype(SERIF_I, 64); f.set_variation_by_axes([500])
        lines = wrap(sc["big"], f, maxw, d); lh = 86
    else:
        f = ImageFont.truetype(SERIF, 104 if k in ("title", "end") else 88); f.set_variation_by_axes([600])
        lines = wrap(sc["big"], f, maxw, d); lh = int(f.size*1.18)
    total = lh*len(lines) + (90 if sc["small"] else 0)
    y = (H-total)//2
    d.line([x0, y-50, x0+90, y-50], fill=GOLD, width=3)
    for ln in lines:
        d.text((x0, y), ln, font=f, fill=CREAM); y += lh
    if sc["small"]:
        fs = ImageFont.truetype(SANS, 34); fs.set_variation_by_axes([100, 500])
        d.text((x0, y+30), sc["small"].upper(), font=fs, fill=GOLD)
    fb = ImageFont.truetype(SANS, 24); fb.set_variation_by_axes([100, 500])
    d.text((x0, H-90), S["footer"], font=fb, fill=(*GOLD, 160))
    return im

def tts(scenes):
    from kokoro_onnx import Kokoro
    k = Kokoro(f"{TTS}/kokoro-v1.0.onnx", f"{TTS}/voices-v1.0.bin")
    durs = []
    for i, sc in enumerate(scenes):
        p = f"{D}/out/a{i:02d}.wav"
        if not os.path.exists(p):
            s, sr = k.create(sc["text"], voice="bm_george", speed=0.92, lang="en-gb")
            pad = np.zeros(int(sr*0.9), dtype=s.dtype)
            sf.write(p, np.concatenate([np.zeros(int(sr*0.4), dtype=s.dtype), s, pad]), sr)
        durs.append(sf.info(p).duration)
    return durs

def frame(i, sc):
    bg = art(sc["art"], i); ov = overlay(sc)
    return bg, ov

if __name__ == "__main__":
    sc = S["scenes"]
    if sys.argv[2:] == ["preview"]:
        for i in (0, 4, 7):
            bg, ov = frame(i, sc[i]); c = bg.crop((0, 0, W, H)).convert("RGBA")
            Image.alpha_composite(c, ov).convert("RGB").save(f"{D}/out/prev{i}.jpg", quality=90)
        sys.exit()
    durs = tts(sc)
    for i, s in enumerate(sc):
        dur = durs[i]; out = f"{D}/out/v{i:02d}.mp4"
        if os.path.exists(out): continue
        bg, ov = frame(i, s)
        bg.save(f"{D}/out/bg{i}.png"); ov.save(f"{D}/out/ov{i}.png")
        n = int(dur*FPS)+1; bw, bh = bg.size
        # slow pan across the oversized background, text overlay fixed, fade in/out
        dx, dy = bw-W, bh-H
        vf = (f"[0:v]crop={W}:{H}:x='{dx}*t/{dur:.3f}':y='{dy//2}',format=yuv420p[b];"
              f"[b][1:v]overlay=0:0,fade=t=in:st=0:d=0.6,fade=t=out:st={dur-0.6:.3f}:d=0.6,format=yuv420p[v]")
        tmp = out.replace(".mp4", ".tmp.mp4")
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-loop", "1", "-t", f"{dur:.3f}", "-i", f"{D}/out/bg{i}.png",
               "-i", f"{D}/out/ov{i}.png", "-filter_complex", vf, "-map", "[v]", "-t", f"{dur:.3f}",
               "-r", str(FPS), "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", "-pix_fmt", "yuv420p", tmp]
        subprocess.run(cmd, check=True); os.rename(tmp, out); print("scene", i, round(dur, 1))
    with open(f"{D}/out/list.txt", "w") as f:
        for i in range(len(sc)): f.write(f"file 'v{i:02d}.mp4'\n")
    with open(f"{D}/out/alist.txt", "w") as f:
        for i in range(len(sc)): f.write(f"file 'a{i:02d}.wav'\n")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{D}/out/list.txt", "-c", "copy", f"{D}/out/video.mp4"], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{D}/out/alist.txt", "-c:a", "pcm_s16le", f"{D}/out/voice.wav"], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{D}/out/video.mp4", "-i", f"{D}/out/voice.wav", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", f"{D}/final.mp4"], check=True)
    print("done")
