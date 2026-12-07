# Papercraft 3D film (xikhar/papercraft)
Work folder /home/claude/work: `film/` = this scene + harness.js, lib/, examples/ copied from github.com/xikhar/papercraft (skills/papercraft/assets); `npm i three@0.187.0 playwright-core esbuild mp4-muxer`.
1. tts.py, then build_timeline.py videos/<slug> /home/claude/work/timeline.json (it drives cues and shots in scene.js).
2. shots.mjs = one still per shot (look at all of them). audio.mjs = paper sounds (paper.wav), mixed under the voice.
3. export.js is bundled (plug.mjs ... min) and inlined in one HTML file, committed to Documents\channel-media on may12.
   Tung double-clicks it, presses the button; his GPU renders 1080p30 H.264 through WebCodecs to roanoke-hinh.mp4.
4. Stage that mp4 here; burn captions, add the sound, then PIPELINE step 5 on.
Cloud software rendering takes about 2-4 s per 1080p frame: stills and short clips only.
Lessons (2026-12-07): may12 rendered 8582 frames in under 10 min, but its hardware H.264 encoder gave only 5.5 Mbps and visible blocks for
1-2 s after each cut; export.js now prefers the software encoder at 11 Mbps (staging cap 400 MB). Run snap.py, then caps.py: build_timeline's
captions drift up to 2.3 s. The long video goes up as HEVC ~2.55 Mbps, hvc1, so it stays under GitHub's 100 MB (releases are blocked here).
