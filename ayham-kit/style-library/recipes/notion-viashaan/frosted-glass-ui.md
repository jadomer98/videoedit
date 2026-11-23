# Glassmorphism: Frosted Glass UI

_Part 1 styles_ · from @viashaan's Notion

Preview: `previews/frosted-glass.gif`




A soft, out-of-focus photo with a frosted-glass interface floating over it, typing and choosing. Suits app or tool walkthroughs, "how I'd do X" explainers and any idea framed as a search.

#### The look

- Palette: dusk teal #1F5A6E, deep sky #0E2A3D, coral glow #FF8A5C, rose #E3558A, off-white text #F8F9FB. One cool accent, only on the text caret: #9FD8FF.
- Type: Plus Jakarta Sans, sentence case. Query at 46px medium, row titles 41px semibold with slightly tight tracking, small labels 29px at about 65% opacity. A faint soft shadow under the text so it holds at least 4.5:1 on the glass.
- Layout: one wide glass search bar (about 85% of the frame width, corners about 48px) with a results panel of the same width and radius 22px below it. Every row sits on one left gutter: a small glass icon tile, then title over label. The highlight is inset 14px with a radius 14px smaller than the panel. The group sits mid-frame; the bottom fifth is only dark, blurred background.
- Texture: the background is a defocused dusk photo built from soft colour fields: teal-to-navy sky, a coral glow on the horizon, a cluster of small out-of-focus city lights along it, a few big soft bokeh discs, darker blurred corners like a lens. Fine grain over everything. The glass is a much more blurred copy of that same photo, slightly smoked and desaturated, with a bright rim strongest at the top-left, a faint inner glow at the edges and a soft drop shadow.

#### How it moves

- Frame one already shows the glass bar on the photo, settling from about 90% with a soft overshoot.
- Typing feels human: about 1.3 frames per character with small jitter and a beat between words. The caret is solid while typing and blinks when idle.
- When the query is done the bar glides up and the results panel unfolds out from behind it, overshooting about 9%. Rows drop in from above on a 3-frame stagger, each overshooting about 10%.
- The highlight stretches between rows: the leading edge on a stiff spring, the trailing edge on a soft one. Selecting gives a small press pulse and a return keycap that pops in.
- The background only drifts a few pixels a second. Hold the last second.

#### Never

- A live backdrop blur over a gradient. It bands. Blur the colour field itself, in float, with dither, and check the encoded file.
- Flat, evenly spaced polka-dot bokeh, neon glow, or a purple-gradient wallpaper.
- Milky white glass with white text under 4.5:1.
- Fading panels or rows in. They unfold and drop.

#### Paste this into Claude (or Codex)

```
Build a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion in a frosted-glass UI style. Background: a defocused dusk photo drawn procedurally in a shader, with a teal-to-navy sky, a coral horizon glow, rose and teal colour fields, a cluster of small out-of-focus city lights, darker blurred corners, fine grain and dither so nothing bands. Over it sits a wide frosted-glass search bar. Its glass is the same background redrawn with a much bigger blur, slightly smoked, with a bright top-left rim, a faint inner glow and a soft shadow. It types "[YOUR QUERY]" in Plus Jakarta Sans. Then the bar glides up and a matching glass panel unfolds beneath it. Three rows, "[ROW 1]", "[ROW 2]" and "[ROW 3]", drop in with a stagger and overshoot. A highlight stretches to one row and selects it. Use springs, no fades, and hold the final second.
```
