# khaam-motion scenes inside Editnow Pro

Editnow Pro opens a montage work folder (`<bs>/projects/<Name>/`) as editable pieces. Remotion (`Scenes.tsx`) scenes
become transparent clips, one per component (3–15 s each, named by the comment above it).
`scripts/scenes_to_remotion.mjs` turns our canvas scenes into that file without rewriting them:

- It inlines `lib/arabic.js`, `lib/lab.js`, `scenes/*.js`, the WORDS array (so `w(i)` works) and the `DRAW` map from `main.js`.
- Each SCENES entry becomes `/** <scene-names.json name> */ const Needle = ({t}) => { const A=…, B=…; … <Kh …/> }`.
  `18_stage_from_scenes.py` reads that `const A, B` line, so keep the pattern.
- `Kh` = a 1920×1080 canvas redrawn in `useLayoutEffect` for every frame at time `t`.
  Card scenes draw their own card. Full/split scenes draw **no panel background**: Editnow Pro draws the theme background
  (navy `#0A0F1F`, dots), so the look matches the composite render.
- Fonts: `<work>/assets/*.ttf` → `remotion/public`, loaded with `FontFace(staticFile())` behind `delayRender`.
- `formats.json`: full→NONE, split→SIDE, card/tag→FULL. `theme.json`: frame wide, faceSide right, faceX 0.505.
- A scene longer than 15 s: split it in timeline.js (same draw function under two ids, e.g. nature / nature2).
  The second part of a continued split gets no entry whoosh (sfx.js rule).

## Test before converting (cheap)
`bash ~/.claude/skills/video-edit/scripts/04b_remotion.sh <work> render-test <out.mp4> 660-661` renders two frames
through the real template. Look at one card, one NONE and one SIDE moment. The colour-check line «ما قدرت أقرأ فريمات»
on a 2-frame test is harmless.

## Convert / update
- First time: `bash "$S/studio.sh" convert "<work>" "<Name>"`. Run it in the background; it renders every scene (minutes).
- Rebuild everything (only if he has not edited the timeline since): add `--force`. Ask first if unsure (`project_summary`).
- Add or redraw one scene without losing his timeline edits (edit-studio daily.md §4):
  1. Fix it in motion/src.
  2. Run `to_bstudio.py` again.
  3. `studio.sh convert "<work>" tmp --only-scenes <Comp> --out "<bs>/studio/tmp-scene"`.
  4. Copy `media/gfx/<Comp>.mp4` into the project and add the asset + item with a `studio.sh edit` change file (ids from the tmp project.json).
  5. Delete the tmp folder.
- Small changes on existing pieces: Editnow Pro ops through `studio.sh edit` or the MCP `apply`:
  - `remove`, `moveItems`, `trimItems`, `setTf`
  - `setWordText`, `setCaptionStyle`, `setSpineTf` (zoom)
  - `setProps` (`audio.gain`)
  - watermark off: `setWatermark {on:false}`

## After convert
`studio.sh open "<bs>/studio/projects/<Name>"`. Then tell him plainly which things are separate pieces he can grab:
scenes by their Arabic names, every sound, every caption word, every cut.
