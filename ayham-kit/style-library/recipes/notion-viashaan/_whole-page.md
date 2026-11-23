# Animation styles you can build with Claude (or Codex)

I made every one of these styles myself. I wanted styles you'd actually use in your videos, not the bullsh*t ones you see all over the internet that you'd never touch.

By Shaan Johari. New styles drop on my Instagram first: [**@viashaan**](https://www.instagram.com/viashaan/)

![animation-styles.gif](animation-styles.gif)

Every style from my reels as a one-page recipe: the look (colours with hex codes, free fonts, layout, texture), how it moves, what breaks it, and a ready prompt you paste into Claude (or Codex) with your own words or product. This page keeps growing: each new set of styles lands at the top.

---

## How to use a card

1. Pick the style that fits your video, not the one you like most. Each card says what it suits.
2. Copy the card's **"Paste this into Claude (or Codex)"** prompt. Swap `[YOUR WORDS]` for your own line, product or brand name.
3. Paste it into Claude Code (or Codex). If you have Remotion set up, it renders straight to video. If not, ask Claude (or Codex) to set it up first ("set up Remotion in this folder and ask me before installing anything").
4. Give notes on the first version using the card's **"How it moves"** and **"Never"** sections. They're the words that get you the fix.
5. Using a style a lot? Save it as a slash command. Make a file at `.claude/commands/map-route.md` in your project, paste the prompt in and put `$ARGUMENTS` where your words go. Then type `/map-route` plus your words in Claude Code. In Codex, put the same file at `~/.codex/prompts/map-route.md` and type `/prompts:map-route` plus your words.

---

## Part 7: the looks big YouTube channels use right now (new)

### 1. Places: Clay City

![p7-01-01-clay-city.gif](p7-01-01-clay-city.gif)

An endless matte grey clay city seen from a drone, where one block turns gold. It's how the big business-documentary channels put a place on screen without a map: everything grey, one thing glowing, so the eye goes straight to it. Here the camera arcs slowly round one block of the city. The block's buildings push up out of the streets as a gold light runs up their walls, and a building name lights up in glowing gold letters floating above the roof. Use it for showing where something is: your office, a new shop, a client's building, a launch venue, "this is where it all happens". The look is inspired by MagnatesMedia's videos ([youtube.com/@MagnatesMedia](https://youtube.com/@MagnatesMedia)).

#### The look

- City: plain clay massing boxes on a street grid, no windows, no textures. Blocks split into small lots of different heights with courtyards between them, a few wider avenues, park blocks of round clay trees, a slightly taller cluster far off in the haze.
- Palette: light grey roofs (#D2D2D1), mid-grey pavements (#8B8C8E), darker grey streets (#646668) with thin pale lane lines, a grey-green park (#989E95). The only colour is gold: one whole block of buildings in a saturated warm yellow (#F9CB21) with glowing edges, and thin gold light lines round its kerb.
- Light: one low sun from the side, so every building throws a long soft shadow across the street. A cool sky fill, contact darkening where walls meet the ground, haze into the distance.
- Lens: a low oblique angle with strong tilt-shift depth of field. Sharp on the block, soft near and far.
- The name: a made-up building name in heavy lowercase (Sora ExtraBold), `northwind`, glowing gold and floating upright above the roof, with a small tracked line under it, `HEADQUARTERS` (Montserrat SemiBold caps). Each letter has a solid gold core, a soft gold glow and a faint dark halo behind it so it reads over the grey.

#### How it moves

- One camera move only: a steady arc round the block at the same low angle, in one direction, with a slow push in. It is already moving at frame one, fastest at the start, and eases to rest.
- At about 1 s the block's buildings push up out of the city, the main one well clear of its neighbours, with a small overshoot.
- A bright line runs up their walls and turns them gold as it passes. The edges light, the kerb lines light, the gold spills onto the street and the neighbours' walls, and the whole block swells once and settles.
- The letters of the name rise into place one by one, left to right, each striking a little bright as it lights, then the small line lights under them.
- The camera keeps arcing until it settles facing the name, and the last 20 frames hold completely still.

#### Never

- A real city, a real skyline, map data or satellite imagery.
- Windows, textures, cars or people. Plain clay only.
- Neon colours, more than one colour, pop-up tags or route lines.
- The camera changing direction or tipping to top-down. One arc, one way.
- Their logos, their mannequin crowds or a scene copied from their videos.
- Any movement in the final hold.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with three.js: an endless matte grey clay city of plain massing boxes on a street grid, no windows or textures, parks of round clay trees, long soft shadows from a low sun, haze and strong tilt-shift. One camera move only: from frame one it arcs steadily round one block at a low oblique angle, one direction, pushing in slowly and easing to rest. At about 1 s that block's buildings push up out of the city, a bright line runs up their walls and turns them [YOUR COLOUR], their edges and kerb glow and the light spills onto the street. Then "[YOUR BUILDING NAME]" lights up letter by letter in glowing [YOUR COLOUR] type floating above the roof, with a small "[YOUR LINE]" under it. Hold still for the last second. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 2. Story time: Paint Comic

![p7-02-02-paint-comic.gif](p7-02-02-paint-comic.gif)

A crude MS Paint comic told the way these channels tell it: a few still drawings, each held on screen while the story is told, with a plain black label across the top. Jagged black lines, flat bucket-fill colours and a round-headed stick figure with a wide-eyed meme face. It's the look of the fastest-growing faceless explainer channels right now, because it feels hand-made and funny and says "anyone could make this". Here it's three pictures. DAY 1: a nervous creator at a chunky laptop jabs UPLOAD. PROCESSING UPLOAD...: a fat progress bar and an hourglass. UPLOAD DONE: his happy face, arms up, a green tick on the screen. Use it for faceless story explainers, "day 1" and "what happened next" moments, step-by-step stories told one picture at a time. The look is inspired by The Paint Explainer's videos ([youtube.com/@ThePaintExplainer](https://youtube.com/@ThePaintExplainer)).

#### The look

- Lines: hard aliased MS Paint lines, never smooth. Every drawing is painted into a half-size pixel canvas with no anti-aliasing, then scaled up 2x nearest-neighbour, so lines are 4 to 7 px of jagged black (#000000) on screen.
- Palette: the MS Paint default colours and flat fills. White page (#FFFFFF), sky (#99D9EA), grass greens (#22B14C, #B5E61D), sun yellow (#FFF200), hourglass sand (#FFC90E), button red (#ED1C24, pressed #880015), greys (#C3C3C3, #7F7F7F), a Windows-blue title bar (#3F48CC), pink tongue (#FFAEC9), turquoise tears and sweat (#00A2E8).
- Texture: a brush-stamp ground strip across the bottom, layered irregular blobs in warm browns (#D9A66B, #B97A57, #7E4F31), and the same stamps on the grass. No grain, no shading, no depth.
- People: a stick figure with a big white round head, a few hair spikes, stick arms and legs, and rage-comic faces: huge eyes with tiny pupils, a gritted grin with a sweat drop, a tongue poking out in concentration, a giant open grin with tears of joy.
- Type: the channel's own plain style only. One label in black caps across the top of every picture, in Comic Relief Bold, the same size on every shot ("DAY 1", "PROCESSING UPLOAD...", "UPLOAD DONE"). Any words inside the drawing (UPLOAD, 30%) are pixel text, like Paint's text tool. No WordArt, no gradients, no outlines on type.
- Staging: side-on like a stage. A white wall, one window onto green hills, a desk with a chunky laptop, the figure in front.

#### How it moves

- It barely does, and that's the point: three pictures, each held for a second and a half or more, the way the channel holds a drawing while the narrator talks. Nothing tweens, slides or eases.
- Inside a hold, at most one small swap: on DAY 1 his raised finger jabs down onto UPLOAD and his face turns to concentration; on PROCESSING UPLOAD... the bar jumps from 3 blocks to 8 and the hourglass has run through.
- Between pictures, a hard cut or a jump-zoom: in to the laptop screen for the progress bar, then out to his happy face for UPLOAD DONE.
- Frame one is already mid-action: the finger is up, the grin is nervous. The last two seconds are one held drawing.

#### Never

- Smooth tweening, easing, camera drift or motion blur. If it changes, it's a new drawing, and new drawings are rare.
- Flicking through drawings every few frames. Hold each picture long enough to read it twice.
- WordArt, gradient titles, outlined or tilted type. The label is plain black caps.
- Anti-aliased or vector-clean lines, shading or drop shadows.
- Their recurring characters, logo or a scene from their videos, and nothing morbid or violent.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion as a crude MS Paint comic told in three still pictures. Draw on a half-size pixel canvas with no anti-aliasing, scaled up 2x nearest-neighbour, so lines stay jagged. Use flat MS Paint colours: a white page, [YOUR SETTING] side-on above a brush-stamped brown ground strip, and a stick figure with a big round head and a wide-eyed meme face. Put one plain black caps label in a comic font across the top of every picture: "[YOUR LABEL 1]", then "[YOUR LABEL 2]", then "[YOUR LABEL 3]". Picture 1: [YOUR FIRST MOMENT]. Picture 2: [YOUR MIDDLE MOMENT]. Picture 3: [YOUR PAYOFF]. Hold each picture 1.5 seconds or more, with at most one small pose swap inside it, and change pictures only with a hard cut or a jump-zoom. No tweening, no WordArt. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 3. How it works: Math Space

![p7-03-03-math-space.gif](p7-03-03-math-space.gif)

The look of the channel that animates maths in code: thin crisp lines glowing on pure black and one yellow thing to watch. Here it shows how AI learns. A flat grid bends up into a landscape of hills and one deep valley while small blue arrows grow across it pointing downhill. The moment the hills settle, a yellow ball drops onto a hillside and rolls the steepest way down into the lowest point. Use it for explaining how something works under the hood: how AI learns, how money compounds, how a system finds the best answer. The look is inspired by 3Blue1Brown's videos ([youtube.com/@3blue1brown](https://youtube.com/@3blue1brown)).

#### The look

- Background: pure black (#000000). No texture, no grain, no vignette.
- Lines: a thin, crisp blue grid (#58C4DD), about 2 px at 1080 wide, with a small glowing dot at every crossing. The deepest ground turns teal (#5CD0B3) and the highest ridges a paler blue (#9CDCEB).
- Surface: a near-black checkerboard skin under the lines, lit softly from one side, so the hills hide what's behind them and read as solid.
- Arrows: small flat blue arrows lying on the surface, all pointing downhill, longer where the slope is steeper.
- Accent: one pure yellow (#FFFF00) ball and the path it traces. Nothing else glows.
- Text: none. The picture carries the idea.
- Space: the grid melts into the black at its edges, so the landscape floats in an empty void.

#### How it moves

- Frame one is already moving: the camera swoops low over the grid as it bends up into hills, the ridges glowing brighter while they rise, and keeps orbiting and lifting as they settle.
- The downhill arrows grow in while the hills form, rippling out from the middle and stretching as the slopes steepen.
- The moment the hills settle, the yellow ball streaks in from above and hits a hillside, and a ring of light runs out through the grid.
- The ball rolls the steepest way down, picking up speed, tracing a yellow line behind it. It swings up the far wall of the valley, rolls back and settles at the lowest point with a soft yellow pulse.
- The camera eases to rest and the last 20 frames hold completely still.

#### Never

- Bloom over everything. Only the yellow glows; the blue lines stay sharp.
- Their characters, the little pi mascots, their logo or a scene from their videos.
- Gradients, textures, lens flares, film grain or neon.
- A pause between the hills settling and the ball dropping.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with three.js, in the look of a maths video animated in code: pure black background, thin crisp blue grid lines (#58C4DD) with a small glowing dot at every crossing, and one pure yellow (#FFFF00) accent. No text. Open on the flat grid already bending up into a 3D landscape of [YOUR SHAPE, for example hills and one deep valley] while the camera orbits low and lifts, and small blue arrows grow across the surface pointing downhill as it forms. The moment it settles, [YOUR MOMENT, for example a yellow ball drops onto a hillside and rolls the steepest way into the lowest point, tracing a yellow line], and it settles with a soft pulse. Only the yellow glows; anti-alias every line and hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 4. Tips and lists: Locked Tip Cards

![p7-04-04-tip-board.gif](p7-04-04-tip-board.gif)

A bento board of dark glass cards in a dark room, every tip hidden behind a row of stars, the way the big business-education channels tease a list before they hand it over. The camera glides low across the tilted board with the focus racking from card to card. Then one card cracks open: its padlock springs, the stars scramble through random characters and lock into the tip letter by letter, and the card lifts off the board toward you while its light blooms and the rest dim. Use it for tips and list videos ("7 tips", "3 ways"), course and lesson previews, teasing what's coming before you give it away. The look is inspired by Iman Gadzhi's videos ([youtube.com/@ImanGadzhi](https://youtube.com/@ImanGadzhi)).

#### The look

- Stage: a true-black room (#030304) with deep blacks between the cards, high contrast, a gentle vignette and fine grain so the glows never band. No haze.
- Cards: near-black smoked glass (#141417, a touch lighter at the top) with rounded corners, a crisp hairline edge that catches an overhead light as the camera moves, and a few soft horizontal light bars where the colour is strongest.
- Colour: one strong, saturated light behind each card's glass, coming in from a corner or an edge and falling off fast into the dark glass. By row: amber (#FF8A26) on top, deep blue (#2F5CFF) in the middle, violet (#7A3DFF) at the bottom. The hero card is warm gold (#FFA53C). Only a tight glow escapes past each lit edge.
- Type: an editorial serif heading in bright warm white, here `Mastering Code` (Newsreader Regular), with a small made-up logo mark after it (an amber tile with a terminal prompt). Small italic serif labels `Tip #1` to `Tip #10` over a hairline. Hidden text as bright, chunky six-armed asterisks. The revealed tip in bright white Newsreader Medium, here `Plan before you build`, and the scramble characters in DM Mono, amber.
- Details: three tiny signal bars for difficulty bottom left and a tiny padlock bottom right, both soft white.
- Layout: a two-column bento that fills a 4:5 frame. Two cards on top, a big hero card on the left with two small cards stacked beside it, then a row of two and a row of three.
- Lens: shallow depth of field, with real out-of-focus glass in front of and behind the sharp card.

#### How it moves

- Frame one is already moving: the camera glides low and close across the tilted board from above left, the rows rising to the right, sharp on Tip #1.
- Focus racks down from Tip #1 to Tip #3 as the camera swings toward it and starts to pull back.
- At about 1.5 s Tip #3's padlock springs open and its stars scramble. Each one cycles random amber characters, slides to its place and locks into a white serif letter with a small pop, left to right: `Plan before` / `you build`, done by about 2.4 s.
- As it unlocks, the card lifts off the board toward the lens with a small overshoot. Its gold light grows and blooms onto the wall, a soft shadow opens beneath it, and the other cards dim a touch.
- Its difficulty bars fill one by one, the camera eases back to the whole board at a gentle tilt, and the last 20 frames hold completely still.

#### Never

- Their heading, logo, starburst, chrome numerals or lightning-bolt icons.
- A flat UI with no camera move. It has to be a board in 3D space.
- Cards flooded edge to edge with colour, or a washed-out haze over the board. The glass and the gaps stay deep black and the light comes from one side.
- Neon glow, lens flares, blurred foreground shapes or purple-gradient backgrounds.
- Any movement in the final hold.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion: a bento board of dark smoked-glass cards in a near-black room, real 3D with shallow depth of field, under a serif heading "Mastering [YOUR TOPIC]". Each card has a small italic "Tip #N" label, its tip hidden as asterisks, a tiny padlock, a thin glass edge that catches the light, and one soft coloured light behind the glass from a corner: amber on top, deep blue in the middle, violet below. From frame one the camera glides low across the tilted board as focus racks between cards. Then Tip #[YOUR NUMBER] unlocks: the padlock springs open, the asterisks scramble and lock into "[YOUR TIP]" letter by letter, and the card lifts toward the lens as its light brightens and the others dim. The camera eases back and holds still for the last second. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 5. Rules and teams: Toy Soldiers

![p7-05-05-toy-soldiers.gif](p7-05-05-toy-soldiers.gif)

Glossy red and blue plastic figures on a little sand and grass diorama under a low golden sun, the way the biggest challenge channel explains a game's rules before the chaos starts. Both teams and their tables of black mystery boxes are laid out from the first frame while the camera slowly pushes in. One idea plays out: a red no-entry sign pops over the red table, so red is blocked. A yellow arrow points down at one blue box, a blue figure hops over to it, and the box lights up with a question mark. Use it for explaining the rules of a challenge or game, team vs team, showing who can go where and what's up for grabs. The look is inspired by MrBeast's videos ([youtube.com/@MrBeast](https://youtube.com/@MrBeast)).

#### The look

- Figures: artist-mannequin toys made of simple shapes: an egg head, an egg chest, ball joints at the neck, shoulders, elbows, waist, hips, knees and ankles, tapered limbs and flat paddle hands. Glossy clearcoat plastic in two team colours, red (#E2271D) and blue (#2283F2). No faces, no textures.
- Layout: two clean rows seen from a high three-quarter view. Red in front, six figures (three in front, three behind) with their table to the right. Blue behind, their table to the left. Everything reads at a glance on a phone.
- Props: a small plastic table in each team's colour with a lower shelf, carrying a row of three glossy black rounded boxes (#121214).
- Ground: warm sand (#BC9E78 to #D2B78D) where the teams stand, with olive grass tufts (#46522A at the root to #B4AD5E at the tip) and small pebbles around the edges.
- Light: a low warm sun (#FFCF96) from one side throwing long soft shadows, with a cool sky fill in the shade.
- Icons: thick extruded shapes with rounded bevels, a glossy face with a soft glow and darker sides. A red no-entry sign (#FF3A2C), a yellow arrow (#FFC21F) and a yellow question mark. Each one spills a little coloured light onto the ground below it.
- Lens: gentle tilt-shift depth of field, so the near and far ground go soft and both teams stay sharp, with a light warm grade.

#### How it moves

- Frame one already shows both teams, both tables and every box. The camera is already pushing in slowly with a slight drift, and that is its only move.
- At 1.3 s the red no-entry sign springs up over the red table with a small overshoot, and the red team flinches back with their hands up.
- The yellow arrow pops up over the end box on the blue table, points down at it and nudges once. The blue figures turn to look.
- The blue figure nearest the table crouches, hops across, lands with a squash, turns and reaches out. The arrow dives into the box, the box lights up and bumps, and a 3D question mark springs out above it.
- The camera settles, and the last 20 frames hold completely still.

#### Never

- Their mascots, logos, real contestants, set or a shot copied from their videos.
- A swinging or busy camera. One slow push keeps every team readable.
- More than one idea at a time, or icons with neon outlines, lens flares or particle bursts.
- Faces or printed textures on the figures.
- Any movement in the final hold.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with three.js: a toy diorama explaining one rule of [YOUR GAME OR CHALLENGE]. Two teams of glossy plastic artist-mannequin figures (egg heads, ball joints, tapered limbs), one [TEAM 1 COLOUR] and one [TEAM 2 COLOUR], six each, in two clean rows on warm sand under a low golden sun with long shadows. Each team stands beside a table of black mystery boxes. Show both teams from a high three-quarter view from the first frame, with only a slow push-in and tilt-shift depth of field. Pop a chunky 3D icon over each table: [ICON 1, like a no-entry sign] and [ICON 2, like an arrow pointing at one box]. Then one figure hops to its table and [YOUR REVEAL, like the box lighting up with a question mark]. Hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 6. Who's winning: Live Leaderboard

![p7-06-06-leaderboard.gif](p7-06-06-leaderboard.gif)

A game-show standings board: a glowing TEAM TOTAL bar over four glowing rows, each with a rank badge, a round photo of the player, their name and a big score that ticks up live. It's the graphic the biggest challenge channels cut to between rounds, because everyone reads a leaderboard in a second. Here LEO passes JAKE for first place: his row slides up over JAKE's and settles on top, the rank badges roll and the lime #1 badge changes hands. Then the team total spins its digits like slot reels into 100,000 and a lime light sweeps across the header. Use it for challenge videos and competitions, team or sales leaderboards, "who's winning" updates, race-to-a-goal moments. The look is inspired by MrBeast's and Dude Perfect's videos ([youtube.com/@MrBeast](https://youtube.com/@MrBeast), [youtube.com/@DudePerfect](https://youtube.com/@DudePerfect)).

#### The look

- Stage: a dark graphite backdrop (#0E1114 to #090A0C) with a soft lime glow behind the board, a gentle vignette and fine grain so nothing bands.
- Panels: flat rounded graphite bars (#1D2227 at the top to #111417), a bright lime border (#CFFF3A) with a soft outer glow and a faint inner line, the header as a full pill.
- One accent: electric lime. While the scores tick every row glows; once the count lands only the header and the leader stay lit, and only the leader's badge and photo ring are lime.
- Rows: a round rank badge (gunmetal, lime with a dark number for #1), a round photo cut into a circle with a thin ring, the name in white condensed capitals, a big white score in tabular digits so nothing jitters, and a small grey `PTS`.
- Header: `TEAM TOTAL` in small tracked lime capitals with a thin lime goal bar under it, and the total right-aligned with the scores below.
- Type: Barlow Condensed Bold for names and numbers, SemiBold with wide tracking for the small labels.

#### How it moves

- Frame one is already moving: every score is ticking up and the whole board pushes in slowly.
- At about 1.3 s LEO's score passes JAKE's. LEO's row lifts a touch and slides up over JAKE's with a soft shadow and motion blur, while JAKE's row slides down beneath it. LEO settles into first place with a small overshoot, the rank badges roll 2 to 1 and 1 to 2, and the lime moves to his badge and photo ring.
- From about 2.3 s the team total's digits spin like slot reels and stop one by one, right to left. The leading 1 rolls in last to make 100,000, the header pops, the goal bar fills and a lime light sweeps across it.
- The other rows' glow settles so the header and the leader stay lit, the push eases to rest, and the last 20 frames hold completely still.

#### Never

- Their green panels, logos, star scoreboards, or real people's faces or names. Use your own photos and names.
- Rows that fade in and out or swap with a hard cut. Rows slide and settle.
- A number that reads as false mid-count, or digits that jitter because they aren't tabular.
- More than one accent colour, or any movement in the final hold.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion: a flat 2D game-show leaderboard on a dark backdrop. A glowing pill header reads "[YOUR TOTAL LABEL]" with a thin goal bar and a big total counter. Below it four rounded glowing rows, each with a rank badge, a circle-cropped photo, a name and a big score in tabular digits. Use my photos and names: [YOUR PHOTOS AND NAMES], and one accent colour, [YOUR ACCENT], for the borders and the #1 badge. From frame one every score ticks up and the board pushes in slowly. Then [YOUR PLAYER] overtakes the leader: their row slides up over the other with a soft shadow and settles with a small overshoot, and the rank numbers roll. The total spins like slot reels into [YOUR GOAL], a light sweeps the header, and the last second holds still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 7. Things you can't film: Crayon Science

![p7-07-07-crayon-science.gif](p7-07-07-crayon-science.gif)

A science-notebook page: off-white paper, small plain people and objects in thin ink, and the invisible thing drawn in soft, rich crayon. It's the look of one of the clearest science channels on YouTube, and it works because it shows what a camera can't. Here it answers why you hear thunder after you see lightning: a bolt cracks down beside a little house, crayon sound waves roll across the page to a person, the tag counts "SOUND TAKES 1, 2, 3 SECONDS", the waves arrive and they cover their ears, and a measuring line snaps in underneath: 1 km. Use it for explaining something you can't film (sound, heat, smells, signals, how far or how fast something travels) in science and "why does this happen" videos. The look is inspired by MinuteEarth's videos ([youtube.com/@MinuteEarth](https://youtube.com/@MinuteEarth)).

#### The look

- Page: off-white paper (#F7F7F5) with a very fine grain and lots of empty space. One crayon ground line (#9CC77C) is the only scenery.
- Ink: one near-black (#1E1E1E), about 5 px at 1080 wide, round ends and a slight hand wobble. Flat fills with a light crayon grain inside the outlines: a white house with a red roof (#D4583F), an orange shirt (#F29B4B), a yellow bolt (#F7C844).
- People: a round head with a flat skin fill, simple flat hair, two dot eyes, a flat-colour shirt, stick arms and legs.
- The invisible thing: soft crayon with ragged edges and the paper's grain showing through. Sound is a train of thick periwinkle arcs (#7189C2); the storm cloud is grey-blue crayon (#BCC4D3) shaded with loose darker strokes and a few slow curls.
- Measurement: a grey (#A2A2A2) dimension line with tall end ticks and arrowheads, the number sitting in the gap in big rounded bold grey type.
- Type: Mali, a free Google Font. A small tag top-left in capitals: grey words, then the key value in one bold colour (navy #1C3F8C).

#### How it moves

- Frame one already has the bolt cracking down out of a churning cloud, and the camera drifting slowly across the page with a gentle push-in.
- The ink boils: every 3 frames each line is redrawn with a tiny jitter, like hand-drawn animation.
- The bolt hits the ground with a few spark lines, and the sound waves roll out of it toward the person, easing in and out.
- The tag's number rolls 1, 2, 3 as the waves travel, and lands on 3 just as the first wave reaches the person, who claps their hands over their ears and squeezes their eyes shut with a little shudder.
- The two end ticks drop in, the measuring line shoots out to both of them with a snap, and "1 km" pops into the gap. The cloud's churn slows to a stop, the boil freezes, and the last second holds completely still.

#### Never

- Shading, gradients, drop shadows, glows or busy backgrounds. White page, ink, flat fills and crayon only.
- Detailed faces or realistic bodies. Round heads, dot eyes, stick limbs.
- More than one idea on the page: one cause, one invisible thing travelling, one person, one number.
- A claim that isn't true: sound covers about 1 km in 3 seconds, so the numbers check out.
- Their characters, logo, or a scene copied from their videos.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion in a crayon science-explainer style: an off-white paper page with fine grain and lots of empty space, small plain people and objects in thin near-black ink with a slight wobble and flat fills, and the invisible thing drawn in rich, soft, grainy crayon. Show [YOUR CAUSE] on the left sending [YOUR INVISIBLE THING] across the page as a train of thick crayon arcs or swirls to a person on the right, who reacts when it arrives. A grey measuring line with end ticks then snaps in underneath with "[YOUR DISTANCE]" in the gap. Put a small tag top-left in capitals: grey "[YOUR LABEL]" and a bold coloured value that counts up to "[YOUR NUMBER]" as it travels. Boil the lines every 3 frames, keep the camera drifting, then hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

---

## Part 6: Black Friday posts for your own shop

### 1. Sale reveals: Billboard takeover

![p6-01-09-billboard.gif](p6-01-09-billboard.gif)

A night drive down a wet highway toward a giant roadside billboard, the "your ad on a billboard" post rebuilt as a real 3D scene. The car is still flying at frame one, lamps and an overhead sign whip past and tail-lights stream by; the board shows an orange BLACK FRIDAY teaser, then its slats turn in a wave and flip it to your ad: YOUR PRODUCT, the discount, the code and YOUR BRAND, with the light spilling down onto the road. Use it for Black Friday launch posts and stories, "the sale is live" reveals, discount codes, putting your product somewhere that looks expensive.

#### The look

- Palette: a deep navy night sky (#05070F at the top to #1C2240 at the horizon) with a warm city glow low ahead, a dark skyline with lit windows, wet black asphalt (#0B0B0E), red tail-light streaks (#FF2A12), warm white headlights (#FFE9C8) and warm white street lamps. The teaser board is a glowing orange (#FF7D24 to #F04A0B) with black type; the ad is black (#0A0A0C) with white type and one orange accent (#FF6A1A) on the discount.
- Type: Inter Tight. BLACK FRIDAY in Black, the discount bigger in Black and in the accent colour, YOUR BRAND top left in ExtraBold capitals with wide spacing, the code in a rounded white outline pill (CODE in Medium, the code itself in ExtraBold).
- Layout: a big board on two steel legs with a catwalk and five floodlights on top. On the ad, the product stands on the left on a glossy black floor with a warm glow behind it; headline, discount and code stack on the right. At the end the board fills the width of the 4:5 frame, seen from below, with the road and light trails under it.
- Texture: everything is wet. The road mirrors the board, lamps and trails in broken, shimmering vertical streaks. The product is a glossy amber dropper bottle with a paper label reading YOUR PRODUCT, lit like a studio pack shot. Soft bloom on lights only, cool shadows, fine grain so the sky never bands.

#### How it moves

- Frame one is already at motorway speed: a car is overtaken in the next lane, an overhead lane sign and a street lamp whip over the top, reflector studs streak along the barriers and oncoming headlights stream out of the left edge.
- The car brakes the whole way and the camera pans onto the board. The trails slow with it, so it feels like time slowing down.
- At about 1.3 seconds the board's vertical slats turn one after another from left to right, each with a small mechanical overshoot, flipping the orange teaser into the ad. Each floodlight brightens as the wave passes under it, and warm light spills onto the frame, the legs and the wet road.
- The car rolls to a stop, the camera tilts up and settles with the ad big and readable, and the trails freeze into a long-exposure photo. The last second holds completely still.

#### Never

- A real store, a real brand, a real billboard company or a real city's skyline. The ad says YOUR BRAND until you put yours in.
- Fade or wipe the ad in. It flips in on turning slats, like a real tri-vision board.
- Neon glow, lens flares, star filters, rain particles or a shaky camera.
- Let the car stop dead or keep drifting in the last second.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a night highway seen from a car that is braking from motorway speed to a stop. Wet asphalt reflects everything in streaks; red tail-lights and white headlights stream past, a street lamp and an overhead sign whip over us. Ahead is a giant roadside billboard on steel legs with floodlights. It starts on an orange teaser saying "BLACK FRIDAY" and "[YOUR DATES]"; at 1.3 seconds its vertical slats turn in a wave and reveal my ad. Put my product photo where the demo says YOUR PRODUCT, my logo where it says YOUR BRAND, "[YOUR DISCOUNT]" big in [YOUR ACCENT COLOUR] and "CODE [YOUR CODE]" in a pill. The ad's light spills onto the road. End with the billboard filling the frame and readable. Nothing fades. Hold the last second still.
```

### 2. Teasers: Branded bag

![p6-02-11-branded-bag.gif](p6-02-11-branded-bag.gif)

A matte black shopping bag with your logo on it swings into a warm nude studio, catches on its rope handles and sways to rest, while "Black Friday is coming" rises in above it and the sale dates set below. It's the quiet luxury teaser boutiques, salons and beauty brands post the week before a sale. Wherever the logo goes it says YOUR LOGO, so it reads as a template you fill in. Use it for Black Friday teasers, "sale starts soon" posts, launch dates, holiday gifting, any shop that hands its customers a bag.

#### The look

- Palette: a warm nude seamless studio, wall and floor in one sweep (#ECDCCD in the soft pool of light behind the bag, #E2CBB8 around it, #D4BAA5 toward the edges, the floor a touch lighter at #E8D5C5). The bag is matte black paper (#181716) with a soft sheen across the top of its face. The logo is printed in warm white (#F2EEE8). Headline type in warm near black (#1D1814), the dates in a softer dark brown (#3A2F27).
- Type: Playfair Display. "Black Friday" in SemiBold, very large, "is coming" under it in Italic at the same size, the dates in Medium capitals, small and widely spaced, between two hairlines. The logo on the bag is two stacked lines in Medium capitals.
- Layout: the headline sits at the top, centred. The bag hangs in the middle of the frame, a bit more than half the width, seen slightly from the left so you get the face and a slice of the side, its two rope handles pulled up into a point toward the headline as if hung on a hook. Its soft shadow sits on the floor just below it, and the dates sit under the shadow.
- Texture: a real paper bag. Folded side gussets with a centre crease and the bottom triangle, a soft fold line low on the face where it was once folded flat, a turned-over top hem, fold edges that catch a thin line of light, matte black eyelets, twisted black rope handles with a soft fabric sheen that sit taut under the bag's weight. One soft key light from the front right, two thin rims from behind, a big soft light overhead for the floor shadow, fine grain over everything.

#### How it moves

- Frame one: the bag is already swinging in from the upper left, tilted, turning on its handles, as the camera starts a slow pull back.
- It drops onto an unseen hook and catches with a small bounce, the rope handles taking its weight, then swings like a real pendulum: past the middle, back, smaller each time. The bag lags a little behind its handles, so one handle goes slack and bows while the other pulls straight, and it slowly twists back to face the camera, a soft sheen sliding across the black paper as it turns.
- Just after a second, "Black Friday" rises in letter by letter from behind an invisible line, each letter springing up with a small overshoot. "is coming" follows the same way.
- The dates rise in under the bag and two hairlines draw out either side of them.
- The swing dies away and the camera lands. The last second holds completely still.

#### Never

- A flat bag, a cartoon bag or a glossy plastic one. It's matte paper with real folds, real thickness and real rope.
- A hand, a mannequin or a person holding it. The bag hangs on its own.
- Fade the headline in. It rises letter by letter.
- Loud colours, gradients, glitter, glow or confetti. The black bag is the only strong shape on the page.
- A real store's name or logo on the bag.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a matte paper shopping bag in [YOUR BAG COLOUR] with folded side gussets, eyelets and twisted rope handles pulled taut up to an unseen hook, in a warm seamless studio in [YOUR BACKGROUND COLOUR] with a soft floor shadow. Print my logo (attached) on the bag's face where the demo says YOUR LOGO. At frame one the bag is already swinging in from the upper left; it catches on the hook and sways to rest like a real pendulum while the camera pulls back. Then "[YOUR HEADLINE, e.g. Black Friday is coming]" rises in above it letter by letter in an elegant serif, and my dates "[START] – [END]" set below it. If I give you a discount or code, add it small under the dates. Nothing fades. Hold the last second still.
```

### 3. Stock alerts: Low battery alert

![p6-03-10-low-battery.gif](p6-03-10-low-battery.gif)

A moody studio shot of your product with a phone alert popping up above it: the pop-up everyone gets at 20% battery, rewritten as your sale. The alert says Black Friday and "Only 20% left at this price", the code button gets tapped, and a little "Code copied" pill drops in under your brand name. Use it for Black Friday and flash-sale posts, "almost sold out" stock alerts, discount-code drops, last-chance reminders.

#### The look

- Palette: a dark warm room (#0A0908 shadows, dark plaster around #2A241F) with hard window light from the left throwing slanted bars of warm light (#FFDCB8) across the back wall, and a soft warm glow on the wall behind the product. The product stands on a dark honed stone plinth (#1E1C1A with faint grey veins) that falls away to black at the bottom. The demo product is an amber glass dropper bottle with a gold collar, a black rubber bulb and a cream label (#E9E1D2) reading YOUR PRODUCT. The alert is light-mode phone glass: the scene behind it blurred and tinted to a soft light grey (about #D2D2D4), black text, system blue buttons (#007AFF). The pill has a green tick (#34C759).
- Type: Inter for everything on the phone UI, kept in real phone-alert proportions: "Black Friday" in SemiBold, the message in Regular, "Later" in Regular and "Use code BF30" in SemiBold, both blue. YOUR BRAND in small SemiBold caps, widely spaced, white, at the top. The label on the bottle in Manrope ExtraBold.
- Layout, top to bottom: YOUR BRAND, the "Code copied" pill just under it, the alert big in the clear space above the product, then the whole product on its plinth. Nothing covers the product. Everything that matters sits inside the middle 4:5 of the frame.
- Texture: a real product-photo light setup. One hard key through a window, a cool rim from behind, a soft shadow with an amber glint where the light passes through the glass, dust hanging in the light, a faint shaft of light in the air behind the product, a soft lens blur on the wall, fine grain.

#### How it moves

- Frame one is a close beauty shot of the product, already moving: the camera eases back and up and arcs round to the front, dust drifting in the window light.
- At about 1.3 s, once there's room, the alert pops up above the product: it springs from a little smaller than full size, overshoots a touch and settles. The moment it pops, everything behind it freezes dead (camera, dust, light), like an app frozen under a real system alert, and dims slightly. Its glass blurs the frozen shot behind it.
- At about 2.1 s the "Use code BF30" button is pressed (it darkens like a real tap). On release a "Code copied" pill drops in under YOUR BRAND, growing into place with a small bounce, and its green tick draws itself.
- Only the phone UI moves after that, and the last second holds completely still.

#### Never

- Let the alert cover the product. The product stays fully visible under it.
- A cartoon pop-up, a drop shadow, an outline or a dark box: it has to be the real light-mode alert, frosted, with hairline dividers and the same proportions as on a phone.
- Real phone-maker logos or fonts, or a real store's name.
- Fade the alert in or out. It pops.
- Keep the camera or the dust moving behind the alert. The shot freezes the moment it pops.
- A busy set or bright flat lighting. One hard window light in a dark room.
- Flashing, pulsing or blinking anything once it lands.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion: a moody product shot with a phone alert popping up above it. My photo [ATTACH YOUR PRODUCT PHOTO], cut out, stands on a dark stone plinth in a dark room, hard window light from the left, dust in the light. Drop my photo in where the demo shows YOUR PRODUCT. Start close, easing the camera back. At 1.3 s a light-mode frosted-glass phone alert springs in above the product (never covering it) and the shot behind freezes dead; real phone proportions, Inter: title "[YOUR SALE NAME]", message "[YOUR LINE]", buttons "Later" and "Use code [YOUR CODE]" in system blue. At 2.1 s the code button is tapped and a "Code copied" pill drops in under my logo [ATTACH YOUR LOGO]. Put my brand where the demo says YOUR BRAND. No fades. Hold the last second still.
```

### 4. Product ranges: Photo pile

![p6-04-12-photo-pile.gif](p6-04-12-photo-pile.gif)

Your product photos land on a bright orange table one after another as real instant prints and pile up. Then your hero product and its box drop out of the lens and land upright on the pile, the prints sweep out from under them, and the camera swings down into a proper product shot with a huge -30% and your code in front. It's the most-used product template style there is, rebuilt as a real 3D scene, so it looks shot rather than slid together. Use it for Black Friday and sale posts, new-drop teasers, "the whole range is on sale" promos, any shop with more than one product to show.

#### The look

- Palette: one saturated orange table (#F35A12) in bright studio light, white instant-print borders (#F3F0E9), a white cut-card discount (#F6F3EC), a black card for the code (#0E0E0F) with white type, and whatever colours your products are. The demo's products are code-built placeholders labelled YOUR PRODUCT: an amber dropper bottle and its white box (the hero), plus a candle in a cream ceramic jar, a gold lipstick and a black-lidded jar in the prints.
- Type: Inter Tight. The discount in Black (900) across most of the frame's width, CODE BF30 in ExtraBold, YOUR BRAND in Bold, small and widely spaced at the top.
- Layout: the pile is seen from above with a slight tilt and fills the frame. The end is a high three-quarter product shot: the bottle standing in front of its box in the top half (together about 60% of the width), the -30% lying on the table in front of them and the code card under it, all inside the 4:5 middle of the frame.
- Texture: every print is a real piece of card with thickness, a bevelled edge, a matte border and a glossy photo area that catches the softbox. One big soft key from the left: each print's shadow is soft and wide while it falls and tight once it lands, and the hero pair throws a long soft shadow to the right, crisp at the base. The amber glass has two tall highlight strips and a warm glow in its shadow. Real motion blur, a gentle vignette and fine grain.

#### How it moves

- Frame one: four prints already on the table, the next about to land and another dropping in big from the lens. The camera is already drifting and turning slowly.
- A new print lands every five or six frames with a slight spin. Each one slaps flat (one edge touches first), slides a touch and its shadow snaps in tight. The last one is your hero photo.
- The box drops out of the lens and lands upright on the pile, then the bottle lands in front of it with a small bounce and a rock.
- The prints sweep out from under them in a cascade, nearest first, each starting from rest and speeding off the frame, while the camera cranes down from overhead to the product angle.
- The -30% card drops straight down onto the table and slaps flat, then the code card under it, then YOUR BRAND rises in at the top. The camera eases to rest and everything holds completely still for the last second.

#### Never

- Flat photos sliding on a flat colour with drop shadows that never change. The prints have thickness and their shadows react to height.
- Fade anything in. Everything drops, lands, slides or rises out of a mask.
- Let the hero lie on its side or end up small. It stands, big, lit like a product shot.
- Confetti, sparkles, starbursts or a second discount number.
- Stock photos or real brands in the prints. Use your own product shots.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 Black Friday post (1080x1920, 30 fps) in Remotion with a real 3D scene on a [YOUR COLOUR] table. I'll give you my product photos, my logo, my discount, my code and my sale dates. Seen from above with a slight tilt, turn each photo into a white-bordered instant print with real card thickness and a glossy photo area; they drop in from the lens one every five frames with a slight spin, slap flat and pile up, each shadow tightening as it lands. Then my hero product (my main photo, cut out, standing, with a real soft shadow) drops onto the pile, the prints sweep out from under it and the camera cranes down to a high product-shot angle. A huge white "[YOUR DISCOUNT]" card and a black "[YOUR CODE]" card slap down in front of it. Put my logo where the demo says YOUR BRAND and my product photos wherever it shows YOUR PRODUCT. Nothing fades. Hold the last second still.
```

### 5. Giveaways: Spin to win

![p6-05-05-prize-wheel.gif](p6-05-05-prize-wheel.gif)

A chunky glossy prize wheel on a stand in a dark studio, the store "spin to win" pop-up rebuilt as a real game-show prop. It opens close on the chrome flapper rattling over the pegs while the wheel is a blur, the camera pulls back as it slows peg by peg, it teeters on 20% and tips over onto 70% OFF, and that segment warms up with an orange glow. The hub says YOUR BRAND, so it reads as a template you fill in. Use it for Black Friday and sale giveaways, "spin for your discount" promos, mystery-deal reveals, launch-day offers.

#### The look

- Palette: a near-black studio (#070708) with a soft warm lift behind the wheel (#22160F) and a faint orange spill from the right. Ten lacquered segments alternate vivid orange (#FF5E14, deepening to #E24A08 toward the hub) and gloss black (#141416 to #09090A), with white labels (#FFFFFF). Everything metal is mirror chrome: a thick rounded tyre round the rim, twenty ball-ended pegs sticking out of it, thin divider rods between the segments, the hub bezel, the flapper and its hinge. The stand and plinth are gloss black with a chrome lip, on a glossy black floor that reflects the wheel.
- Type: Montserrat. Labels in Black (10%, 30%, 50%, 20%, 70%), with OFF in ExtraBold, smaller and spaced a little wider, under the 70%. YOUR BRAND in Black on two lines on the hub, with a thin orange ring inside the chrome bezel.
- Layout: the wheel stands centred and fills most of the width, seen from a slight three-quarter angle so the tyre's thickness and the pegs read. Labels sit upright when their segment is at the top. The flapper hangs from a chrome post at twelve o'clock. The hub is fixed, so YOUR BRAND stays sharp while the wheel spins round it.
- Texture: a real product-shot light setup. A big soft key from the front, crisp white strip lights and one orange strip behind that draw lines along the chrome, a clear lacquer coat on the segments, a soft contact shadow under the plinth, gentle lens blur and real motion blur on the close-up, a subtle grade and fine grain.

#### How it moves

- Frame one is a close-up of the flapper being knocked by the pegs, the segments and labels streaking past below it.
- The camera pulls back and swings round to the front as the wheel slows. The labels come out of the blur and the flapper's clicks get further and further apart.
- The last peg leans on the flapper and bends it right back. The wheel nearly stops on 20% and hangs there.
- It tips over: the flapper snaps off the peg and wobbles, the wheel rolls on onto 70% OFF until the next peg taps the flapper, then rocks back a touch into the gap and stops.
- The 70% OFF segment warms up from inside with an amber-orange glow (#FF8A1E at its hottest) and a soft warm bloom that grows over about a second, its label going white hot, while the other segments dim a little. The camera eases to rest and everything holds completely still for the last second.

#### Never

- A flat 2D wheel or a pie chart. It's a physical prop with a tyre, pegs, a flapper and a stand.
- Spin at a constant speed and stop dead, or slow down smoothly with no peg clicks.
- Flash the winning segment or pulse it. The glow grows and then holds.
- Confetti, sparkles, light bulbs chasing round the rim or neon.
- A real store's name or logo on the hub.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a chunky glossy prize wheel on a black stand in a dark studio with a glossy reflective floor. Ten lacquered segments alternate [YOUR COLOUR] and black with bold white labels "[YOUR OFFERS]", a thick chrome tyre with chrome pegs round the rim, a chrome flapper hinged at the top, and a fixed black hub reading "[YOUR BRAND]". At frame one the camera is close on the flapper rattling over the pegs while the wheel is a blur. The camera pulls back as it slows peg by peg; it teeters on a small prize, then tips onto "[YOUR BEST OFFER]" and that segment slowly glows. Put my brand where the demo says YOUR BRAND. Nothing fades. Hold the last second still.
```

### 6. Deadlines: Countdown widget

![p6-06-13-countdown.gif](p6-06-13-countdown.gif)

Your product on a soft pastel set with real phone UI laid over it: a white countdown widget ticking down the days, hours, minutes and seconds, and a browser search bar typing your web address. It is the "hurry, it ends soon" post shops put up in the last days of a sale, made to look like a clean product shoot instead of a flyer. Use it for "sale ends in" posts and stories, last-day pushes, launch countdowns, flash sales, any deal with a deadline.

#### The look

- Palette: a seamless pastel-blue studio (#A9CDEB, a touch lighter in the middle, a soft vignette at the edges) with fine grain so it never bands. A two-tier round plinth in pale plaster white (#EEF4FA) and a big round backdrop disc standing behind the product (#E4F0FB). One small glossy accent ball in a deeper sky blue (#8DBAE4). The demo product is a chunky clear glass bottle of amber liquid (golden #E9A04A low in the bottle, deeper #C4651C at the top and edges) with a satin black cap (#131417), a thin chrome collar and a cream paper label (#F6F3EC) with a fine printed border that reads YOUR PRODUCT.
- UI: iOS-like and generic. Near-white cards (#FFFFFF at 95%) with big rounded corners and a soft blue-tinted shadow. Ink #0D1117 for the digits and the heading, cool grey #8A93A2 for DAYS, HRS, MIN and SEC, hairline dividers #E3E7ED, a small red live dot (#FF3B30), and system blue (#0A84FF) only for the typing caret and the autocomplete highlight. The YOUR BRAND wordmark is deep navy (#13233A).
- Type: Inter throughout. The widget heading "BLACK FRIDAY ENDS IN" in ExtraBold, the digits in ExtraBold at about 145 px, the unit labels in SemiBold spaced wide, the web address in SemiBold, the placeholder in Medium. YOUR BRAND in ExtraBold caps with very wide letter spacing.
- Layout: YOUR BRAND small and centred at the top. The countdown widget right under it, nearly the full width: the heading with its red dot on top, then four columns (DAYS, HRS, MIN, SEC) split by thin hairlines. The product stands centred in the middle on its plinth, nearly half the frame wide, with the disc behind it like a halo. The search bar sits over the front of the plinth near the bottom, so the UI and the shot overlap like a real post.
- Texture: a real product-shoot light setup. A big soft key from high behind on the left, so the bottle glows and throws a soft shadow toward you with a warm amber tint in it, a soft front fill on the label, crisp highlights down the glass edges, a soft satin reflection of the bottle in the plinth top, a subtle grade and fine grain.

#### How it moves

- Frame one: the camera is already swinging round the product, pushing in and craning down, and the white pill at the top reads "BLACK FRIDAY ENDS IN". The search bar shows its grey placeholder.
- The pill springs open into the full widget, overshooting a little and settling. Each column's digits spin down like a slot reel with a soft vertical blur and lock one after another: 02, 14, 38, 00.
- Main beat: the seconds roll from 00 to 59 as the minutes flip from 38 to 37. After that the seconds tick down every half second, each digit rolling in from above with a small overshoot.
- The search bar takes focus, slides its text to the left and types "yourb". The rest of the address appears highlighted as an autocomplete, then it's accepted: the highlight shrinks away and the full address glides back to the centre.
- The camera eases to rest on a hero three-quarter angle with the label facing you, and everything holds completely still for the last second.

#### Never

- A huge flat number on a flat background, or a calendar. The product shot is the hero and the countdown is phone UI over it.
- Fade the widget in. It grows out of the pill.
- Snap the digits from one number to the next. They roll.
- Real phone-maker fonts, logos, status bars or a real store's name.
- Let the seconds or the caret keep ticking or blinking in the last second.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 Black Friday countdown post (1080x1920, 30 fps) in Remotion. I'll send my product photo(s), logo, discount, code and sale end date. Put my product where the demo shows YOUR PRODUCT: cut it out cleanly and stand it on a pastel plinth in a soft [MY COLOUR] studio with a round backdrop disc behind it, soft shadow and a slow camera drift. Over it, generic iOS-style phone UI in Inter: my logo small at the top where the demo says YOUR BRAND, a white pill "BLACK FRIDAY ENDS IN" that springs open into a countdown widget with DAYS, HRS, MIN, SEC on rolling digits counting down to [MY END DATE], a line for "[MY DISCOUNT] with code [MY CODE]" if it fits, and a search bar that types [MY WEBSITE]. Nothing fades. Hold the last second still.
```

### 7. Gift shops: Basket fill

![p6-07-14-basket-fill.gif](p6-07-14-basket-fill.gif)

A top-down shot of a black wire shopping basket on a soft pink backdrop. The shop's products drop in one after another, bounce and settle, then "You're still shopping... right?" lands above the basket with a playful bounce and a discount code pops up. Wherever the store name goes it says YOUR BRAND and the hero box says YOUR PRODUCT, so it reads as a template you fill in. Use it for Black Friday and Cyber Monday posts for beauty, skincare, candle and gift shops, "sale extended" and last-chance reminders, gentle "you left something in your cart" nudges in Stories.

#### The look

- Palette: a soft pink paper backdrop (about #F9B2C4 on screen) with a fine paper grain. All type in deep raspberry (#7C0E32). The code sits on a big glossy deep raspberry pill (#6A092B) in white. The basket is black powder-coated wire (#060607) with welded joints, a rolled rim, thin bright highlights along every wire and pink rubber grips (#E07494). The products are simple and generic: a warm white box (#F6F2EE) printed in raspberry, a cream candle in clear glass, an amber dropper bottle with a gold collar, a white hand cream tube with a raspberry cap, a gold lipstick with a red bullet (#BF1A3A), a jar with a pink lid, a pink perfume with a gold cap and a red nail polish.
- Type: Young Serif for the two-line headline (the wider line about 80% of the frame width) and for YOUR PRODUCT on the box. DM Sans Bold in widely spaced capitals for BLACK FRIDAY and YOUR BRAND. DM Sans Black for CODE BF30.
- Layout: BLACK FRIDAY small at the top, the headline under it, the pill under that, the basket filling the middle at about 80% of the frame width with its long side across and its handles folded out to the sides, YOUR BRAND small at the bottom. Everything sits inside the middle 4:5 band.
- Texture: one big soft light from the top left, so the wire mesh throws a crisp grid shadow down and to the right. Soft contact shadows under every product, real reflections on the glass and gold.

#### How it moves

- Frame one: the camera is low over the basket, already rising and slowly straightening. The white box hangs in the air above the basket about to drop, and the candle is still bouncing.
- Products drop in from above the frame, about one every quarter second. Each one tumbles in, lands on an edge, slaps flat, hops once and rocks to rest, nudging its neighbours, and the basket gives a tiny jolt with every landing.
- At about 1.5 seconds the headline drops onto the pink in three pieces ("You're still", "shopping...", "right?"), each with a quick squash and a little wiggle.
- The CODE BF30 pill pops up off the paper with a springy overshoot and lands back with a little bounce, then one last bottle is tossed in and lands on top of the jar.
- The camera keeps rising until the whole post is framed, then everything holds completely still for the last second.

#### Never

- Real brands, logos or recognisable packaging. The products are plain generic shapes with YOUR PRODUCT or ordinary words on them.
- Products that pass through the basket or each other, float, or stop dead in the air. Everything lands and settles.
- Type that fades in. It drops and squashes.
- Clutter: no confetti, sparkles, price stickers or extra badges. One line, one code, one brand.
- A flat 2D basket, or a basket with no shadow. The grid shadow is what makes it real.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene seen from straight above: a black wire shopping basket on a soft [YOUR BACKGROUND COLOUR] paper backdrop, one big soft light from the top left so the mesh throws a soft grid shadow. I'm attaching my product photo(s), logo, discount, code and sale dates. Drop my products into the basket one by one from above the frame, about every quarter second: each lands on an edge, slaps flat, hops and settles against the others. Put my product photo where the demo shows YOUR PRODUCT. Then "You're still shopping... right?" drops onto the backdrop above the basket with a playful squash, and a pill reading "[YOUR CODE]" pops up under it, my dates small nearby. Put my brand where the demo says YOUR BRAND. The camera rises gently. Nothing fades. Hold the last second still.
```

---

## Part 5: the looks of famous YouTube channels

The signature looks of famous YouTube channels, rebuilt in code with your own content. Each card says whose videos inspired it.

Tap a style to open its card.

### 1. Big ideas: Glow World

![glow-world.gif](glow-world.gif)

A flat, glowing illustrated world that makes an invisible idea feel like a place you could visit. Here a crystal "AI core" floats over a violet grid island in space, cracks open into two halves, and the inside lights up: a white-hot core, circuit traces and little dots riding orbit lines, with warm light spilling over the grid. Use it for turning an abstract idea into one bright, beautiful scene: science, health, money, how AI works. The look is inspired by Kurzgesagt's videos ([youtube.com/@kurzgesagt](https://youtube.com/@kurzgesagt)).

#### The look

- Palette: deep violet space (#140C40 at the top to #2A1E78), a violet grid floor (#3C30A0) with soft darker grid lines (#2A1D8D) and a fine dot texture, a hot magenta crystal (#FF5FB2 lit, #E2369A mid, #6F1A7E in shadow), and an inside that goes orange (#F36A23) to yellow (#FACB22) to white. Teal (#3BE3C6) only as a small accent.
- Shapes: everything is flat colour with rounded corners and no outlines. Each object gets two or three flat tones, a lit crescent or streak on the side facing the light, and a sprinkle of tiny dots for texture. Shadows lean violet, never grey.
- Light: soft glows are the signature. The crystal has a magenta halo, the core blooms warm light over the grid, and faint soft rays fan out from behind it.
- Depth: separate layers at different distances: stars and far rocks, the grid island, the crystal, floating specks, then dark rounded rocks and plants right in front of the lens.
- Type: one small rounded label pill, Nunito ExtraBold at about 46 px, white on deep violet with a yellow dot.

#### How it moves

- Frame one is already the full world: the crystal floats over its pedestal, energy pulses run in along the cables, and the camera is already pushing in, with the near rocks sliding faster than the far stars.
- A seam of light zips down the crystal's front and it shudders, squashes a touch, then springs apart into two halves with a small overshoot. One half swings round to show its cut face; the other keeps just a sliver of its inside showing, so you can tell they were one piece.
- The core ignites: the glow blooms with a bounce, circuit traces draw outward, the orbit lines draw on, and two dots pop onto them and ease to a stop.
- The label pops in with a little overshoot. Then the pedestal ring flips from teal to warm and power runs back out along the cables, so the world ends switched on.
- The camera settles and the last second holds completely still.

#### Never

- Their bird, their characters, their logo or any scene from their videos.
- Outlines, gradients that look 3D-rendered, glossy reflections or realistic textures.
- Lens flares, particle bursts or neon. The glow stays soft and comes from the object.
- A planet with continents, or more than one short label.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion in a flat, glowing illustrated style: no outlines, rounded shapes, two or three flat tones per object, a fine dot texture, and soft glows. The scene is a floating violet grid island in deep violet space with small round stars, far floating rocks, and dark rounded rocks and plants close to the camera, all on separate layers so a slow push-in gives real parallax. At the centre, [YOUR OBJECT] floats over a small pedestal. Around 1 second a seam of light cracks down it and it springs apart into two halves; the cut face shows [WHAT'S INSIDE], glowing, with thin orbit lines and dots riding them, and warm light blooms over the grid. Then one rounded label pill pops in: "[YOUR LABEL]". Everything springs, nothing fades, and the last second holds still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 2. Character stories: Flat Cartoon

![flat-cartoon.gif](flat-cartoon.gif)

A flat vector cartoon in side view: a big-headed founder in a bright flat office, pitching a sales chart on a whiteboard with a window onto a flat city skyline behind him. It's the look the biggest story explainer channels use to act out what happened, so a business moment plays like a scene with a person in it instead of a slide. Here the line climbs, the board cracks and drops off one pin, the line crashes, he panics, and a caption card lands the point. Use it for telling a story or a "what if" with characters. The look is inspired by The Infographics Show's videos ([youtube.com/@TheInfographicsShow](https://youtube.com/@TheInfographicsShow)).

#### The look

- Palette: a pale blue-grey wall (#E3EDF6) with a slightly darker lower band, a bright cyan floor (#30ABD5) with long lighter stripes. An indigo suit (#4D4A91, darker #352A6E on the shaded side, lighter lapels #625EAC) with a magenta tie (#DF1690). Peach skin (#F7B797) with a flat darker band down the back of the face (#E59676). Deep navy hair (#322664) with a shade copy and one lighter swoosh. A sky-blue window with a skyline in pale blue, lavender and indigo. Sticky notes in yellow, pink, teal and orange. Red (#F0384F) is saved for the crash.
- Character: a big head with small dark oval eyes, short brows, a small nose line and a simple mouth; mitten hands with short rounded fingers; flat clothes with one shaded side. No outlines round the body.
- Detail: thin dark lines only where they help (the board crack, lapel edges, the ear curl, the scribbles on the notes).
- Type: Montserrat ExtraBold in dark navy (#2B2452), on the board as a small "SALES" label and on a white rounded caption card with a flat blue drop shadow. One short caption, very big.
- Shadows: hard and flat, offset to one side, never blurred.

#### How it moves

- Frame one is already the scene: he's mid-pitch, talking and pointing at the board, and the line is climbing.
- The line climbs dot by dot. Then the board cracks, the right pin pops out and the board drops and swings on its left pin while the line crashes as a fat red zigzag arrow.
- His eyes pop into big whites, his mouth drops open and his arms fly up with fingers spread. The sticky notes and papers flutter off and land flat on the floor one after another, and a sweat drop pops on his head.
- The white "WEEK 2" card pops in with a small overshoot, and everything holds completely still for the last second.

#### Never

- Recognisable characters, mascots or real people, a channel logo or a watermark.
- Gradients, soft glows, blur or 3D-looking shading. Every colour is flat.
- Thick black outlines round everything. Detail lines stay thin and rare.
- More than one caption card, or long words on it.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion: a flat vector cartoon in side view. A bright flat office: pale wall, cyan floor, a window onto a flat city skyline, and a whiteboard with a line chart about [YOUR TOPIC]. A big-headed character stands in front, pointing at it: small dot eyes, mitten hands, flat clothes with one shaded side. The line climbs dot by dot, then the board cracks, drops off one pin and swings while the line crashes as a fat red zigzag arrow. His eyes pop, his arms fly up, sticky notes flutter to the floor, then a white rounded card pops in: "[YOUR CAPTION]". Flat colour, hard shadows, no fades, last second completely still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 3. Plans: Hologram

![hologram.gif](hologram.gif)

A whole place rebuilt as a glowing ice-blue hologram on black, the investigative-documentary shot that shows exactly where things were and how a plan moved through them. Here it's a small data-centre campus: the camera orbits in, one truck flips to red, and a red route draws from the gate to the loading dock it used. Use it for showing where something happened or how a plan played out. The look is inspired by Fern's videos ([youtube.com/@Fern-tv](https://youtube.com/@Fern-tv)).

#### The look

- Palette: near-black #03070D with a faint deep-navy haze (#172734) behind the model. The model is translucent ice blue: frosted roofs glowing pale (#85C9FB), walls a step darker (#69B3E8) that sink to deep blue (#0C3F78) at the base, and thin glowing cyan edge lines. Vehicles are dark navy glass outlined in saturated cyan, with bright cyan wheel rims and lights. One accent only: hot red glow (#CF3538 body, near-white red cores) for the one thing that matters.
- Type: JetBrains Mono. SemiBold at about 30 px in near-white #EEF8FF for the name, Regular at about 27 px in a dim blue-white for the time under it. Each label hangs on a thin white hairline with a small ring dot on its point.
- Layout: one model of the whole place from a high three-quarter angle, filling the width, with black above and below it. Labels sit in that black, one above the model and two below, each on a straight vertical hairline from its point, never on top of the bright model.
- Texture: a fine frosted speckle on every surface, brighter fresnel edges where surfaces turn away, soft bloom on the lines and vehicles, a glossy black floor with a faint mirror reflection and bright cyan pools of light under each vehicle, and low fog lying on the floor.

#### How it moves

- Frame one: the model is already lit and the camera is already orbiting and pushing in.
- The camera orbits about 35 degrees and lowers a little as it pushes in, easing to a full stop by four seconds, so the buildings, vehicles and fog layers slide past each other in depth.
- At one second the key truck's edges brighten, then a hot scan line runs down its length and leaves it glowing red, and the light pool under it turns red with it.
- A red route draws along the ground from the gate to the dock with a bright head. A ring lands where it ends and the dock door turns red.
- Labels: the dot pops on the point, the hairline grows in a few frames, the words rise out of a mask with a small overshoot.
- Then everything holds completely still for the last second.

#### Never

- Realistic textures, faces, logos or real company and vehicle marks. It's a model, not a photo.
- More than one red story. Red is only for the vehicle, the route and where it ends.
- HUD clutter: screen grids, scanlines over the frame, glitches, flicker, particles or lens flares.
- Labels sitting on the bright model, or more than three of them.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a hologram model of [YOUR PLACE] on black. Everything is translucent ice blue: speckled frosted fills, pale on top and deep blue at the base, brighter fresnel edges, thin glowing edge lines, soft bloom, a glossy black floor with cyan pools under vehicles, and low fog. Add [YOUR BUILDINGS AND VEHICLES] and tiny mannequin figures. From frame one the camera orbits and slowly pushes in. At one second a scan line runs down [THE KEY OBJECT] and leaves it glowing red, then a red route draws from [START] to [END] and a ring lands there. White mono labels on hairlines, in the black: [LABEL 1], [LABEL 2], [LABEL 3]. Hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 4. History maps: Red Relief

![red-relief.gif](red-relief.gif)

A black relief map seen at a low angle, the look history channels use to show where a story happened. The land is dark and embossed, lit low from one side, a thin white grid sits on the sea, one region floods glowing red, a white card drops onto it, and a neon red route draws out to the next place, breaking into dashes where it crosses water. Use it for where a story happened and how it moved: a route, a company's spread. The look is inspired by IMPERIAL's videos ([youtube.com/@IMPERIALYT](https://youtube.com/@IMPERIALYT)).

#### The look

- Palette: pure black sea (#030303) under thin white grid lines. Land in charcoal relief, near black in the hollows (#0A0A0A) up to soft grey-white on the lit slopes (#A8A8A8), with a fine crumpled grain everywhere. One region in glowing red, deep red in its valleys (#9A0A14) to bright red on the lit slopes (#FF5A50), with a bright red edge line (#FF4D47) and a soft red haze spilling out over the sea. The route is neon red (#FF2933) with a hot pale-pink core. Borders are white dashes. That one red and the white are the only colours.
- Type: place names in white marker capitals (Permanent Marker), slightly worn like chalk, with a soft white glow, lying on the map in perspective. The card's small captions in an engraved book serif (IM Fell English SC).
- The card: off-white paper (#EDEAE3) with a thin double frame in dark ink (#24221F), a round engraved seal (beaded ring, laurel wreath, a hatched emblem, here a helmet), a short caption above and a date below, and a small red tag (#C2232E) pinned to the top corner.
- Layout: the camera looks across the map, tilted about 50 degrees off straight down. The red region fills the lower half, the destination sits in the upper third, the card rests on the region beside its place name. The bottom fifth is just sea and grid.
- Texture: real elevation, exaggerated, lit by one low light from the west. The far edge goes soft (a tilt-shift blur), the corners fall dark, and a fine still grain sits over everything.

#### How it moves

- Frame one is already the relief map in a slow push and turn, with the region's thin red outline and its white dashed border already on.
- The first place name writes on in chalk, left to right.
- At one second the region floods red outward from its capital in about half a second, a thin hot rim on the front, the red haze lighting each coast as the flood reaches it.
- A white card drops onto the region, slaps down and its tilt springs flat, with a soft shadow under it.
- The route then draws out of the capital, over the dashed border and across the land, breaks into glowing dashes over the sea, and lands on the destination: a white dot springs in, one ring ripples out and the second name writes on.
- The camera eases to rest, and the last second is completely still.

#### Never

- A globe, satellite imagery or a flat vector map. The land is real relief in black and grey.
- Real portraits or faces on the card. An engraved seal, emblem or object only.
- A second highlight colour, or gradients and textures on the sea.
- Particle bursts, lens flares or crossfades. The flood and the route draw on; nothing fades in.
- More than three or four labels on screen.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a black embossed relief map of [YOUR REGION] from free open elevation data. Exaggerate the height and light it low from one side, so the land is charcoal with grey-white ridges and a fine grain. The sea is pure black under a thin white grid. The camera is tilted about 50 degrees and slowly pushes in and turns. [YOUR TERRITORY] has a thin glowing red outline from the first frame, then floods glowing red outward from [YOUR START] at one second. A white card with an engraved emblem drops onto it. A neon red route then draws to [YOUR DESTINATION], in dashes over water. Place names in white, chalky marker capitals. Hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 5. Faceless stories: Ink Doodle

![ink-doodle.gif](ink-doodle.gif)

A hand-drawn doodle explainer: thin black ink lines with a slight wobble, a round-headed stick person with messy brown hair, and flat colour in a plain, simple setting. It's the look of the fastest-growing faceless explainer channels right now, because it makes any question feel like a story you can picture. Here it asks what people did while waiting before phones: a guy waits on a bench at a bus stop, a gust blows pages, leaves and a hat past him faster and faster, a phone pops up, a red X slashes across it, and he shrugs. Use it for faceless explainers, "what was it really like" stories. The look is inspired by Ink Explainer's videos ([youtube.com/@Inkexplainer96](https://youtube.com/@Inkexplainer96)).

#### The look

- Lines: one near-black ink (#1D1B1A), thin, with a gentle hand wobble and round ends: about 3 to 4 px at 1080 wide on the setting, 6 to 7 px on the character, so the person is always the boldest drawing in frame. No thick outlines, no shading, no gradients, no shadows.
- Palette: flat and simple. A pale sky blue (#A9E2EC) with white outlined clouds, a soft green hill line, a grass verge (#7DB25C), a warm grey pavement (#D2CEC5) with thin slab lines, a grey road (#7E848B) with white dashes. A tan wooden bench (#B07A4C) on dark legs, one leafy green tree (#6CA555), a bus-stop sign with a little yellow bus drawn on it.
- People: a big pure white round head, two black oval eyes, short brows, a small mouth. Messy brown hair (#6A4126) in curved, flicking tufts with a few darker strands. The body is a single stick line, with stick arms and legs, white mitten hands and small black oval feet.
- Setting: side-on, like a stage. Sky on top, the ground in flat bands, one hero object (the bench) in the middle, one landmark each side.
- Movement marks: three thin speed lines trailing anything that flies, and long curly wind strokes for a gust.
- Type: one small handwritten label in Patrick Hand, black capitals in a white box with a wobbly black border.
- Accent: a bright red (#E1191F) marker X, saved for the punchline.

#### How it moves

- Frame one is already the full scene: he slumps on the bench, half-lidded, hands on his knees, looking down the road for the bus, while a light breeze tumbles a page and a leaf past and lifts his hair.
- The lines boil gently, as if each frame was redrawn by hand, and the camera pushes in slowly.
- The gust builds: the tree bends, the sign rattles, his hair blows back and he grabs the sides of his head with his eyes squeezed shut. Pages, leaves and a hat whip past, each one faster than the last, some behind him and some in front.
- The wind drops, a phone pops up beside him with a small overshoot, and two quick red marker strokes slash an X across it. The phone knocks on each stroke.
- He throws his hands out into a shrug: palms open, brows up, mouth open. Then the boil stops and the last second holds completely still.

#### Never

- Thick outlines, gradients, shading, drop shadows or textures. Flat fill and thin ink only.
- Detailed faces, noses or realistic bodies. Round heads and stick limbs.
- Their characters, logo, watermark or a scene copied from their videos.
- Line boil in the final hold, or more than one short handwritten label.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion in a hand-drawn doodle explainer style: thin near-black ink lines with a slight wobble, flat colour fills, no shading, gradients or thick outlines. A simple side-on scene: a flat sky with outlined clouds, the ground in flat bands, and [YOUR SETTING]. In the middle, a stick person with a big white round head, dot eyes, simple brows and messy brown hair. [YOUR STORY BEAT, for example a gust blows pages and a hat past while they hold their head]. Then [YOUR OBJECT] pops up with a small overshoot, a red marker X slashes across it in two strokes, and the person shrugs. Add one small handwritten label in a white box: "[YOUR LABEL]". Let the lines boil gently, then stop and hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 6. Epic opens: Deep Time

![deep-time.gif](deep-time.gif)

A cinematic space simulation in a letterboxed frame, the look of the deep-time documentaries that jump a billion years in one cut. A black hole with a thin bright ring pulls a passing star apart into a glowing orange stream that wraps around it, while one small grey caption ticks the year forward. Use it for the epic open or a time jump: "where this is going", "10 years from now". The look is inspired by Stargaze's and melodysheep's videos ([youtube.com/@Stargaze_youtube](https://youtube.com/@Stargaze_youtube), [youtube.com/@melodysheep](https://youtube.com/@melodysheep)).

#### The look

- Palette: near-black space (#070504) with fine white star points at different strengths. The gas is one fire ramp: thin edges are a dark ember (#613821), the body burnt orange (#B26D3C), bright parts amber (#EEB86F), and the densest gas burns to near-white (#FCFADA). The shadow is pure black, rimmed by a glowing white-gold ring (#FFF1E0) with a warm glow. Nothing else gets colour.
- Letterbox: solid black bars above and below, so the picture sits in a tall window like a film frame.
- Gravity does the design: the far side of the disk bends up and over the top of the black hole, and the near side of the disk crosses in front of the shadow and hides the ring behind it.
- The ring is never an outline: a hairline core tight on the shadow's edge with a soft warm glow, burning brightest where the disk's light falls on it and fading where the gas is dark.
- Texture: the gas is smoke, not sand. A dense volumetric body with fine glowing grains on top. Fresh gas pouring off the star burns white-hot and billows out to orange and red edges, then cools to a deeper orange as it circles. A soft bloom sits around the bright parts.
- Type: one caption line in Source Sans 3 Regular at 30 px, light grey (#B6B6B4), centred in the lower bar: "Year 1,000,000,000 | A wandering black hole reaches the star".

#### How it moves

- Frame one is already the black hole: the disk is spinning, its far side arched over the top, the star sits close in front with a first thin wisp already pulled toward the hole, and the camera is pushing in and drifting round while dust drifts past the lens.
- The star stretches toward the hole, then at about 1.3 seconds it tears open: its body snaps long and pours out a bright stream.
- The stream falls in, swings up the side, passes behind the hole (where gravity bends it into a bright arc over the top) and wraps round the front, closing a ring of fire. What is left of the star stays as a bright knot, still feeding the stream.
- The caption's year rolls up and lands on 1,000,000,000 ("Year" steps aside and the "1," springs into the gap), then the plain line joins it after a thin divider.
- Time slows to a stop as the camera settles, so the last second holds completely still, like a photograph.

#### Never

- A planet with continents or a globe, lens flares, light streaks across the frame, or big titles.
- Any colour beyond black, white, grey and the one fire orange.
- Their footage, music, channel names or caption wording.
- A star that simply fades out. It has to be pulled apart.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion as a real 3D space simulation, letterboxed with solid black bars above and below. Near-black space, fine stars, drifting dust. In the middle, a black hole: a pure black shadow rimmed by a glowing white-gold ring that burns brightest where the disk lights it, and a smoky orange disk bent up over the top. [YOUR OBJECT] sits close in front; around 1 second gravity tears it into a white-hot smoky torrent that cools to orange and red as it wraps around the hole. The camera pushes in and time slows to a stop for a still last second. One small light grey caption in the lower bar: "[YOUR YEAR OR TIME] | [YOUR LINE]", the year rolling up first. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 7. What ifs: Neon Silhouette

![neon-silhouette.gif](neon-silhouette.gif)

A moody, film-lit 2D room where the character is a black silhouette with a thin red rim of light. Here someone is still at their desk at dusk, a big window behind them full of sunset skyline, a hanging lamp pouring a dusty cone of light onto a flip clock that reads 21:59. The clock flips to 22:00, the typing stops, and the head turns to camera with two wide white eyes. Use it for "what if" and POV stories that need mood. The look is inspired by Ifverse's videos ([youtube.com/@IfverseTales](https://youtube.com/@IfverseTales)).

#### The look

- Palette: a dusky plum room (#48304F near the window falling to #170F1D in the corners), a sunset sky that runs indigo (#2F2A57) to rose (#B3687C) to orange (#EE8F67) to a pale peach horizon (#FFD7A0), a hazy mauve far skyline and a dark plum near skyline with small warm lit windows (#FFC383). The figure is near-black (#08070B) in a teal hoodie (#2B6470). The rim light is a hot coral red (#FF5A44). The lamp light is a warm cream (#FFE2B4).
- The figure: a big round black head, a thin stick neck, stick legs, simple clothing in one flat colour with a few thin fold lines and white drawstrings. No face, only two simple white eyes. The rim is a red copy of the silhouette nudged towards the light, with a soft glow, so it shows as a thin crescent on the side facing the sunset.
- Light: two sources. The low sun behind the window backlights everything (warm bloom round the window, faint sun rays, a red rim on anything in front of it). The hanging lamp throws a soft-edged cone with dust floating in it and a pool of light on the desk. A cool glow spills off the laptop screen.
- Finish: soft haze over the skyline, a slightly soft background (a touch of blur on the sky and city), a strong vignette, black letterbox bars at the top and bottom, and fine film grain.
- Depth: separate flat layers at different distances: sky, far skyline, near skyline, the wall and window frame, the lamp, the figure and desk, and an out-of-focus potted plant right in front of the lens.
- Props: flat shapes with one lit edge. The flip clock is a dark body with a warm lit edge, two cream ring-bound pages with grey rings, stacked page edges peeking out underneath, and big heavy black digits (Rubik ExtraBold, about 86 px).
- Type: one small label at the top in widely spaced capitals, Oswald SemiBold at about 46 px, warm white with a faint red glow.

#### How it moves

- Frame one is already the whole lit room: the figure is typing with tired, half-lidded eyes, dust drifts in the lamp light, and the camera is already pushing in slowly, so the front leaves slide fastest and the sky barely moves.
- The minute page lifts, swings up over the rings and drops behind the clock (59 becomes 00), and the hour page follows a beat later (21 becomes 22). The clock gives a tiny hop on each flip and the camera nudges in.
- The typing stops. The head snaps round to camera with a small startle, the eyes sliding across the head and springing wide open.
- The label pops in, the city's windows switch on in three quick clusters, and the figure blinks.
- Everything eases to rest and the last second holds completely still: no dust, no drift, no flicker.

#### Never

- A detailed face: no mouth, nose or eyebrows unless the story needs one tiny line. Two white eyes do the acting.
- Thick outlines, realistic textures or 3D-rendered shading. Shapes stay flat, light does the mood.
- A light that flickers in the last second, lens flares, particle bursts, or neon tubes. The only glow is the rim and the light sources.
- Copying a channel's characters (their red-hoodie hero, their cast), logos or scenes.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion in a moody, film-lit flat 2D style: black round-headed silhouette characters with two simple white eyes and a thin coral-red rim light with a soft glow, a dusky plum room, a big window onto a hazy sunset skyline, a hanging lamp with a dusty light cone, bloom, a vignette, letterbox bars and fine grain. Put the sky, city, room, lamp, character and a blurred foreground plant on separate layers so a slow push-in gives real parallax. The scene: [YOUR CHARACTER] at [YOUR PLACE], doing [WHAT THEY'RE DOING]. Around 1 second, [YOUR TRIGGER] and their head snaps round to camera, eyes springing wide. Then one small, widely spaced capitals label pops in at the top: "[YOUR LABEL]". Nothing fades, and the last second holds still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 8. POV: POV Doodle

![pov-doodle.gif](pov-doodle.gif)

A painterly POV doodle: thick wobbly brown marker lines, a big white round head with very expressive eyebrows, muted grey-green, teal and sand fills, and a dry-brush paper texture over everything. It's the look of the "your life as..." channels, because a plain white face that can go from smug to falling apart in a second sells any situation. Here a founder types at his laptop while empty coffee cups get tossed onto a tower beside him and the days tear off his wall calendar faster and faster, until DAY 100 lands and he stares straight at you with a sweaty grimace. Use it for "your life as" and POV stories. The look is inspired by Hypothetically's videos ([youtube.com/@HypotheticallyHQ](https://youtube.com/@HypotheticallyHQ)).

#### The look

- Lines: one dark-brown marker ink (#33201C), thick and slightly wobbly, with a width that breathes a little along every stroke and slightly rough edges: about 13 px on the head and body, 25 px for the stick arms, 7 to 9 px on props. Never thin, never black, never a clean vector line.
- Palette: muted and flat. A grey-green wall (#B2B392), a teal hoodie (#5B8E86) with a darker hood (#4A776F), a sand desk (#CDBD95 top, #B5A27A front), a dark grey laptop (#4B4B4B), white paper cups with brown sleeves (#8E6F55), and one brick red (#9A443C) for the calendar strip and the final number. No bright or saturated colour anywhere.
- People: a big soft white round head (#ECEBE7) with no hair, dot eyes, thick tapered eyebrows that do all the acting, and a simple line mouth. When things go wrong the eyes open into white rings with tiny pupils, bags draw in under them, the mouth becomes a gritted-teeth grimace and pale blue sweat drops pop out.
- Texture: a dry-brush paper grain laid over the whole frame in soft light, so every flat fill looks painted.
- Type: one hand-lettered caption at the top in Mansalva, in the same brown ink. The calendar's DAY and number use the same hand.
- Layout: the character square to camera at the centre, the calendar on the wall to one side, the cup tower on the other, the desk across the bottom. Big shapes, very few words.

#### How it moves

- Frame one is already the scene: he types with a smug, determined face, the calendar reads DAY 1, and the caption writes itself in.
- Empty cups are lobbed in from the side and land on the stack with a squash. The tower sways a little on each one.
- The calendar's pages tear off one at a time, then in a fluttering run that speeds up and then brakes, each page spinning away off frame. His brows slowly tilt from determined to worried, and bags draw in under his eyes.
- DAY 100 lands with a punch and turns brick red. His eyebrows shoot up, his eyes go wide, his smile turns into a grimace.
- The last cup lands and the tower wobbles. Two sweat drops pop out, he stops typing and his eyes snap to the camera.
- Then everything holds completely still for the last second.

#### Never

- Thin black lines, clean vector shapes, gradients or shading.
- Bright or saturated colour, or a white background. Keep the muted wall.
- Detailed faces, noses or hair on the main character. The eyebrows carry the emotion.
- Line boil or anything moving in the final hold.
- Their characters, logo, watermark or a scene copied from their videos.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion in a painterly POV doodle style: thick, slightly wobbly dark-brown marker lines with rough edges, flat muted fills (grey-green wall, teal clothes, sand desk) and a dry-brush paper texture over the frame. No thin black lines, gradients or bright colours. At the centre, a character with a big white round head, dot eyes and thick expressive eyebrows sits facing camera at [YOUR SETTING]. A hand-lettered caption at the top reads "[YOUR CAPTION]". Show time passing with [YOUR TWO REPEATING EVENTS], speeding up, then braking to land on "[YOUR END NUMBER]". The face goes from confident to frazzled: brows up, eyes wide, a gritted-teeth grimace, sweat drops. Then they look straight at the camera. Hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

### 9. How it works: Blue Grid

![blue-grid.gif](blue-grid.gif)

A clean white clay model on a deep blue engineering grid, the look explainer channels use to show how a machine actually works. Here an invented jet engine with one quarter cut away turns slowly while glowing orange airflow pours into the fan, gets squeezed through the core, burns red-hot and blasts out of the back. Use it for the physics of a thing: forces, airflow, heat, how a machine works. The look is inspired by Real Engineering's videos ([youtube.com/@RealEngineering](https://youtube.com/@RealEngineering)).

#### The look

- Palette: a deep engineering blue, lighter in a soft pool behind the model (#1E5A9C) and falling to #0B417D and then #042D61 at the edges. Over it sits a fine grid: thin lines a shade lighter every 66 px, a fainter line halfway between, a little uneven like a printed sheet. The model is matte white-grey clay (#EAEEF2) with cool blue shadows. The cut faces are a touch darker (#BCC8D5), the fan blades are a soft blue-grey (#D2DBE5) and a few thin dark panel lines (#45515F) sit on the skin. The only warm colour is the airflow: orange (#F38F3F) while the air is cool, deepening to red (#F25148) where it is squeezed and burned.
- Type: Montserrat. The title "Turbofan Explained" in SemiBold at about 72 px, off-white with a soft dark shadow, top-left. Callouts in SemiBold capitals at about 40 px with wide letter spacing.
- Layout: the title top-left; the engine fills the middle, seen from a high three-quarter angle with the top-front quarter cut away so you can see inside. Two callouts sit above it and one below it, on thin white leaders.
- Light: one big soft studio light from the upper left, blue fill from the room, soft shadows inside the cutaway. The flow lines glow with a soft halo, and the core glows red from inside.

#### How it moves

- Frame one: the cutaway engine is already turning slowly on the grid, the fan idling, the title in place.
- From about one second, orange airflow lines pour in from the left, each with a bright leading tip, into the intake and through the fan while the fan spins up.
- The core lines squeeze through the compressor rings and turn red, the core flares red-hot inside the cutaway, and a hot red jet blasts out behind the exhaust cone.
- Pulses travel along every line. Three callouts land one after another: FAN, COMPRESSOR, EXHAUST. A dot lands on the part, a hairline draws to a rule, and the word springs up onto it.
- The orbit, the fan and the airflow ease to a stop together, and the last second holds completely still.

#### Never

- Parts flying apart or exploding outwards. The cutaway is fixed from frame one.
- Realistic metal or textures, real aircraft, brand names, logos or registration marks.
- A particle storm. A handful of clean flow lines carries the story.
- Lens flares, purple gradients or glow on the type. The airflow and the hot core are the only glow.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene in an engineering-explainer look: a clean matte white clay 3D model of [YOUR MACHINE] on a deep blue background with a fine lighter-blue grid and a soft vignette. Show it at a high three-quarter angle with one quarter cut away so the inside shows, orbiting slowly. Bold white title, "[YOUR TITLE]", top-left in Montserrat SemiBold. From one second, glowing orange flow lines for [AIR, HEAT OR FORCE] pour in with bright tips and run through it, turning deep red where it gets squeezed or hot, with pulses travelling along them. Then three small white capital callouts land on thin leader lines: [PART 1], [PART 2], [PART 3]. Ease everything to a stop and hold the last second still. Use my own subject, words and colours, and don't recreate any channel's characters, mascots or logos.
```

## Part 4: 3D styles you'd actually use

Nine more, mostly real 3D: products, money, receipts and stories that look studio-made.

Tap a style to open its card.

### 1. Products: Product turntable

![product-turntable.gif](product-turntable.gif)

A premium product turns slowly on a dark turntable while thin callout lines snap out to its key specs. It's the shot brand launch films use to sell a product in one look: one closed object, four numbers, and the turn easing to a stop on the hero angle. Use it for product launches, reviews, spec breakdowns.

#### The look

- Palette: a graphite studio. Near-black #090A0C at the top lifts to #16181C behind the product, with a soft pool of lighter graphite (#30343B) on the floor under the turntable and a fine grain so the falloff never bands. The product is matte graphite (#353940) with space-grey machined aluminium (#8A8F98) on the cap and base. The turntable is a darker satin disc. The text is soft white #F1F3F6, the small captions cool grey #8C939D, the lines pale grey.
- Type: Manrope SemiBold for the product name (about 98 px, tight) and the spec values (about 58 px). DM Mono Medium in spaced-out caps, about 25 px, for the small caption under each value.
- Layout: the product name centred near the top. The product in the middle on its turntable, with a faint reflection in the floor below. Four callouts alternate left and right down the product: a small white dot on the surface, a hairline straight out to the side, and the value with its caption at the end of the line. Left labels are right-aligned and right labels left-aligned, so both point at the product. The bottom stays calm.
- Texture: real reflections in the metal (the concentric brushing on the top throws a radial highlight), a clean rim light on both edges so the dark product separates from the dark room, a soft contact shadow and a faint floor reflection.

#### How it moves

- Frame one: the product is already turning, seen from a high three-quarter angle, with its name already in place.
- The camera glides down to the hero angle and lands softly. The turntable keeps turning and eases to a complete stop just before four seconds, with the logo turned toward the camera.
- From one second, the callouts snap out one at a time, about a third of a second apart: the dot pops on the product, the hairline shoots out in a few frames, the value rises out of a mask with a small overshoot, and the caption follows.
- The labels stay pinned to their points while the camera settles. Then everything holds completely still for the last second.

#### Never

- Take the product apart, open it or spin it fast. It's one closed object turning slowly.
- Draw thick lines, arrows, boxes or icons round the labels. Hairlines and type only.
- Use more than four callouts, or put sentences in them. A number and two or three words each.
- Add glows, lens flares, particles or a coloured backdrop. The palette is graphite and white.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 product reveal (1080x1920, 30 fps) in Remotion, using a real 3D scene. [YOUR PRODUCT], modelled in 3D with real materials, sits on a dark turntable disc in a graphite studio: near-black backdrop, a soft pool of light on the floor, rim light on both edges, a contact shadow and a faint floor reflection, dithered so nothing bands. From frame one it turns slowly while the camera glides from a high three-quarter view down to the hero angle. From 1 second, four hairline callouts snap out one at a time, alternating sides: a small dot on the product, a thin line straight out, then "[YOUR SPEC VALUE]" in a bold sans over a small spaced mono caption "[WHAT IT MEANS]". "[YOUR PRODUCT NAME]" sits centred at the top. The turn eases to a stop on the hero angle by 4 seconds, then holds still. No glows.
```

### 2. Money: Money stack

![money-stack.gif](money-stack.gif)

A tower of cash building itself on a pallet in a clean light studio, the shot explainer channels use to turn a big number into something you can picture. Banded bricks of cash slam down layer by layer while the camera cranes up, and a big number under the pallet steps up with every layer until it lands on the total. Use it for making a money number feel real: earnings, net worth, "what $1M looks like".

#### The look

- Palette: a cool, very light grey studio sweep (#F3F5F7 at the top to #E3E7EB at the floor), soft contact shadows, nothing else in the room. The bricks are pale grey-green stacks of notes (#CFDCCF) with fine paper edges on the sides and a crisp white paper band (#EEF2EF) with two thin green rules round the middle. The notes are an invented design: a thin border and two fine rosettes, no faces, no real currency marks. The pallet is matte slate (#5C6774). No gold, no brown.
- Type: Plus Jakarta Sans. The number in ExtraBold at about 150 px in near-black ink (#101B16), turning deep green (#0E7A4C) when it lands, with fixed-width figures so nothing jitters. A small label above it in Bold at about 46 px in a muted grey-green (#5B6A63).
- Layout: the tower stands centred in the upper two thirds, seen from a three-quarter angle so you get the banded front, the paper ends and the top notes. The label and number sit centred under the pallet. The bottom fifth stays empty.
- Texture: crisp and calm. One big soft light high on the left, so the tower has a lit face, a shaded face and a soft shadow on the floor.

#### How it moves

- Frame one is a low camera on the pallet with one layer down and the next layer of bricks already falling in.
- Bricks drop in from above the frame under gravity, slightly tilted, eight to a layer in a quick ripple, and each one squashes a touch as it lands.
- Ten layers land in a fast run, about a quarter of a second apart, speeding up through the middle. The camera cranes up from the low three-quarter angle to a hero three-quarter as the tower grows, then settles.
- The number rolls like an odometer on each landing, $100,000 at a time. On the last layer the "1," springs in, the number punches a little and turns green.
- Then everything holds completely still for the last second.

#### Never

- Real banknotes: no portraits, seals, real bill art or real currency colours on the bands.
- Loose notes, flying bills or a messy pile. The look is neat bricks in a neat tower.
- Count straight to the total or let the number run ahead of the bricks. One step per layer.
- A busy room, dramatic lighting, gold or glow. The cash and the landing colour are the only colour.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a tower of cash building on a pallet in a clean light studio. Cool, very light grey seamless floor and wall, soft contact shadows, one big soft light. The bricks are pale grey-green stacks of invented notes (no faces, no real currency marks) with a crisp white paper band round the middle. They fall from above the frame onto a low slate pallet, eight to a layer, ten layers in a fast run, each squashing as it lands, while the camera cranes up from a low three-quarter angle to a hero three-quarter. Under the pallet: a small label "[YOUR LABEL]" and a big number that rolls up one step per layer and lands on "[YOUR TOTAL]" with the last layer, then turns [YOUR ACCENT COLOUR]. Nothing fades. Hold the last second still.
```

### 3. Offers: Card flip

![card-flip.gif](card-flip.gif)

One premium membership card floats in a bright studio, turns, and flips over in real 3D to show the tier and the price, then the perks tick in underneath. It makes an offer feel like an object you'd want to hold, which is why finance and lifestyle channels keep showing a card when they talk about what you get. Use it for memberships, offers, pricing tiers.

#### The look

- Palette: a pale studio wall from #EEF0F3 at the top to #E0E3E8 at the bottom, lighter behind the card, with a fine grain so it never bands. The card is black titanium (#15171A) with the lettering etched in silver-white (#F3F5F7). One accent colour, orange #FF5A1F, used only on the small logo mark and the tick circles. The perk text is near-black #121417.
- Type: Manrope. On the back, the tier name in ExtraBold, huge (about a third of the card's height), and the price under it in ExtraBold with "/mo" smaller and lighter. A Bold wordmark on the front, and one line of small spaced-out capitals. The perks in Bold at about 56 px.
- Layout: the card in landscape, filling about 80% of the width at a slight angle so you see its depth. It sits in the centre while it flips, then settles in the upper middle. Three perks sit under it as a short left-aligned list, centred as a block, each with an orange tick circle.
- Texture: a satin black finish under a glossy coat, so soft reflections slide over it, with a fine brushed grain and faint contour lines that only show when the light crosses them. A polished edge that catches the light. A soft shadow on the wall behind the card.

#### How it moves

- Frame one is already the front of the card at a three-quarter angle, slowly turning, with a highlight running across it while the camera pushes in.
- At one second the card flips 180 degrees on a spring: it speeds up like a flick, lifts toward the camera, flashes its thick polished edge at the halfway point, and lands on its back with a small overshoot. Real motion blur, never a squash.
- A second highlight sweeps across the back as it lands, and the shadow on the wall narrows, softens and follows the card as it lifts and turns.
- Once it has landed, the card glides up to make room, and the perks tick in a quarter of a second apart: each circle pops with a small overshoot, the tick draws itself, and the words rise up out of a mask.
- Everything eases to rest, and the last second is completely still.

#### Never

- A flat card that squashes sideways to fake a flip. It needs thickness, an edge and real perspective.
- Gold, glitter, rainbow holograms, or a real bank's or card network's logo, chip or number layout.
- Small print all over the card. The tier name and the price, big, and almost nothing else.
- Perks that fade in, or more than three of them.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a premium membership card flip. One black metal card with real thickness, rounded corners, a satin finish under a glossy coat and a polished edge floats over a pale grey studio wall (dithered, no banding), with a soft shadow on the wall behind it. The front shows "[YOUR BRAND]" and a small logo mark in one accent colour. Frame one shows the front at a three-quarter angle, slowly turning, a highlight running across it. At one second it flips 180 degrees on a spring, lifting toward the camera with real motion blur, and lands on its back: "[YOUR TIER]" huge, "[YOUR PRICE]" under it. Then the card glides up and [YOUR 3 PERKS] tick in under it one by one, each tick circle popping. No fades, no gold, and the last second completely still.
```

### 4. Costs: Receipt

![receipt.gif](receipt.gif)

A real paper receipt prints out of a sleek black printer in a dark studio, one line at a time, and lands on a big total. It turns "here's what it cost" into an object you can almost hold, the way big creators pull out a real receipt to reveal what they spent. Use it for cost breakdowns, "what I spent", what something cost to build.

#### The look

- Palette: a midnight blue studio. Deep navy #06090F at the top lifts to #11192B behind the receipt and falls dark again at the floor, with a fine grain so it never bands. Cool white thermal paper (#F3F5F4), near-black print (#1C1F25), a softer grey (#61666F) for the date and the dashed rule. A soft-touch charcoal printer (#0E1115) with an inset black glass top and a polished steel tear bar. No accent colour: the white paper is the light in the room.
- Type: IBM Plex Mono throughout, like a real thermal print. The store name in Bold spaced caps, the date small and grey, items in Medium on the left with prices in SemiBold on the right, then "TOTAL" small and Bold with the amount Bold at about twice the item size on the same line.
- Layout: the receipt rises out of a slot near the front of the printer and fills the upper two thirds of the frame, with the printer under it. Top to bottom: a zigzag torn edge, the store name, the date, a dashed rule, four items, a double rule, the total, a barcode.
- Texture: the paper curls back gently as it rises, cups a little across its width and has a faint fibre grain. The print has fine thermal dot rows. One soft key light from above left makes the paper glow on its own, a little darker where it comes out of the slot. The black glass top shows a faint reflection of the paper, the matte body only soft broad highlights, and the printer reflects softly in the floor.

#### How it moves

- Frame one: the store name has just printed, the camera is high at a three-quarter angle and already moving.
- From one second, each line prints inside the printer and slides out past the tear bar on a quick feed step, about a third of a second apart, with real motion blur. The free end of the paper flexes a touch and settles each time it stops.
- The double rule and the total come out together in one longer run, and the total lands. A barcode feeds out last.
- The camera arcs round and down while it rises and pulls back, so the full receipt and the printer settle into frame. Then everything holds completely still for the last second.

#### Never

- A flat receipt graphic sliding up, or text that types, fades or pops on. A line only appears by coming out of the slot.
- Glows, sparkles, confetti, or a real shop's name, logo or receipt layout.
- More than four or five items. The total is always the biggest thing on the paper.
- Paper that is perfectly flat and stiff, or pure white with no light falling across it.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a thermal receipt printing out of a sleek charcoal printer with a black glass top in a dark midnight blue studio (dithered, no banding), lit by one soft key light so the white paper glows naturally. No glow effects. The paper is a real bent sheet: a gentle backward curl, a zigzag torn top, fine grain, crisp mono type. It shows "[YOUR STORE NAME]", then [YOUR 4 ITEMS AND PRICES], a double rule and a big "TOTAL [YOUR TOTAL]". Each line slides out of the slot on a quick feed step with motion blur, the paper flexing slightly as it stops; the total comes out last. The camera arcs gently from a high three-quarter view, rising and pulling back until receipt and printer settle in frame. The last second is completely still.
```

### 5. Layers: Iceberg

![iceberg.gif](iceberg.gif)

The iceberg chart that carries whole videos, as a real 3D shot instead of a flat picture. The camera starts on the small tip above the water, dives through the surface and pulls back down the huge faceted mass while the layers under the result snap on one by one. It turns "it took more than it looks" into one picture. Use it for the layers under a result or a topic, "what nobody sees", behind-the-scenes breakdowns.

#### The look

- Palette: a pale sky (#F2F8FC fading up to #CFE5F4). The sea starts a light aqua (#A6DDEF) at the surface and deepens through #5BAEDA and #2C74B1 to #205A93 at the bottom of the frame. The ice is white (#FFFFFF) on the faces that catch the sun and soft blue (#A5CBE6) in shade. Under water it takes on the sea's colour the deeper it goes but always stays lighter than the water around it. A crisp white line marks the waterline.
- Type: Figtree Bold at about 40 px, deep navy (#0C2A4A), inside white pill labels with a soft shadow. "The result" sits beside the tip. The three layer labels sit centred on the mass, one per layer.
- Layout: an over-under split. The waterline sits about a quarter of the way down the 4:5 band, the tip above it and the mass filling the rest, its point just above the bottom of the band. Two dashed white slice lines cross the water at the layer boundaries, and a matching white contour wraps the ice at each one.
- Texture: low-poly, flat-shaded facets with clean edges. No caustics, no light rays, no bubbles. The sky and sea are smooth, dithered gradients.

#### How it moves

- Frame one is already the tip above calm water, with "The result" beside it and the mass showing faintly under the clear surface. The camera is already moving down and slowly orbiting the berg, about 16 degrees over the shot.
- The camera dives. As it drops toward the water, the bright, frosted surface lifts off the bottom of the frame like a curtain, a crisp white waterline on its edge, and closes on the sea line at about one second as the lens goes under. Then the camera pulls back down the face of the ice on one long ease and comes to rest level with the waterline, so the surface becomes one straight line.
- As it passes each layer, that layer's label snaps on with a spring and a small overshoot. For the deeper two, the contour draws round the ice from the front while the dashed slice line runs out to the edges.
- The last 20 frames are completely still.

#### Never

- A flat clip-art iceberg, a photo-real textured one, or anything glossy. Faceted and clean.
- Lens flares, strong light rays, bubbles, fish or particles.
- A dark, murky sea. Even the deep end stays a clear blue.
- Labels that fade on or float off the ice.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a faceted low-poly iceberg, white in sun and soft blue in shade, with a crisp white waterline. Pale sky above; below, a sea from light aqua to clear deep blue (dithered, no banding), the ice tinted bluer with depth but always lighter than the water. Start just above the water on the small tip, with a white pill label "[YOUR RESULT]" beside it. At about one second the camera dives through the surface (the surface lifts off the frame like a curtain), then pulls back down the huge mass and settles level with the waterline in an over-under split. As it passes each layer, a white pill label snaps onto the ice: "[LAYER 1]", "[LAYER 2]", "[LAYER 3]", with dashed slice lines between them. No flares or bubbles, last 20 frames completely still.
```

### 6. Story time: Text thread

![text-thread.gif](text-thread.gif)

A text conversation told on a clean light grid floor in 3D. The messages pop up off the floor one by one and hover over it with soft shadows while the camera cranes back to take in the whole thread, and the big message lands bigger than the rest. Story channels use exactly this beat, chat bubbles arriving one at a time in a 3D space, to make a private message feel like evidence. Use it for story time, DMs, testimonials.

#### The look

- Palette: a pale blue-grey floor (#EDF1F7) with fine grid lines (#D2D9E5), every fourth line a touch stronger (#C3CCDB), hazing to near white (#F5F7FB) in the distance. Their messages are white bubbles with a hairline edge and near-black text (#10141B). Your messages are one strong blue (#2B5FF7) with white text. "Read" is a soft grey (#8A93A3). Shadows are a soft cool navy at low strength.
- Type: Figtree. Messages in Medium, big (about 68 px on a 1080-wide frame). The key message in Bold and about half as big again. "Read" in SemiBold, small.
- Layout: the camera looks down at the floor at about 55 degrees. The thread lies on it like a chat: their bubbles down the left, yours down the right, the oldest furthest away at the top and the newest nearest at the bottom. Five short messages, the thread centred and about 80% of the frame's width.
- Texture: flat bubbles hovering just above the floor, each with a soft shadow pushed down and to the right by its height. A touch of depth of field so the furthest message is a little soft. No phone, no status bar, no app chrome.

#### How it moves

- Frame one is already the first message, seen close and low at an angle, with the camera moving.
- The camera cranes up and back and swings round a little to take in the whole thread, on one long ease that comes to rest at about four seconds.
- Each bubble pops up from its tail corner with about a 10% overshoot and lifts off the floor, so its shadow separates and softens.
- Before the key message, a small "..." bubble pops up and its dots ripple. Then it grows into the big message on a spring, revealing the words as it widens. That's the main beat.
- The last reply pops in, "Read" rises under it, and everything holds completely still for the last second.

#### Never

- A phone frame, a status bar, or any real app's name, colours, icons or profile pictures.
- Long messages. Two to five words a bubble, five bubbles at most.
- Bubbles that fade in or slide in from the side. They pop from their corner.
- A dark neon grid or glowing lines. The floor stays light and quiet so the words carry it.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a text conversation on a light grid floor. The camera looks down at a pale blue-grey floor with fine grid lines at about 55 degrees, hazing to white in the distance. Flat message bubbles hover above it with soft shadows: theirs white on the left, mine [YOUR COLOUR] on the right, oldest furthest away. The messages: [YOUR 4 OR 5 SHORT MESSAGES, WHO SENT EACH]. Frame one is close on the first message, the camera already moving; it cranes back to show the whole thread by four seconds. Each bubble pops up from its tail corner with a small overshoot. Before [YOUR KEY MESSAGE], a "..." bubble appears, then grows into it, bigger and bolder than the rest. End with a small "Read". No phone frame, no fades, and the last second completely still.
```

### 7. Scale: Scale lineup

![scale-lineup.gif](scale-lineup.gif)

Things everyone knows rise up one by one in a calm clay studio, smallest to biggest, while the camera pulls back in one long, smooth move, and a plain black label under each one says what it is and how tall. It's the size-comparison shot from the big visualisation channels, stripped back to the objects and the numbers. Use it for "how big is it" comparisons.

#### The look

- Palette: matte white clay for every object (#F1F2F4), with window bands and fins a few shades greyer (#D6DBE1, windows #C9CFD7). The person is a graphite scale figure (#6A717B), like the people in an architect's model, so it still reads when it's tiny. A near-flat cool grey studio behind (#D2D7DD at the top to #E4E7EB at the horizon, a touch lighter behind the row) and a soft pale floor (#CFD4DA) that melts into it, so there's no hard horizon. Labels near-black (#111316), heights dark grey (#5B626B). No other colour.
- Type: Instrument Sans SemiBold at 42 px for the name ("Office block"), Instrument Sans Medium at 30 px for the height on the line below ("60 m"), centred under each object.
- Layout: one row, left to right, small to tall: a person, a double-decker bus, a house, an office block, a slender tower. Every object stands on the same ground line in the lower third with the same gap between each pair, and all five labels sit on one baseline just under it, all the same size. In the final frame the tower takes the right side and almost the full height, and the person is a tiny figure at the far left with its label.
- Light and texture: seen side-on through a long lens, so nothing distorts. A soft key light from the upper left. Every object is turned the same three-quarter view, with a bright front, a grey shaded side and a soft contact shadow at its foot. No outlines or textures: windows and floors are shallow steps in the clay.

#### How it moves

- Frame one is the person standing big in the empty studio with "Person 1.8 m" under them, the camera already easing back.
- One camera move for the whole shot: a straight pull-back that picks up speed in the first third of a second, then keeps easing out. It never pans, tilts or re-aims, and the ground line never moves.
- As the widening view reaches each spot, that object rises out of the floor, hops a little and lands. Its label snaps in under it, with the height a beat after the name.
- Just before two and a half seconds the tower shoots up to nearly the top of the frame and lands. "Tower 120 m" snaps in.
- The camera comes to a full stop at about 3.4 seconds, and the rest holds completely still.

#### Never

- Measuring lines, arrows or brackets. The label carries the height.
- A camera that pans or re-frames to chase each new object. One pull-back, one direction.
- Labels at different heights or sizes, or labels that overlap.
- Real landmarks, famous towers, branded buses, or a colour accent.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene: a clay-model size lineup. Matte white clay objects stand in one row on a soft pale grey floor that melts into a near-flat grey studio, seen side-on through a long lens. A soft key light from the upper left gives each one a bright front, a grey shaded side and a soft contact shadow. In a row, smallest first, with the same gap between each: [YOUR OBJECTS AND THEIR HEIGHTS, from a person up to your biggest thing]. Make the person a darker clay so it still shows when it's tiny. The camera makes one straight pull-back for the whole shot and eases to a stop, never panning or re-aiming. As the view reaches each object, it rises out of the floor and lands, then a clean black label snaps in under it: the name, with the height on a smaller line. All labels sit on one baseline, the same size. The biggest lands about two seconds in. Hold the last second completely still.
```

### 8. Milestones: Milestone trophy

![trophy.gif](trophy.gif)

A polished silver award on a black stone plinth rises and turns to face the camera in a deep green studio, its edges catching the lights as it comes round. Then the count climbs on chrome odometer wheels set into the plaque, ticks up to 99,999 and rolls over to the milestone. It's the award shot from visualisation videos, made generic so it fits any win. Use it for milestones and wins: "we hit 100K", a first $10K month, a launch day record.

#### The look

- Palette: a deep green studio, a soft pool of #144234 behind the award falling through #09221B to near black #030D0A at the edges, with a fine grain so the falloff never bands. The award is bright polished silver with mirror edges, a black satin panel set into its face, and a near-black stone plinth. No gold, no colour on the award itself: the green comes only from the room and its reflections.
- Type: the number in a semi-condensed bold sans (Barlow Semi Condensed Bold) with every digit in a fixed-width slot, raised in chrome with a small bevel. The word under it in Montserrat SemiBold caps, small and widely tracked, also raised in chrome. A thin chrome rule above and below the number, and a small chrome star above.
- Layout: the award big and centred, nearly square on to the camera and seen from just above, filling most of the width. Inside the panel, top to bottom: the star, a rule, the number, a rule, the word, with generous black space round them. Nothing else on screen.
- Texture: real reflections. A big soft card behind the camera gives the face a bright top that falls away under a soft horizon, tall strip lights to one side sweep across the metal as it turns, and every rounded edge carries a thin highlight.

#### How it moves

- Frame one: the award is low in frame and turned well away, already rising and turning, and the reels are already rolling.
- It lifts and turns to face the camera, speeding up as it comes round, and lands just before two seconds with a small swing past square that settles. Strip lights slide across the metal on the way.
- The digits sit on odometer wheels. The count races up from a lower number and slows as it nears the milestone, so the wheels settle on 9 one by one from the left (99,___, then 99,9__, then 99,99_), the last digit creeps, and then all of them roll over together and land on the full figure with one small bounce. The leading wheel stays blank until that roll-over brings up its 1.
- The camera eases in a little and settles. The last second is completely still.

#### Never

- Copy a platform's award: no play button, no red, no logos. Keep it a generic plaque.
- Add glow, confetti, sparkles, light rays or particle bursts. The metal and its reflections are the celebration.
- Let the number jump straight to the final figure, show a number past the milestone on the way, or count with jittering widths. Fixed-width digits on wheels, one click per beat.
- Use gold or a busy background. Silver on deep green, one hero object.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 milestone animation (1080x1920, 30 fps) in Remotion, using a real 3D scene. A polished silver award plaque with rounded mirror edges and a recessed black satin panel stands on a near-black stone plinth in a deep green studio (dithered, no banding). Real reflections: a big soft card behind the camera and tall strip lights to one side. From frame one it rises and turns from side-on to face the camera, landing just before 2 seconds with a small swing past square that settles, the strip lights sweeping across the metal. On the panel, raised chrome digits on odometer wheels sit between two thin chrome rules, with "[YOUR WORD]" in small tracked caps below. The count climbs, slows near "[YOUR NUMBER]", settles one wheel at a time, then rolls over to land on it. Hold still for the last second. No glow, no confetti, no gold.
```

### 9. Budgets: Donut breakdown

![donut-breakdown.gif](donut-breakdown.gif)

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

## Part 3: more styles you'd actually use

Tap a style to open its card.

### 1. Maps: Globe arcs

![globe-arcs.gif](globe-arcs.gif)

A dark 3D data globe, the kind you see on fintech homepages and in travel explainers. Routes fly out of one city as clean orange arcs, each one lands with a ripple and a pin, and a big number steps up with every landing. It turns "we're everywhere" into one clean shot. Use it for global reach, shipping and travel, "where our customers are".

#### The look

- Palette: deep navy behind the globe (#0E1830) falling to near black (#05070C) at the edges, with a fine grain so the falloff never bands. The ocean is a darker navy sphere (#0A1426) with a thin, soft cool-blue rim on its edge, not a glow. Land is thousands of tiny round dots in cool off-white (#C9D6EE) at slightly different strengths, so the continents read as a fine dot matrix. The routes are one warm orange (#FF8A3D), brighter and paler at the tip while they draw. Pins are white with a small dark ring round them.
- Type: Inter Tight. The big number in SemiBold at about 200 px with fixed-width figures, "countries" next to it in Medium at a third of the size, sitting on the same baseline in a softer blue-grey. Above it, a small spaced-out mono caps label (JetBrains Mono) in muted blue. City labels in Inter Tight Medium, small, only on the origin and two destinations.
- Layout: the copy sits centred at the top. The globe is big and centred under it, filling most of the width. The origin sits upper left on the globe so the routes fan across the whole face: one to the far left, one over the top, the rest through the middle. The bottom fifth stays empty.
- Texture: everything is crisp and calm. The dots shrink into flat ellipses as the globe curves away and dim toward the edge, which is what sells the 3D.

#### How it moves

- Frame one is already the globe, turning, with the first route just leaving the origin.
- The globe turns about 40 degrees east on a long ease-out while the camera pushes in slightly. Both come to a soft stop just after four seconds. No wobble, no spin-ups.
- A new route launches every third of a second or so. Each one lifts off the surface along the shortest path (longer trips fly higher), speeds up, then slows as it lands.
- On each landing: a thin ring ripples out once, the white pin springs in with a small overshoot, and the number swaps to its next value. The old digit lifts out and softens, the new one rises in and settles. The last and longest route lands on the final number.
- Then everything holds, completely still, for the last second.

#### Never

- Neon glows, glowing halos round the globe, lens flares or particle trails. The orange route on dark navy is the only colour that shouts.
- A flat map pretending to be a globe, or a textured satellite Earth. The dot matrix is the look.
- Land every route at once or count straight to the final number. One beat per landing.
- Put routes where they end behind the globe, or crowd it with labels. Origin plus two cities is plenty.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a dark data globe. Draw the land as tens of thousands of tiny off-white dots placed only on land (use free world land outlines), on a dark navy ocean sphere with only a thin, soft blue rim line (no glow halo), over a deep navy background falling to near black (dithered, no banding). The globe turns about 40 degrees while the camera pushes in a little, both easing to a stop by 4 seconds. From [YOUR CITY], orange arcs fly out one after another to [YOUR DESTINATIONS] (only ones on the side facing the camera), higher for longer trips, each landing with one thin ring rippling out and a white pin. Above the globe, a small mono caps label "[YOUR LABEL]" and a big "[YOUR NUMBER] [YOUR UNIT]" that steps up on each landing and reaches the final number with the last arc. No fades, and the last second is completely still.
```

### 2. Launches: Laptop reveal

![laptop-reveal.gif](laptop-reveal.gif)

A silver laptop opens on a bright studio sweep, the screen wakes up on your product, and the name rises in underneath. It's the shot Apple's laptop launch films are built on, and nearly every SaaS launch video opens on the product inside a 3D laptop. Use it for product and SaaS launches, website showcases, portfolios and client work.

#### The look

- Palette: a soft studio sweep from #F5F5F7 at the top to #E4E6EA at the floor, with a gentle vignette and a fine grain so it never bands. A silver aluminium laptop with a black glass bezel and dark keys. The page on the screen keeps its own colours: white, near-black ink #0F1115, and one blue for the button (#2F6BFF). The name is #1D1D1F, the small line grey #6E6E73.
- Type: Inter Tight Bold for the product name, big (about 98 px) with tight letter spacing. Inter Tight Medium for the small line underneath. The page on the screen uses the same family.
- Layout: the laptop large and centred, front-on and a little above, filling most of the width. The name and one short line sit centred just under it. Nothing else on screen.
- Texture: real reflections in the metal and the glass from a soft white studio, a soft contact shadow so it sits on the floor, crisp page text.

#### How it moves

- Frame one: the lid is a quarter open, seen low from three-quarters, and the camera is already drifting.
- The lid swings open on a spring with a small overshoot while the camera orbits round to the front and rises. It lands at about one second.
- As the lid opens, the screen fades on through a soft blur, dim and soft mid-swing and sharp at full brightness by the time the lid lands. Then the page settles up into place.
- The page scrolls one section on an ease, then a small cursor glides to the button and clicks: it presses in, darkens and springs back.
- The name rises out of a mask with a small overshoot, then the small line. Everything rests and holds for the last second.

#### Never

- Build the laptop from plain boxes or flat grey. It needs rounded edges, real reflections and a shadow under it.
- Hard cut the screen from black to the page, or crossfade between pages. The screen fades on through a soft blur while the lid opens.
- Fill the screen with tiny copy. One headline, one button, one picture of the product.
- Add glows, lens flares, floating shapes or a busy background.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 laptop reveal (1080x1920, 30 fps) in Remotion, using a real 3D scene. A modern silver laptop with rounded edges, a black glass bezel and dark keys sits on a soft light-grey studio sweep (dithered so it never bands), with real reflections in the metal and glass, a matte floor (not a mirror) and a soft contact shadow. On frame one the lid is a quarter open, seen low from three-quarters, camera already moving. The lid springs open with a small overshoot as the camera orbits to the front, landing around one second. As it opens, the screen fades on through a soft blur, sharp as it lands, to a landing page for [YOUR PRODUCT]: headline "[YOUR HEADLINE]", one button "[YOUR BUTTON]", a product picture below. The page scrolls one section, a cursor clicks the button (it presses and springs back), then "[YOUR PRODUCT NAME]" and "[YOUR SHORT LINE]" rise in, centred under the laptop, which ends large and centred. Hold still for the last second. Nothing else fades, no glows.
```

### 3. Explainers: Isometric flow

![iso-flow.gif](iso-flow.gif)

A clean isometric miniature on a rounded slab: each step of a process rises out of the ground, gets a numbered label, and something travels the road between them. It is the look explainer channels like Kurzgesagt and Wendover Productions use to show how a system works, and the miniature diorama product pages use, brought to life in one shot. Use it for "how it works" explainers, business models, supply chains.

#### The look

- Palette: a soft cool off-white background (#EEF2F7 at the top to #E3E9F1 at the bottom), a white slab (#F7F9FC on top, a touch darker on the sides), a dark slate road (#3A4458) with white dashes. One colour per step: mint #36C39A, blue #3B6CF6, coral #FF6A4D. Slate #2B3445 for doors, windows and wheels, white for roofs and labels. No gold, no brown.
- Type: Inter Tight. The title in ExtraBold with tight tracking, dark slate, one line at the top. Each label is a white pill: a blue number chip, the step word in Bold, a small grey time under it.
- Layout: the slab fills the width as a diamond, seen straight-on isometric (about 40 degrees down, 45 degrees round, no perspective). The road zig-zags across it and links the steps left to right. Each building sits behind the road with its door facing it. Labels float above each building, staggered so none touch. Title above, bottom fifth empty.
- Texture: matte, toy-like blocks with softly rounded edges under one soft sun: soft shadows, a gentle darkening where walls meet the ground, a faint grain in the background so it never bands. No outlines, no glow.

#### How it moves

- Frame one is already the slab, the road, the trees and the vehicle, with the camera a little closer and already drifting.
- The buildings pop up out of the ground one after another, a third of a second apart: fast up, a small hop past their height, then a crisp landing with a tiny squash. Each label pops in a fifth of a second later with a small overshoot.
- The road's dashed centre line draws itself from the first step to the last.
- Parcels slide out on a conveyor and hop into the van, one distinct beat each, and the van dips on its springs every time.
- The van eases away, rounds the bends, brakes with a nose dip and a small suspension bounce at the last building, and that label's number chip pops and turns into a green check. The camera orbits about six degrees and pulls back, at rest by four seconds. The last two thirds of a second hold completely still.

#### Never

- Use a perspective camera. Keep it orthographic so it reads like a diagram.
- Fade buildings or labels on. They rise, pop and draw.
- Let labels overlap each other or hide the road's bends. One word and one time per label.
- Add gradients on the objects, neon, glows or extra colours. One colour per step on white and slate.

#### Paste this into Claude (or Codex)

```
Build me a 5-second 9:16 animation (1080x1920, 30 fps) in Remotion with a real 3D scene and an orthographic isometric camera: a miniature diorama explaining [YOUR PROCESS] in three steps, [STEP 1], [STEP 2] and [STEP 3]. Use a rounded white slab on a soft off-white background, a dark road with a dashed white centre line zig-zagging across it, and one toy-like building per step (rounded blocks in mint, blue and coral, white roofs, slate details) under a soft sun. The buildings rise out of the ground one by one with a small hop and a crisp landing, then a white label pops above each: blue number chip, step name, grey time. The centre line draws on, a van carries [WHAT MOVES] to the last step and settles with a bounce, and that step's number turns into a green check. Title: "[YOUR TITLE]". Nothing fades. Hold the last second still.
```

### 4. Proof: Notification stack

![notify-stack.gif](notify-stack.gif)

A phone lock screen fills the frame and the orders start pouring in, each one dropping onto the stack while the running total ticks up. It is one of the most copied looks in business content because it proves a result without a single claim: you just watch the money arrive. Use it for results and launch reels, "my phone after posting", sales or sign-up proof, client wins.

#### The look

- Palette: a dark, soft wallpaper of blurred colour blobs, deep blue #0E2A5A and teal #0F4C5C over near-black #070A12, blended so smoothly and dithered so finely that it never bands. One accent only, the app's green #1FB872. Everything else is white at different strengths. No purple, no neon.
- Type: Inter. A small date line in semibold at about 75% white, then a big time ("9:41") in semibold around 200 px with tight spacing. Notification titles are semibold, body lines medium, the little "now" is muted. Every number sits on fixed-width digits so nothing shifts as it counts.
- Layout:
    - The lock screen with no phone frame drawn: a small island at the top, signal, wifi and battery, a padlock, then the date and time.
    - A rounded frosted bar under the time: a small green app icon, "Today", the order count and a big running total on the right.
    - Under it, a stack of wide frosted notification cards, each with a rounded-square app icon (an invented shop app, a white bag on a green square), the app name, "now" on the right, and a body line like "New order: $129.00 · 2 items". Amounts and item counts change from card to card.
    - Four cards sit in full. Older ones tuck behind into a stack: smaller, offset downward and a little darker. A small "+38 more" pill sits under the stack.
    - The bottom stays calm: just the flashlight and camera buttons and the home bar.
- Texture: the cards are white at about 15-18% over the wallpaper with a hairline lighter edge and soft rounded corners. A very fine static grain sits over everything so the dark gradients stay smooth.

#### How it moves

- **Frame one already reads.** The time, the bar and one notification are all there. Nothing builds from empty.
- **Each new order drops in from above** the stack on a quick spring with a small overshoot, sliding out from under the bar and pushing the older cards down. The gaps start wide, about one every 9 frames, and tighten to about one every 4 so the run speeds up into a cascade.
- **From the fifth card on, the oldest cards tuck behind** the stack instead of running off screen: they shrink, slide under the card in front and darken a step at a time.
- **The total steps up on every arrival.** Each digit that changes rolls up into place on fixed-width figures, with a touch of vertical blur while it moves. The order count rolls with it.
- **After the cascade the stack settles,** the "+38 more" pill pops in under it, and one late order lands on its own. Then everything comes to rest and the last second is completely still.

#### Never

- Cards that fade in. They drop, push and tuck.
- Digits that change width while they count, or a total that jumps without rolling.
- A phone frame, a real phone maker's logo, or a real app's name or icon. Use an invented app.
- Purple, neon glows or a bright wallpaper. The cards have to glow against dark, not compete with it.
- The same amount on every card. Vary the amounts and item counts so it reads as real orders.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a phone lock screen full of order notifications for [MY SHOP OR APP], no phone frame. Dark, soft blue and teal wallpaper, dithered so it never bands. A date, a big time, then a frosted bar with my app icon, "Today", an order count and a running total starting at [MY TOTAL]. Under it, frosted cards with my icon, my app name, "now" and "New order: [AMOUNT] · [N] items".

Frame one already shows the time, the bar and one card. New cards drop in from above on a quick spring with a small overshoot, pushing the older ones down: every 9 frames at first, then every 4. From the fifth card on, the oldest tuck behind into a smaller, darker stack. The total's digits roll up on every arrival. Then a "+[N] more" pill pops in, and the last second holds still.
```

### 5. Makeovers: Before and after slider

![before-after.gif](before-after.gif)

The wipe slider that design channels and agencies use in every case study: the old version sits under the new one, a white divider sweeps across, and the change is obvious in one second. It works on anything with a clear old and new, and it ends parked in the middle so both versions stay on screen. Use it for redesigns and makeovers, client work, photo or video edits, renovations, any "look what changed".

#### The look

- Palette: a soft cool grey backdrop, #EEF1F6 at the top fading to #E6EAF1 at the bottom, with a fine dither so the gradient never bands. The headline is near-black #121418 with the two full stops in tomato #E4572E. The new version is warm white #FFFDF9, deep ink #1A1A1A and that same tomato as its one accent. The old version is deliberately dated: dusty blue #B3C5E0 page, a glossy blue banner (#5C93DC through #17458F), grey bevelled buttons and classic blue links.
- Type: Inter Tight Bold for the headline ("Same bakery. New website.", two lines, centred, tight spacing). The new version uses Inter Tight ExtraBold for its big headline and Manrope for everything else. The old version uses plain Times New Roman. The BEFORE and AFTER chips are Manrope ExtraBold in small capitals with wide spacing.
- Layout: the headline sits above one large browser window (light grey bar, three grey dots, a white address pill) with a deep, soft, layered shadow. Inside, two full homepages sit exactly on top of each other. Left of the divider is the old site, right of it is the new one. The divider is a white vertical line the full height of the page with a round white handle in the middle holding two small arrows. A dark BEFORE chip sits top left and a light AFTER chip top right.
- Each half carries its own hero so the finished split still reads. The old banner and paragraph sit in the left half. The new headline, button and product cards sit in the right half, with a big tomato arch and a loaf drawn in simple shapes in the part the old site covers at the end.
- Texture: none beyond the dither. The pages are crisp and every word is real text, never a screenshot.

#### How it moves

- **Frame one shows the old site almost whole,** with the divider parked near the right edge, so the idea reads before anything moves.
- **The main move is one smooth sweep** of the divider from the right edge to the left, on an ease that starts and ends gently with a small overshoot at the end. The new site is revealed as it goes. The edge and the handle smear with real motion blur at full speed and are sharp again at rest.
- **The handle squashes a little** each time the divider changes direction, then springs back. A very slow push in, about 3%, runs under the whole shot.
- **The swing back** lands the divider in the middle on a soft spring with a small overshoot. As it settles, the three product cards spring up about 12 px into place one after another, each with a small pop on its picture and price.
- Everything is at rest well before the end, and the last second is a true hold on the split.

#### Never

- Fade between the two versions. The divider reveals, nothing crossfades.
- Make the old version a joke. It should look like a real small business site from years ago, only dated.
- Put the key words of either version where the finished divider cuts through them.
- Slide the divider at one steady speed or stop it dead on the landing.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 before-and-after slider (1080x1920, 30 fps) in Remotion for [MY BUSINESS AND WHAT CHANGED, e.g. a bakery website redesign]. A headline "[MY TWO-LINE HEADLINE]" sits above one big browser window with a soft layered shadow, on a pale cool grey dithered background. Inside, draw two complete versions of the same page as real text and shapes: an old, dated one and a modern one in warm white with ink text and one accent colour. The new one sits on top and is revealed by a vertical wipe, with a white divider and round handle holding two arrows. Lay each version out so its key words sit on its own side of the middle, so the final 50/50 split reads. Frame one shows the old version, divider near the right. It sweeps left on a smooth ease with a small overshoot and motion blur, then swings back to the middle on a spring while three cards spring up 12 px, one after another. Still hold at the end.
```

### 6. Data: Ranking bars

![ranking-bars.gif](ranking-bars.gif)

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

### 7. Receipts: Social post receipt

![social-post.gif](social-post.gif)

The post card that commentary channels cut to when someone's own words are the evidence: a clean light card, the numbers racing up, replies stacking underneath, one line underlined in red. It works for any "look what they said" moment, and it ends parked so the viewer can read all of it. Use it for commentary and reaction videos, "receipts", news explainers, showing what someone said.

#### The look

- Palette:
    - a soft light field, #F1F3F6 fading to #E7EBF0, with one very faint large blurred shape for depth and a fine dither so it never bands
    - pure white cards, ink #0F1419, greys #6B7684 and #5B6674, hairlines #E3E7EC
    - one warm red, #F4385E, used for the liked heart, its count and the marker underline, and nothing else
    - a tiny blue check badge #2B7BF2 and muted gradient avatars (deep blue, teal, slate) are the only other colour
- Type: Inter throughout. The name is bold with the check badge beside it, the handle is regular grey, and the post is Medium at a large readable size, about 55 px on a 1080 wide frame. The timestamp and the counts are grey. Every digit sits in an equal-width box, so a changing number never shifts.
- Layout:
    - a small grey setup line sits centred at the top ("Posted Tuesday. Deleted Thursday.")
    - the main post fills nearly the full width of the middle band: initials avatar, name, handle and job title, the post, a timestamp, a hairline, then one row of replies, reposts, likes and views with simple line icons
    - two smaller quote posts stack underneath, each nudged a little left or right and overlapping the card above, each with its own avatar, one line and its own like count
    - everything that matters sits in the middle band, and the bottom fifth stays empty
- Texture: soft layered shadows under each card and a hairline ring around it, so white sits cleanly on pale grey. The people, company and platform are all invented, with no real logo anywhere.

#### How it moves

- **The card is already there on frame one,** tilted back, turned a little and slightly oversized, mid-spring. It settles flat in about half a second with a small overshoot.
- **The counts climb fast on an ease-out,** likes from 4 to 83.9K and views to 12.4M. The heart snaps red at 1.25 times its size and springs back, and its count turns red with it.
- **The quote posts rise from below the frame** on a spring with a little overshoot and real motion blur, each landing on top of the one above, with a clear beat between them. The second landing shoves the whole stack up a touch. Their like counts tick up as they land.
- **A red marker underlines the key line,** left to right, quick to start, easing off the end, with a rough edge and a slanted tip, so it looks drawn by hand.
- **A very slow pull-back and background drift** run under everything and finish before the last second, which is a true hold.

#### Never

- Use a real platform's logo, name or real people. Invent all of them.
- Fade the cards in. They spring and slide, and the numbers climb.
- Let the numbers jiggle. Equal-width digits only.
- Use red for anything but the heart, its count and the underline, or add glows.
- Draw the underline as a clean straight bar.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a social post used as a receipt in a commentary video. Invent a person, a company and a post that says "[MY QUOTE]". Draw a clean white card on a soft pale grey field, dithered so it never bands: round initials avatar, bold name with a small blue check, grey handle, the post in Inter at a large readable size, a grey timestamp, a hairline, then replies, reposts, likes and views with line icons. Frame one shows the card tilted and slightly oversized, settling on a spring. The counts climb fast and the heart pops red. Two smaller quote posts saying "[MY TWO REPLIES]" rise from below with motion blur and stack, the second pushing the stack up. Then a red marker underlines "[MY KEY LINE]". Red is the only accent. Hold the last second.
```

### 8. Challenges: Day counter

![day-counter.gif](day-counter.gif)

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

### 9. Comparisons: Versus

![versus.gif](versus.gif)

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

## Part 2: styles you'd actually use

Tap a style to open its card.

### 1. Maps: 3D Map Route

![map-route.gif](map-route.gif)

A clean 3D city in the style of a phone maps app. The camera lifts off from behind a blue location dot while the route draws itself through the streets, a red pin drops on the destination and the trip card pops up from the bottom. It turns "here's where it is" into one satisfying shot. Use it for travel recaps, "where we went" reels, store or venue locations, delivery and logistics explainers.

#### The look

- Palette: soft grey-white city (buildings #F7F7F5, taller ones #EEF0F3, land #ECEAE4, streets #FBFBFA), pale haze #E4E9EE, water #8EC6EE, parks #C9E5BD with round trees #9FCF8E, one pale yellow main road #FFE3A3. The route is blue #1A73E8 on a white casing. The pin is red #EA4335 with a white rim. The trip card is white with near-black #121417 type, grey #6B737C details, a green #1F9D55 "Fastest route" and a blue Go button.
- Type: Inter throughout. Place labels in SemiBold grey with a soft white halo. The destination label in Bold red. On the card, the minutes in ExtraBold with tight tracking and fixed-width numbers, then a small Medium line under it.
- Layout: the city fills the frame at a high three-quarter angle once settled. The route runs from the bottom left up to the pin in the top right, crossing the river. Three place labels sit in open ground, never on the route. The trip card is a wide rounded sheet just above the bottom fifth, which stays calm.
- Texture: plain matte blocks under one soft sun, so every building casts a soft shadow, with a gentle darkening where walls meet the ground. Distance fades into haze, and a pale sky shows only while the camera is low.

#### How it moves

- Frame one is already the city: a low, close view behind the blue dot, looking up the street, with a short stub of route ahead and a soft pulse leaving the dot.
- The camera rises and backs away first, then pans and narrows onto the destination, landing on the high view with a long, soft ease. No orbiting, no wobble. The dot and the route keep a near-constant size on screen, the way a maps app draws them.
- The route draws along the streets, turning the corners with rounded joins, and slows as it reaches the destination.
- The pin falls in, squashes slightly on impact and settles; its label snaps in with a small overshoot. The trip card springs up from below with about 10% overshoot, and the minutes roll down 14, 13, 12 like an odometer. Then everything holds for the last second.

#### Never

- Real brands, real cities or real map data. Invented streets and place names only.
- Spin the camera round the city or bounce it. Only the pin, labels and card overshoot.
- Fade labels or the card on. They pop, drop or slide.
- Dark mode, neon, glowing routes or a busy colour palette. The city stays pale so the blue route and red pin do the talking.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion: a real 3D phone maps app shot. Make an invented city of low pale grey blocks (one to three storeys, so nothing hides the route) on a street grid, with a river, a few parks with round trees and one pale yellow main road, soft sun shadows and distant haze. Start low behind a small blue location dot with a white rim, looking up the street with the city ahead. While the camera rises, backs away and settles on a high view looking down at about 55 degrees, a thick blue route with a white casing draws along the streets to the destination, drawn on top so buildings never hide it. Add three small place labels in open ground, off the route. A red pin drops in with a small squash, then the label "[YOUR PLACE]" snaps in. A white trip card springs up with "[MINUTES] min", "[DISTANCE]" and a blue Go button, and the minutes count down like an odometer to the final number. Everything springs or eases, nothing fades, and it holds for the last second.
```

### 2. Product: Exploded Teardown

![teardown.gif](teardown.gif)

A real 3D product opens into its layers one beat at a time, and each part gets labelled as it lands. It suits any video where what's inside is the story, and every beat is a natural spot for a click sound. Use it for product launches, tech reviews, "what's inside" explainers.

#### The look

- Palette: graphite ground with a soft lift behind the product (#2A2D33 in the middle, falling to #0A0A0C at the edges). Type is off-white #ECEEF1 with muted grey specs #A3A8B0. One orange accent, #FF5A2A, for the part numbers, the title bar and one standout part. The product keeps its own believable materials (here cream and grey keycaps, black switches with red stems, dark aluminium, a green circuit board, brass posts).
- Type: IBM Plex Sans SemiBold for the part names, IBM Plex Sans Bold for the title, IBM Plex Mono for the numbers and the one-line specs. The title is short, in sentence case ("21 keys, opened"), with a small mono caps spec line under it.
- Layout: the product sits left of centre at a high three-quarter angle, its layers stacked with even gaps. A label column runs down the right. Each label has an orange two-digit number, the part name and one short spec, and a thin grey leader line joins it to a white dot on the part's edge. The title block sits bottom left. The bottom fifth stays empty.
- Texture: soft studio light with real shadows falling between the layers and a little sheen on the metal. A faint grain in the background keeps the glow from banding. No outlines, no glow on the type.

#### How it moves

- Frame one shows the product fully assembled, big and centred. In the first second the camera pulls back and slides it left to make room for the labels.
- The layers lift off from the top down, one every third of a second. Each lift is a fast spring that overshoots about 10% and settles before the next one finishes, with real motion blur while it moves fast. Each layer gets its own clean beat.
- As each layer arrives, its leader line draws out from the dot on the part, and the label rises out of a mask with a small overshoot.
- The camera orbits about 10 degrees across the whole shot and slows to rest at the end.
- The title builds last: the orange bar stretches out, the words rise one after another, then the spec line. It holds for over a second.

#### Never

- Fade parts or labels on. Parts spring, lines draw and text rises.
- Move every layer at once, or space the beats unevenly. The steady rhythm is what makes it satisfying.
- Cross the leader lines, or let a label sit on top of the product.
- Fake the 3D with flat cut-outs, or add glows, lens flares or a busy background.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 exploded-view teardown (1080x1920, 30 fps) in Remotion, using a real 3D scene. The product is [YOUR PRODUCT], modelled as 4 to 6 simple layers with believable materials and lit like a studio shot with soft shadows, on a dark graphite background with a soft glow (dither it so it never bands). Frame one shows it assembled and centred. The camera pulls back and left while the layers lift apart from the top down, one every 10 frames, each on a fast spring with about 10% overshoot and real motion blur. As each layer lands, a thin grey leader line draws from a dot on its edge to a label on the right: an orange two-digit number, the part name in IBM Plex Sans and a short spec in IBM Plex Mono. The camera orbits about 10 degrees overall. Last, "[YOUR TITLE]" builds bottom left under a short orange bar. No fades. Keep the bottom fifth empty.
```

### 3. Title cards: Ink Wash

![ink-wash.gif](ink-wash.gif)

A Chinese and Japanese ink-painting landscape that paints itself onto rice paper, with a vertical title and a red seal. It suits a calm, story-led opening that should feel crafted rather than digital. Use it for title and chapter cards for travel, food or culture stories.

#### The look

- Palette:
    - rice paper #EEEAE0
    - ink #1B1A18
    - one seal red #B8352A
    - The washes are the same black ink at low strength, never a separate grey. Red appears only on the sun, the seal and a couple of tiny accents, such as a bullet square or a sash on the figure.
- Type:
    - The title is Cormorant SC (semibold small caps), tracked wide, about a third of its size, and set vertically top to bottom in two columns.
    - One quiet line in Cormorant Garamond italic, with a small red square in front of it.
    - A small-caps chapter line in warm grey.
- Layout:
    - Three mountain ranges stack from pale to dark, and each fades downward into a band of mist.
    - One side holds a dark dry-brush cliff with a pine and a tiny figure. A small red sun sits just above the far peaks, and a small boat floats on a river of thin broken strokes.
    - The title sits in the empty sky at the top left, with the square seal under it.
    - At least half the frame is empty paper, and the bottom fifth stays calm.
- Texture:
    - Paper fibre and faint grain over everything, including the ink.
    - Ridge lines break up like a dry brush.
    - The sun is slightly mottled with a soft edge.

#### How it moves

- **Ink spreads, it never fades.**
    - Washes bleed in behind a ragged, noisy front: left to right for the mountains, and downward from the ridge for the cliff.
    - A darker wet band trails just behind the front, then dries back to the final tone.
- **Strokes grow along their own path,** fast then easing out like a brush. The cliff's outline comes first, then dozens of short slanted texture strokes, then the pine's trunk, its branch, and needles flicking out of each cluster.
- **The red sun blooms out from its centre** with a lumpy, wet edge. It overshoots about 10% and settles soft.
- **Text and seal:**
    - Text is brushed on with a soft, uneven wipe in reading order.
    - The seal stamps last. It lands at 112% with a few degrees of tilt and settles.
- **Frame one already shows paper,** pale far peaks and the first ink spreading.
    - Mist and the boat drift slowly the whole time.
    - The finished painting holds for the last second.

#### Never

- Opacity fades or crossfades as the reveal. Ink always arrives with an edge.
- Clean digital gradients, hard vector shapes, drop shadows or glow.
- Red used as more than a spot colour, or any second accent colour.
- Text set horizontally across the middle of the landscape.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion: a Chinese ink-wash landscape that paints itself onto warm rice paper (#EEEAE0) in black ink (#1B1A18), with one red (#B8352A) for a small sun (about 8% of the frame width) just above the far peaks, and a square seal. Draw it procedurally on a canvas, redrawn from the frame number:
- three mountain ranges, each paler with distance, fading into mist
- a dry-brush cliff with a pine
- a small boat on a river of thin strokes

Ink must spread, never fade. Reveal washes behind a ragged, noisy edge with a darker wet band behind it, and grow every stroke along its path. Bloom the sun from its centre with a wet edge and a slight overshoot.

Brush on "[YOUR TITLE]" vertically in wide-tracked small caps in the empty sky, with "[YOUR SUBTITLE]" in italic beside it. Stamp the seal last and hold for a second. Keep it light: at least half the frame is empty paper, the river fills the lower third, and the bottom fifth stays calm.
```

### 4. Explainers: Paper Desk

![paper-desk.gif](paper-desk.gif)

A top-down "evidence on the desk" look, like the documentary explainers Johnny Harris made famous. Printed sheets land on a green cutting mat, then get circled in red marker and highlighted by hand. It suits any video that makes a case: a stat, a quote, a finding. Use it for explainers and commentary: lay out the evidence on a desk and mark it up.

#### The look

- Palette:
    - cutting mat green #2D684C (a little lighter in the middle, #327354, falling to #245A40 at the edges)
    - mat grid lines in pale cream #ECE8B4 at low strength
    - paper #F4F2EC, print black #151515, label grey #55524B
    - one marker red #D4231B, one highlighter yellow #FFE024
    - masking tape #E6D9B4, slightly see-through
- Type:
    - The headline on the sheet is Libre Caslon Text Bold, sentence case. Body copy is Libre Caslon Text Regular.
    - Small figure labels ("FIG. 2 · ...") are IBM Plex Mono caps, tracked wide.
    - The cut-out label is Inter Tight ExtraBold, tight letter spacing, black on white card.
    - The handwriting is Permanent Marker.
- Layout:
    - Top-down, straight over the desk. Two printed sheets at slight angles (about -3 and +3 degrees) overlap a little. A cut-out label sits across the edge of one, taped down at two corners.
    - The evidence fills the middle of the frame. The mat fills everything else, and the bottom fifth is empty mat.
- Texture:
    - Paper has grain, fibres and a few toner specks.
    - Every sheet casts two shadows: a tight dark contact line and a soft drop shadow down and to the right.
    - The mat has a fine grid, ruler numbers on its edges, scuffs and a few knife grooves.
    - Light film grain and a gentle vignette over the whole frame, so it reads as filmed rather than drawn.

#### How it moves

- **Paper has height and weight.** Each sheet slides in from off-frame lifted: a bit bigger, with its shadow far away and soft. It falls faster as it drops and lands with a thud. The shadow snaps tight, it makes a tiny hop, skids a few pixels and stops. Its rotation overshoots by about 10% and settles.
- **Tape slaps on** from above the lens, shrinking from about 135% to full size in a fifth of a second, with a tiny squash on impact.
- **The marker is applied by hand.** The circle grows along its path, the note writes on letter by letter, and the arrow is a shaft and then one V stroke. Ink sits a little darker where the pen starts and stops.
- **The highlighter sweeps line by line** with a slanted chisel edge, quick in the middle and easing at each end.
- **The camera is a slow handheld push:** about 7% in, with a one-degree roll, a little low-frequency drift, and a small jolt each time something lands. Everything is still for the last second.

#### Never

- Clean flat vector paper with no grain or shadow.
- Fading anything on. Paper lands, tape slaps and ink draws.
- A floaty camera: slow sine-wave wobble, orbiting, or big moves.
- More colour than one red and one yellow. Everything else is print black and grey.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion in a Johnny Harris style "evidence on the desk" look, shot top-down over a green cutting mat (#2D684C) with a fine cream grid. On it:
- a printed chart sheet showing [MY STAT OR CHART]
- a printed quote sheet with [MY QUOTE], in Libre Caslon Text on off-white paper (#F4F2EC) with grain and real two-layer shadows
- a white cut-out label reading "[MY LABEL]" in Inter Tight ExtraBold

Give every piece of paper a height. It slides in from off-frame lifted, then falls and lands with weight: the shadow snaps tight, it makes a tiny hop, and its rotation overshoots and settles. Slap masking tape over the corners. Then draw a red marker circle around the key point, write "[MY NOTE]" letter by letter in Permanent Marker, draw an arrow, and sweep a yellow highlighter across the key sentence line by line. Add a slow handheld push-in with a tiny jolt on each landing, light film grain, and a one-second hold at the end.
```

### 5. News and commentary: Headline Highlight

![headline.gif](headline.gif)

The cut-to-the-article shot that commentary and documentary channels live on. A news story flies in on a 3D tilt over a wall of blurred articles, the camera pushes in on the paragraph, a lime highlighter sweeps the line that matters, and a quoted post pops in as the receipt. It suits any video that backs a claim with a source. Use it for news commentary, documentaries, "receipts" in business reels.

#### The look

- Palette:
    - backdrop near-black #15181C, with defocused article cards in pale grey #E9EAEC and muted photo blocks
    - article paper #FCFCFA, headline ink #16181B, body text #26292D, small grey #6A6F76, thin rules #D9DBDE
    - one news red #C1272D for the section label only
    - highlighter lime #C9F52A, with a deeper #B8E81A where the second pass laid more ink
    - the post card is white with one blue verified tick #2F7BF5
- Type:
    - The masthead is Newsreader ExtraBold at its display optical size, tightly spaced. The headline is Newsreader Bold, sentence case, three short lines.
    - The body is Newsreader Regular with a big bold drop cap.
    - Everything that is interface (date line, section nav, byline, the post) is Inter.
- Layout:
    - One article card fills the middle of the frame, tilted back and turned slightly, like a page held up to the camera. Behind it, a grid of other articles, heavily out of focus and slightly rotated.
    - The post card overlaps the bottom right corner of the article, tilted a different way so it reads as a separate layer in front.
    - Text stays in the middle; the bottom fifth is only blurred background.
- Texture:
    - The highlighter looks like real ink: rough edges, faint streaks along the stroke, a slanted chisel end, and a darker blob where the pen first touched. It is multiplied over the text, so the letters stay black.
    - Deep, soft drop shadows under the article and the post, and a dark vignette around the edges.

#### How it moves

- **The background is never still.** The blurred cards drift slowly from the first frame and move less than the article when the camera moves, so there is depth.
- **The article flies in with weight.** It comes up from the bottom corner, tilted far back, slightly soft and motion-blurred, as if it passed close to the lens. It arrives on a heavy spring, then its tilt swings a few degrees past rest and settles back over about a second.
- **The camera pushes in like a dolly, not a zoom.** It starts framed on the whole article and travels toward the key paragraph: slow to start, a long smooth glide, a gentle landing. Never a straight linear zoom.
- **The highlighter sweeps line by line,** left to right, quick to start and easing off the end of each line, with a short pause as the hand moves to the next line. What is already inked never moves.
- **The post pops in** with an overshoot about 0.4 s after the last line is highlighted, its tilt landing a beat after its scale. Then everything holds for over a second.

#### Never

- A flat, front-on screenshot with a yellow box drawn over it.
- A perfect rectangle highlight with clean edges and no blend.
- Fading the article or the post on, or a linear zoom.
- Real news brands, real people, or real logos.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a news article being highlighted, like the "receipts" shots in commentary videos. Invent a newspaper called [MY MASTHEAD] with the headline "[MY HEADLINE]" and the paragraph "[MY PARAGRAPH]". Set it in Newsreader on off-white paper (#FCFCFA), Inter for the date, nav and byline, over a near-black wall of blurred, drifting article cards.

Fly the article in from the bottom corner on a 3D tilt with light motion blur, landing on a heavy spring so its tilt sways past rest and settles. Push the camera toward the paragraph like a dolly: slow start, long glide, soft landing. Sweep a lime highlighter (#C9F52A) across "[MY KEY SENTENCE]" line by line, with rough edges, faint streaks, a chisel end and multiply blending. About 0.4 s later, pop in a quoted post saying "[MY POST]" with an overshoot. Hold the last second.
```

### 6. Finance and data: Stat Chart

![stat-chart.gif](stat-chart.gif)

The terminal-dark money graphic from finance documentaries and business news: one huge number, one line chart, one moment that changed everything. The number counts up as the line draws, and the line turns orange at the event that made the difference. It suits any video that turns a result into a story. Use it for finance and business explainers, growth recaps, client results.

#### The look

- Palette:
    - near-black background #0A0B0D, faint white grid lines at about 7% opacity
    - white #F4F5F6 for the number and headlines, grey #8B9098 for labels, dark grey #4A4F57 for the source line
    - the line is soft white #E9EBEE before the event and one hot orange #FF5B1F after it. Orange is the only colour in the frame.
- Type:
    - The hero number is Inter Tight ExtraBold, huge and tightly spaced, with tabular figures so every digit is the same width. The dollar sign is small and raised, the unit letter is two thirds size.
    - Labels and the callout are Inter Tight Medium and SemiBold, sentence case.
    - Everything that is data (dates, axis values, the header line, the price tag, the source) is IBM Plex Mono in caps with a little letter spacing.
- Layout:
    - A thin header row on top: an invented company's small logo and name on the left, the metric's fine print on the right, a hairline under it.
    - Below it, a one-line label, then the number filling the top half of the frame.
    - Under the number, an orange delta chip with a triangle and a short grey line of text, and a live date on the right.
    - The chart fills the bottom half: year ticks along the base, values on the right, a hatched strip for the months not reported yet, and one callout with a thin leader line pointing at the event.
- Texture: none. Flat black, crisp lines, a faint white fill under the line that fades toward the bottom.

#### How it moves

- **The number is the line.** It always shows the value under the line's tip, so it creeps while the line is flat, takes off at the event, and slows right down as it lands on the final figure. Tabular figures, no rolling or bouncing digits.
- **The line draws left to right with its head leading:** a small dot rides the tip, the fill follows just behind it, and a faint dashed cursor and the date in the corner scrub along with it. It is already moving on the first frame, slows a touch into the event, speeds up the rise, then eases gently into the last month.
- **The colour switch happens exactly at the event.** The dot swells for a moment and turns orange, the line after that point is orange and thicker, a ring marker pops onto the event, the leader line draws up, and the callout's three lines snap up into place one after another.
- **The landing:** when the count reaches its final value the delta chip pops with a small overshoot. When the line reaches the last month, a ring pings around the end dot and the value tag slides out of the axis. Then everything holds for well over a second.

#### Never

- A counter that rolls, jiggles in width, or overshoots past the real number.
- A rainbow of series, gradients on the line, or a glow behind it.
- The orange appearing anywhere before the event it stands for.
- Real companies, real logos, or numbers that look like real filings.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a business-documentary stat graphic. Use my company [MY COMPANY], my metric "[MY METRIC LABEL]", and my data: [MY MONTHLY VALUES], ending on [MY FINAL NUMBER]. The key event is "[MY EVENT]" in [MONTH YEAR], with the line "[ONE-LINE IMPACT]" and a delta chip of "[MY % CHANGE]".

Near-black background (#0A0B0D), white Inter Tight, data labels in IBM Plex Mono caps, one accent: orange #FF5B1F. A huge tabular-figure counter shows the value under the line's tip as the line draws left to right, a small dot leading and the fill following. At the event the line turns orange, a ring marker pops on, a leader line draws up and the callout snaps in. When the count lands, pop the chip with a small overshoot, then ping the end point and hold the last second.
```

### 7. Product launches: App Mockup

![app-mockup.gif](app-mockup.gif)

The launch-film product shot: one phone running a real-looking app screen, turning into place on a soft studio backdrop, with a few floating UI cards popping out around it. It suits any video that needs to show a product as if it were already a polished, shipped app. Use it for app launches, SaaS ads, showing a client's product.

#### The look

- Palette:
    - soft blue-grey studio backdrop, #dfe6ee at the top fading to #cfd8e2, with a lighter glow #f4f7fa behind the phone and a slightly darker floor
    - near-black ink #0e1116 for numbers and titles, grey #7a818c for labels
    - one product accent, green #0e9f6e, with its pale tint #e3f6ee for chips. Everything else is white.
- Type: Plus Jakarta Sans everywhere. ExtraBold for the big numbers with tabular figures, Bold for titles, Medium for body lines, sentence case, slightly tight letter spacing on the numbers.
- Layout:
    - One phone in the middle at a three-quarter angle: tilted back a little, turned about 20 degrees, rolled about 3 degrees, with visible thickness and a metal edge.
    - Its screen is a real app built as UI, not a screenshot: greeting, a big balance, a delta chip, a line chart with a dark value tag, a tab selector, three activity rows and a tab bar.
    - Three white floating cards at different depths: a notification across the top-left corner, a stat card with a mini bar chart on the right edge, a progress-ring card bottom-left. Each overlaps the phone a little and tilts with it.
- Texture: a very fine static grain over the backdrop, a soft floor shadow under the phone, layered soft shadows under the cards, a faint light band across the glass.

#### How it moves

- **The phone has weight.** It is already in frame on the first frame, turned steeply, and swings round to its final angle on a heavy spring: a slight overshoot of a few degrees, then it settles. Its floor shadow widens as it turns to face the camera, and a glint runs along the metal edge mid-turn.
- **The screen builds as it lands.** The tab pill slides over, the balance counts up on fixed-width digits and eases into the exact figure, the chart draws left to right with a dot riding its tip, the delta chip pops as the count lands, and the activity rows rise in one after another from behind their own edges.
- **Every card is a morph and a pop, never a fade.** The notification pops out of the phone's camera pill and unfolds into the card. The stat card grows out of its own percentage chip, then its bars spring up, the accent bar last. The progress card starts as a white disc around its ring and stretches into the card while the ring sweeps round.
- **One card at a time, about half a second apart,** each overshooting about 10% and settling. Then everything floats: a slow camera drift where the nearer cards move more than the phone, plus a gentle bob. Hold the finished frame for the last second.

#### Never

- A flat screenshot pasted on a phone, or a phone that slides in at constant speed with no shadow.
- Cards that fade in, or all arrive at once.
- Real brand names, a real phone maker's logo, or a dark backdrop with neon glows.
- Digits that change width while they count.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a premium app-launch shot for [MY APP NAME]. One phone in CSS 3D on a soft blue-grey backdrop with a floor shadow, running my app's home screen built as real UI: [MY MAIN NUMBER], a small chart and three list rows: [MY 3 ROWS]. Plus Jakarta Sans, near-black ink, one accent [MY BRAND COLOUR], white cards.

On frame 0 the phone is already in frame at a steep angle and springs round to a three-quarter view with weight and a slight overshoot. The screen builds as it lands: the number counts up on tabular figures, the chart draws, the rows rise in. Then three floating cards pop in one at a time, each morphing out of a pill, chip or disc, never fading: [CARD 1], [CARD 2], [CARD 3]. Then a gentle parallax float; hold the last second.
```

### 8. Tutorials: Screen-Recording Zoom

![screen-zoom.gif](screen-zoom.gif)

The screen-recording zoom from polished tutorials and product walkthroughs: the whole app window floats on a soft backdrop, then the camera glides in on the exact button that matters while the cursor travels to it and clicks. It turns any "click here, then here" into something that feels produced rather than recorded. Use it for tutorials, SaaS demos, "how I did it" tech reels.

#### The look

- Palette:
    - backdrop: a pale mint wash, #E3EFE9 glowing in the top left, #B8D7D6 on the right, settling to #9CC4BD at the bottom, with a fine film grain over it
    - the app is dark: window #1B1C20, title bar #212227, panels #26272C to #2A2B31, hairlines #33353B
    - text is off-white #ECEEF1 for values and soft grey #9A9FA8 for labels
    - one accent: a blue primary button #3D7BFA (a slight top-to-bottom gradient), plus a red playhead #FF5A4E in the timeline
- Type:
    - Inter for the whole interface: SemiBold for titles, buttons and values, Medium for labels, sentence case.
    - JetBrains Mono for timecodes and file sizes only.
    - The step pill is Inter SemiBold, near-black on a white pill, with the step number in a black circle.
- Layout:
    - Wide shot: the full window centred with plenty of backdrop around it, rounded corners and a deep, soft shadow.
    - Close shot: the window runs off the left and bottom edges, the target button sits in the lower right third, and the window's top right corner still shows the backdrop so you never lose the sense of a screen.
    - The step pill sits in the lower middle of the frame, over the app, above the bottom fifth.
- Texture: grain on the backdrop only. The interface itself is clean and pin sharp.

#### How it moves

- **Frame one is the wide shot.** The whole window and the cursor are already there, so it reads before anything moves.
- **The cursor leads and the camera follows.** The cursor glides along a gentle curve (never a straight line) and eases into the button. The camera starts a beat later and zooms about 2x toward the button on one soft spring with no wobble, landing a little after the cursor does.
- **Real motion blur on the move.** The zoom smears outward from the button, the edges blur most, and the button itself stays sharp. The moving cursor streaks too. Everything is pin sharp again at rest, and the text is drawn at full resolution, never a stretched screenshot.
- **The click is a small physical moment.** The button darkens as the cursor arrives, the cursor dips, the button presses to 95% and springs back, and a white ring springs out from the click point with a faint ripple travelling past it.
- **The step pill pops in last,** scaling up from small with a slight overshoot, its number popping a beat after it. Then the frame holds for well over a second.

#### Never

- Zooming a flat screenshot, so the text goes soft at the end of the zoom.
- Linear zooms or cursors that travel in straight lines at constant speed.
- A zoom that bounces or overshoots, or several small zooms fighting each other.
- Real app names, real logos, or a real person's files on screen.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion in the style of a polished screen-recording tutorial. Recreate this screen from my product as a real, crisp interface (not a screenshot): [DESCRIBE MY APP SCREEN]. The step is "[STEP NUMBER] · [MY STEP, e.g. Click Publish]" and the target is the [MY BUTTON] button.

Dark app window with a deep soft shadow, floating on a pale mint backdrop with fine grain. Inter for the interface, one blue accent for the primary button. Frame one shows the whole window. The cursor glides on a gentle curve to the button while the camera zooms about 2x toward it on one smooth spring, with real motion blur during the move and sharp text at rest. On the click, the button presses to 95%, and a white ring springs out. Then a white step pill pops in and the shot holds.
```

### 9. Stories: Timeline

![timeline.gif](timeline.gif)

A story told as a walk along the years: a timeline painted on a floor in perspective, with each milestone standing up on its own little card as the line fills toward today. It suits any video that has to cover years in seconds and land on "where we are now". Use it for company stories, "my journey" reels, history explainers.

#### The look

- Palette:
    - cool off-white floor #F5F6F8 shading down to #E3E6EB, with a faint grey grid that fades into haze toward the top
    - ink #0E1116 for the headline, card titles and the years already lived; grey #6A717C for the small lines; light grey #B7BEC8 for the stretch of line still to come
    - one electric blue #2442F5 for the filled line, the ticks behind the playhead, the playhead itself and the NOW card. Blue is the only colour.
- Type:
    - Schibsted Grotesk: ExtraBold and tightly spaced for the headline and the big years painted on the floor, Bold for card titles, Medium for the one-line details.
    - JetBrains Mono SemiBold with a little letter spacing for the kicker line and the year on each card.
- Layout:
    - A headline block up top: a tiny logo, a mono kicker ("COMPANY · 2016 TO NOW"), then one line of headline with the payoff phrase in blue.
    - Below it the floor. The line runs from the far top left down to the near bottom middle, with ticks across it and the years painted flat on the floor to its left. Key years are big and black, the in-between years smaller and grey, future years pale.
    - Each milestone is a white card standing on a thin stem from its point on the line: a square thumbnail, the year, a short title, one line. The cards cascade down and to the right, nearer ones slightly bigger.
    - The latest milestone is the NOW card: solid blue, the nearest and biggest, with a small black "NOW" pill on its corner. The playhead dot with a soft ring sits on the line just past it.
- Texture: none. Flat floor, crisp lines, soft layered card shadows.

#### How it moves

- **The camera walks the years.** It opens low and close on the first years, turned a little down the line, then travels toward now in one long eased move: it cranes up, pulls back and swings square, and lands on the final framing about a second after the playhead stops. It never crawls at a steady speed.
- **The blue fill and its playhead lead.** They are already moving on the first frame, speed up through the middle years and brake into now. Each tick turns blue and its year darkens the moment the playhead crosses it.
- **Each milestone is one crisp beat.** As the playhead passes its year, the base dot pops, the stem shoots up, and the card hinges up off the stem like a pop-up book, overshooting about 10% before it settles. Leave a clear gap between milestones so a click can sit on each.
- **The NOW card lands last** with a bit more weight, its pill snaps on a beat later, one ring pings out from the playhead, and then everything holds for the last second.

#### Never

- Cards that fade in flat, or a line that fills at one constant speed.
- A second accent colour, gradients on the cards, or a glow on the line.
- A camera still drifting at the end, or a NOW card that lands before the line reaches it.
- Real company names, logos or product photos.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion: a 3D-floor timeline telling [MY STORY]. Headline: "[MY HEADLINE]". Kicker: "[MY NAME] · [START YEAR] TO NOW". Milestones (3 or 4): [YEAR, SHORT TITLE, ONE LINE]. The last one is the NOW card.

Look: an off-white perspective floor with a faint grid, ink #0E1116, one blue accent #2442F5, Schibsted Grotesk with JetBrains Mono labels. The line runs diagonally toward the viewer, years painted flat on the floor beside it. Milestones are white thumbnail cards on thin stems; the last is solid blue with a black "NOW" pill.

Motion: the camera starts low near the first year and travels toward now on one eased move. The blue fill and its playhead lead, and each card hinges up with a small overshoot as the playhead passes its year. The NOW card lands last, then hold the final second.
```

---

## Part 1 styles

Tap a style to open its card.

### 1. Glowing 2D motion: Glow Orb

![glow-orb.gif](glow-orb.gif)

A calm, minimal 2D look: one breathing light, a few drifting outline circles and one short line of type. Suits mindset, wellness, intros and any quiet one-line statement.

#### The look

- Palette: near-black ground #070304, deep rose halo #531829 falling off to #13050B, orb pink #F696DE into white #FBF6F8, lines and type #F6EFF2.
- Type: one geometric sans (Outfit, Medium 500), sentence case with a full stop, about 6% of frame height, tracking slightly tight (around -0.03em). One line only.
- Layout: the orb sits a little above centre with the line of type under it, both centred. Six or seven thin outline circles scattered toward the edges at different sizes, some cut by the frame. The bottom fifth stays empty.
- Texture: none, apart from a very fine moving grain inside the glow so the soft falloff never bands.

#### How it moves

- Frame one already shows a small lit orb. It winds back a touch, then takes one deep breath on a spring that overshoots about 10% and settles. After that it breathes slowly (2-3% over three seconds), with the light lagging the body slightly.
- The circles drift with parallax: a slow push toward the orb, nearer circles bigger, brighter and faster, far ones thin and dim. The push bleeds off its speed over a long tail.
- The type rises letter by letter out of an invisible mask, about 2.5 frames apart, each letter overshooting a little while the letter spacing tightens into place. Settled by about 2.5 seconds, then it holds.
- One second beat inside the hold: the orb exhales and its rim lifts off as a single thin ring that springs out to about twice its size and stays there as an orbit.

#### Never

- Fade anything in or out. Things rise, spring, drift or detach.
- Flood the frame with pink. The corners stay near-black; the glow belongs to the orb.
- Particles, sparkles, lens flares or a second accent colour.
- More than one line of type, or a heavy or rounded font.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion: calm, minimal 2D. Near-black warm ground. One glowing orb above centre: pink fading to white, a thin bright rim, a deep rose halo that dies out before the corners. Render the glow with dither so it never bands. Six or seven thin white outline circles at different depths drift with parallax as the view pushes gently toward the orb. Under the orb, one line in a clean geometric sans: "[YOUR LINE]". Motion: the orb takes one deep breath on a spring with about 10% overshoot, then breathes slowly. The text rises letter by letter out of a mask while its spacing tightens. Near the end the orb exhales and its rim lifts off as one ring that settles into an orbit. No fades, no particles, keep the bottom fifth empty.
```

### 2. Glassmorphism: Frosted Glass UI

![frosted-glass.gif](frosted-glass.gif)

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

### 3. Apple style: Apple One-Take

![apple-one-take.gif](apple-one-take.gif)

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

### 4. CRT effect / retro-futurism: Retro CRT Glow

![retro-crt.gif](retro-crt.gif)

An old tube TV switches on and shows a title in warm, glowing phosphor. Suits announcements, "coming up next", premieres, throwbacks and anything that should feel like a broadcast.

#### The look

- Palette: tube black #07090F with a faint blue-grey glass lift #0B0E16 in the middle, phosphor core near-white #FCFBF8, bloom a soft rose-coral #FF9A90, one small accent red #F05A4A.
- Type: a wide, bold retro-futurist face in capitals (Syncopate Bold), tracked out about 6%, stacked on two lines and filling about 80% of the frame width. One line of system text in a small technical mono (Share Tech Mono), spaced capitals, at about 80% brightness.
- Layout: title centred, sitting just above the middle of the frame. The system line sits under it, anchored on the left so typing never shifts it, with a small red dot in front. Nothing in the corners.
- Texture: a white-hot core inside a three-layer warm bloom (tight, medium and a wide haze). Fine horizontal scanlines follow the curve of the glass. Slight barrel curvature, a vignette that darkens into the rounded tube edge, a faint diagonal sheen on the glass, a hint of red and blue fringe toward the sides, and light snow. Render big glows with dither so they never band.

#### How it moves

- Frame one is already a lit horizontal line across a dark tube. It swells for a few frames, then splits into two bright edges that race apart, and the picture unfolds between them. The picture starts squashed, overshoots about 10% taller and settles, all in about 12 frames.
- The tube comes up hot: extra brightness, bloom, fringe and sync wobble on the open, all fading over about half a second.
- The system text types in at about one character every 1.5 frames behind a solid block cursor. The red dot lights with a small pop when the line is done. After that the cursor blinks, with a short phosphor fade on each off.
- In the hold, a soft hum bar rolls slowly down the screen and the brightness flickers by about 1%. Hold for at least 2 seconds.
- The exit is faster than the entry: the picture collapses into the bright line in about 9 frames, the edges converging. The line then narrows back to its opening state, so the piece loops.

#### Never

- Saturated neon tubes or a coloured outline glow. The core stays near white and the colour lives in the haze.
- A box or border. The tube edge should only ever read as vignette.
- Fading the title in. It arrives with the picture opening.
- Heavy glitching, RGB split or jitter on settled text. Once the picture is on, it's stable.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion that looks like an old CRT television switching on. Use a dark blue-black tube with slight barrel curvature, a vignette into the rounded edges, fine scanlines that follow the curve, light snow, a faint glass sheen. Frame one is a bright horizontal line across the middle. It splits into two edges that race apart, and the picture unfolds between them, overshooting slightly, then settling. The picture is "[YOUR WORDS]" in a wide, bold retro-futurist capital face on two lines, with a white-hot core and a warm rose-coral phosphor bloom in three layers. Dither the bloom so it never bands. Underneath, one short line of system text types in behind a block cursor. Hold 2 seconds under a slow rolling hum bar, then collapse back to the line so it loops. No neon, no borders, keep the bottom fifth empty.
```

### 5. Oscilloscope art: Oscilloscope

![oscilloscope.gif](oscilloscope.gif)

A green phosphor trace on a dark scope screen that bends from signal into words. Suits tech, music, data, launches and any "it all clicked" moment.

#### The look

- Palette: screen #030805 with a faint tube-face lift #09150E in the middle, graticule #0D2216, phosphor glow #46FF8C, beam core #D7FFF3.
- Type: the words ARE the trace. Monoline geometric capitals drawn as one continuous line standing on the zero line, cap height about 9% of frame height. Any readouts are a small technical mono (Share Tech Mono) in dim green, a few words at most.
- Layout: a graticule of square divisions centred on the frame, tick marks on the two centre axes, fading out toward the edges so there is never a border. The trace runs off both sides of the frame like a real beam. The word sits just above the centre axis; readouts small and centred lower down.
- Texture: phosphor glow (tight bright core, soft green halo), a short persistence trail of the last few frames behind anything that moves, and fine grain in the dark screen so it never bands.

#### How it moves

- It is one continuous line for the whole piece. Every change is that line changing shape, never a cut or a swap.
- It opens on a scrolling sine wave that catches the trigger and settles, then folds into a 2:3 Lissajous figure that slowly turns.
- The figure releases back into a wave and rings down to a flat line like a damped oscillation, swinging through zero once.
- The letters rise out of the flat line left to right, each overshooting about 10% and settling, the persistence trail smearing beneath them. Then it holds for at least 1.5 seconds.

#### Never

- Neon-sign glow. Keep the halo tight and green, the core almost white.
- A box around the screen, or labels in the corners.
- Letters that appear from nowhere. They grow out of the line.
- More than one small line of readouts.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion that looks like an oscilloscope. Dark green-black screen with a faint graticule grid that fades out toward the edges, no border. One bright green phosphor trace with an almost white core, a soft green glow and a short persistence trail of the previous few frames. The trace is ONE continuous line the whole time: it starts as a scrolling sine wave that locks, folds into a slowly turning Lissajous figure, releases back into a wave that rings down to a flat line, then the words "[YOUR WORDS]" rise out of that line left to right as thin capitals standing on the trace, each letter overshooting slightly before it settles. Hold the finished word for the last 1.5 seconds. Optional: one tiny instrument readout. No fades, no corner labels, keep the bottom fifth empty.
```

### 6. Editorial layout: Magazine Layout and Note

![magazine-note.gif](magazine-note.gif)

A printed magazine page that builds itself, then someone annotates it in red pen. Suits quotes, reading lists, essays, product stories and anything that should feel considered rather than loud.

#### The look

- Palette: cool off-white paper #EAEDED, near-black ink #1B1E25, red pen #C42E26. The photo is a two-ink duotone from slate navy #242E46 to pale grey-blue #E2E7EC.
- Type: a high-contrast serif headline (Bodoni Moda, Regular and Italic) at about 9% of frame height, tracking -0.03em, two lines with the second line italic and indented. Body in a text serif (Newsreader, Regular) at about 1.4% of frame height on generous leading, plus an italic caption. The note is a natural ballpoint script (La Belle Aurore) tilted about -7 degrees.
- Layout: a thin rule across the top margin, the headline under it, then a photo block on the left and a narrow body column on the right, caption under the photo. The note sits in the margin under the column and an arrow crosses the gutter into the photo. Generous white paper everywhere else, bottom fifth bare.
- Texture: static paper grain with faint long fibres, a light multiplied paper tooth over everything (ink and photo included), film grain inside the photo. If there is no stock photo, paint one: a dusk sea with a sun disk, torn cloud, a cloud bank across the sun and a glitter path on the water.

#### How it moves

- Frame one already shows the rule, the first headline line and a sliver of photo. Every line of type rises out of its own mask, 2-5 frames apart, with about 10% overshoot and a soft settle.
- The photo opens upward like a blind while the image settles out of a gentle push, then keeps drifting very slowly to the end.
- The note writes itself along the actual strokes of each letter at handwriting speed (about 8 letters a second), with short pen lifts between words and the i-dots and full stop added last.
- After a beat the pen draws an arrow with a small loop, lifts, and flicks the arrowhead on in one move.
- The last 1.5 seconds hold so the page can be read.

#### Never

- Warm cream, beige or sepia paper. The paper is cool.
- A straight left-to-right wipe or typewriter reveal for the note. It has to follow the strokes.
- Drop shadows, page curls or frames around the photo.
- Fades. Every element arrives through a mask or a stroke.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion that looks like a printed magazine page building itself. Cool off-white paper, fine static grain. A thin rule at the top, then a two-line headline in Bodoni Moda (second line italic, indented): "[YOUR HEADLINE]". Below it a photo block on the left (use my image, or paint a duotone dusk sea with a sun disk and grain) and a narrow column of small Newsreader body text on the right. Each line rises out of its own mask with about 10% overshoot; the photo opens upward while it settles from a slight push. Then a red ballpoint note in La Belle Aurore writes itself in the margin, following each letter's strokes at real handwriting speed: "[YOUR NOTE]". Finish with a hand-drawn arrow with a small loop pointing into the photo. No fades, hold the last 1.5 seconds, bottom fifth empty.
```

### 7. Editorial kinetic typography: Blue Editorial

![blue-editorial.gif](blue-editorial.gif)

A magazine cover in motion: one electric blue field, white type that gets cut, sliced and rearranged. Suits a bold one-line statement, a launch, a title card or a manifesto line.

#### The look

- Palette: electric ultramarine #2433F0 (blue, never purple or navy), white #F4F5FA, rules in the same white at about 55% opacity. Nothing else.
- Type: two faces only, all lowercase. The big words in an italic display serif (Instrument Serif Italic) at roughly 22% of frame width per letter, tracking -0.03em. The small words in a black-weight grotesk (Schibsted Grotesk Black) around 6% of frame height, tracking -0.045em. The contrast between huge italic and small heavy sans is the whole style.
- Layout: a cover stack, not a grid. Small kicker word top left over a full-width rule, a huge italic word whose ascender breaks through that rule, a small word right-aligned on a short second rule, then a small word sitting on the baseline of a huge final italic word, and a closing rule. Everything inside the central 900 px, bottom fifth empty.
- Texture: none. Flat colour, crisp edges.

#### How it moves

- Frame one already shows huge white letters rising through a baseline mask, 2-3 frames apart, each overshooting about 10%.
- Scale jumps: the opening word holds huge for about two-thirds of a second, then snaps down to kicker size in about 8 frames with motion blur along the travel.
- A slanted wipe at the italic angle runs through the next word left to right, a thin white line riding its edge, and collapses as it exits.
- One word slides out from underneath another, as if it was tucked behind it.
- The last word flies in as four horizontal slices from alternating sides, lands off-register for a beat so the cut reads, then locks into one word. Rules draw out on a fast ease. Each beat holds 8-15 frames and the finished cover holds about 1.5 seconds.

#### Never

- Purple, navy, gradients or glow. One flat blue.
- A third typeface, or capitals.
- A modular grid, numbered labels or centred symmetry. That is Swiss, this is a cover.
- Fades or crossfades. Words move, wipe, slice or slide.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion in a blue editorial magazine-cover style. Flat electric blue background #2433F0, white type, all lowercase, only two fonts: Instrument Serif Italic huge, Schibsted Grotesk Black small. Thin white rules at 55% opacity. My line is "[YOUR LINE]": split it into four parts, alternating small grotesk and huge italic words, stacked like a cover with the big words breaking the rules. Motion: letters rise through a baseline mask with overshoot; the first word starts huge then snaps down to a small kicker with motion blur; a slanted wipe with a thin line on its edge reveals the next word; one word slides out from under another; the last word arrives as four horizontal slices that land off-register, then lock. Fast, confident, short holds between beats, 1.5-second hold at the end. No fades, no glow, keep the bottom fifth empty.
```

### 8. Risograph: Risograph

![risograph.gif](risograph.gif)

A two-ink print poster that builds itself in stop motion. Suits event promos, zines, music, playful brand moments and anything that should feel hand-made rather than digital.

#### The look

- Palette: cool off-white paper #EDEFEE, fluorescent pink #FF48B0, medium blue #3255A4. Where the inks overlap you get a deep violet, about #32186F. That comes from multiplying the two inks, so you never pick it yourself.
- Type: a heavy grotesque in capitals (Bricolage Grotesque ExtraBold), tracked about 5% and set big enough to span the poster. One short word is knocked out of a shape so the paper shows through.
- Layout: a portrait poster. The hero word runs across the top and two overlapping circles sit in the middle. The second word sits on a band of diagonal stripes, with a row of dots under it that grows left to right like a halftone ramp. Wide paper margins, and the bottom fifth stays empty.
- Texture: each ink is its own plate.
    - Ink: mottled density with paper-white specks and slightly ragged edges.
    - Tones: halftone dots on about a 12px cell, each ink on its own screen angle.
    - Registration: the plates sit a few pixels apart, so anything printed in both inks gets a pink fringe on one side and a blue fringe on the other.
    - Paper: faint cloud and fibre, plus a few stray ink specks.

#### How it moves

- Everything animates on twos, so each drawing holds for 2 frames. Every new drawing is a fresh print: the grain re-rolls and the registration shifts by a pixel or two.
- Shapes either stamp or slide:
    - A stamp lands big (110-116%) with a few degrees of tilt, undershoots about 9% and settles over 4-5 steps.
    - A slide comes in from off-frame on a spring with an 8-12% overshoot.
- Build the poster one element at a time, 4-6 frames apart, in reading order. Frame one already shows ink on paper.
- The second beat is a registration slip. Both plates kick 20-30px apart and spring back past register, so the two-ink word splits into a pink copy and a blue copy, then snaps back together.
- Hold the finished poster for at least a second on each side of the slip. A slow crawl in the stripes keeps it alive.

#### Never

- Warm cream or bone paper, or more than two inks plus their overlap.
- Smooth 30fps motion or motion blur. It's a stack of prints.
- Clean vector edges or flat digital colour with no grain.
- Any gradient that isn't made of halftone dots.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion that looks like a two-colour risograph poster printing itself. Use cool off-white paper and two inks, fluorescent pink and medium blue, that multiply into deep violet where they overlap. Draw each ink as its own plate. Print each plate with mottled grain, paper-white specks, ragged edges, halftone dots for any tone (a different screen angle per ink) and a few pixels of misregistration between the plates. Animate on twos, re-rolling the grain on every drawing. Build the poster from "[YOUR WORDS]" in a heavy grotesque, plus two overlapping circles, a diagonal stripe band and a dot ramp. Each element either stamps in big with a slight tilt and settles, or slides in with a small overshoot. Halfway through, slip the plates apart and spring them back. No smooth motion, no blur, keep the bottom fifth empty.
```

### 9. Swiss style: Swiss Grid

![swiss-grid.gif](swiss-grid.gif)

International Typographic Style in motion: a strict module grid, heavy flush-left grotesk, one red field and one circle. Suits a bold one-line statement, a principle or a manifesto opener.

#### The look

- Palette: paper #F0F0E8, ink #101010, signal red #F03820. Nothing else.
- Type: Public Sans ExtraBold (800), sentence case, tracking tight at about -0.05em, set flush-left and ragged-right. Leading equals one grid module, so every baseline sits on a grid line, and the first stem of each line (not the letter's side bearing) sits exactly on the margin. Small captions in the same family at 600: numeral in full ink, word at about 60% opacity.
- Layout: four equal columns inside wide side margins, rows on the same square module, thin 2px lines running edge to edge. The red field covers a block of whole cells and can bleed off the top and right edges. The circle is exactly one or two modules wide and sits on grid intersections. Type fills the rows under the field and overprints it. The bottom fifth stays empty grid.
- Texture: none. Flat colour, hard edges.

#### How it moves

- The grid draws first, already mid-draw on frame one: verticals drop, horizontals sweep, about 2 frames apart, fast start and a long settle.
- The circle steps cell to cell along the grid lines like a rook. Each step is a crisp spring with about 9% overshoot and real motion blur.
- The red field opens out of the cell where the circle stops: the cell grows behind it, then snaps across the columns, then up and down the rows. Each edge overshoots its grid line and settles back onto it.
- Each line of type is pushed out of the left margin line along its row, 6 frames apart, overshoots about 8% and locks flush-left. Captions drop from a grid line as each part lands. The circle winds back about 10%, then grows into its final two-module slot.
- Everything is settled by about 2.5 seconds. Hold.

#### Never

- Centre the type, or let any edge land between grid lines.
- Add a second accent, gradients, shadows, glow or grain.
- Fade things in. They snap, slide or grow out of a grid line.
- Use a geometric or rounded display face, or put labels in the corners as decoration.

#### Paste this into Claude (or Codex)

```
Build a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion in the Swiss International Typographic Style. Paper #F0F0E8, ink #101010, one signal-red field #F03820, nothing else. A four-column modular grid of thin 2px lines draws itself first (already drawing on frame one). A black circle steps cell to cell on crisp springs with motion blur. A red field opens out of the cell it stops in, snapping edge by edge onto grid lines. Then my line, "[YOUR LINE, split into 3 short rows]", in Public Sans ExtraBold, tight tracking, flush-left: each row is pushed out of the left margin line along its row, overshoots about 8% and locks with its baseline on a grid line. Small numbered captions drop from a grid line as each part lands. No fades, gradients or glow. Keep text inside x 110-970 and y 230-1430, then hold the final poster for 2 seconds.
```

### 10. Blueprint / technical drawing: Pencil to Blueprint

![pencil-blueprint.gif](pencil-blueprint.gif)

A graphite sketch on graph paper that ink floods into a white-on-blue technical drawing, one line at a time. Suits idea-to-product, process, design and engineering stories.

#### The look

- Palette: paper #ECECE6, faint graph grid #7FA3C4, graphite #25262B, blueprint blue #1C4C8F, tide-line blue #143C76, ink white #EEF4FB.
- Type: Barlow Semi Condensed. Measurements at Medium 500, about 44px, with tabular figures. The label in caps at SemiBold 600, about 84px, tracking +0.07em, flush-left above a thin rule.
- Layout: one simple object in side view, large in the middle of the frame and standing on a ground line. The label sits top-left, aligned with the drawing's left edge. Two or three dimensions run to the right and underneath, clear of the bottom fifth.
- Texture: a faint engineering grid on the paper. Graphite with paper tooth, doubled and slightly bowed strokes, ends that overshoot. Fine paper grain over everything, and a very light mottle in the blue.

#### How it moves

- The sketch goes down in a real order: ground line and light construction axes first, then confident outlines, joints as overshooting circles, quick hatching last. Each stroke eases in and out like a hand. The pencil is already moving on frame one.
- The finished sketch holds for about a third of a second.
- Ink floods out from inside the drawing with an irregular wet edge and a darker tide line just inside it. It moves fast at first, then slows.
- Wherever the edge passes, graphite becomes white ink and each line springs straight. Construction strokes become dash-dot centre lines, and a guide circle bends into the angle dimension.
- Then the system lands: centre marks pop, extension lines grow, dimension lines draw out from their middle, arrowheads pop and numbers tick up into place. The label rises over a rule that draws first. Hold for 1.5 seconds.

#### Never

- Cut or crossfade from sketch to blueprint. It is one drawing, promoted.
- Glow on the white lines, or a gradient on the blue.
- Swap in a different object for the blueprint, or crowd it with more than three dimensions.
- A handwriting font for the label, or a drawn pencil or hand on screen.

#### Paste this into Claude (or Codex)

```
Make a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion. Open on off-white graph paper (#ECECE6, faint blue grid) with a graphite pencil line (#25262B) already sketching [YOUR OBJECT] large, in side view. Draw light construction lines first, then doubled, slightly wobbly outlines with overshooting ends, then a few hatch strokes. At about 1.7 seconds, blueprint blue (#1C4C8F) floods out from the drawing with an irregular wet edge and a darker tide line. Where the edge passes, each pencil line turns crisp white and springs straight, and construction lines become dash-dot centre lines. Then two or three dimension lines draw in with arrowheads, and their numbers tick up. Finally the label "[YOUR 3-5 WORDS]" rises in Barlow Semi Condensed caps above a thin rule. Keep it one drawing throughout, with no cuts or fades. Keep text inside x 110-970 and y 230-1430, and hold the end for 1.5 seconds.
```

---

## Bonus: the lines that stop it looking AI-made

The most-liked AI motion prompts tell the AI what NOT to do. Add any of these to the end of a prompt:

- No neon glow unless the style is built on glow.
- No particle bursts or sparkles.
- No crossfades. Things change shape or cut, they don't dissolve.
- No bouncy easing on everything. Pick one moment for a bounce.
- No camera shake, no lens flares.
- No glowing grid floors.
- No text in the corners of the frame.
- Nothing that looks like a template.

---

Made by Shaan Johari ([@viashaan](https://instagram.com/viashaan)).