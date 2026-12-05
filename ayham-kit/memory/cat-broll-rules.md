---
name: cat-broll-rules
description: "ALL of Ayham's B-roll rules in one note (merged 2026-11-23 from 10 notes, no rule dropped): CapCut word timing, real documents, corrected text, real stock first, no women, no repeats, fresh treatments, style variety, gavana favourites, names/years beside him, no stamps, live method, creative freedom, no approval stops"
metadata:
  node_type: memory
  type: feedback
  modified: 2026-11-23T19:55:31.217Z
  originSessionId: b035ea15-55ba-4ece-b5c6-b1ce5b585820
---

Merged on 2026-11-23 (his plan, NEXT-CHAT-PLAN step 2) from: feedback-surprise-me, feedback-no-approval-stops, feedback-style-variety, feedback-gavana-favourites, live-broll-method, feedback-names-years, feedback-broll-rules, feedback-no-stamps, feedback-timing-real-docs, feedback-capcut-text-and-fresh-broll. Originals: `Ayham Video Kit/memory/archive/`. Applies to every B-roll part of every video unless marked "cat".

## A. Hard rules (never bend, never cut to save tokens)
1. **Timing = CapCut words, for everything** (2026-11-23: p5 timing "was not perfect"; off-beat graphics feel cheap). Every START sits ON a CapCut word start: shots, clip cuts, photos, labels, cards, each word of a keyword line, a paper landing, a highlighter, a circle, a loupe, a camera move, a year, a name card.
   - W('word', s) in parts, Q('word', s) in live draws. Never shift a start by a constant (W(..)+0.2, Q(..)−0.4, s.t0+0.1). Only the END of an animation may run on.
   - Arabic text appears word by word, each word on its own spoken word (sayW / headW in `lemo-full/p5/draws/_lib.js`; arText with a `times` array in the engine). Prefer the spoken wording.
   - Animation ranges run between two words (bundles land from «6» to «دولار»), not fixed steps.
   - Before rendering: `python -I -X utf8 tools/cuelint.py <part>`, fix every flag; mark a genuine END with `/*end*/`.
   - After placing: check items with `get`. Face-window draws can land 1 frame late (studio anchoring): `moveItems {ids, dFrames: -1}`, and check the end too.
2. **CapCut text is timing only; on-screen text uses the CORRECTED word** (its words can be misheard or ungrammatical). p5 examples: اثبتت → «أثبتت», هارفورد → «هارفارد», كرنس → «كيرنز», الوسائل → «الرسائل», 1,965 → «1965». When a misheard word changes meaning or a number, listen with faster-whisper (`Documents/video-edit/tools/py`) before showing it.
3. **Documents show REAL content only** (papers, letters, articles, headlines, labels, charts, numbers): verbatim quotes, real titles, authors, journals, dates, archive call numbers, real data, a small source line.
   - Never typed bars, dashes, lorem lines, invented charts/numbers, anonymous «دراسة» sheets.
   - Real outlet/journal names as text are fine (no logos). This replaced the old "made-up newspaper names" rule.
   - If the full text can't be shown (private letters), show the real quoted lines + citation, never fake body text.
   - Keep `<part>/FACTS.md` with every on-screen fact and its source.
   - If what he says contradicts the source, show the sourced fact and tell him in the report.
   - Bot-blocked sources: PubMed/PMC via NCBI E-utilities (`efetch.fcgi?db=pubmed|pmc&id=…`); USDA FoodData Central API with `api_key=DEMO_KEY`; Wikimedia Commons 1920/1280 thumbs (`p5/cfetch.py`; originals give 429). Don't spawn fetch agents on PMC/PubMed pages.
4. **No women at all** in any B-roll, video or photo, not even in the background. Check every shot by eye; crop the woman out or swap; if unsure, swap. Skip gavana's girl/woman character scenes (techniques only).
5. **Never repeat a B-roll clip** anywhere in the video. Track used source ids (Pixabay/Mixkit id, Wikimedia file) across all minutes (`used_broll.json`).
6. **A photo is never still**: zoom in, zoom out or a pan (left/right, up/down). Use a photo only when no video exists for the topic.
7. **No tilted English stamps/verdict badges** (PASS, UNVERIFIED, NOT CONFIRMED, PROJECT CLOSED…): «the most AI-looking thing» (2026-11-22, all 9 XR.stamp removed from p2, function deleted from st_xray2.js). No tilted labels, no slam-in stamp animation, no English verdict words. Keywords stay inside the picture in **Arabic, flat, word by word** on CapCut times. (The X-ray console's small flat status word in the top bar is still there; remove it if he objects.)
8. **No captions, no SFX, no music.**
9. **Names and years beside him** (2026-11-22): when he names a person, company or year on a face window, the camera stays on him; draw it live, bound to the spoken word ids, starting on the word, holding ≥ 2.5 s. Don't cover the face window with B-roll just to show the name.
   - Name: `style-library/live-snippets/name-card.js` (name + amber role, red bar) on the free wall right of his head (x 1200–1650, y 300–520; p5 used X 1830 to clear his cap).
   - Year: `live-snippets/year-behind.js` with `draw {behind: true}`; his matte puts his cap in front of the digits.
   - Approved look: cat 703 s (مارك دوي) and 707 s (1977).
10. **No style reused within the same video** (`style-library/used-styles.json`; per video only, a new video may use any design again). Never reuse the generic `st_gen.js` templates.
11. **Rules are never dropped to save tokens.** Merges keep every rule; only repetition and wording get shorter. He never asked to save tokens at the cost of quality.

## B. How a part is made
- **No approval stops (cat, 2026-11-23):** plan, pick styles, check stills yourself, render, place on the timeline, then ONE short report. Stop only for a real blocker. He judges only the result on the timeline.
- **Creative freedom (2026-11-23, «better is subjective»):** p4 (he called it «really great») is one example, NOT a bar, minimum or template. Don't compare parts to it or copy its structure or shot kinds. Make your own choices per part: styles from the whole library, scene ideas, visual metaphors, reveals, transitions with a reason, combinations nobody asked for; try something new each part; surprise him.
- **Mix (approved 2026-11-22, "great idea"), a guide not a cage** (bend it when the story calls for it and say why in the report):
  - ≈ 50 % real footage (live windows, the backbone);
  - ≈ 40 % 3–4 rotating serious animated styles new to the video, for what a camera can't show, switching every block (10–20 s), each built properly from its recipe with bespoke drawings;
  - ≈ 10 % one style burst per part (the same object flips through 6–8 renderers with a vertical wipe: tudor knight method) and Notion cards.
  - Never one style for a whole part («very boring»); also not one style per shot (~25× cost, reads as an AI demo reel).
  - Shared thread across styles: dark base, one red accent (+ amber), the same grain, Plex Sans Arabic, hard cuts.
  - Cartoon is OK only if serious: dark claymation, B/W rubber hose, paper cutout, ink wash, engraving, manga, silent film, dark risograph, stained glass.
- **Pick from ALL sources** (since p5): `style-library/CHOOSE-PER-SCENE.md` (Lemo, Notion viashaan, Animation Studio, mahaan, tudor, 86-styles, paper-collage, 3d-animator, gavana GV). Highest quality first when it fits: `style-library/find-style.py "<scene words>" --video <name>` (1,148 designs ranked by a 1–10 eye-judged score in quality-scores.json; STYLE-RANKED.md = 238 looks to browse). "Lemo engine" = the render project, not the style source.
- **Gavana favourites (2026-11-23):** use **/headline** (newspaper push-in, highlighted line) and **/paper-desk** (papers landing on a desk, marked in red) often inside the real-footage share whenever he mentions a study, report, memo, article or document. 16:9, Arabic, real documents only, every mark on a CapCut word. **backdrop-word** (huge glowing keyword behind him, behind:true like year-behind.js) is OK on face windows for words he stresses. Full pack: `Desktop/gavana.ai styles-75.txt` = `style-library/recipes/gavana-75/gavana-styles-75.md`, row GV.
- **Fresh real-B-roll treatments (2026-11-23):** "stock clip + grade + words on top" feels dated and repetitive. Keep real footage but rotate HOW it's shown; no treatment repeated within a part; never two "clip + grade + headline top-right" windows in a row. Options: period frame (newsreel gate, old TV/CRT, cinema screen); print on a desk / light table; split screen or triptych; magnifier / window / keyhole mask; film strip or contact sheet; duotone or ink-wash grade with a hand-drawn rotoscope line; map with video insets; torn-paper reveal; phone or monitor showing the clip; footage behind a big word cut-out (text as mask). On-screen words: fewer and stronger; not every window needs a headline.
- **Fast and many:** ~1–3 s shots in blocks, his face between blocks.

## C. Real stock: sources
- Pixabay API key in `C:\Users\Ayham\.config\broll-keys\pixabay.txt` (read from the file, never print it). Video API gives 1920×1080 "large". No Pexels key (he couldn't make one).
- Mixkit: `mixkit.co/free-stock-video/<words>/`, 720p direct (1080p is 403); last resort only.
- Wikimedia Commons for real places/archives (rate-limits 429: go slow, use thumbs).
- Coverr ignores the query; Pexels/Pixabay pages block scraping without a key.
- Resolution is my choice per shot (4K or 1080p); he doesn't demand 4K.
- He hates slow scans and long waits: answer from what's known, keep disk/file scans small.
- Old tooling: `projects/cat/stock28/` (search.py contact sheets, make28.py cuts on word starts, place28.mjs + trim28.mjs). Current: `p4/psearch.py` + `shots_q.json`, `tools/cutlive.py`.

## D. Live method (route A, tested on cat p4 2026-11-22)
Stock clips + doc callouts + names/years drawn LIVE in Editnow, no pre-render; renders once at his export (11.2 s export = 4K in 2 min 41 s; the old doc kit took ~10 min per B-roll minute).
- Stock: `add_media {url}` (studio makes a 720p playback copy) → `apply addItems {f: sec*25}`, `set "<id>.dur"` (frames), `setProps {'audio.mute': true}`, `setMotion {on: true}`. Or cut one muted 1080p file per window with `tools/cutlive.py <part>` (supports clip `crop` and photo moves).
- Grade over it: `style-library/live-snippets/doc-grade-bars.js` (darken + vignette + low band) at the same at/dur.
- Gotchas:
  - Redrawing with `id` DROPS `bindWords` unless passed again (words become "undefined"/nothing). With hard-coded times pass `bindWords []`.
  - CapCut years look like "1,977": strip non-digits in code.
  - A leading "−18" flips sides in Arabic: write «أقل بـ 18 شهر».
  - Lines drawn behind him still showed across his face: don't draw lines behind him.
  - `frame` shows video items only while the editor tab is open: `Start-Process http://127.0.0.1:8795/?p=cat`.
  - Studio server can die on MCP reconnect: `bash ~/Documents/video-edit/studio/app/scripts/studio.sh open "C:/Users/Ayham/Documents/video-edit/studio/projects/cat"`, then `use_project cat`.
  - A `title` call that errors while the studio is down can still land later: check `overview` for duplicates.
- Cat p4 test items kept: `x_ip3w38` Pixabay 151868 watches 575.72–585.6 (151868 now used, never reuse); `x_33504z` «مدة تطوير سيارة جديدة» bars 43→25 شهر; `x_xlicqu` name مارك دوي / صحفي استقصائي 703.16; `x_780vx8` 1977 behind him 707.44.

Related: [[lemo-full-cat]], [[feedback-token-efficiency]], [[style-library]], [[doc-kit]], [[editnow-pro]], [[feedback-aburub-style]], [[feedback-light-render]], [[broll-factory]], [[money-docs-cartoon]].
