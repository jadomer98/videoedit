# Data: Ranking bars

_Part 3: more styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/ranking-bars.gif`




The bar chart race from data channels and business explainers: six bars change length year by year, trade places the moment one passes another, and one hero bar climbs to first. It turns a table of numbers into a story anyone can follow without reading a single figure. Use it for data stories, market share, "top 10" rankings, showing what grew.

#### The look

- Palette: clean white fading to the faintest cool grey (#FFFFFF to #F4F6F9). Near-black #111418 for the title, soft slate #7B8491 for the subtitle. One hero bar in a strong orange-red, #FF5A36. The other five bars are calm, muted tints that never compete with it: slate blue #7F93B5, sage #9DB89E, soft teal #84B5B1, cool grey #A7AFBC and dusty rose #D3A8AE. Gridlines are pale #E6E9EE and the big year is a very light grey, #DADFE6.
- Type: Inter Tight throughout. The title is Bold, about 72 px, sentence case, in two lines. Category names are SemiBold on the left (the hero's name is ExtraBold and darker). Values are Bold with tabular figures, sitting just past the end of each bar, the hero's in orange. The year is ExtraBold, about 250 px, tabular figures too.
- Layout: title block top left with a grey subtitle under it. Six bars stacked with even gaps, about 100 px tall, square at the base and rounded at the tip, names in a column on the left, thin gridlines every 10% and quiet axis numbers above. The huge year sits bottom right. A two-line caption sits bottom left, lined up with the bottom of the year.
- Texture: none. The only extra is a very fine fixed noise over the soft gradient so it can't band.

#### How it moves

- Frame one is the first year's chart, already at rest, so it reads in a glance.
- The year ticks forward about every two thirds of a second. Only the changing digit rolls: it slides up out of a mask and the new one rolls in with a small overshoot.
- Bar lengths glide to the next year on one eased curve per step: a quick start and a long soft landing, never a straight crawl. The numbers at the bar tips count along with them.
- The order is live. The instant two bars cross in length they swap places, sliding on a spring with about 10% overshoot. The bar that is passing lifts with a soft shadow, the one being passed dims for a moment, and the caption under the chart rolls to name what just happened.
- The hero's last overtake is the main move. A white "1st" chip pops onto its bar and the bar swells a touch. Then the final caption rolls in and everything settles into a long still hold.

#### Never

- Let bars teleport, crawl at a constant speed, or pass through each other with their labels piled on top of one another.
- Colour every bar brightly. One loud colour only, the rest muted.
- Add glow, 3D bars, outlines or drop shadows that stay on.
- Use real companies, real logos or numbers that look like real filings.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animated bar chart race (1080x1920, 30 fps) in Remotion on a clean white background that fades to faint cool grey. Title "[MY TITLE]" in bold Inter Tight with a grey subtitle "[MY SUBTITLE]". Six horizontal bars for my categories [MY CATEGORIES] with my numbers for each year [MY YEARLY VALUES]. Make "[MY HERO CATEGORY]" a strong orange-red and the other five calm muted tints. Show a huge light-grey year bottom right whose digits roll up with a small overshoot. Move to the next year every 20 frames: values glide on an eased curve, the numbers count along, and bars swap places on springs with a small overshoot the moment their lengths cross. When the hero reaches first, pop a "1st" chip on it. Finish with a still hold.
```
