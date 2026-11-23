# Budgets: Donut breakdown

_Part 4: 3D styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/donut-breakdown.gif`




The ring chart from business-rescue and market-share videos. A pale ring fills clockwise, one slice at a time, the total counts up in the middle as each slice lands, and the last slice, the one the story is about, lifts out of the ring. It turns a list of percentages into one picture anyone gets in two seconds. Use it for business breakdowns, "where the money goes", budgets, revenue splits, market share.

#### The look

- Palette: clean white fading to the faintest cool grey (#FFFFFF to #F3F5F8), with a very fine fixed noise so the fade can't band. Near-black #111418 for the title and the centre figure, soft slate #7B8491 for the small grey lines. The empty ring is a pale grey, #E6E9EF.
- Slices: five calm, muted tints for the costs, slate blue #4C6C9C, teal #2E9195, soft sage #A4BB9B, cool grey #A7AFBC and dusty rose #D49CA3. One confident green, #12A150, for the slice that matters. Nothing neon.
- Type: a wide, friendly grotesk (Sora Bold) for the title, the big centre figure and the amounts; a tight, plain sans (Inter Tight SemiBold) for the names. The title is short and in sentence case, with a grey one-line context under it.
- Layout: title top left. A thick ring in the middle of the frame, with small even gaps between slices and rounded slice ends. Inside it, the big total in tabular figures with a small grey line under it. Under the ring, a two-column legend: a colour square, the amount in bold, the name in grey. The bottom stays calm.
- Texture: none beyond the faint noise. Crisp edges. The only shadow is the soft one under the slice that lifts out.

#### How it moves

- The empty ring and the title are there from the first frame, and the first slice is already sweeping round from 12 o'clock.
- Each slice sweeps in on a soft spring, one after another, a new one starting about every third of a second. A slice runs slightly past its end and settles back, and thumps the ring outward a few pixels as it lands. The slices run into each other like one hand going round a dial.
- As each slice lands, its legend row pops in: the square and the amount spring up with a small overshoot, then the name rises out of a mask.
- The number in the middle counts up with the slices that have landed, always in tabular figures, so no digit ever jitters. It slides gently to centre as the third digit arrives, never jumps.
- The last slice lands and closes the ring at the full total. A beat later it pulls out of the ring on a spring with a small overshoot, thickens a touch and casts a soft shadow. At the same moment the other slices and their rows dim a little (a colour change, not a fade), the winning row grows bolder inside a pale green pill, and then everything holds still.

#### Never

- Neon or rainbow slices, or more than one loud colour. The accent belongs to the one slice the video is about.
- Slices that fade on. They sweep, they thump, they spring.
- A counter that rolls, jitters in width or overshoots past the real total.
- Labels that cross each other or run into the ring. If the side labels crowd, use the legend.
- Real companies, real logos or numbers that look like real accounts.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animated donut chart (1080x1920, 30 fps) in Remotion, on a white background that fades to faint cool grey (dither it so it never bands). Title "[MY TITLE]" in bold Sora with a grey line "[MY CONTEXT]" under it. A thick ring in the middle of the frame with six slices for my numbers [MY CATEGORIES AND AMOUNTS], small gaps between slices and rounded ends. Make five slices calm muted tints (slate blue, teal, sage, cool grey, dusty rose) and "[MY HERO SLICE]" a strong green. Show the empty pale ring from the first frame with the first slice already sweeping. The slices sweep in clockwise from 12 o'clock, one every 10 frames, each on a soft spring with a tiny overshoot, and each pops a legend row (square, bold amount, grey name) under the ring as it lands. The total counts up in the middle in tabular figures. When the hero slice lands, pull it 26 px out of the ring on a spring, add a soft shadow, dim the others a little and grow its legend row inside a pale green pill. Hold the last second perfectly still.
```

---
