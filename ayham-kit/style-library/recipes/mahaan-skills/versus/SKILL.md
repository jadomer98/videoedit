---
name: versus
description: Turns "X vs Y" into a 6 second split-screen animation: two figures do the same thing, one quits and one keeps going. Use for habit, mindset and comparison ideas.
---

# versus: Split screen, two ways to live it

Makes a 6 second looping vertical animation from one line, like "Motivation vs discipline". If the request is vague, pick the most visual version of it and go; don't ask questions first.

## The look

- Black background, flat white figures and props in clean line-art, one orange accent (#d97757). Graphic and minimal.
- **Split screen, stacked:** the first idea in the top half, the second in the bottom half, each labelled in heavy caps
  in its top-left corner, with a thin divider between them. A big counter in each half.
- Pick one activity that shows the difference at a glance (shooting hoops, running, writing pages, lifting) and use it
  in both halves.

## The story (6 s)

- **0.0 to 1.2, one shot:** both start the same activity. The top figure starts fast, then at about 0.75 s quits: drops
  the gear, sits down, pulls out a phone (a small orange glow on the face), and the counter stops. The bottom figure
  keeps a steady rhythm the whole time and the counter ticks up with every rep.
- **Hard cut at 1.2, the payoff (1.2 to 1.9):** a tighter framing that still shows both halves: the top figure slumped
  and scrolling with a greyed counter, the bottom figure mid-rep with a big orange counter still climbing.
- **1.9 to 6.0:** the bottom keeps going and the counter keeps climbing; the top stays on the phone.
- Props obey physics: a ball arcs under gravity, goes through the hoop, the net reacts, and it comes back by a return
  chute or from a rack. Several balls in the cycle are fine; none teleports.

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
