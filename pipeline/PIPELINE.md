# Video pipeline — The Margin Notes (English): strange true history, mysteries & classics

Owner: Tung. Runs unattended twice a week (Mon/Thu). Goal: one original, well-researched
video per run, published on YouTube via Metricool, plus TikTok clips.

## Content mix (Tung's decision 2026-12-03, based on first-week data)
Early numbers: Dyatlov Pass mystery clip 215 TikTok views vs literature clips 1–105. vidIQ outliers
(Dec 2026) show the same pattern for small history channels: ONE concrete strange object/event +
a "why?" in the title + a payoff with evidence ("solved", "finally", "scans revealed").
- About 2 of every 3 videos: **strange true history / unsolved-or-solved mysteries** with an
  evidence-based answer (Dyatlov, Darwin's nose style).
- About 1 of 3: **a public-domain classic, told as a mystery** (a hidden clue in the book,
  a question the book answers). Prefer eerie classics: Edgar Allan Poe, M.R. James, Ambrose Bierce,
  Le Fanu, W.W. Jacobs, Lovecraft (only works first published before 1929).
- **Tone (Tung's decision 2026-12-06): "eerie, then explained".** Lean into the creepy atmosphere the ink/Gorey
  style already has (fog, empty rooms, lights at night, silence), then answer it with evidence. The payoff is the
  explanation, never the scare. Never: gore or detailed descriptions of death or injury, jump-scare
  shock, invented "true stories", copyrighted creepypasta, AI-read horror story compilations,
  or content made to distress viewers for views (YouTube demonetizes "off-putting" and template content).
  Eerie architecture with a structural answer also fits (a "haunted" house explained by its
  construction, why a building groans or seems to move).
- Topic backlog (pick from here unless something better comes up; remove when done):
  Roman dodecahedron (trending; glove-knitting theory) ·   Franklin expedition 1845 (wrecks found 2014/2016, lead) · Strasbourg dancing plague 1518 ·
  Flannan Isles lighthouse 1900 · Princes in the Tower (1674 bones) · Kaspar Hauser 1828 (DNA).
  Chinese stories (Tung 2026-12-07: colourful, suit papercraft): prefer these for the next videos.
  Eerie additions: Poe's "The Tell-Tale Heart" or "The Fall of the House of Usher" (what the house really is) ·
  M.R. James "Oh, Whistle, and I'll Come to You, My Lad" · the Winchester Mystery House (built nonstop, why) ·
  the Bell Witch legend vs the records · the Hinterkaifeck farm is OUT (unsolved murders, too graphic).
- Stay with events before ~1950 whose people are long dead; no recent crimes, no victims' families.
- Titles (Tung, 2026-12-08): the paradox question with a concrete number — "Why Did 10 People Abandon a Ship That
  Wasn't Sinking?" (499 Shorts views, the most TikTok likes) — is a strong card, but **use it only now and then, not
  on every video** (Tung: "lâu lâu thôi"). About 1 long video in 3, and only when the topic really has a number and a
  contradiction. Check the last titles in log.md: never two in a row in this pattern. Other videos rotate formats:
  a plain thesis ("Darwin Was Almost Rejected Because of His Nose"), "The [object] that [did something]", "What
  [source] Really Says About [X]", a "How…" question. Shorts/TikTok hooks follow the same mix (one clip of a video may
  use the paradox question, the other a plain strange detail).
  For any title: a concrete detail in the first 6 words; plain words (no "shocking", "insane", no ALL CAPS); max ~60
  characters before the " | Topic" part; true, and answered by the video. Write 5 candidates, score them with vidIQ
  score_title, keep the best. Each clip's first spoken sentence must already be the detail its title promises.

## Posting calendar (Tung, 2026-12-07) — overrides the times written in steps 7, 7b and 7c
Two long videos a week, in two fixed slots: **Monday 21:00** and **Thursday 21:00** (Asia/Saigon).
- **Papercraft videos come first.** They are made on Tung's PC (may12, `pipeline/PAPERCRAFT.md`), often days ahead,
  and booked straight into a free slot (e.g. Roanoke Mon 12-07, First Emperor Thu 12-10).
- **Thursday row = the cloud ink run (Thursday 14:13) only fills a gap.** First call getScheduledPosts for the next
  5 days. If today's Thursday 21:00 slot is free, make the ink video for it; else if next Monday 21:00 is free, make it
  for that slot; if both already hold a long video, make NO video, log "skipped: slots full" and tell Tung in one line.
- Each long video's satellites, relative to its publish day D: TikTok clip 1 D 21:30, YouTube Short 1 D+1 19:00,
  TikTok clip 2 D+2 19:30, YouTube Short 2 D+3 19:00. Threads: one post per clip, 15 min after it.
- Never two long videos on the same day; keep at least 30 min between any two posts (move a satellite by a day if
  it would collide with another video's).

## Publishing service (2026-12-08): Buffer while Metricool is over its limit
Metricool's free plan (20 published posts per calendar month) ran out on 12-08 and resets on 1 January 2027.
Until then publish YouTube (long + Shorts) and TikTok through the **Buffer** connector (organization "My organization"
6b18070ae1a6ee164fb1af7a; channels: YouTube "The Marginnote" 6b1808cb5ead0a865d5939a7, TikTok themarginnotes0
6b1808fc5ead0a865d593b93). create_post with schedulingType automatic, mode customScheduled + dueAt (+07:00),
the media as a public video URL; YouTube metadata {type: regularVideo for the long video / short, title, categoryId
"27", privacy public, madeForKids false, isAiGenerated true}; TikTok metadata {title, isAiGenerated true}.
Buffer's free plan holds at most **10 scheduled posts** at a time: check list_posts (status scheduled) first and
schedule only what fits; never more than ~5 days ahead. Buffer cannot set a custom YouTube thumbnail: after the long
video is live, set it with vidIQ (vidiq_update_video_thumbnail, raw GitHub jpg URL). Threads is not in Buffer yet.

## Vietnamese subtitles on every video (Tung, 2026-12-12) — applies to all steps below
Every new video carries burned-in **Vietnamese subtitles**, on TikTok AND YouTube (long video and Shorts). The spoken
content and English captions stay as they are; the Vietnamese line is added. Translate each caption of
`videos/<slug>/timeline.json` (keep names, dates and numbers exact; metres/km as in the narration).
- Vertical clips/parts (TikTok + Shorts): libass line under the "Full video on YouTube" line — DejaVu Sans 44 bold, white,
  black outline 3, top-aligned at y = TOP + CH + 104 (≈1428 with crop 1600). Ready-made: `pipeline/make_parts.py`
  (parts) and `videos/flannan-isles-coat/hook-clip2-vi.ass` (single clip).
- Long 16:9 videos: burn a second, Vietnamese caption line just under the English one (same timings, ~70 % of the
  English size); check stills that it covers no on-screen labels. Buffer cannot upload a YouTube caption track,
  so burning in is the route for now.
- Check each file before uploading: one still per minute, Vietnamese diacritics render (no boxes), loudness as in 7b.

## TikTok every day (Tung, 2026-12-16)
One TikTok post EVERY day at 19:30 Asia/Saigon (30 min after the daily YouTube Short). Each new long video gives
2 parts (below) on D and D+1. The other days are filled from the back catalogue: older long videos not yet cut into
parts (order: Flannan Isles, First Emperor, Roanoke, Mary Celeste, Darwin face-reading, then the classics), each cut into
2 parts with Vietnamese subtitles (`pipeline/make_parts.py`; for Buffer's 100 MB limit use crf 26 and maxrate 1700k).
Every run that publishes checks Buffer's TikTok queue for the next 7 days and fills any empty day. Buffer free plan
holds at most 10 scheduled posts in total (YouTube + TikTok): never queue more than that.

## TikTok parts: 2 parts, each complete (Tung, 2026-12-14)
The 3-part Dyatlov test felt short and cut off (part 2 was 58 s, part 3 held back the answer). From now on a long video
goes to TikTok as **exactly 2 parts**, each **at least 2 minutes**, split near the middle at the END of a section
(a full stop after a complete beat, found with `pipeline/speech_onset.py`), never mid-thought. **Part 2 runs to the end
of the video and includes the answer**; nothing is held back for YouTube. Same VI subtitles, PART n/2 label, end card on
part 1 only. Single 30-45 s hook clips stay for YouTube Shorts.

## Making TikTok parts easy to find (Tung, 2026-12-13)
Every multi-part series gets a unique series hashtag `#Marginnote<Topic>` (e.g. #MarginnoteDyatlov) as the FIRST hashtag of
every part, and the caption says "Part n of N. Parts x and y are on my profile (playlist: <Topic>)." The on-video
"PART n / N" label and end card naming the next part stay. Tung by hand in the TikTok app: add all parts to a profile
playlist named <Topic> (if his account has playlists), pin Part 1 to the profile, and pin a comment on each part pointing
to the next. On YouTube: a playlist per topic with the long video and its Shorts, and "Related video" on every Short.

## A YouTube Short every day (Tung, 2026-12-13)
Long videos get almost no views on a new channel; Shorts get 280-850 each. So each long video now yields **4-5 Shorts**
(not 2), posted one per day at 19:00 Asia/Saigon on days with no other Short, filling the week. Each Short tells ONE
self-contained strange detail, 25-50 s, cut with `pipeline/hook_clip.py` (speech from frame 0, push-in) on a sentence start
found with `pipeline/speech_onset.py`, plus Vietnamese subtitles (see above; example script `pipeline/extra_shorts.py`).
Titles: the hook line + " #shorts"; description says "Full story: <long title>" and "Vietnamese subtitles included".
Tung links each Short to its long video ("Related video") in Studio by hand; Buffer cannot.

## TikTok: parts instead of the full long video (Tung, 2026-12-12; replaced 2026-12-14)
Never upload a whole long video to TikTok. Split it as in 'TikTok parts: 2 parts, each complete' above (2 parts,
each >= 2 min, part 2 ends with the answer). Spec: `videos/<slug>/tiktok-parts.json` (start/end in source seconds,
hook, end card EN/VI, Vietnamese lines), then
`python3 pipeline/make_parts.py <video.mp4> videos/<slug>/tiktok-parts.json <fontdir with Gelasio.ttf + OpenSans.ttf> <outdir>`.
Post the 2 parts on consecutive days at 19:30.

## Rules that keep the channel monetizable (YouTube "inauthentic content")
- Every video needs ONE original thesis (a claim a viewer could disagree with),
  not a summary. Bad: "The Mary Celeste mystery". Good: "The Mary Celeste crew fled a danger that never came".
- Vary structure between videos (scene count 25-40, different openings). Never reuse a previous script's sentences.
- Quotes: only from texts first published before 1929 (public domain). Quote them exactly;
  check each quote against a full-text source with WebFetch (gutenberg.org blocks this cloud; use
  other full-text copies, e.g. university or monadnock/darwin-online pages). Max ~6 quotes per video.
- Facts and modern research: check each against a primary or reputable source (paper abstract,
  university/journal press release) and list sources in the description.
- No finance, health, legal or political advice. No real-person likenesses (silhouettes only).
- Narration ~1600-2200 words (10-14 min). Calm, clear, no clickbait lies. (Tung 2026-12-14: 4-5 min videos felt
  short and cut off, the viewer left unsatisfied.) The story needs room, not padding. Every video has these beats:
  1. Cold open (30-45 s): the strangest moment, then the thesis.
  2. The people and the place: who they were, what they wanted, so the viewer cares (1.5-2 min).
  3. The night itself, step by step, with times and small concrete details (2-3 min).
  4. The discovery and each eerie clue, one at a time, each given space (2-3 min).
  5. The popular explanations, each taken seriously, then tested against the evidence (2-3 min).
  6. The answer, built step by step from the clues (2 min).
  7. What still doesn't fit: honest doubts (45-60 s).
  8. A real ending (45-60 s): back to the opening image, what it means for the people, one quiet last line.
     Never stop right after the answer.
  At 8+ minutes YouTube also allows mid-roll ads.
- Always declare AI narration in the description and set isAiGeneratedContent=true.

## Steps
1. Read `log.md`. Pick a new topic not already covered, following the content mix above (rotate eras and places).
   Optionally use vidIQ keyword research (free calls only, credits are scarce).
2. Write `videos/<slug>/script.json` with the same shape as `pipeline/ink/examples/dyatlov/script.json`:
   title, voice (Kokoro voice id, e.g. bm_george / bf_emma / am_michael — vary it), speed, and
   scenes[] with id, comp (component name in scenes.tsx), optional chapter, text (narration for that scene).
   25-40 scenes (about one every 20-30 s). The narration is what the viewer hears; visuals are built in step 4.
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
   media = raw URL. ALWAYS add videoThumbnailUrl = raw jpg URL (channel phone-verified by Tung on 2026-12-05).
   If Metricool rejects it (VIDEO_THUMBNAIL_NOT_APPLICABLE), schedule without it and tell Tung. Time: next day 21:00 Asia/Saigon.
   Description: 2-sentence hook, chapter timestamps computed from the real scene
   durations, source line, AI-voice disclosure, 3 hashtags.
7b. TikTok (account @themarginnotes0 "The Margin Notes"; Metricool brand label is "designzeos"): cut 2 vertical clips
   of **20-45 s** (shorter keeps more viewers to the end), each telling ONE strange detail, with
   `python3 pipeline/make_vertical.py videos/<slug>/final.mp4 <start_s> <end_s> "<hook line>" <slug>-clipN.mp4 1600`
   (crop width 1600 keeps the burned-in subtitles). Before uploading, check each clip has sound:
   `ffmpeg -i clip.mp4 -af ebur128 -vn -f null - 2>&1 | grep -A1 Integrated` must show about -15 to -18 LUFS, not -24 or lower. Start/end on scene or sentence boundaries; the first
   spoken sentence must already be the hook (never start on "But..." / "Then..."). Hook line = concrete
   detail + why/how. Push to repo root, then createScheduledPost with providers [tiktok],
   tiktokData {privacyOption PUBLIC_TO_EVERYONE, title = hook, isAigc true}, short caption + 4-5 hashtags,
   pointing to the YouTube channel by handle only ("Full video on YouTube: @themarginnotes0").
   NEVER put a URL in a TikTok caption (the only clip with a link got 1 view).
   Post clip 1 the same evening as the YouTube video, clip 2 two days later.
   TikTok is a funnel to YouTube (Creator Rewards does not pay in Vietnam).
7c. YouTube Shorts (Tung's decision 2026-12-05): post the SAME two vertical clips as Shorts on the YouTube channel.
   createScheduledPost with providers [youtube], media = the clip's raw URL, youtubeData {title = hook line + " #shorts",
   type "short", privacy "public", category EDUCATION, madeForKids false, isAiGeneratedContent true, tags as the long video}.
   Description: 1–2 sentences + "Full story: " + the long video's title + AI-voice disclosure + 3 hashtags (no URL needed;
   once the long video is live YouTube lets Tung link it as the Short's related video in Studio).
   Times: Short 1 the day after the long video at 19:00 Asia/Saigon, Short 2 three days after at 19:00
   (not at the same minute as a TikTok post). Shorts must be ≤ 3 min and 9:16 — make_vertical.py output already is.
8. After Metricool confirms (it copies the media), delete the root `<slug>.mp4` and clip mp4s
   from the repo to keep it small (keep the jpg). Commit + push.
9. Append one line to `log.md`: date | slug | title | thesis.
10. Every 4th run: check channel stats via Metricool analytics and add a short
    note to log.md on what is working (views, retention) to steer topic choice.
