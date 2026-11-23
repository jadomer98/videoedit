# Challenges: Day counter

_Part 3: more styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/day-counter.gif`




A huge red DAY and a rolling number sit above a month calendar that fills with hand-drawn checks as the days fly by. It is the card big challenge videos use to mark each day, and it turns "I did this every day" into one clean second of proof. Use it for challenge videos, "30 days of" series, streaks, build-in-public progress, any story told day by day.

#### The look

- Palette: clean white falling to the faintest warm-neutral grey (#FFFFFF to #F3F3F1), with a very fine paper grain so the fade never bands. One red, #E5383B, for the word DAY, every check and the final circle. Near-black #111111 for the number and the month name. Greys for the small lines (#8F8F8B label, #74746F dates). Nothing beige, brown or gold.
- Type:
    - Anton, the heavy condensed display face, for DAY, the number and the month name. DAY is red, the number is near-black, both about 310 px tall so the pair fills the width.
    - Inter Bold for the small spaced-out caps label above the counter and for the dates and weekday initials in the calendar.
- Layout:
    - A small grey label, "POSTING EVERY DAY", centred above the counter between two thin hairlines.
    - The counter under it, centred, as big as the width allows.
    - Under that, a white calendar card with rounded corners and a soft shadow: the month name top left, the weekday initials, then a 7-column grid of 30 rounded squares. The month starts mid-week so the grid is full and ends in the bottom row. Two small dark binder pegs poke above the top edge so it reads as a wall calendar.
    - Each square has its date small in the top left corner and room for a big check below it.
- Texture: flat and crisp. No outlines on the type, no glow, no gradients on the red.

#### How it moves

- Frame one already reads: DAY 1, with the first square checked.
- The counter is an odometer. The first few days each snap up one at a time, with a hold between them and a tiny overshoot, so every day is a crisp beat. Then it speeds up into a fast, vertical blur of numbers through the middle. When the number gets to 10 the tens digit rolls in and DAY slides left to make room. It brakes into the last three days, and each of those is a beat again.
- Every square gets its check the moment the counter passes its day. The red check is drawn on as a stroke, slightly uneven like a real marker, and the square tints pale red as it goes. Early days draw slowly, the fast middle fills the grid in one quick wave.
- Landing on 30 is the main move: the digits overshoot and settle, the whole card gives a small punch (a touch bigger, then back to size), and a loose red circle draws round the last date.
- Then it all rests, completely still, for the last second.

#### Never

- Fade the checks in. They are drawn on as strokes.
- Roll the counter at one steady speed, or skip the beats at the start and the end. The slow-fast-slow curve is the style.
- Use a second accent colour, a glow on the red, or shadows on the big type.
- Let the number sit still while the grid fills. The two always move together.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion: a challenge day card. On a white to very light grey background with fine grain, a huge "DAY [30]" in Anton, DAY in red #E5383B and the number in near-black, under a small grey spaced-out caps label "[MY LABEL]". Below it, a white rounded calendar card for [MONTH] (pick a month that really has that many days, like April for 30) with a 7-column grid of [30] rounded squares and each date in the corner. Frame one shows DAY 1 with the first square checked. The number rolls like an odometer: the first few days snap one at a time, a fast vertical blur through the middle, then slow beats into the last three, landing on [30] with a small overshoot. Each square gets a red hand-drawn check, drawn on as a stroke, as its day passes. On landing the card punches slightly and a red circle draws round the last date. Hold still for the last second.
```
