# Glowing 2D motion: Glow Orb

_Part 1 styles_ · from @viashaan's Notion

Preview: `previews/glow-orb.gif`




A calm, minimal 2D look: one breathing light, a few drifting outline circles and one short line of type. Suits mindset, wellness, intros and any quiet one-line statement.

#### The look

- Palette: near-black ground #070304, deep rose halo #531829 falling off to #13050B, orb pink #F696DE into white #FBF6F8, lines and type #F6EFF2.
- Type: one geometric sans (Outfit, Medium 500), sentence case with a full stop, about 6% of frame height, tracking slightly tight (around -0.03em). One line only.
- Layout: the orb sits a little above centre with the line of type under it, both centred. Six or seven thin outline circles scattered toward the edges at different sizes, some cut by the frame. The bottom fifth stays empty.
- Texture: none, apart from a very fine moving grain inside the glow so the soft falloff never bands.

#### How it moves

- Frame one already shows a small lit orb. It winds back a touch, then takes one deep breath on a spring that overshoots about 10% and settles. After that it breathes slowly (2-3% over three seconds), with the light lagging the body slightly.
- The circles drift with parallax: a slow push toward the orb, nearer circles bigger, brighter and faster, far ones thin and dim. The push bleeds off its speed over a long tail.
- The type rises letter by letter out of an invisible mask, about 2.5 frames apart, each letter overshooting a little while the letter spacing tightens into place. Settled by about 2.5 seconds, then it holds.
- One second beat inside the hold: the orb exhales and its rim lifts off as a single thin ring that springs out to about twice its size and stays there as an orbit.

#### Never

- Fade anything in or out. Things rise, spring, drift or detach.
- Flood the frame with pink. The corners stay near-black; the glow belongs to the orb.
- Particles, sparkles, lens flares or a second accent colour.
- More than one line of type, or a heavy or rounded font.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion: calm, minimal 2D. Near-black warm ground. One glowing orb above centre: pink fading to white, a thin bright rim, a deep rose halo that dies out before the corners. Render the glow with dither so it never bands. Six or seven thin white outline circles at different depths drift with parallax as the view pushes gently toward the orb. Under the orb, one line in a clean geometric sans: "[YOUR LINE]". Motion: the orb takes one deep breath on a spring with about 10% overshoot, then breathes slowly. The text rises letter by letter out of a mask while its spacing tightens. Near the end the orb exhales and its rim lifts off as one ring that settles into an orbit. No fades, no particles, keep the bottom fifth empty.
```
