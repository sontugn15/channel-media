# usage: python3 tools/tts.py videos/<slug>   (reads script.json, writes out/aNN.wav + out/durations.json)
import json, sys, os, soundfile as sf
from kokoro_onnx import Kokoro
vd = sys.argv[1]; os.makedirs(f'{vd}/out', exist_ok=True)
d = json.load(open(f'{vd}/script.json'))
TD = os.environ.get('TTS_DIR', '/home/claude/tts')  # folder with kokoro-v1.0.onnx + voices-v1.0.bin (set TTS_DIR on Windows)
k = Kokoro(os.path.join(TD, 'kokoro-v1.0.onnx'), os.path.join(TD, 'voices-v1.0.bin'))
out = []
for i, s in enumerate(d['scenes']):
    a, sr = k.create(s['text'], voice=d.get('voice', 'bm_george'), speed=d.get('speed', 0.95), lang=d.get('lang', 'en-gb'))
    sf.write(f'{vd}/out/a{i:02d}.wav', a, sr); out.append({'id': s['id'], 'dur': len(a) / sr})
    print(i, s['id'], round(len(a) / sr, 2), flush=True)
json.dump(out, open(f'{vd}/out/durations.json', 'w'), indent=1)
