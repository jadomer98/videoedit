---
name: scale
description: Turns "how big is X, really?" into a 6 second true-to-scale 3D size comparison where the camera pulls back to reveal the giant. Use for size and distance questions.
---

# scale: True to scale, the camera pulls back

Makes a 6 second looping vertical animation from one line, like "How big is the Sun, really?". If the request is vague, pick the most visual version of it and go; don't ask questions first.

## The look

- three.js. A setting that fits the subject: deep space with faint stars for planets, a soft neutral studio floor for
  animals, buildings or objects.
- **True relative sizes.** Work them out from real numbers first (for example the Moon is 0.27 Earths across, Jupiter
  11.2, the Sun 109) and keep every object to scale. Procedural surfaces from seeded noise, no image downloads.
- Small clean labels with thin leader lines, and one big caption with the comparison number.

## The story (6 s)

- **0.0 to 1.2, one shot:** the familiar small thing, big and instantly recognisable, labelled. The camera pulls back
  slowly and steadily and a bigger thing comes into frame beside it, dwarfing it.
- **Hard cut at 1.2, the payoff (1.2 to 1.9):** the giant fills most of the frame and, in front of it, true to scale,
  the familiar thing is a tiny dot with a label line. A big caption says the number, like "109 Earths across". It
  must read at once: that dot is the thing you know.
- **1.9 to 6.0:** a slow drift or pull-back, surfaces keep moving (a boiling sun, drifting clouds), labels stay.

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
