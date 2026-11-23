# CRT effect / retro-futurism: Retro CRT Glow

_Part 1 styles_ · from @viashaan's Notion

Preview: `previews/retro-crt.gif`




An old tube TV switches on and shows a title in warm, glowing phosphor. Suits announcements, "coming up next", premieres, throwbacks and anything that should feel like a broadcast.

#### The look

- Palette: tube black #07090F with a faint blue-grey glass lift #0B0E16 in the middle, phosphor core near-white #FCFBF8, bloom a soft rose-coral #FF9A90, one small accent red #F05A4A.
- Type: a wide, bold retro-futurist face in capitals (Syncopate Bold), tracked out about 6%, stacked on two lines and filling about 80% of the frame width. One line of system text in a small technical mono (Share Tech Mono), spaced capitals, at about 80% brightness.
- Layout: title centred, sitting just above the middle of the frame. The system line sits under it, anchored on the left so typing never shifts it, with a small red dot in front. Nothing in the corners.
- Texture: a white-hot core inside a three-layer warm bloom (tight, medium and a wide haze). Fine horizontal scanlines follow the curve of the glass. Slight barrel curvature, a vignette that darkens into the rounded tube edge, a faint diagonal sheen on the glass, a hint of red and blue fringe toward the sides, and light snow. Render big glows with dither so they never band.

#### How it moves

- Frame one is already a lit horizontal line across a dark tube. It swells for a few frames, then splits into two bright edges that race apart, and the picture unfolds between them. The picture starts squashed, overshoots about 10% taller and settles, all in about 12 frames.
- The tube comes up hot: extra brightness, bloom, fringe and sync wobble on the open, all fading over about half a second.
- The system text types in at about one character every 1.5 frames behind a solid block cursor. The red dot lights with a small pop when the line is done. After that the cursor blinks, with a short phosphor fade on each off.
- In the hold, a soft hum bar rolls slowly down the screen and the brightness flickers by about 1%. Hold for at least 2 seconds.
- The exit is faster than the entry: the picture collapses into the bright line in about 9 frames, the edges converging. The line then narrows back to its opening state, so the piece loops.

#### Never

- Saturated neon tubes or a coloured outline glow. The core stays near white and the colour lives in the haze.
- A box or border. The tube edge should only ever read as vignette.
- Fading the title in. It arrives with the picture opening.
- Heavy glitching, RGB split or jitter on settled text. Once the picture is on, it's stable.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion that looks like an old CRT television switching on. Use a dark blue-black tube with slight barrel curvature, a vignette into the rounded edges, fine scanlines that follow the curve, light snow, a faint glass sheen. Frame one is a bright horizontal line across the middle. It splits into two edges that race apart, and the picture unfolds between them, overshooting slightly, then settling. The picture is "[YOUR WORDS]" in a wide, bold retro-futurist capital face on two lines, with a white-hot core and a warm rose-coral phosphor bloom in three layers. Dither the bloom so it never bands. Underneath, one short line of system text types in behind a block cursor. Hold 2 seconds under a slow rolling hum bar, then collapse back to the line so it loops. No neon, no borders, keep the bottom fifth empty.
```
