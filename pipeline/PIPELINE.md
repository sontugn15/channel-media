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
2. Write `videos/<slug>/script.json` with the same shape as
   `videos/gatsby-green-light/script.json`: title, footer ("TITLE  ·  AUTHOR, YEAR"),
   scenes[] with kind (title|text|quote|end), big, small, art (light|water|mansion|ashes), text.
   If none of the art kinds fit the book, add a new art kind in build.py
   (procedural PIL drawing, no copyrighted imagery).
3. Voice model (free, from GitHub):
   ```
   mkdir -p /home/claude/tts && cd /home/claude/tts
   curl -sSL -o voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
   curl -sSL -o kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
   pip install -q kokoro-onnx soundfile --break-system-packages
   ```
4. `python3 pipeline/build.py videos/<slug> preview` → look at out/prev*.jpg; fix layout.
   Then `python3 pipeline/build.py videos/<slug>` → videos/<slug>/final.mp4 (~5 min render).
   Check a couple of frames and the duration with ffprobe.
5. Thumbnail 1280x720 jpg (big 2-line title, one accent colour), see how the
   Gatsby one was made. Save as `<slug>.jpg` at repo root; copy video to `<slug>.mp4` at repo root.
   Do not commit `videos/<slug>/out/` or `final.mp4` (only script.json).
6. Commit + push to main. Public URL:
   `https://raw.githubusercontent.com/sontugn15/channel-media/main/<slug>.mp4`
7. Metricool (blogId 8436277): createScheduledPost, YouTube only, type video,
   public, category EDUCATION, madeForKids false, isAiGeneratedContent true,
   media = raw URL, videoThumbnailUrl = raw jpg URL. Time: next day 21:00 Asia/Saigon.
   Description: 2-sentence hook, chapter timestamps computed from the real scene
   durations, source line, AI-voice disclosure, 3 hashtags.
8. After Metricool confirms (it copies the media), delete the root `<slug>.mp4`
   from the repo to keep it small (keep the jpg). Commit + push.
9. Append one line to `log.md`: date | slug | title | thesis.
10. Every 4th run: check channel stats via Metricool analytics and add a short
    note to log.md on what is working (views, retention) to steer topic choice.
