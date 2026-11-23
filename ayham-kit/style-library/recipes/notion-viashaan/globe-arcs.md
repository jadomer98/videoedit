# Maps: Globe arcs

_Part 3: more styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/globe-arcs.gif`




A dark 3D data globe, the kind you see on fintech homepages and in travel explainers. Routes fly out of one city as clean orange arcs, each one lands with a ripple and a pin, and a big number steps up with every landing. It turns "we're everywhere" into one clean shot. Use it for global reach, shipping and travel, "where our customers are".

#### The look

- Palette: deep navy behind the globe (#0E1830) falling to near black (#05070C) at the edges, with a fine grain so the falloff never bands. The ocean is a darker navy sphere (#0A1426) with a thin, soft cool-blue rim on its edge, not a glow. Land is thousands of tiny round dots in cool off-white (#C9D6EE) at slightly different strengths, so the continents read as a fine dot matrix. The routes are one warm orange (#FF8A3D), brighter and paler at the tip while they draw. Pins are white with a small dark ring round them.
- Type: Inter Tight. The big number in SemiBold at about 200 px with fixed-width figures, "countries" next to it in Medium at a third of the size, sitting on the same baseline in a softer blue-grey. Above it, a small spaced-out mono caps label (JetBrains Mono) in muted blue. City labels in Inter Tight Medium, small, only on the origin and two destinations.
- Layout: the copy sits centred at the top. The globe is big and centred under it, filling most of the width. The origin sits upper left on the globe so the routes fan across the whole face: one to the far left, one over the top, the rest through the middle. The bottom fifth stays empty.
- Texture: everything is crisp and calm. The dots shrink into flat ellipses as the globe curves away and dim toward the edge, which is what sells the 3D.

#### How it moves

- Frame one is already the globe, turning, with the first route just leaving the origin.
- The globe turns about 40 degrees east on a long ease-out while the camera pushes in slightly. Both come to a soft stop just after four seconds. No wobble, no spin-ups.
- A new route launches every third of a second or so. Each one lifts off the surface along the shortest path (longer trips fly higher), speeds up, then slows as it lands.
- On each landing: a thin ring ripples out once, the white pin springs in with a small overshoot, and the number swaps to its next value. The old digit lifts out and softens, the new one rises in and settles. The last and longest route lands on the final number.
- Then everything holds, completely still, for the last second.

#### Never

- Neon glows, glowing halos round the globe, lens flares or particle trails. The orange route on dark navy is the only colour that shouts.
- A flat map pretending to be a globe, or a textured satellite Earth. The dot matrix is the look.
- Land every route at once or count straight to the final number. One beat per landing.
- Put routes where they end behind the globe, or crowd it with labels. Origin plus two cities is plenty.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a dark data globe. Draw the land as tens of thousands of tiny off-white dots placed only on land (use free world land outlines), on a dark navy ocean sphere with only a thin, soft blue rim line (no glow halo), over a deep navy background falling to near black (dithered, no banding). The globe turns about 40 degrees while the camera pushes in a little, both easing to a stop by 4 seconds. From [YOUR CITY], orange arcs fly out one after another to [YOUR DESTINATIONS] (only ones on the side facing the camera), higher for longer trips, each landing with one thin ring rippling out and a white pin. Above the globe, a small mono caps label "[YOUR LABEL]" and a big "[YOUR NUMBER] [YOUR UNIT]" that steps up on each landing and reaches the final number with the last arc. No fades, and the last second is completely still.
```
