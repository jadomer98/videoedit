# Apple style: Apple One-Take

_Part 1 styles_ · from @viashaan's Notion

Preview: `previews/apple-one-take.gif`




One continuous shot on a clean light ground where every state grows out of the one before: no cuts, no fades. Suits product reveals, feature launches and "here's how it works" openers.

#### The look

- Palette: ground #EEEEEC, ink #111113, paper #FBFBF9, and one red accent #FF3B30 used on a single dot only. One soft blue gradient is allowed inside a "content" tile.
- Type: Inter Tight. The closing line is 700 at about 176px with -0.04em tracking. UI labels are 600, secondary text sits at 50-70% opacity, and any counter uses tabular numbers.
- Layout: everything is centred on one carrier object. The closing line sits a little above frame middle, well inside the safe area. The bottom fifth stays empty.
- Texture: none, and the ground is flat. Depth comes only from layered soft shadows (a tight contact shadow plus two wide soft ones), scaled to the object's size, which fade away once it becomes type.

#### How it moves

- One object carries the whole film. A dot grows a pill, a pointer presses it, it opens into a card, the card grows a bezel and becomes a phone, then the camera pulls back and the bezel closes into the "O" of the closing line. The accent dot survives every state and lands last as the full stop.
- Colour changes by geometry, never by crossfade: black floods to white because the pill's dark edge thins from the inside out.
- Entrances use springs with about 10% overshoot, big reshapes about 5%. Contents trail their container by about 3 frames.
- Fast moves get directional motion blur sized from each object's own speed, and holds stay razor sharp.
- The pull-back shrinks the phone exponentially rather than linearly, so it slows down like a real camera. The final line holds for at least a second.

#### Never

- A cut, a crossfade or a fade-in where a morph should be.
- A second accent colour, or the accent on anything but the hero dot.
- A gradient vignette on the ground: it bands in the export. Keep it flat.
- Text sliding at a constant speed, or blur left on a held frame.

#### Paste this into Claude (or Codex)

```
Make a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion in an Apple keynote "one-take" style. Use a flat light ground (#EEEEEC), near-black ink, one red accent dot and Inter Tight. It's one continuous shot with no cuts and no fades. A red dot grows a black pill button labelled "[BUTTON WORD]" and a pointer presses it. The pill opens into a white card showing [CARD CONTENT], the card grows a bezel and becomes a phone with a tiny UI for [YOUR PRODUCT]. Then the camera pulls back and the phone's outline closes into the "O" of a short closing line like "[YOUR LINE]", while the red dot flies in as the full stop. Every state morphs out of the last, with springs at about 10% overshoot, speed-based motion blur, soft layered shadows and a one-second hold.
```
