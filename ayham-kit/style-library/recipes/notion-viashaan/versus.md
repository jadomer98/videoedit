# Comparisons: Versus

_Part 3: more styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/versus.gif`




The head-to-head graphic from sports broadcasts, the tale of the tape. Two options face each other across a split screen and are compared row by row, with bars that grow outward from the middle and a check mark for whoever wins each one. Tech reviewers and finance channels use it to settle a choice in five seconds. Use it for product or tool comparisons, "A vs B" videos, pricing plans, any decision between two options.

#### The look

- Palette:
    - neutral near-black ground #0B0D12 on both halves, split by a slightly slanted dark seam through the middle. The sides get their colour only from light: a faint cool blue glow falling in from the left edge and a faint red-orange glow from the right edge, kept so low that the right side reads as warm charcoal, never brown
    - blue #3D7BFF for the left option and orange #FF7A30 for the right option, used for the bars, the underlines and the check chips and nothing else
    - white for the names and values, a cool grey #8F96A5 for the labels and the small line under the names
- Type:
    - The two option names are huge, white, in a very heavy condensed face (Anton). One sits left-aligned on the left half, the other right-aligned on the right half.
    - Everything else is Barlow Condensed: the values in Bold with tabular figures so every digit is the same width, the row labels in SemiBold caps with wide spacing, the small line under the names in Medium.
- Layout:
    - Names across the top, each over a thin bar of its colour that runs out to the page margin. A round white VS badge, ringed half blue and half orange, sits on the seam between them. A small grey line under the names says what is being compared ("Over 10 years, same city").
    - Four stat rows below, each with a small centred label, the left value right-aligned just left of the centre line and the right value left-aligned just right of it, then a thick bar under them growing outward from the centre. A faint empty track sits behind every bar.
    - The winner of a row gets a rounded check chip in its colour beside its value, and the loser's value turns grey. For a yes or no row the winner gets a full bar and the other side stays empty.
    - The last row is the payoff and looks it: its values are a step bigger, its bar and chip are thicker, and a thin orange outline around a faintly tinted plate frames the whole row. The plate stays to the end.
- Texture: a very fine, fixed grain in the dark ground so the soft edge lights never band. No glow on the type or the bars, no shadows on the type.

#### How it moves

- The split ground and both names are already on screen when it starts, caught mid slam: a few percent oversized and still settling. They land from their own sides on a fast spring with a small overshoot, and the coloured underlines draw outward from the seam.
- The VS badge pops onto the seam a beat later: it scales up from 60% with a small overshoot while its rotation settles.
- Rows build one every half second. The label snaps up out of a mask, the values count up in step with the bars, and the bars shoot outward from the centre line on an ease-out with a small overshoot, a bright tip on the bar while it is moving fast. Then the check chip pops and the loser's value dims.
- The last row is the big one. It runs longer and harder: the bar races the full width and overshoots, the number kicks up in size as it lands on its final figure, a soft sheen runs along the bar, the chip pops with a rotation, the winning side's background lights up for a moment, and the outlined plate springs in around the whole row.
- Everything is at rest well before the end and the last second is perfectly still.

#### Never

- Fade things in. Names slam, bars grow, text snaps up out of a mask, chips pop.
- Let a bar grow from the wrong place. Every bar starts on the centre line and grows outward, in its own side's colour.
- Use bars that do not match their numbers, or mix the two colours on one side. Blue always means the left option and orange always means the right.
- Add neon glow, gradients on the bars, or a third colour.
- Put more than four rows, or labels so long they need a second line.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 head-to-head animation (1080x1920, 30 fps) in Remotion, like a sports tale of the tape. [OPTION A] is on the left, [OPTION B] on the right. Four rows: [LABEL, A VALUE, B VALUE, WHO WINS].

Neutral near-black background split by a slanted seam, with faint blue light from the left edge and red-orange from the right, kept low, plus fine fixed grain. Blue #3D7BFF left, orange #FF7A30 right. Both names huge in white Anton over a thin colour bar, with a round white VS badge on the seam. Each row: a small grey caps label, values either side of the centre in Barlow Condensed with tabular figures, bars growing outward from the centre, a check chip on the winner. The last row is the payoff: bigger values, a thicker bar, an orange-outlined plate springing in around it. Names slam in, VS pops, rows count up. Hold the last second still.
```

---
