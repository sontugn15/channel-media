"""Animated renderer: parallax layers, weather particles, lightning, line-by-line text, ambient music.
Usage: python3 build2.py <video_dir> [preview]
"""
import json, os, sys, subprocess, random
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont, ImageFilter

D = os.path.abspath(sys.argv[1]); OUT = f"{D}/out"; os.makedirs(OUT, exist_ok=True)
TTS = os.environ.get("TTS_DIR", "/home/claude/tts")
W, H, FPS, PAD = 1920, 1080, 30, 700
S = json.load(open(f"{D}/script.json"))
FD = "/usr/share/fonts/truetype/google-fonts/ofl"
SERIF, SERIF_I, SANS = f"{FD}/gelasio/Gelasio[wght].ttf", f"{FD}/gelasio/Gelasio-Italic[wght].ttf", f"{FD}/opensans/OpenSans[wdth,wght].ttf"
GOLD, CREAM = (214, 182, 120), (240, 232, 214)

def noise(h, w, scale, rnd):
    small = (rnd.random((max(2, h // scale), max(2, w // scale))) * 255).astype(np.uint8)
    return np.asarray(Image.fromarray(small).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(scale / 4)), np.float32) / 255

def ridge(w, base, rough, rnd, n=9):
    pts = np.array([base, base]);
    for _ in range(n):
        mid = (pts[:-1] + pts[1:]) / 2 + rnd.normal(0, rough, len(pts) - 1)
        new = np.empty(len(pts) * 2 - 1); new[0::2] = pts; new[1::2] = mid; pts = new; rough *= 0.55
    return np.interp(np.arange(w), np.linspace(0, w, len(pts)), pts)

def layer_from_ridge(w, y, color, alpha=255, texture=None):
    a = np.zeros((H, w, 4), np.uint8); rows = np.arange(H)[:, None]
    mask = rows >= y[None, :]
    a[..., :3] = color; a[..., 3] = mask * alpha
    if texture is not None: a[..., :3] = np.clip(a[..., :3] * (0.8 + 0.4 * texture[..., None]), 0, 255)
    return a

def sky(w, top, bot, rnd, clouds=0.0, ccol=(60, 60, 70)):
    y = np.linspace(0, 1, H)[:, None, None]
    img = np.array(top) * (1 - y) + np.array(bot) * y
    img = np.repeat(img, w, 1)
    if clouds:
        n = noise(H, w, 160, rnd) * noise(H, w, 60, rnd)
        n = np.clip((n - 0.18) * 3, 0, 1) * clouds * (1 - y[..., 0] * 0.6)
        img = img * (1 - n[..., None]) + np.array(ccol) * n[..., None]
    return np.clip(img, 0, 255).astype(np.uint8)

def build_scene_art(kind, seed):
    rnd = np.random.default_rng(seed); w = W + PAD; L = []
    if kind == "storm":
        L.append(sky(w, (20, 18, 30), (48, 44, 56), rnd, 0.95, (70, 68, 82)))
        L.append(layer_from_ridge(w, ridge(w, H * .62, 160, rnd), (22, 22, 30)))
        near = layer_from_ridge(w, ridge(w, H * .82, 60, rnd), (8, 8, 12))
        im = Image.fromarray(near); d = ImageDraw.Draw(im)
        tx = int(w * .7)  # gothic tower
        d.rectangle([tx, int(H * .38), tx + 110, H], fill=(8, 8, 12, 255)); d.polygon([(tx - 10, int(H * .38)), (tx + 55, int(H * .26)), (tx + 120, int(H * .38))], fill=(8, 8, 12, 255))
        for k in range(4): d.rectangle([tx + 45, int(H * .45) + k * 70, tx + 65, int(H * .45) + k * 70 + 34], fill=(255, 190, 110, 200 if k != 2 else 0))
        for _ in range(6):  # dead trees
            x = int(rnd.uniform(0, w)); yb = int(H * .86); hgt = int(rnd.uniform(90, 200))
            d.line([x, yb, x, yb - hgt], fill=(8, 8, 12, 255), width=6)
            for b in range(5):
                yy = yb - int(hgt * (0.4 + b * 0.12)); dx = int(rnd.uniform(-60, 60))
                d.line([x, yy, x + dx, yy - abs(dx) // 2 - 20], fill=(8, 8, 12, 255), width=3)
        L.append(np.asarray(im)); fx = ("rain", True)
    elif kind == "ice":
        base = sky(w, (4, 10, 24), (18, 36, 60), rnd)
        x = np.arange(w)[None, :]; yy = np.arange(H)[:, None]
        for i, (c, amp, f) in enumerate((((60, 255, 170), 70, 1 / 420), ((90, 170, 255), 50, 1 / 300))):
            cy = H * (.22 + i * .08) + amp * np.sin(x * f + i * 2)
            band = np.exp(-((yy - cy) / 60) ** 2) * (0.5 + 0.5 * noise(H, w, 90, rnd)) * 0.55
            base = np.clip(base + band[..., None] * np.array(c), 0, 255)
        st = rnd.random((H, w)) > .9993; base[st] = 230
        L.append(base.astype(np.uint8))
        tex = noise(H, w, 40, rnd)
        L.append(layer_from_ridge(w, np.clip(ridge(w, H * .62, 150, rnd), H * .48, H), (96, 124, 150), texture=tex))
        near = np.zeros((H, w, 4), np.uint8); im = Image.fromarray(near); d = ImageDraw.Draw(im)
        d.rectangle([0, int(H * .78), w, H], fill=(10, 24, 40, 255))
        for _ in range(14):  # ice floes
            cx, cy = rnd.uniform(0, w), rnd.uniform(H * .8, H * .98); r = rnd.uniform(60, 220)
            pts = [(cx + r * np.cos(t) * rnd.uniform(.7, 1.1), cy + r * .18 * np.sin(t)) for t in np.linspace(0, 6.28, 9)]
            d.polygon(pts, fill=(200, 222, 240, 255)); d.line(pts[:5], fill=(240, 250, 255, 255), width=2)
        L.append(np.asarray(im)); fx = ("snow", False)
    elif kind in ("meadow", "dusk"):  # Regency countryside: rolling hills, hedgerows, a Georgian manor
        dusk = kind == "dusk"
        top, bot = ((34, 30, 62), (226, 140, 96)) if dusk else ((118, 160, 206), (246, 226, 190))
        base = sky(w, top, bot, rnd, 0.35, (250, 200, 170) if dusk else (252, 248, 240))
        im = Image.fromarray(base).convert("RGBA"); sx, sy = int(w * .3), int(H * (.5 if dusk else .22))
        for r, a in ((200, 30), (110, 60), (55, 255)):
            sc_ = (255, 190, 120) if dusk else (255, 246, 214); ov = Image.new("RGBA", im.size, sc_ + (0,)); ImageDraw.Draw(ov).ellipse([sx - r, sy - r, sx + r, sy + r], fill=sc_ + (a,))
            im = Image.alpha_composite(im, ov.filter(ImageFilter.GaussianBlur(r / 5)))
        L.append(np.asarray(im.convert("RGB")))
        far_c = (72, 58, 86) if dusk else (128, 150, 140)
        fy = ridge(w, H * .56, 70, rnd); far = layer_from_ridge(w, fy, far_c, texture=noise(H, w, 50, rnd))
        im = Image.new("RGBA", (w, H)); d = ImageDraw.Draw(im)
        hx = int(w * .58); hb = int(fy[hx - 240:hx + 240].max()) + 60; hy = min(hb - 40, int(H * .5))  # manor: main block, wings, pediment, chimneys, windows
        body = tuple(max(0, c - 8) for c in far_c) + (255,)
        d.rectangle([hx - 150, hy - 70, hx + 150, hb], fill=body)
        d.rectangle([hx - 240, hy - 30, hx - 150, hb], fill=body); d.rectangle([hx + 150, hy - 30, hx + 240, hb], fill=body)
        d.polygon([(hx - 60, hy - 70), (hx, hy - 105), (hx + 60, hy - 70)], fill=body)
        for cx in (hx - 120, hx + 110): d.rectangle([cx, hy - 100, cx + 16, hy - 70], fill=body)
        win = (255, 214, 140, 235) if dusk else (220, 226, 230, 140)
        for row in range(2):
            for col in range(-4, 5):
                if col == 0 and row == 1: d.rectangle([hx - 12, hy + 4, hx + 12, hy + 40], fill=win); continue
                d.rectangle([hx + col * 30 - 7, hy - 58 + row * 48, hx + col * 30 + 7, hy - 34 + row * 48], fill=win)
        L.append(np.asarray(Image.alpha_composite(im, Image.fromarray(far))))
        near_c = (24, 20, 30) if dusk else (64, 98, 62)
        near = layer_from_ridge(w, ridge(w, H * .8, 45, rnd), near_c, texture=noise(H, w, 30, rnd))
        im = Image.fromarray(near); d = ImageDraw.Draw(im)
        tree_c = tuple(max(0, c - 18) for c in near_c) + (255,)
        for _ in range(7):  # round-crowned oaks and hedgerow clumps
            x = int(rnd.uniform(0, w)); yb = int(H * .84); r = int(rnd.uniform(50, 120))
            d.rectangle([x - 6, yb - r, x + 6, yb], fill=tree_c)
            for _ in range(6):
                ox, oy = rnd.normal(0, r * .45), rnd.normal(0, r * .3); rr = r * rnd.uniform(.45, .7)
                d.ellipse([x + ox - rr, yb - r * 1.4 + oy - rr, x + ox + rr, yb - r * 1.4 + oy + rr], fill=tree_c)
        L.append(np.asarray(im)); fx = ("firefly" if dusk else "petal", False)
    else:  # water / default: moonlit lake
        base = sky(w, (6, 10, 26), (26, 30, 54), rnd, 0.5, (40, 44, 70))
        im = Image.fromarray(base).convert("RGBA"); d = ImageDraw.Draw(im, "RGBA")
        mx, my = int(w * .66), int(H * .2)
        for r, a in ((160, 18), (90, 40), (52, 255)): d.ellipse([mx - r, my - r, mx + r, my + r], fill=(240, 236, 214, a))
        L.append(np.asarray(im.convert("RGB")))
        L.append(layer_from_ridge(w, ridge(w, H * .6, 90, rnd), (16, 20, 36)))
        lake = np.zeros((H, w, 4), np.uint8); im = Image.fromarray(lake); d = ImageDraw.Draw(im)
        d.rectangle([0, int(H * .7), w, H], fill=(8, 12, 26, 255))
        for i in range(70):
            yy = int(H * .7 + (i / 70) ** 1.5 * H * .3); L2 = rnd.uniform(20, 160)
            d.line([mx - L2, yy, mx + L2, yy], fill=(200, 196, 170, int(150 * (1 - i / 70))), width=2)
        L.append(np.asarray(im)); fx = ("dust", False)
    return L, fx

def wrap(text, font, maxw, d):
    out, cur = [], ""
    for wd in text.split():
        t = (cur + " " + wd).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: out.append(cur); cur = wd
    return out + [cur]

def text_layers(sc):
    """returns list of (RGBA full-frame image, start_offset_seconds) per line + static vignette"""
    k = sc["kind"]; x0, maxw = 150, 1050; tmp = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    if k == "quote": f = ImageFont.truetype(SERIF_I, 62); f.set_variation_by_axes([500]); lh = 84
    else: f = ImageFont.truetype(SERIF, 100 if k in ("title", "end") else 86); f.set_variation_by_axes([650]); lh = int(f.size * 1.17)
    lines = wrap(sc["big"], f, maxw, tmp)
    total = lh * len(lines) + (90 if sc["small"] else 0); y = (H - total) // 2
    items = []
    bar = Image.new("RGBA", (W, H)); ImageDraw.Draw(bar).line([x0, y - 50, x0 + 90, y - 50], fill=GOLD, width=3); items.append((bar, 0.2))
    for i, ln in enumerate(lines):
        im = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(im)
        d.text((x0 + 3, y + 3), ln, font=f, fill=(0, 0, 0, 160)); d.text((x0, y), ln, font=f, fill=CREAM)
        items.append((im, 0.4 + i * 0.45)); y += lh
    if sc["small"]:
        fs = ImageFont.truetype(SANS, 34); fs.set_variation_by_axes([100, 500]); im = Image.new("RGBA", (W, H))
        ImageDraw.Draw(im).text((x0, y + 30), sc["small"].upper(), font=fs, fill=GOLD); items.append((im, 0.6 + len(lines) * 0.45))
    fb = ImageFont.truetype(SANS, 24); fb.set_variation_by_axes([100, 500]); im = Image.new("RGBA", (W, H))
    ImageDraw.Draw(im).text((x0, H - 90), S["footer"], font=fb, fill=(*GOLD, 150)); items.append((im, 0))
    return [(np.asarray(a).astype(np.float32), t) for a, t in items]

VIG = None
def vignette():
    global VIG
    if VIG is None:
        x = np.linspace(-1, 1, W)[None, :]; y = np.linspace(-1, 1, H)[:, None]
        v = 1 - 0.55 * np.clip(x ** 2 * .6 + y ** 2 * .8, 0, 1)
        left = 1 - 0.55 * np.clip(1 - np.linspace(0, 1, W) * 1.6, 0, 1)[None, :]
        VIG = (v * left)[..., None].astype(np.float32)
    return VIG

def over(dst, src, alpha_mul=1.0):
    a = src[..., 3:4] * (alpha_mul / 255.0)
    return dst * (1 - a) + src[..., :3] * a

class Particles:
    def __init__(self, kind, rnd):
        self.kind = kind; n = {"rain": 650, "snow": 380, "dust": 90, "petal": 140, "firefly": 70}[kind]
        self.x = rnd.uniform(0, W, n); self.y = rnd.uniform(0, H, n); self.s = rnd.uniform(.5, 1.5, n)
    def draw_alpha(self, fr, al, t, loop):
        k = self.kind; ph = t / loop
        if k == "rain":
            ys = (self.y + ph * H * 3 * (1 + np.floor(self.s * 1.5))) % H; xs = (self.x + ys * .18) % W
            for dy in range(0, 26, 2):
                yy = np.clip(ys - dy, 0, H - 1).astype(int); xx = np.clip(xs - dy * .18, 0, W - 1).astype(int)
                fr[yy, xx] = (175, 180, 200); al[yy, xx] = 110
        else:
            vy = {"snow": 1, "dust": .25, "petal": 1, "firefly": 0}[k]
            ys = (self.y + ph * H * vy * np.ceil(self.s) + (12 * np.sin(2 * np.pi * ph + self.x) if k == "firefly" else 0)) % H
            xs = (self.x + (60 * np.sin(2 * np.pi * ph * 2 + self.x) if k == "petal" else 0) + 25 * np.sin(2 * np.pi * ph + self.y)) % W
            col = {"snow": (235, 240, 250), "dust": (255, 225, 160), "petal": (250, 214, 224), "firefly": (255, 236, 150)}[k]
            r = 2 if k in ("snow", "petal") else 1
            for dx in range(-r, r + 1):
                for dy in range(-r, r + 1):
                    yy = np.clip(ys + dy, 0, H - 1).astype(int); xx = np.clip(xs + dx, 0, W - 1).astype(int)
                    fr[yy, xx] = col; al[yy, xx] = 150 if k == "snow" else (int(140 + 110 * np.sin(2 * np.pi * ph * 2)) if k == "firefly" else 200)
    def draw(self, frame, t):
        k = self.kind
        if k == "rain":
            ys = (self.y + t * 1400 * self.s) % H; xs = (self.x + ys * .18) % W
            for dy in range(0, 26, 2):
                yy = np.clip(ys - dy, 0, H - 1).astype(int); xx = np.clip(xs - dy * .18, 0, W - 1).astype(int)
                frame[yy, xx] = frame[yy, xx] * .6 + np.array([170, 175, 195]) * .4
        else:
            sp = 70 if k == "snow" else 12
            ys = (self.y + t * sp * self.s) % H; xs = (self.x + 25 * np.sin(t * .8 + self.y)) % W
            col = np.array([235, 240, 250]) if k == "snow" else np.array([255, 225, 160])
            r = 2 if k == "snow" else 1
            for dx in range(-r, r + 1):
                for dy in range(-r, r + 1):
                    yy = np.clip(ys + dy, 0, H - 1).astype(int); xx = np.clip(xs + dx, 0, W - 1).astype(int)
                    frame[yy, xx] = frame[yy, xx] * .45 + col * .55

PCACHE = {}
def particle_clip(kind):
    """4 s transparent loop of rain/snow/dust, encoded once per kind."""
    path = f"{OUT}/p_{kind}.mov"
    if os.path.exists(path): return path
    rnd = np.random.default_rng(7); P = Particles(kind, rnd); fdir = f"{OUT}/p_{kind}"; os.makedirs(fdir, exist_ok=True)
    for fi in range(120):
        t = fi / FPS; fr = np.zeros((H, W, 3), np.float32); al = np.zeros((H, W), np.float32)
        P.draw_alpha(fr, al, t, 4.0)
        Image.fromarray(np.dstack([fr, al]).clip(0, 255).astype(np.uint8), "RGBA").save(f"{fdir}/{fi:03d}.png", compress_level=1)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{fdir}/%03d.png", "-c:v", "qtrle", path], check=True)
    return path

def render_scene(i, sc, dur, path, still_at=None):
    rnd = np.random.default_rng(100 + i)
    layers, (pk, lightning) = build_scene_art(sc["art"], 100 + i)
    tmp = f"{OUT}/s{i:02d}"; os.makedirs(tmp, exist_ok=True)
    names = []
    for j, L in enumerate(layers):
        Image.fromarray(L).save(f"{tmp}/L{j}.png", compress_level=1); names.append(f"{tmp}/L{j}.png")
    v = (np.clip(1 - vignette()[..., 0], 0, 1) * 255).astype(np.uint8)
    Image.fromarray(np.dstack([np.zeros((H, W, 3), np.uint8), v]), "RGBA").save(f"{tmp}/vig.png")
    texts = text_layers(sc); tnames = []
    for j, (img, st) in enumerate(texts):
        Image.fromarray(img.astype(np.uint8), "RGBA").save(f"{tmp}/t{j}.png"); tnames.append((f"{tmp}/t{j}.png", st))
    if still_at is not None: dur = max(dur, still_at + 1)
    speeds = [0.15, 0.45, 1.0]; rev = i % 2 == 1
    args = []; fc = []
    for j, nm in enumerate(names):
        args += ["-loop", "1", "-framerate", str(FPS), "-t", f"{dur:.3f}", "-i", nm]
    k = len(names)
    args += ["-stream_loop", "-1", "-i", particle_clip(pk)]; pi = k; k += 1
    args += ["-loop", "1", "-framerate", str(FPS), "-t", f"{dur:.3f}", "-i", f"{tmp}/vig.png"]; vi = k; k += 1
    ti0 = k
    for nm, st in tnames: args += ["-loop", "1", "-framerate", str(FPS), "-t", f"{dur:.3f}", "-i", nm]; k += 1
    for j, s in enumerate(speeds[:len(names)]):
        span = PAD * s * 0.9
        xe = f"{span:.1f}*(1-t/{dur:.3f})" if rev else f"{span:.1f}*t/{dur:.3f}"
        fc.append(f"[{j}:v]format=rgba,crop={W}:{H}:x='{xe}':y=0[c{j}]")
    fc.append("[c0][c1]overlay=0:0[b1]"); last = "b1"
    if len(names) > 2: fc.append(f"[b1][c2]overlay=0:0[b2]"); last = "b2"
    if lightning:
        fl = sorted(rnd.uniform(1.5, max(2, dur - 1), max(1, int(dur / 9))))
        en = "+".join(f"between(t,{a:.2f},{a+0.08:.2f})+between(t,{a+0.16:.2f},{a+0.24:.2f})" for a in fl)
        fc.append(f"[{last}]eq=brightness=0.35:enable='{en}'[lt]"); last = "lt"
    fc.append(f"[{pi}:v]format=rgba[pp];[{last}][pp]overlay=0:0:shortest=1[pa]"); last = "pa"
    fc.append(f"[{last}][{vi}:v]overlay=0:0[va]"); last = "va"
    for j, (nm, st) in enumerate(tnames):
        fc.append(f"[{ti0+j}:v]format=rgba,fade=t=in:st={st:.2f}:d=0.7:alpha=1[t{j}];[{last}][t{j}]overlay=0:0[o{j}]"); last = f"o{j}"
    fc.append(f"[{last}]fade=t=in:st=0:d=0.5,fade=t=out:st={dur-0.5:.3f}:d=0.5,format=yuv420p[v]")
    if still_at is not None:
        out = ["-ss", f"{still_at}", "-frames:v", "1", "-update", "1", path]
    else:
        out = ["-t", f"{dur:.3f}", "-r", str(FPS), "-c:v", "libx264", "-crf", "21", "-preset", "veryfast", "-pix_fmt", "yuv420p", path]
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args, "-filter_complex", ";".join(fc), "-map", "[v]", *out], check=True)

def tts(scenes):
    from kokoro_onnx import Kokoro
    k = None; durs = []
    for i, sc in enumerate(scenes):
        p = f"{OUT}/a{i:02d}.wav"
        if not os.path.exists(p):
            k = k or Kokoro(f"{TTS}/kokoro-v1.0.onnx", f"{TTS}/voices-v1.0.bin")
            s, sr = k.create(sc["text"], voice=S.get("voice", "bm_george"), speed=S.get("speed", 0.93), lang="en-gb")
            sf.write(p, np.concatenate([np.zeros(int(sr * .5), s.dtype), s, np.zeros(int(sr * .8), s.dtype)]), sr)
        durs.append(sf.info(p).duration)
    return durs

def music(total, path, sr=24000):
    t = np.arange(int(total * sr)) / sr
    chords = [[110, 164.8, 220, 261.6], [98, 146.8, 196, 246.9], [87.3, 130.8, 174.6, 220], [103.8, 155.6, 207.7, 246.9]]
    out = np.zeros_like(t)
    seg = 12.0
    for ci in range(int(total / seg) + 2):
        ch = chords[ci % 4]; env = np.clip(1 - np.abs((t - ci * seg) / (seg * .75)), 0, 1) ** 1.5
        for f in ch:
            out += env * (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2.002 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * .07 * t + f))
    out = out / np.abs(out).max() * 0.09
    sf.write(path, out.astype(np.float32), sr)

if __name__ == "__main__":
    sc = S["scenes"]
    if sys.argv[2:] == ["preview"]:
        for i in sorted({0, len(sc) // 2, len(sc) - 2}):
            render_scene(i, sc[i], 10, f"{OUT}/prev{i}.jpg", still_at=4.0)
        sys.exit()
    durs = tts(sc)
    for i, s in enumerate(sc):
        out = f"{OUT}/v{i:02d}.mp4"
        if os.path.exists(out): continue
        render_scene(i, s, durs[i], out.replace(".mp4", ".tmp.mp4")); os.rename(out.replace(".mp4", ".tmp.mp4"), out); print("scene", i, round(durs[i], 1), flush=True)
    open(f"{OUT}/list.txt", "w").write("".join(f"file 'v{i:02d}.mp4'\n" for i in range(len(sc))))
    open(f"{OUT}/alist.txt", "w").write("".join(f"file 'a{i:02d}.wav'\n" for i in range(len(sc))))
    run = lambda *a: subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)
    run("-f", "concat", "-safe", "0", "-i", f"{OUT}/list.txt", "-c", "copy", f"{OUT}/video.mp4")
    run("-f", "concat", "-safe", "0", "-i", f"{OUT}/alist.txt", "-c:a", "pcm_s16le", f"{OUT}/voice.wav")
    music(sum(durs), f"{OUT}/music.wav")
    run("-i", f"{OUT}/video.mp4", "-i", f"{OUT}/voice.wav", "-i", f"{OUT}/music.wav", "-filter_complex",
        "[1:a]aresample=48000[v];[2:a]aresample=48000,afade=t=in:d=2[m];[v][m]amix=inputs=2:normalize=0[a]",
        "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", f"{D}/final.mp4")
    print("durations", [round(x, 2) for x in durs])
