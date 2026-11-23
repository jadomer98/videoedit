# TASTE — Ayham's default look (from C0402 «night lab»)

1. Concept: explain the spoken story with literal line-art diagrams over/next to the talking head (YouTube 16:9). Pipeline C (footage edit) + A (code-drawn).
2. Feel: calm, scientific, investigative; dark "night lab". Not: neon/glitch, cartoon, tabloid (except the deliberate clickbait card).
3. Palette: bg #0A0F1F → #121A35 radial, ink #E8ECF8, dim #8A93B5, virus #4FE3C1, tumor #FF6B5A, gold #FFD27A, ok #7CE38B, warn #FFB547.
4. Type: Alexandria 600–800 (Arabic, headlines and captions), JetBrains Mono 500–700 (numbers, Latin labels). Arabic whole-word only, RTL, no tracking.
5. Layouts: full 1920x1080 · split = panel 960x1080 left + speaker crop 880x990 → right half · card 720x500 at (64,96) r30 · captions y≈985, centre x 960 (1440 in split).
6. Motion: pops = outBack .35 s from .85 scale +rise; line draw-ons; counters roll; stamps slam 1.6→1 outExpo .25 s. New event every ~1 s.
7. Sound: NO sound effects unless he asks for specific ones (2026-11-13). No music. Master: +5 dB → limiter −1.5 dBFS ≈ −14 LUFS.
8. Code: motion/src (lib/lab.js kit, scenes/part1.js, part2.js, timeline.js, captions.js, sfx.js). Times anchored to spoken word indices.
9. Feedback rules: (none yet)

## Never (it makes motion look AI-made), from @viashaan's style cards, 2026-11-21
No neon glow unless the style is built on glow · no particle bursts or sparkles · no crossfades (things change shape or cut) · no bouncy easing everywhere (one bounce moment at most) · no camera shake, no lens flares · no glowing grid floors · no text in the frame corners · nothing that looks like a template.
