# Papercraft lane — videos made on Tung's PC (Tung's decision 2026-12-07)

> **Vietnamese subtitles (Tung, 2026-12-12):** every papercraft video too gets burned-in Vietnamese subtitles on YouTube and TikTok, and TikTok gets parts, not the full video. See PIPELINE.md "Vietnamese subtitles on every video" and "TikTok: parts instead of the full long video".

Tung wants channel videos in the real 3D pop-up papercraft look of the skill https://github.com/xikhar/papercraft
(three.js, soft shadows, tilt-shift lens). It needs a GPU, so it can NOT render in the cloud sessions; it runs only
in a Claude session on Tung's own computer (Claude desktop app, working folder `Documents\channel-media`).
These videos belong to this same project: same repo, same `log.md`, same content rules (`PIPELINE.md` "Content mix"
and "Rules that keep the channel monetizable"), same Metricool brand and the same posting calendar (`PIPELINE.md`
"Posting calendar": Monday/Thursday 21:00 slots, papercraft first). Only the visuals and the render differ.

## One-time setup on the PC (Windows)
- Node.js LTS, Python 3 (on PATH), Git, Google Chrome, ffmpeg (`winget install Gyan.FFmpeg`).
- `pip install numpy pillow playwright kokoro-onnx soundfile scipy`
- `git clone https://github.com/sontugn15/channel-media` into `Documents\channel-media` (or `git pull` if it exists).
- The skill: `git clone https://github.com/xikhar/papercraft` into `Documents\papercraft`; make it available to the
  agent (`npx skills add xikhar/papercraft`, or copy `skills\papercraft` into the agent's skills folder) and read its
  SKILL.md before building.
- Voice model: download `kokoro-v1.0.onnx` and `voices-v1.0.bin` (see PIPELINE step 3) into `Documents\tts` and set
  `TTS_DIR=%USERPROFILE%\Documents\tts` for the session (tools/tts.py reads it).
- Proof the GPU path once: serve `Documents\papercraft\skills\papercraft\assets` (`npx serve`) and capture the
  template `templates/popup-3d/` with `scripts/capture.py` (overview). Note the build time in `log.md`.

## Steps per video
1. Topic and script exactly as PIPELINE steps 1–2 (`videos/<slug>/script.json`). Vary the voice and pacing.
2. Voice + timing: `python pipeline/ink/tools/tts.py videos/<slug>`, then
   `python pipeline/ink/tools/build_timeline.py videos/<slug> videos/<slug>/out/timeline.json`
   and `python pipeline/ink/tools/ambience.py videos/<slug>` (out/final_audio.wav). The timeline's scene `from`/`dur`
   (frames at 30 fps) and `caps` drive the film.
3. Film: a papercraft 3D project in `videos/<slug>/papercraft/` (copy `templates/popup-3d/` + `lib/` from the skill,
   write your OWN `scene.js` for this subject; follow the skill's laws, its paper spec and `references/motion.md`
   section 11 for film wiring: `autoOpen: false`, one shot per script scene, `H.cue` at each scene's start time from
   the timeline, a slow camera move in every shot, `checkContinuity`). Keep the channel's identity inside the
   papercraft palette: night/fog/eerie moods, ONE red accent per shot for the key clue, warm lamp light only for
   light sources, no real likenesses, no gore.
4. Render on the fixed clock: `python <skill>/scripts/capture.py videos/<slug>/papercraft clip:timeline=<total_s>,30 --size 1080p`
   (total_s from the timeline). Check stills of every shot (`shot:time=`) before the full render.
5. Captions + chapters: `python pipeline/ink/tools/make_ass.py videos/<slug>/out/timeline.json videos/<slug>/out/captions.ass`
   then burn and mux with the audio (same loudness and size limits as PIPELINE step 4):
   `ffmpeg -i film.mp4 -i videos/<slug>/out/final_audio.wav -vf "ass=videos/<slug>/out/captions.ass" -map 0:v -map 1:a -c:v libx264 -crf 23 -preset veryfast -maxrate 2600k -bufsize 5200k -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 160k -shortest videos/<slug>/final.mp4`
   (on Windows escape the path inside `ass=` or run ffmpeg from the folder that holds captions.ass).
6. Thumbnail: a `capture.py` still of the strongest shot + big Cardo title words (one red) composited with Pillow,
   1280x720 jpg at repo root as `<slug>.jpg`.
7. Publish and log exactly as PIPELINE steps 6–10 (raw GitHub URL, Metricool YouTube with thumbnail, TikTok clips
   with sound check 7b, Shorts 7c, cleanup, `log.md` line with "papercraft" in it). Commit the `scene.js` and
   `script.json`, never `out/`, `final.mp4` or the skill's library copy.
8. Message Tung in Vietnamese: title, publish times, Metricool planner link.
