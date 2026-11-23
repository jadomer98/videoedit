# Risograph: Risograph

_Part 1 styles_ · from @viashaan's Notion

Preview: `previews/risograph.gif`




A two-ink print poster that builds itself in stop motion. Suits event promos, zines, music, playful brand moments and anything that should feel hand-made rather than digital.

#### The look

- Palette: cool off-white paper #EDEFEE, fluorescent pink #FF48B0, medium blue #3255A4. Where the inks overlap you get a deep violet, about #32186F. That comes from multiplying the two inks, so you never pick it yourself.
- Type: a heavy grotesque in capitals (Bricolage Grotesque ExtraBold), tracked about 5% and set big enough to span the poster. One short word is knocked out of a shape so the paper shows through.
- Layout: a portrait poster. The hero word runs across the top and two overlapping circles sit in the middle. The second word sits on a band of diagonal stripes, with a row of dots under it that grows left to right like a halftone ramp. Wide paper margins, and the bottom fifth stays empty.
- Texture: each ink is its own plate.
    - Ink: mottled density with paper-white specks and slightly ragged edges.
    - Tones: halftone dots on about a 12px cell, each ink on its own screen angle.
    - Registration: the plates sit a few pixels apart, so anything printed in both inks gets a pink fringe on one side and a blue fringe on the other.
    - Paper: faint cloud and fibre, plus a few stray ink specks.

#### How it moves

- Everything animates on twos, so each drawing holds for 2 frames. Every new drawing is a fresh print: the grain re-rolls and the registration shifts by a pixel or two.
- Shapes either stamp or slide:
    - A stamp lands big (110-116%) with a few degrees of tilt, undershoots about 9% and settles over 4-5 steps.
    - A slide comes in from off-frame on a spring with an 8-12% overshoot.
- Build the poster one element at a time, 4-6 frames apart, in reading order. Frame one already shows ink on paper.
- The second beat is a registration slip. Both plates kick 20-30px apart and spring back past register, so the two-ink word splits into a pink copy and a blue copy, then snaps back together.
- Hold the finished poster for at least a second on each side of the slip. A slow crawl in the stripes keeps it alive.

#### Never

- Warm cream or bone paper, or more than two inks plus their overlap.
- Smooth 30fps motion or motion blur. It's a stack of prints.
- Clean vector edges or flat digital colour with no grain.
- Any gradient that isn't made of halftone dots.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion that looks like a two-colour risograph poster printing itself. Use cool off-white paper and two inks, fluorescent pink and medium blue, that multiply into deep violet where they overlap. Draw each ink as its own plate. Print each plate with mottled grain, paper-white specks, ragged edges, halftone dots for any tone (a different screen angle per ink) and a few pixels of misregistration between the plates. Animate on twos, re-rolling the grain on every drawing. Build the poster from "[YOUR WORDS]" in a heavy grotesque, plus two overlapping circles, a diagonal stripe band and a dot ramp. Each element either stamps in big with a slight tilt and settles, or slides in with a small overshoot. Halfway through, slip the plates apart and spring them back. No smooth motion, no blur, keep the bottom fifth empty.
```
