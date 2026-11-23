---
name: lemo-full-cat
description: "Whole cat video B-roll redo in Lemo styles (started 2026-11-22): approved plan, shared engine, per-part status, files, how to continue in a new chat"
metadata:
  node_type: memory
  type: project
  originSessionId: 06889333-e18c-452f-8c99-7d389e828630
  modified: 2026-11-22T22:30:49.150Z
---

**His request, 2026-11-22:** redo ALL cat B-roll (0:00–35:40) in dark, serious Lemo styles. He approved the plan with "ok".
- **Look:** different style per part, no ✦ styles, no captions/music/SFX.
- **Ratio:** about 60 % B-roll, 40 % his face; the hook 60–65 % B-roll.
- **Zooms:** varied face zooms via studio move keys.
- **Workflow (2026-11-23):** each part done end to end and placed on the timeline without waiting for his approval; report at the end. See [[feedback-no-approval-stops]].

**Approved plan (parts = existing ranges, split at the 7 black 3 s card slots c_4qadxx etc.):**
- hook 0–54.04: radar frame + teasers (x-ray, keynote, double exposure). **DONE 2026-11-22.**
- **cards:** 7 file cards on the black slots (54.04, 319.76, 546.16, 848.04, 1098.52, 1364.76, 1710.48), Spy Titles in a dark version. **DONE 2026-11-22.** `st_spy.js` + `parts/cards.js` (parts card1..card7); titles from the old cartoon cards.
- p2 cat 57.04–319.76: Security X-ray. **DONE 2026-11-22:** 30 shots in 18 blocks (61 % B-roll), 66 stock clips (stk01–stk05_04) removed, 8 face zooms. Props in `st_xray2.js` (man, bench, van, taxi, embassy, folder, money, mouse, wool, dragonfly real/robot, waves). All English stamp badges were removed after his note (see [[feedback-no-stamps]]): blocks 2, 3, 5, 7, 11, 12 and 16 re-rendered as `p2_b<i>v3.mp4` and swapped in with replaceAsset.
- p3 iPhone 322.76–546.16: Dark Keynote. **DONE 2026-11-22 (waiting for his review):** 34 shots in 16 blocks (63 % B-roll), 19 stock clips (stk05_05–stk06_12) removed, 6 face zooms (push 332.64, 472.48; punch at بطيء 379.84, ابل 428.08, اعتراف 517.28, حق 543.56). Shots in `parts/p3.js`; studio items p3_b0..b15 (assets a_p3_b*). New shared helpers in `st_keynote.js` (KN.phone 2017-style, battery, status, icons, spinner, ring, txt, avatar) and a `slide` transition in engine.js. Studio asked «Log?» for a_p3_b14 (it is a render, not Log; only he answers it).
- **PLAN CHANGED 2026-11-22 for p4–p9** (his words: one style per part is "very boring"). See [[feedback-style-variety]].
  - Each part gets about 50 % doc-kit, built LIVE in Editnow (real stock + callouts, [[live-broll-method]]), and 3–4 rotating serious animated styles (Lemo engine) for what a camera can't show.
  - Plus one style burst per part, and names/years beside him on face windows ([[feedback-names-years]]).
  - Pick styles per scene from `style-library/CHOOSE-PER-SCENE.md`.
  - The old single-style picks below are now just the part's lead style:
- p4 Pinto 549.16–848.04: **DONE + PLACED 2026-11-23. He called it «really great». It is one example, not a bar or template: later parts have creative freedom (see [[feedback-surprise-me]]).** Styles used: visual-investigation, blueprint, thermal-camera, engraving, and a tudor 7-renderer style burst on one Pinto shape.
  - Placed: blocks p4_b0..b7, live files live_D1..D10, draws D1–D10, the cards فورد / جنون البنتو / 1978, and 41 zoom keys.
  - Plan: `lemo-full/p4/PLAN-p4.md`; stills: `stills/p4_sheet1..6.jpg`.
  - Mix: 63 % B-roll; inside it 51 % live, 47 % animated.
  - 10 LIVE windows D1–D10: spec in `p4/live.json` (stock ids, from/to, in-point, photos with moves, bindWords). Draw codes are built by `python -I -X utf8 p4/mkdraws.py` (= `draws/_lib.js` + cue table C + `draws/<name>.js`) into `p4/live/*.js`; paste those into the studio draw.
  - Face items: N1 فورد 558.52, N2 جنون البنتو 711.98, Y1 1978 800.89 (behind:true). Kept tests: x_ip3w38, x_33504z, x_xlicqu, x_780vx8.
  - Animated: `parts/p4.js` with new styles `st_pinto.js` (one Pinto shape list), `st_blueprint.js`, `st_thermal.js`, `st_vinv.js`, `st_engrave.js`, plus the style burst.
  - The engine now has `LV()` live shots: they split blocks, render_part skips them, and events.json gives type 'live'. Contact sheets preview them via `p4/live_prev.js` + `p4/kit_shim.js` (the studio's own makeKit).
  - Stock frames are in `assets/p4/`; the picked clips are in `p4/picked.json`. Add their ids to used_broll.json when placing.
  - The 1971 Pinto CC0 photo is NOT usable: people and posters in the background. Use pinto02 (Ford Pinto 02, CC0).
- p5 sugar 851.04–1098.52: **DONE + PLACED 2026-11-23 (redo; the first version with st_gen boards was rejected and removed).** Waiting for his review.
  - Styles (all new to the film): newsreel (`st_newsreel.js`, real PD archive in a 1.37 gate), shadow-puppet (`st_puppet.js`, front/back "ورا الكواليس"), archive-lighttable (`st_lighttable.js`, loupe on typed-line letters), data-physical (`st_dataphys.js`, $6,500 = 13 bundles vs ≈ $48,900 = 98), + a sugar-cube style burst (woodcut, comic halftone, mosaic, chalkboard, paper cut, ASCII, firefly pointillism).
  - Live: K1–K5 stock windows, P1/P2 /paper-desk and H1/H2 /headline drawn full-frame in the studio (no stock under them); face cards: «أثبتت» behind him (backdrop-word), مؤسسة أبحاث السكر + جامعة هارفارد name cards (X 1830, they clear his cap), 1967 + 2016 behind him; kept 1965 + كريستين كيرنز.
  - Mix 63 % B-roll (50 % live / 50 % animated). 8 blocks p5_b0..b7 (assets a_p5_b*_2), live assets a_live_p5_k1..k5, 14 draws, 38 zoom keys (old p5 keys cleared on 27 clips).
  - Plan + facts: `lemo-full/p5/PLAN-p5.md`; stills `stills/p5/`; archive list `p5/commons_used.json`.
  - **Fixed 2026-11-23 after his note** (timing "not perfect", papers showed "------"):
    - every start now sits on a CapCut word: `tools/cuelint.py p5` is clean, Arabic keywords appear word by word (sayW/headW), and 5 face draws were 1 frame late (moved back);
    - all papers show REAL sourced content: Hickson–Hegsted letters 1965–66 (verbatim), NEJM 1967 citation, Kearns 2016 abstract, Yudkin/Iowa/Hegsted studies, USDA yogurt values, the 1964 SRF memo, real names on the puppets. See `p5/FACTS.md` and [[feedback-timing-real-docs]].
  - **Finished 2026-11-23:** the last 6 draws (P1 x_z5sx3m, P2 x_hmejaj, H1 x_j6tipz, H2 x_1xa92b now 5.24 s, K4 x_zvzqhg, K5 x_p5wsaz) were redrawn with the codes from p5/live_min (draw with id + full code, bindWords [] because the times are hard-coded). All of p5 now shows the fixed timing and real documents. Kit synced.
  - **Open fact issue:** he says «$6,500 بيعادل 10 آلاف دولار»; the source (Kearns 2016) says ≈ $48,900 in 2016 dollars and the shot shows 48,900. Told him in the report.
  - Gotchas found: `SP` is taken by st_spy.js (puppet uses `PUP`); Commons originals give HTTP 429, fetch 1920/1280 thumbs via `p5/cfetch.py`; stock 31960 has women in the shop (dropped); 165976 cheese counter needs crop [0.04, 0.36, 0.6, 0.6].
- p6 Popeye 1101.52–1364.76: lead = Satellite Briefing. **REDO (same problem as p5).**
  - On the timeline now: p6_b0..b4 (generic boards, an engraving court and a cloud burst), live_p6_M1..M8, and the draws M1–M4 (M5 may have landed half-way).
  - Remove them all and rebuild.
  - The stock in `p6/picked.json` is checked and OK to reuse.
  - Still to place: name فينسنت شيفر at 1165.12 and 1977 behind him at 1321.2.
- p7 Snow White 1367.76–1710.48: lead = Constructivist Montage (kino-montage).
- p8 Bohemian Grove 1713.48–~2035: lead = Double Exposure.
- p9 ending (~33:55–35:40): each file returns in its own style.

**Removals:** he approved removing the old real-stock clips **part by part**, only when that part's Lemo is ready.
- p2/p3 range: stk01–stk06.
- p7/p8 range: broll_last10, stock28/29.

**Where (project `Documents/video-edit/projects/cat/lemo-full/`):**
- **Code:**
  - `engine.js`: the shared engine. Use `W('word',~s)` / `PH('words',~s)` for exact CapCut starts on the 25 fps grid; B(t, style, fn) / F(t, {zoom}) shots; blocks; transitions; Arabic word-by-word text; grain.
  - Style files: `st_xray.js`, `st_radar.js`, `st_keynote.js`, `st_dexp.js`. Canvas 2D versions of the Lemo looks; the real Lemo WebGL engines cost too much for 35 min.
  - `parts/<part>.js`: shots only; add a script tag in `index.html` for each new part.
- **Data:** `words.json` = words_v2.json (identical to words_all before 25:22, checked).
- **Assets:**
  - Fonts: Plex Sans Arabic, Plex Mono, Amiri, Inter (OFL).
  - `assets/`: Pixabay photos (no people). Log each in `CREDITS`.
  - Pixabay helper: `tools/pix.py`. Delete any photo tagged people or woman, then check by eye.
- **Stills:** from the library root `C:/Users/Ayham/lemo-opuscar`:
  - `node core/render/still.mjs <proj> <part-relative secs…> --q 'part=<id>' --out <proj>/stills/<id>`
  - Contact sheet: `python -I tools/sheet.py out.jpg 4 480 img|label …`
- **Render:** `sh tools/render_part.sh <part>` renders B-roll blocks only, to `out/<part>/<part>_b<i>.mp4`.
  - Speed: ~50 ms/frame, so the hook took 49 s.
  - The hook's own files are still named `block_<i>.mp4` (studio assets a_block_0..5).
- **Placing:**
  - add_media each block, then ONE apply: remove the old items, addItems at f = from × 25, and the zoom keys.
  - Zoom keys: removeMoveKey (old keys), then addMoveKey (punch = z1 at f−1 and z1.15 at f; hold the zoom on the next clip if the face runs past a cut; push = 1.0 → 1.08 with inOutCubic).
  - The studio makes 720p proxies for playback; setSourceInput is refused on graphic assets (fine).

**Hook result:**
- 6 blocks: 0–4.56, 6.52–16.8, 20.16–24.68, 29.24–35.68, 39.72–46.04, 50.76–54.04 (65 % B-roll).
- Zooms: punch at 19.44 (يا زلمة), slow push 24.68–29.24, punch at 39.16 (ابدا).
- Old zoom keys were cleared on c_v4-2…c_v12-2.

**Placing a part (tested on p2):**
- `render_part.sh` now also writes the face windows into `out/<part>/events.json` (type `face`, with zoom).
- `python -I -X utf8 tools/place_ops.py <part> <project_summary file> '<stock label regex>' > out/<part>/ops.json` builds the whole apply (remove, addItems, clear keys, zoom keys).
- Get a FRESH project_summary first (it saves to a tool-results file).
- Caveat: the summary's "moveKeys" count is not always real zoom keys (c_v15-2 had none). If removeMoveKey says "changed nothing", check the clip with `get`.
- **A big apply (~90 ops) can TIME OUT and still land later.** Check with overview/get before retrying, or you may apply twice. Smaller applies are safer.
- To fix one block: render it to a new file name, add_media, then replaceAsset {id: item, asset}.
- Verify cues: `python -I -X utf8 tools/cuecheck.py parts/<part>.js` flags FAR / AMBIG / BREAK cues so common words (بس، اللي) don't snap to the wrong instance.
- Placing p3 went fine as 3 small applies (remove + 8 adds / 8 adds / 21 zoom keys), none timed out. Still times file: strip `
` (python output on Windows) before passing to still.mjs.

**Styles already used IN THE CAT VIDEO (other videos may use them; the list also lives in style-library/used-styles.json, update it per part):** security-xray (p2), dark-keynote (p3), radar, double-exposure teasers and spy-titles (hook/cards), visual-investigation, blueprint, thermal-camera, engraving (p4), newsreel, shadow-puppet, archive-lighttable, data-physical, paper-desk, headline-highlight + burst renderers woodcut/comic/mosaic/chalkboard/paper-cut/ascii/pointillism (p5). p8's lead, double-exposure, was approved in the plan, so it may come back there.

**Tools built 2026-11-23** (mechanics only; use them):
- `tools/tx.py a b`: transcript lines.
- `tools/wcheck.py parts/pX.js`: validates every W() cue.
- `p4/psearch.py` + `shots_q.json`: one stock round.
- `tools/cutlive.py <part>`: one muted 1080p file per live window; supports clip `crop` and photo moves.
- `tools/cuelint.py <part>` (2026-11-23): flags any start not on a CapCut word (constant offsets, live windows, clip cuts). Run it before every render.
- `<part>/draws/_lib.js` is appended to the p4 helpers by `p4/mkdraws.py`; p5's has sayW/headW (word by word), wrapL/drawL (real Latin text).
- `p4/mkdraws.py <partdir>`: compact live draws, `Q('word', t)` placeholders, `vars` for the `name.js` / `year.js` templates.
- `render_part.sh`, then `tools/partops.py <part> <summary file>`, which writes ops chunks.

**Studio limits:**
- add_media one file per call;
- apply ≤ 6 addItems, or it times out (and lands later: check before retrying);
- ≤ 25 move keys per apply.
- Engine: `LV(t, {name})` = a live window (it splits blocks, render skips it).

**Next:** redo p6, then p7 → p9. One part per new chat, using his saved prompt `lemo-full/NEXT-PART-PROMPT.md`. P2/P3 stay as they are unless he asks; he may want 1–2 extra styles mixed in later.

Related: [[style-library]], [[editnow-pro]], [[feedback-aburub-style]], [[feedback-broll-rules]], [[feedback-light-render]].

**Portable kit (2026-11-23):** `Desktop/Ayham Video Kit` is the master copy for other PCs and accounts: memory/, skills/, style-library/, projects/cat-lemo-full/, editnow bundle, install.sh. Sync changes back into it at the end of a session. See `Desktop/mattpaige68/CLAUDE.md`.
