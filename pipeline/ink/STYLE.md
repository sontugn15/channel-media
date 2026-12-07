# Ink style — the channel's visual style (since 2026-12-02)

Tung approved this look on the Dyatlov Pass video (https://www.youtube.com/watch?v=rQ0MGLUesKc)
and asked for every new video to use it. Reference: `examples/dyatlov/` (scenes, opening, thumbnail).

## CURRENT STYLE (Tung, 2026-12-07): ink printed on cut paper
Tung asked for a papercraft look (reference: github.com/xikhar/papercraft). Its 3D three.js engine cannot render in this
cloud (no GPU), so the channel uses a 2D paper-cut version in Remotion that keeps the ink identity:
**every piece is a card of cut cardstock with ink printed on it.** Reference shot: `examples/paper/PaperTest.tsx`
(the Mary Celeste at night). Kit: `src/paper.tsx` (`PaperDefs` is already in Video.tsx).
- **Cards, not drawings.** Build every thing from `Card` (a silhouette path + a flat paper fill + ink `print` clipped
  inside: hatching `url(#pHatch)` / `url(#pHatchFine)`, lines, windows, text). Each card gets the soft offset shadow,
  the pale lip on its lit (upper-left) edges and the dark cut edge automatically. Layer cards back to front, 3–6 depth
  layers per scene; volume comes from stacking (hills, waves, crowds = 3–5 strips stepped in value: `stripPath`,
  clouds and bushes = `blobPath`).
- **Palette `PC`** (warm cardstock): cream/card/stone for light pieces, dusk/umber/night/deep for the darks, ink
  for printing, ONE red (`PC.red`) for the scene's key detail, amber only for light sources (lamp glow `url(#lampGlow)`).
  No blue/teal/purple, no neon, no flat modern gradients; shadows are warm dark brown, never grey or black.
- **Motion = paper motion.** Pieces stand up on hinges (`<Hinge base={y} k={pop(f, startFrame)}>`): fast rise,
  ~10 % overshoot, settled within ~1 s, staggered 4–8 frames between pieces. Waves/strips bob a few px, sails and
  trees sway 1–2 deg about their base, camera pushes slowly (5–8 % per scene). Nothing scales up from nothing, nothing fades in
  except tissue fog (pale strips at ~0.13 opacity drifting sideways) and text.
- **Figures** are cut-paper silhouettes (Gorey-thin, era costume) built from 2–4 cards; still no real likenesses.
- **Text** (dates, labels, quotes) is printed on its own cream card that pops up; keep it in the sharp band
  (y between ~330 and ~800 px) or top-left/top-right corners are blurred by the lens.
- **Performance:** never use blur/turbulence filters on cards (the kit's shadow is three offset copies; 0.2 s/frame).
- **Lens (post):** after the render and the flicker check, run `tools/tiltshift.sh out/video_silent.mp4 out/video_ts.mp4`
  and mux from `video_ts.mp4`. It blurs the top of the frame like a macro photo of a paper model, keeps captions and
  the chapter label sharp.
- Thumbnail: the same paper cards, big Cardo words printed on a cream card, one word red.
- Everything below about rendering (`--concurrency=1`, spikes.py), captions, quotes and the art-direction ratios still
  applies; read "ink" below as "ink printed on paper cards".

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

## Art direction rules (Tung, 2026-12-04, from Fini Yang's 4 rules for AI-made games)
Give the scene code numbers and materials, never "make it nicer".
- **Colour ratio per frame:** ~60 % base (aged paper #e9e4d8 or deep greys #141414–#3a3835), ~30 % material greys
  (hatching, wood, stone, water, fog), ≤ 10 % accent = RED + warm lamp light together.
  Name real materials in comments and shapes (tarred hull, weathered oak, wet planks, slate, wool, canvas).
- **Banned:** blue/purple/teal tints (also bluish greys), neon or glowing colours, flat modern gradients
  as a main fill (gradients only for sky and light falloff), pure white areas larger than a caption, more than one red detail per scene.
- **One sheet per video:** draw each video's figures, props and vehicles once as shared components (same stroke width,
  same light direction: light from upper left, hard shadows down-right via `#ps`/`#psl`) and reuse them in every scene.
  For a new era, first build a small model sheet of its figures (front/side silhouettes) before writing scenes.
- **Grounding (mandatory):** every object standing on ground, deck, floor or water gets a contact shadow
  (`ContactShadow` in kit.tsx: a flat dark ellipse under the base, no blur). Nothing may look like it floats.
- **Water has depth:** darker and denser hatching toward deep/far water, lighter near shore or near the viewer's shallows,
  a darker band under hulls, bridges and piers. Never a single flat water fill.
- **Warm vs cold light:** backgrounds stay cold and grey (night, fog, rain, overcast). Warm amber is reserved for
  light sources (lamp, lantern, fire, window) and should sit on or point to the key detail of the scene,
  next to the one red accent.
- Check these four points on the stills montage before rendering (shadows, water, light, palette).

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
