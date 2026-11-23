---
name: globe
description: Turns "from one place to many" into a 6 second dotted 3D globe where glowing arcs fly out to real cities. Use for flights, shipping, readers, customers and travel.
---

# globe: 3D globe, the arcs draw themselves

Makes a 6 second looping vertical animation from one line, like "Every flight leaving London right now". If the request is vague, pick the most visual version of it and go; don't ask questions first.

## The look

- three.js on a dark navy background. A **dotted globe:** land drawn as a grid of small light dots, the ocean dark,
  a soft blue atmosphere glow around the rim. Get land shapes from a public world TopoJSON (world-atlas land-110m) if
  the environment can fetch it; otherwise embed a coarse land mask so the continents still read.
- Orange arcs with a bright head and a fading tail, small white city labels, a small mono label top-left saying what
  it shows, with a ticking clock or counter.

## The story (6 s)

- **0.0 to 1.2:** the globe starts turned to the origin city, with a pulsing orange point on it. Arcs launch one after
  another in a fast cascade to 20 or more real destinations. Each arc is a great-circle path lifted above the surface,
  higher for longer routes, with a small ring pulse when it lands.
- **The payoff (1.0 to 1.9):** the camera has pulled back or turned so the whole web of arcs is visible, dense and
  glowing.
- **1.9 to 6.0:** the globe keeps slowly turning, new arcs keep firing, older ones fade.

## Rules for every animation

- **Format:** a 9:16 stage, 1080 x 1920, scaled to fit the window with no cropping. 6 seconds, then it loops.
- **Structure:** one readable establishing shot until about 1.2 s, then one hard cut to a single close-up payoff
  (1.2 to 1.9 s) that someone gets in one look, then calm motion until 6 s. No camera rushes, no abstract macro shots.
- **It has to make physical sense.** Nothing teleports, nothing appears from nowhere, nothing floats unless it's meant
  to. Things land on something that's already there. Balls follow gravity.
- **Something moves in every frame.** After the payoff it keeps living gently: no freeze, no fade to black.
- **Readable small:** big shapes, high contrast, few words. It should still read as a thumbnail.
- **Every frame is a pure function of time.** Drive everything from one clock `t` in seconds. Use a seeded random
  number generator, never `Math.random()`, and no CSS transitions or animations. Expose `window.DURATION = 6` and
  `window.seek(t)` (draws frame t) so the file can be rendered frame by frame to an MP4 later.
- **No real brand names or logos.** Facts and numbers must be real; if a number is approximate, say so on screen.

## Check before you answer

Picture the frames at 0.5 s, 1.5 s and 3.5 s. They must look clearly different: at 0.5 s the payoff is not visible
yet (the camera, framing or scene is still on the establishing shot); at 1.5 s the hard cut has happened and the payoff
fills the frame; at 3.5 s it's still moving. The camera and every animated thing must be driven by `seek(t)`, so a
paused page at any t shows that moment. If two of those frames would look the same, fix the timeline first.

## Output

- One self-contained HTML file, shown as an artifact so it plays right in the chat. A small Restart button in a corner
  is fine; no other UI.
- Load libraries only from `https://cdnjs.cloudflare.com` (three.js: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`).
  Use system fonts (`Inter, system-ui, sans-serif`; mono `ui-monospace, Menlo, monospace`).
- After the file, one short line: what to say to change it (slower, bigger, a new color, a different payoff).

## Reference

`reference/example.html` is a finished example of this style, made for our local frame-by-frame renderer. It loads
three.js and fonts from local paths, so swap those for the CDN and system fonts. Read it for the look, the timing and
the craft level. Don't reuse its subject unless the person asks for it.
