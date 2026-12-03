# Weekly video pipeline — literature analysis channel (English)

Owner: Tung. Runs unattended once a week. Goal: one original, well-researched
analysis video of a public-domain classic, published on YouTube via Metricool.

## Rules that keep the channel monetizable (YouTube "inauthentic content")
- Every video needs ONE original thesis (a claim a reader could disagree with),
  not a plot summary. Bad: "Themes of Frankenstein". Good: "Frankenstein's real
  monster is the father who walked away".
- Vary structure between videos (scene count 8-14, mix of quote / text / title
  scenes, different openings). Never reuse a previous script's sentences.
- Only works first published before 1929 (public domain). Quote them exactly;
  check each quote against a full-text source (e.g. Project Gutenberg) with
  WebFetch before using it. Max ~6 quotes per video.
- No finance, health, legal or political advice. No real-person likenesses.
- Narration ~650-900 words (4-6 min). Calm, clear, no clickbait lies.
- Always declare AI narration in the description and set isAiGeneratedContent=true.

## Steps
1. Read `log.md`. Pick a new work not already covered (rotate authors and eras).
   Optionally use vidIQ keyword research (free calls only, credits are scarce).
2. Write `videos/<slug>/script.json` with the same shape as `pipeline/ink/examples/dyatlov/script.json`:
   title, voice (Kokoro voice id, e.g. bm_george / bf_emma / am_michael — vary it), speed, and
   scenes[] with id, comp (component name in scenes.tsx), optional chapter, text (narration for that scene).
   10–20 scenes. The narration is what the viewer hears; visuals are built in step 4.
3. Voice model (free, from GitHub):
   ```
   mkdir -p /home/claude/tts && cd /home/claude/tts
   curl -sSL -o voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
   curl -sSL -o kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
   pip install -q kokoro-onnx soundfile --break-system-packages
   ```
4. VISUALS = ink style (Tung's choice since 2026-12-02; build.py/build2.py are legacy, do not use).
   Read `pipeline/ink/STYLE.md` first, then look at `pipeline/ink/examples/dyatlov/`.
   ```
   cd pipeline/ink && npm install --no-audit --no-fund && cd ../..
   python3 pipeline/ink/tools/tts.py videos/<slug>            # narration per scene
   python3 pipeline/ink/tools/build_timeline.py videos/<slug>  # timeline.json + voice.wav, prints chapter times
   python3 pipeline/ink/tools/ambience.py videos/<slug>        # music bed + wind -> out/final_audio.wav
   ```
   Write NEW `pipeline/ink/src/scenes.tsx` (and `src/Thumb.tsx`) for this video. Preview before rendering:
   `cd pipeline/ink && mkdir -p out && node tools/stills.mjs Video <frame> <frame> ...` (one frame ~70 % into
   each scene) → montage with ffmpeg xstack, look at it, fix overlaps with captions/labels.
   Render (≈30–60 min, background + poll; ALWAYS --concurrency=1):
   `npx remotion render src/index.ts Video out/video_silent.mp4 --browser-executable=/usr/bin/google-chrome --gl=swangle --concurrency=1 --crf=20 --log=error`
   Check flicker: `python3 tools/spikes.py out/video_silent.mp4` (see STYLE.md).
   Mux + compress (must be < 95 MB for GitHub):
   `ffmpeg -i out/video_silent.mp4 -i ../../videos/<slug>/out/final_audio.wav -map 0:v -map 1:a -c:v libx264 -crf 23 -preset veryfast -maxrate 2600k -bufsize 5200k -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 160k -shortest ../../videos/<slug>/final.mp4`
   Chapter times come from build_timeline.py.
   After publishing, copy the video's scenes.tsx/Thumb.tsx into `videos/<slug>/remotion/` so the next video can learn from it.
5. Thumbnail 1280x720 jpg: `npx remotion still src/index.ts Thumb out/thumb.png ...` then scale to 1280x720
   (ink scene, big Cardo title, one red word; see examples/dyatlov/Thumb.tsx). Save as `<slug>.jpg` at repo root; copy video to `<slug>.mp4` at repo root.
   Do not commit `videos/<slug>/out/` or `final.mp4` (only script.json and the remotion sources).
6. Commit + push to main. Public URL:
   `https://raw.githubusercontent.com/sontugn15/channel-media/main/<slug>.mp4`
7. Metricool (blogId 8436277): createScheduledPost, YouTube only, type video,
   public, category EDUCATION, madeForKids false, isAiGeneratedContent true,
   media = raw URL. Add videoThumbnailUrl = raw jpg URL only once the channel is phone-verified
   (until then YouTube rejects custom thumbnails; check whether the last post's status warned about it). Time: next day 21:00 Asia/Saigon.
   Description: 2-sentence hook, chapter timestamps computed from the real scene
   durations, source line, AI-voice disclosure, 3 hashtags.
7b. TikTok (account @themarginnotes0 "The Marginnote"; Metricool brand label is "designzeos", connected in the same Metricool brand): cut 1-2 vertical clips
   of 60-90 s from the strongest scenes with
   `python3 pipeline/make_vertical.py videos/<slug>/final.mp4 <start_s> <end_s> "<hook line>" <slug>-clipN.mp4`
   (start/end on scene boundaries from the chapter times). Push to repo root, then createScheduledPost with
   providers [tiktok], tiktokData {privacyOption PUBLIC_TO_EVERYONE, title = hook, isAigc true},
   short caption + 4-5 hashtags incl. #booktok, pointing to the YouTube channel @themarginnotes0 (https://www.youtube.com/@themarginnotes0). Post clip 1 the same
   evening as the YouTube video, clip 2 two days later. TikTok is a funnel to YouTube (Creator Rewards
   does not pay in Vietnam).
8. After Metricool confirms (it copies the media), delete the root `<slug>.mp4` and clip mp4s
   from the repo to keep it small (keep the jpg). Commit + push.
9. Append one line to `log.md`: date | slug | title | thesis.
10. Every 4th run: check channel stats via Metricool analytics and add a short
    note to log.md on what is working (views, retention) to steer topic choice.
