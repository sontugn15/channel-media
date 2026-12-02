# Ink style — the channel's visual style (since 2026-12-02)

Tung approved this look on the Dyatlov Pass video (https://www.youtube.com/watch?v=rQ0MGLUesKc)
and asked for every new video to use it. Reference: `examples/dyatlov/` (scenes, opening, thumbnail).

## Look
- Black-and-white "ink etching" on aged paper: greys from #141414 to #efe9dc, no blues, no saturated colour.
- ONE accent colour, red `RED` (#c8321e), only for the single most important detail of a scene
  (the clue, the date that matters, a stamp, a highlighted quote word). Never decorative.
- Warm lamp light (`amberGlow`, #f1dfb4) is allowed for light sources inside a scene (window, candle, lantern, fire).
- Hatching for shade (`hatch`, `hatchFine`, `hatchLight` patterns), thick ink outlines (3–7 px),
  hard paper-cut shadows (`filter="url(#ps)"` / `#psl`, no blur).
- Figures: tall, thin, Edward-Gorey-like silhouettes (`Hiker` in kit.tsx; restyle clothes per era/book:
  top hats, crinolines, coats). Never draw a real person's likeness or any copyrighted character.
- Atmosphere in almost every outdoor scene: `Fog`, wind-blown `Snow` (or rain: reuse Snow with high speed, low wind),
  `DeadTree` foreground with sway, film grain + vignette (added globally by Video.tsx).
- Documents/clues as paper cards (`Card`) on a dark desk: letters, telegrams, book pages with the quote,
  stamps in red. Typewriter = Courier, headings = Cardo (serif), labels = DM Sans caps with letter-spacing.

## Motion
- The camera always moves slowly (`Cam` zoom/pan, eased); push in on the key detail, pull out at the end of a beat.
- Parallax: far layers move less than near layers. Foreground elements sway in the wind.
- Reveal labels and objects with short fades (5–10 frames). No strobing: any flicker (fire, lamp) must be gentle
  (amplitude ≤ 25 %, slow sine), never on/off.
- Scenes fade through black (handled in Video.tsx).

## Rules for each new video
- Write a NEW `src/scenes.tsx` for the video (one exported component per scene, `({f, D})`), using `kit.tsx`
  and `ink.tsx`. Set `comp` in script.json for every scene to the component name. Reuse helpers, not whole scenes:
  every video needs its own settings (rooms, streets, ships, moors…) so the channel doesn't look mass-produced.
- Keep text away from the bottom 260 px (captions live there) and the top-left 120 px (chapter label).
- Write `src/Thumb.tsx` (1920×1080, scaled to 1280×720 jpg): one striking ink scene, 2–3 big Cardo words,
  one of them red, plus a small caps tag.

## Rendering (important)
- ALWAYS render with `--concurrency=1`. Parallel tabs in this cloud machine corrupt random frames
  (missing layers, 3×3 tiled frames) → the video flickers. This happened on 2026-12-02.
- After rendering run `python3 tools/spikes.py out/video_silent.mp4`. Single-frame spikes should only be
  pure-black frames at scene cuts (YAVG ≈ 16). Anything else = re-render that range.
- Speed ≈ 0.2–0.6 s per frame → a 5–6 min video takes 30–60 min. Run in background and poll.
- Avoid feTurbulence/feDisplacementMap and blur filters on big shapes except in short scenes; they are slow.
