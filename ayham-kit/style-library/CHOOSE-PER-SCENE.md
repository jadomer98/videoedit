# Choose per scene: the one menu for every B-roll moment

> **Fastest way to choose (saves tokens):** run `python -I -X utf8 find-style.py "<what the scene needs>" --video <video name>`.
> It searches ALL 1,148 designs from every source (Lemo, Notion, 3D Animator, Animation Studio, paper-collage, 86-styles, gavana, mahaan, tudor, skaleout, 703 community prompts, 54 cases).
> It returns the best matches first, one line per look (duplicates collapsed to their best source), with the file to open.
> - **Ranking = QUALITY first:** every design has a 1–10 visual score judged by eye from its preview (99 Lemo posters, 60 Notion GIFs: `quality-scores.json`). Sources without previews get a fair default. Small extras: a ready-to-build engine, built/approved in his videos or his favourite, documentary fit. Duplicated looks show their best-quality source first.
> - **Pick the highest-ranked design that fits the scene.** Open only that file.
> - Browse everything: `STYLE-RANKED.md` (238 looks, best source first). Data: `style-catalog.json`. Rebuild after adding a source: `python -I -X utf8 build-catalog.py`.
> - **No-repeat is PER VIDEO:** `used-styles.json` lists the looks used in each video. `--video cat` skips them and all their copies; a new video can use every design. Add each part's styles to `used-styles.json` when the part is done.

Updated 2026-11-22. Read this file instead of the big libraries. Then open **only** the one recipe you picked; that saves tokens.

## His rules for picking a style
- **Never one style for a whole part:** that is boring. Use **3–4 styles per part**, switching every block (10–20 s).
- **The mix:**
  - about 50 % doc-kit, meaning real footage with live callouts (the backbone);
  - about 40 % animated styles, for what a camera can't show (secret operations, insides, past events nobody filmed);
  - about 10 % surprise moments: once per part, a 4–6 s **style burst**, where one object flips through 6–8 styles with a hard vertical wipe (idea from `recipes/tudor-knight-10-styles.txt`); plus a few Notion cards for proof, dates and numbers.
- **Cartoon is fine if it is serious:** dark palette, no cute faces, no bouncy comedy.
- **One shared thread,** so it stays one film:
  - dark grade;
  - ink `#F4F1EA`, one red `#D93A2B`, amber `#E8B04A`;
  - IBM Plex Sans Arabic (or the studio's k.family in live draws);
  - light grain; hard cuts.
- **Hard rules:**
  - **every start on a CapCut word** (shots, cuts, photos, each keyword word, cards, marks, camera moves); no constant offsets; run `tools/cuelint.py <part>`;
  - **documents and charts show REAL content** (verbatim quotes, real titles, authors, dates and data, with a source line; never bars, dashes or invented numbers); keep `<part>/FACTS.md`;
  - no women in any shot;
  - no repeated stock clip;
  - real stock video first, and a photo always moves;
  - no captions (Abu Rub style); Arabic flat keywords only;
  - no tilted English stamps;
  - no SFX or music;
  - the viashaan "never" list (no neon, sparkles, crossfades, camera shake, lens flares or template look).
- **Names and years he says while his face is on screen** appear next to him (see route A).

## Production routes (cheapest first)
**A. LIVE in Editnow Pro, zero pre-render (tested 2026-11-22).** It only renders once, at his export.
- **Real stock clip:**
  - `add_media {url}` (Pixabay large mp4, key in `~/.config/broll-keys/pixabay.txt`);
  - `apply addItems {f: sec*25}`, then `set "<id>.dur"` (frames);
  - `setProps {'audio.mute': true}`; `setMotion {on: true}`, or move keys.
- **Doc-kit look over it:** `draw` with `live-snippets/doc-grade-bars.js` (its grade block is reusable on any shot). Callouts, labels, counters, arrows and bars are all drawn live.
- **Names beside him:** `draw` with `live-snippets/name-card.js`, on the free wall at x 1200–1650, y 300–520.
- **Years big behind him:** `draw {behind: true}` with `live-snippets/year-behind.js`.
- **Fallback:** the studio's own `title` templates (`lower` name+role, `names` two names+date) are live too, but plain.
- **Always pass `bindWords`** (the word ids from find_words), also on every redraw with `id`, or the words come out as "undefined".
- **Limits:**
  - a draw lasts at most 30 s;
  - canvas only (no images or photos inside a draw);
  - the `frame` tool shows video items only while the editor tab is open (`Start-Process http://127.0.0.1:8795/?p=cat`).
- **Test items on cat p4 to keep:**
  - `x_ip3w38` (watches stock) and `x_33504z` (43→25 شهر bars), 575.72–585.6;
  - `x_xlicqu` (name مارك دوي), 703.16;
  - `x_780vx8` (1977 behind), 707.44.

**B. Lemo engine render** (`Documents/video-edit/projects/cat/lemo-full`, ~50 ms/frame). For animated styles and anything with photos inside.
- Reuse the built style files: `st_xray.js`/`st_xray2.js` (security-xray), `st_radar.js`, `st_keynote.js` (dark-keynote), `st_dexp.js` (double-exposure), `st_spy.js` (spy-titles).
- A NEW style = one new `st_<name>.js` built once from its recipe, then reused. Every part only writes `parts/<part>.js`.
- Render and place with `tools/render_part.sh` + `tools/place_ops.py` (see memory lemo-full-cat).

**C. Remotion doc kit** (`projects/cat/doc-min1`). Only if A and B can't do the shot. It's slow (~10 min per minute) and bakes the footage, so prefer A.

## His favourites (2026-11-23)
- **GV `/headline`** (a newspaper article push-in with one line highlighted) and **GV `/paper-desk`** (evidence papers landing on a desk, marked up in red): use them often as part of the ~50 % doc-kit share, mixed with the real stock clips, for any report, study, memo or article he mentions. They show the REAL document: its real name, title, authors and date, and the real sentence highlighted. Arabic cards build word by word on his words.
- **GV `backdrop-word`:** a huge keyword glowing BEHIND him on face windows (draw with behind:true, like year-behind.js), for key words he stresses. No lines across his face.

## Menu: scene type → styles to pick from
The source key is under the table. **S** = serious cartoon, OK for him.

| Scene | Pick from |
|---|---|
| Real event, place or person | **A** stock clip + doc-kit callouts · PC `paper-collage` · L `visual-investigation`, `briefing-board`, `archive-lighttable`, `kino-montage`, `newsreel` · N `headline-highlight`, `paper-desk` |
| Proof: document, headline, memo | **GV `/headline` + `/paper-desk` (HIS FAVOURITES, use inside the doc-kit share)** · N `headline-highlight` · L `halftone-dossier`, `visual-investigation`, `vintage-collage` · A doc-kit Doc/Typed (drawn live) |
| Number, money, comparison | **A** live bars or counter (`doc-grade-bars.js`) · M `bar-race` · N `stat-chart`, `ranking-bars`, `money-stack`, `receipt`, `donut-breakdown` · L `dataviz`, `data-physical`, `bauhaus-shapes` |
| Date, history, sequence | N `timeline`, `deep-time` · L `comic-history` S, `engraving` S, `silent-film` S, `woodcut` S |
| Map, route, spreading worldwide | M `globe` · N `globe-arcs`, `3d-map-route`, `red-relief` · L `map-explainer`, `satellite-briefing`, `transit-map` |
| How it works, inside a machine or body | 3D `3d-animator` (clay / blueprint / thermal looks) · L `precise-mechanism`, `hardcore-info`, `blueprint`, `teardown`, `assembly-line-diagram`, `white-model`, `security-xray` · N `blue-grid`, `exploded-teardown`, `pencil-to-blueprint` · M `scale` |
| Secret op, spying, surveillance | L `security-xray`, `thermal-camera`, `dark-documentary`, `spy-titles`, `satellite-briefing`, `hologram-hud` (sparingly) |
| Scene nobody filmed (people acting) | S: L `rubber-hose` (B/W, grain), `manga-panels`, `paper-popup`, `shadow-puppet`, `silhouette-rhythm`, `midcentury-toon`, `printed-long-take`, `one-bit-dither`, `scratch-film`, `ink-wash`, `stained-glass`, `risograph`, `silkscreen-poster` · AS `comicart`, `glowsketch`, `dankoe` · N `ink-doodle`, `paint-comic` |
| Danger, crash, fire, death | L `dark-documentary`, `thermal-camera`, `one-bit-dither`, `printed-long-take`, `engraving` · real stock (no people hurt shown) |
| Big idea or turning point | L `double-exposure`, `firefly-pointillism`, `impasto`, `art-deco` · N `glow-world`, `iceberg` |
| Style burst (once per part) | 3D `mix` / look-flip (clay, paper, shadow, blueprint, toon, voxel, thermal, chrome) · or any 6–8 of: L `rubber-hose`, `engraving`, `risograph`, `stained-glass`, `blueprint`, `one-bit-dither`, `ink-wash`, `woodcut`, `manga-panels`, `ukiyoe` (tudor knight method: one shape list, many renderers) |

## Where each source lives and what to open
All paths are under `C:\Users\Ayham\Desktop\Ayham Video Kit\style-library\`.

| Key | Source | Open |
|---|---|---|
| L | Lemo-Opuscar, 99 film styles | `repos/lemo-opuscar/styles/<name>/STYLE.md` (+ `DEMO.md`). Full list in `lemo-styles.tsv` / `STYLE-INDEX.md`. |
| N | viashaan Notion, 60 cards | `recipes/notion-viashaan/<name>.md`; GIFs in `previews/`. Skip the shop cards. |
| AS | Animation Studio, 10 looks | `recipes/animation-studio/references/styles/<name>.md`. Its QUALITY_RUBRIC is a good check. |
| M | mahaan skills, 6 | `recipes/mahaan-skills/<name>/SKILL.md` + `reference/example.html`. Made for 9:16, 6 s, English captions: rebuild as 16:9, Arabic, no captions. |
| PC | paper collage (his zip) | `recipes/paper-collage/SKILL.md` + `template/` (Remotion): cream paper, torn sky sheets, vintage magazine cut-outs with a white hand-cut border, big serif headlines, paper tags, torn-paper wipe. Use for archive/history scenes; cut-outs must be public-domain photos without women. |
| 3D | 3d-animator (his zip) | `recipes/3d-animator/SKILL.md` + `kit/` (three.js, frame-exact): real 3D scenes with camera moves, DOF, weight. 12 looks for the same scene (`references/styles.md`): lit, clay, paper, shadow-puppet, blueprint, toon, voxel, thermal, synth, chrome, neon, mix. Use for objects/rooms/products in 3D, and its `mix`/look-flip for a 3D style burst. Skip synth/neon (neon is on the never list). |
| GV | gavana.ai styles-75 (his collection) | `recipes/gavana-75/gavana-styles-75.md`: ~75 prompts in 8 packs. Painted: watercolour, Roman mosaic, sumi-e, impasto, gouache nocturne, botanical plate, paper cut, Art Nouveau, golden hour, warm anime. Character packs: cyberpunk neon, hologram, isometric, pop art, thermal, anime cel, sunset silhouette, ukiyo-e, claymation, 8-bit, chalk doodle, golden-neon glow sketch, retro console, flat poster, line diagram, cinematic 3D, toy bricks, soft 3D, x-ray, tactics board, comic halftone, ASCII terminal, PS2, CGI. Shader pack: black hole, liquid chrome, toy miniature, particle art, stained glass, low poly, neon sign, origami, ukiyo-e wave, crystal glass. Slash cards: /ink-doodle, /neon-silhouette, /blue-grid, /pov-doodle, /red-relief, /glow-world, /teardown, **/headline**, /ink-wash, /stat-chart, **/paper-desk**, /map-route. Effects on his face: **backdrop-word** (huge word behind him), countdown flip clock behind, locked-on brackets, glass-widgets, scribble, digital-zoom. All are 9:16 and English: rebuild as 16:9 and Arabic, with no captions and no SFX. Skip the girl / woman character scenes (use only the technique). |
| T | tudor knight pack (= `10_Claude_Animation_Styles_Prompt_Pack.pdf`) | `recipes/tudor-knight-10-styles.txt`: the one-rig, ten-renderers method for style bursts. |
| 86 | its-applied-ai 86 styles | `recipes/its-applied-ai-86-styles.txt`: prompt ideas, mostly pointing back to Lemo. Ideas only. |
| SK | skaleout one prompt | `recipes/skaleout-one-prompt.txt`: 6 s Instagram loops. Ideas only. |
| — | ClaudeAnimationBase, pixelfx | `repos/…`: a cartoon character kit and pixel game effects. Not for his B-roll. |
