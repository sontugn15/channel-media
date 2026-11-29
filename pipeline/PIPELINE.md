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
4. Use the ANIMATED renderer `pipeline/build2.py` (Tung found the static build.py visuals boring;
   build.py is legacy). Art kinds in build2: storm (rain + lightning, gothic tower), ice (aurora,
   snow, floes), water (moonlit lake, dust). Add a new kind per book where it helps (parallax layers:
   sky / far / near RGBA arrays W+PAD wide) so videos don't all look alike.
   `python3 pipeline/build2.py videos/<slug> preview` → look at out/prev*.jpg; fix layout.
   Then `python3 pipeline/build2.py videos/<slug>` (~10 min; run in background and poll).
   Then compress (must be < 95 MB for GitHub):
   `ffmpeg -i final.mp4 -c:v libx264 -crf 26 -preset veryfast -maxrate 2500k -bufsize 5000k -pix_fmt yuv420p -c:a copy final_small.mp4`
   Check a couple of frames and the duration with ffprobe. Chapter times = cumulative durations of out/aNN.wav.
5. Thumbnail 1280x720 jpg (big 2-line title, one accent colour), see how the
   Gatsby one was made. Save as `<slug>.jpg` at repo root; copy video to `<slug>.mp4` at repo root.
   Do not commit `videos/<slug>/out/` or `final.mp4` (only script.json).
6. Commit + push to main. Public URL:
   `https://raw.githubusercontent.com/sontugn15/channel-media/main/<slug>.mp4`
7. Metricool (blogId 8436277): createScheduledPost, YouTube only, type video,
   public, category EDUCATION, madeForKids false, isAiGeneratedContent true,
   media = raw URL. Add videoThumbnailUrl = raw jpg URL only once the channel is phone-verified
   (until then YouTube rejects custom thumbnails; check whether the last post's status warned about it). Time: next day 21:00 Asia/Saigon.
   Description: 2-sentence hook, chapter timestamps computed from the real scene
   durations, source line, AI-voice disclosure, 3 hashtags.
7b. TikTok (account @designzeos, connected in the same Metricool brand): cut 1-2 vertical clips
   of 60-90 s from the strongest scenes with
   `python3 pipeline/make_vertical.py videos/<slug>/final.mp4 <start_s> <end_s> "<hook line>" <slug>-clipN.mp4`
   (start/end on scene boundaries from the chapter times). Push to repo root, then createScheduledPost with
   providers [tiktok], tiktokData {privacyOption PUBLIC_TO_EVERYONE, title = hook, isAigc true},
   short caption + 4-5 hashtags incl. #booktok, pointing to the YouTube channel @wowfactory-l3v (https://youtube.com/@wowfactory-l3v). Post clip 1 the same
   evening as the YouTube video, clip 2 two days later. TikTok is a funnel to YouTube (Creator Rewards
   does not pay in Vietnam).
8. After Metricool confirms (it copies the media), delete the root `<slug>.mp4` and clip mp4s
   from the repo to keep it small (keep the jpg). Commit + push.
9. Append one line to `log.md`: date | slug | title | thesis.
10. Every 4th run: check channel stats via Metricool analytics and add a short
    note to log.md on what is working (views, retention) to steer topic choice.
