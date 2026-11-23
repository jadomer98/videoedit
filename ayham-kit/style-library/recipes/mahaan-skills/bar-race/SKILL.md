---
name: bar-race
description: Turns a ranking over time into a 6 second bar chart race where bars slide past each other and the big moment gets a highlight. Use for any data that changes by year.
---

# bar-race: Bar chart race, one year at a time

Makes a 6 second looping vertical animation from one line, like "Most populous countries, 1950 to 2026". If the request is vague, pick the most visual version of it and go; don't ask questions first.

## The look

- A clean off-white card (or dark, if it reads better), the top 8 as horizontal bars, each name on or beside its bar,
  the value at the end, and a **big heavy year counter** bottom right. Simple flat circles for flags if you use them,
  never emoji. A small grey source line.
- Use real figures you know and say they're approximate. Never invent precise numbers without saying so.

## The story (6 s)

- **0.1 to 1.9:** time runs from the first year to the last, eased so the early years go fast and it slows near the
  end. Bars slide past each other smoothly when ranks change (interpolate the value and the rank position).
- **The payoff (1.35 to 1.5):** the most interesting overtake lands here, full screen. Mark it: the bar flashes orange,
  a small "#1" badge, and one line like "India passes China, 2023".
- **1.9 to 6.0:** hold on the last year but keep it alive: bars breathe slightly, the highlight pulses, a slow push-in.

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
