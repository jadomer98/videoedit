---
name: editnow
description: Ayham's whole video workflow in one file, for his app Editnow Pro. Covers the rough cut (sync a separate mic, drop the camera audio, CapCut word timings, keep the last complete take, remove silences), the storyboard (plan cards only, nothing drawn) and generating the approved scenes (khaam-style canvas animations full / split / on-top, B-roll, web screenshots or clips, zooms) as separate timeline pieces, plus small edits from his notes. Use when Editnow Pro runs a job (ROUGHCUT / STORYBOARD / GENERATE / NOTE), or when Ayham says "edit this video", «عدّل هالفيديو», «مونتاج أيهم», "do it like C0402".
---

# Editnow: everything needed, in one file
**Read this file once. Do not open other skills** (khaam-motion, edits-talking-head, ayham-edit, mattpaige, video-edit). What they taught is here. The only other things you open are this skill's scripts and the project's own files.
The only exception is a technical failure in the app itself (install, doctor), where `edit-studio` applies.

## Paths
| Name | Path |
|---|---|
| `<k>` this skill | `~/.claude/skills/editnow` (scripts in `<k>/scripts`, motion kit in `<k>/motion-kit`) |
| `<bs>` app data | `~/Documents/video-edit` · scripts `$S = <bs>/studio/app/scripts` |
| `P` work project | `<bs>/editnow/<folder>/` (raw/, work/, exports/, motion/, takes.json, edit-plan.json) |
| `W` bridge folder | `<bs>/projects/<folder>/` (what the app converts: src.mov, cut.json, caps…) |
| Studio project | `<bs>/studio/projects/<folder>/`. Never write its project.json / plan.json by hand; use `studio.sh` or the studio MCP tools (`use_project`, `project_summary`, `apply`, `plan_*`, `frame`, `add_media`, `preflight`) |
| Sidecar | `<bs>/studio/home/editnow/<folder>.json`: his inputs `video`, `audio`, `part` (+ `capcut` once you found it), plus your links `project` (=P), `work` (=W), `source` |

**Tools.**
- Use the Bash tool (Git Bash on Windows).
- `python3` = the app's Python (numpy, soundfile). `node`, `ffmpeg` and `ffprobe` are on PATH.
- Hard links: `python3 -c "import os,sys;os.link(sys.argv[1],sys.argv[2])" <src> <dst>`. Never copy a 20 GB file.

## Rules that never bend
- **Jobs are unattended:** never ask questions. Decide by these rules and list the choices he may disagree with in the final message. That message is short, in Syrian Arabic, and says what to check and where (times).
- **Captions:** CapCut is the only transcript, with no Whisper. His words verbatim. Fix only clear CapCut mis-hearings by context (e.g. السدي→الثدي، الكسبة→الكذبة، فاكسين→Vaccines).
- **No sound effects** unless a card or he asks for a specific one. No music unless he asks.
- **His picture and voice:**
  - Never touch his colour.
  - Voice: gain only, for loudness, at the end, with a limiter.
- **Never publish.** Free tools only; say so before anything that costs money.
- **Be cheap with tokens:**
  - Read the files you need once.
  - Use scripts, not hand work.
  - Check with numbers and a few stills, not long renders.
  - Small notes are small edits (see NOTE).

## Light-machine render rules (always; his PC is weak. Quality is never traded for speed)
**Three layers.**
- He decides what is said and gives the final yes.
- You plan everything as steps.
- His machine renders.
When something comes out bad, name the layer that failed: brief, plan or render.

**Plan before anything renders.**
1. **Pictures before video.** Storyboard photos (`storyboard_still.py`) are the approval for every scene, caption and title on a real frame. Never render a whole video to show an idea.
2. **Name the layer** of every change: sound only · one graphic only · whole picture. If a small change needs the whole picture again, the plan is wrong; fix the plan.
3. **One 10 s sample** when a look is new (a new scene style, a new reference, a new caption style):
   - Render 10 s at full quality to `P/work/review/sample.mp4`.
   - Point to it in the final message, then stop there. He presses the next step when he says yes.
4. **His words are untouchable.**
   - Only silences, repeated takes and slips go (cutting rules).
   - A line said only once is never cut, reworded or sped up. If one looks wrong, keep it and list it in the final message.

**Make the render cheap.**
1. **Graphics are their own transparent layer.**
   - Scenes are separate pieces over his footage. The app composites them live and exports in one encode.
   - Never re-encode or rebuild his footage because a graphic or caption changed.
2. **Render each graphic once and reuse it.**
   - Redraw only the scene that changed: `render.js --from/--to` on its range.
   - Finished pieces in `media/gfx` and `motion/cache` stay as they are.
3. **Sound stays separate from picture.** A sound or gain change never re-renders video.
4. **One encode for the final.** Colour, graphics, zooms and speed all go into the single export encode; no chains of encodes.
5. **One heavy job at a time.**
   - Never start an encode or render next to another one, or next to the app's analysis.
   - Read the encoder's own speed (`speed=` from ffmpeg `-stats`). Report it, and the time left, for anything over a minute.
6. **Preview small, render big once.**
   - Review comps: `composite.py … --preset veryfast --crf 23 --height 720`.
   - Full resolution only for the final export.
7. **Resume, don't restart.** A render that stops continues from the scene or frame range that failed (`--from`), never from 0.
8. **Posting copy (optional, after the final):**
   - `ffmpeg -i final.mp4 -c:v libx265 -crf 20 -preset medium -tag:v hvc1 -c:a copy final-post.mp4`
   - Same resolution, a fraction of the size. The final stays untouched.

**Notes come in batches.**
- Apply all queued notes in one pass.
- Notes are live edits in the app, never a render.
- If only one note arrived and it needs a render, do the cheap part and say «إذا في ملاحظات تانية ابعتها هلق قبل ما أرندر».

## Cutting rules (from his Meta Edits style; worked on C0402)
- **Takes:**
  - Keep the **last complete usable take** of every thought.
  - Drop false starts, restarts, slates, «طيب» chatter and spoken notes to the editor.
  - Keep unique speech, and keep the story order.
  - A later fragment does not replace an earlier complete sentence.
- **Pauses:**
  - Lead 0.10 s / tail 0.16 s around speech.
  - Rests inside a thought are kept up to 0.55 s; longer ones are tightened.
  - Targets: about 0.2–0.27 s inside a thought, 0.24–0.34 s between sentences, up to 0.4 s for a punchline.
  - **Final pass, always, in the studio** (2026-11-21: take regions keep breaths and clicks, so pauses survive inside them):
    1. Run the `pauses` tool (max 0.35, breath 0.12) and apply its capPauses.
    2. Pauses "left alone (caption words fill it)" are CapCut word ends running into silence. Pull those word edges to the silence with `set w_N.s/e`, then run `pauses` again.
    3. Remove 1–2 frame slivers (preflight "flash") and wordless pieces that are clicks or breaths. Use a pitch check; a voiced piece may be a word.
    4. Keep ≥ 0.24 s between sentences. Use `cutWords` for stumbles inside a take («لهيك لهيك»).
- **Joins:** every join lands in silence (`check_joins.py`, edges below about −44 dB), on whole words, with no clipped consonants. There are 8 ms audio fades at joins and cuts sit on the frame grid.
- **Speech threshold:** noise floor (p10) + 10 dB (≈ −48 dB on his Rode mic).
- **Flag choices he may disagree with,** for example a take that drops his name.
- **Separate mic:**
  - `sync_audio.py` fixes the offset and drift (pitch kept) and replaces the camera audio. The picture is copied untouched.
  - Exit 2 = low confidence: continue, and say so.

## Look (his default «night lab», C0402)
- **Colours:** bg `#0A0F1F→#121A35`, ink `#E8ECF8`, dim `#8A93B5`, teal `#4FE3C1`, coral `#FF6B5A`, gold `#FFD27A`, ok `#7CE38B`.
- **Fonts:** Alexandria 600–800 for Arabic and captions; JetBrains Mono for numbers and Latin. Max 2 families.
- **Style:** thin glowing line art; calm, scientific, investigative. A new visual event about every 1 s; hold the final state ≥ 0.4 s.
- **Entrances:**
  - pop = scale .85→1 with outBack .35 s plus a small rise
  - line draw-ons
  - counters roll
  - stamps slam 1.6→1 outExpo .25 s
- **Layouts** (his words → code → app format):

| He says | `layout` | Looks like | App format |
|---|---|---|---|
| ملء الشاشة (full) | `full` | the visual fills the frame, his voice continues | `NONE` |
| نص ونص (split) | `split` | visual on the left 0–960, his face window on the right | `SIDE` (faceSide right) |
| فوق الفيديو (on top) | `card` | 720×500 rounded card at (64,96) over the background side, face untouched | `FULL` |
| — | `tag` | a small name tag | `FULL` |

- **Mixing:** mix the layouts. Leave speaker-only beats (greeting, emotional lines). About one scene every 9–15 s. Each scene lasts 3–15 s; split a longer one into two ids.
- **Vertical videos (9:16 reels):**
  - In `timeline.js`, set `W=1080, H=1920`, `CAPX` all 540, and caption y≈1300.
  - full = the whole frame
  - split = the visual in the top half (0–960), his face in the bottom half
  - card = about 900×560 at (90, 200), over the top part, face untouched
  - Keep the right 140 px and the bottom 420 px free (platform buttons).
- **Zooms on his face:** «زوم خفيف» = 1.12× punch-in on every 2nd cut to hide jump cuts; «زوم قوي» = 1.24× on key lines. Every zoom is its own removable piece or move. Keep the eyes in frame.
- **Captions:** groups ≤ 4 words / 26 chars, broken at the biggest pause, never right after a binding word (على، من، في، اللي، و…). End punctuation closes a group. Bottom of the frame (wide: y≈965).

## Arabic on screen (hard rules)
1. One `fillText` per whole word or line: never letter by letter, no per-letter effects, no letter-spacing.
2. `ctx.direction='rtl'`; the first word sits on the right (`layoutWords` in `lib/arabic.js`).
3. Dots and descenders are never clipped: pad clips by 15 % of the ink box. No decorative dot within 0.4 em of a word.
4. Never break a word across lines. Line height 1.4–1.7. Arabic reads smaller: +10–20 % next to Latin.
5. Typewriter = a whole word revealed by a right→left wipe (`wipeReveal`). Western digits everywhere, with Arabic punctuation «،» «؟».
6. Fonts are loaded before frame 0. Check one still at 100 %: joins, dots, order, no empty boxes.

## The motion kit (khaam renderer, copied here)
- **Setup:** `bash <k>/scripts/new_motion.sh P` creates `P/motion/src`, containing:
  - `lib/lab.js`: colours `C`, fonts `F`, `seg`, `ease`, `pop`, `panelBg`, `glow`, `line`, `circle`, `rrect`, `text`, `label`, `chip`, `mono`, `stamp`, `rolling`, `check`, `cross`, `doc`, `person`, `bed`, `flask`, `syringe`, `virus`, `tumor`
  - `lib/arabic.js`: `setArabic`, `layoutWords`, `wipeReveal`, `inkBox`
  - `render.js`, `main.js` (the `DRAW` map), `timeline.js` (`SCENES`, `w(i)` = start time of cut word i), `captions.js` (`CORR` fixes), `sfx.js` (`SOUNDS=false`), `punch.json`
  - examples of all 16 C0402 scenes: `<k>/motion-kit/examples/c0402`
- **A scene** is `export function id(ctx, t, s)`, drawn with absolute times from `SCENES`. Register it in `DRAW`.
- **QA:**
  - `cd P/motion && node src/render.js --dump` checks groups and scenes.
  - Stills: `node src/render.js --from <t> --to <t+0.04> --fps 25 --out cache/stills --jpg` (one frame); the full overlay: `--from 0 --to <dur> --fps 25 --workers 5 --out cache/overlay-vN`.
  - `python3 <k>/scripts/composite.py P exports/cut.mp4 motion/cache/overlay-vN work/review/comp.mp4 --preset veryfast --crf 23` only when you need to see it over his face.
- **Into the app:** `scenes_to_remotion.mjs` (called by `to_bstudio.py`) turns each SCENES entry into one Remotion component, so each becomes a separate timeline piece. Full and split scenes draw **no background panel**; the app draws it.

---
## JOB ROUGHCUT («قص تلقائي»): the cut only, nothing drawn
1. **Project folder.** `mkdir -p P/raw P/work P/exports`. Hard-link the camera file (sidecar `video`, else the project's `meta.sources` path) into `P/raw/`. Always use the **whole** file: a «part» only limits which takes you keep (step 4).
2. **Mic.**
   - If there is a mic: `python3 <k>/scripts/sync_audio.py P/raw/<cam> "<mic>" P/raw/<name>-mic.mov` → SRC = `raw/<name>-mic.mov`.
   - Without a mic: SRC = `raw/<cam>`.
3. **Words** (CapCut only; he never picks it, you find it):
   - `python3 <k>/scripts/find_capcut.py "<camera video>"` returns `best`: usually his newest CapCut project, verified by the same video file, length, one clip at 0 and captions present.
   - No `best`: look at the candidates yourself (the newest ones, a matching length).
   - Then `python3 <k>/scripts/capcut_words.py "<best.dir>" P/work/words_source.json`, and write `capcut` into the sidecar.
   - Only if no project fits, **stop** and tell him: «ما لقيت مشروع كاب كات لهالفيديو: افتح كاب كات، مشروع جديد، حط الفيديو الخام لحاله، كابشن تلقائي، وبعدين اضغط قص تلقائي مرة تانية».
4. **Takes.**
   - `python3 <k>/scripts/analyze_audio.py P --src SRC`, then read `P/work/src/timeline.txt` (only the part he asked for).
   - Write `P/takes.json`:
     ```
     {"source": SRC, "fps": <video fps>, "width":, "height":,
      "keep":[{"beat","regions":[[a,b],…],"reason"}],
      "alternatives":[…]}
     ```
     Every dropped take is mentioned in some `reason`.
   - Then:
     - `python3 <k>/scripts/make_cut.py P`
     - `python3 <k>/scripts/check_joins.py P` (fix every ⚠ by moving the edge into silence)
     - `python3 <k>/scripts/build_cut.py P exports/cut.mp4`
     - read `exports/cut.spoken-script.txt`: every thought appears once, in order
     - `python3 <k>/scripts/map_words.py P`
5. **Captions.** `bash <k>/scripts/new_motion.sh P`. Fix clear CapCut mistakes in `P/motion/src/captions.js` `CORR`. Check the groups with `--dump`. `SCENES` stays empty.
6. **Into the app.**
   - `mkdir -p W`. Hard-link `P/SRC` as `W/src.mov` (delete an old one first).
   - `python3 <k>/scripts/to_bstudio.py P W --name "<folder>" --cut-only`
   - `bash "$S/studio.sh" convert W "<folder>" --force`. This rebuilds the open project in place; the app reloads when the job ends.
   - Write `project`, `work` and `source` into the sidecar.
7. **Tidy** (studio MCP: `use_project <folder>`, `project_summary`, then one `apply`):
   - remove pieces shorter than 0.1 s
   - `setWatermark {on:false}`
   - **khaam captions** (his C0402 look: dark pill, spoken words bright, upcoming dim, small rise on each word). Use `setCaptionStyleAll {patch}` with `font:"Alexandria", weight:600, color:"#E8ECF8", active:"#E8ECF8", dim:"rgba(232,236,248,0.38)", reveal:"khaam", lineH:1.44, maxLines:2, stroke:null, shadow:null, enter:{kind:"none"}, exit:{kind:"none"}, bounce:null, box:{bg:"rgba(6,9,20,0.55)", radius:999, shadow:{blur:24,a:0.5,color:"#000000",dy:0}, border:null}`, plus:
     - wide: `size:46, y:985, anchor:"center", maxW:1100, gap:13, wordRise:4, box.pad:[6,25]`
     - vertical: `size:58, y:1316, anchor:"bottom", maxW:900, gap:15, wordRise:5, box.pad:[8,32]`

   Then `preflight` and fix what it lists.
8. **Final message:**
   - raw length → cut length
   - how many takes were dropped, with the ones worth a second look (times)
   - how the mic sync went

## JOB STORYBOARD («ستوريبورد»): plan cards with PHOTOS of the finished look; nothing goes into the timeline
- **Inputs:** read the sidecar (P, W). The script is `P/work/words_cut.json`.
- **Check for his edits.** He may have edited the timeline since the rough cut (`project_summary`). If he did, time each card by the app's current timeline (`find_words` / the captions there), not by the old map.
- **His options:**
  - **sources:** `claude` = drawn with the kit · `web-shots` = screenshots of real pages · `web-video` = short internet clips · `broll` = his folder (look at the files: names plus one still each, then pick by content)
  - **layouts:** full / split / top (= card)
  - **zooms:** punch / emphasis / none
  - **reference:** follow its pacing and layout mix; never copy it
  - **style** (when he names one, e.g. «هالمشهد map-explainer», «كله dark-documentary», «chalkboard»):
    - Read `~/Desktop/Ayham Video Kit/style-library/STYLE-INDEX.md`, then ONLY the named style's recipe (`STYLE.md`; `DEMO.md` only if stuck).
    - Draw it with the khaam kit, in that recipe's look, colours and motion. Keep his Arabic rules, layouts and captions.
    - Never copy a demo's story, shots or text.
    - No style named: his default «night lab» look. Don't open the library at all (saves tokens).
  - **notes**
- **Write** `P/motion/src/timeline.js` SCENES (`w(i)` anchors), `scene-names.json` {id: Arabic name} and `scene-notes.json` {id: [his words, what is shown]}. Write the zooms in `punch.json`.
- **Draw each "claude" scene now** (`scenes/*.js` + `DRAW`), at final quality: it is the scene GENERATE will import. Animation can be refined later; the look and layout are decided here.
- **Photos.** `python3 <k>/scripts/storyboard_still.py P P/work/storyboard <id>=<t> …` writes one photo per scene of exactly how the video will look there: his frame, the layout (split puts him in the right half), the scene, the khaam captions and the emphasis punch. Pick `t` at about 65 % into the scene, once it has built up.
  - Look at every photo: Arabic rules §, nothing over his face or the captions.
  - Web / B-roll scenes: put the real candidate image in the photo (draw it in a simple scene that shows the screenshot or still, framed for that layout).
- **Cards** (MCP `plan_get`, then `plan_propose` / `plan_set_section`; never convert), one per scene:
  - title (Arabic), A/B times
  - `said` = his words there
  - `shown`, which says three things:
    - the visual
    - the layout in Arabic (ملء الشاشة / نص ونص / فوق الفيديو)
    - **the source**: «رسم Claude» · «لقطة شاشة: <site>» · «فيديو من النت: <url>» · «بي-رول: <file>»
  - `motion` = how it enters, plus the zoom if any
  - `picture` = that scene's photo (`P/work/storyboard/<id>.jpg`)
- **Web material:**
  - Find real primary pages and note the URL. Never present a made-up screenshot as real.
  - Only short clips, with the source named.
- **B‑roll rhythm** (his reference, aoXi6Cz4qg8; full report in the kit `research/aoXi6Cz4qg8/`). Use it when he asks for that density, or when no reference is given:
  - These numbers were measured over 10 minutes.
  - **Hook (first 45–60 s): 60–75 % B‑roll.**
    - Build it from 2–3 big set pieces, each about 6 s or longer, whose content changes every 2–3 s: a camera move revealing new things, a label, a counter.
    - He appears only in about 2 s bursts between them.
    - Put a strange image plus a number in the first 10 s.
  - **Body:** about 50 % B‑roll.
    - A hard cut every ~3.4 s. B‑roll shots about 3 s; stock and archive about 2 s.
    - Presenter blocks about 6 s, with about 2 pictures per B‑roll block.
  - **Waves:**
    - Fast proof stretches: a cut every 2.3–3.3 s.
    - One 15–20 s animated explainer every 3–4 minutes, such as a game metaphor (his reference: Pac‑Man lactase) or an animated map with Arabic labels and pins. Inside it, something changes every 1.5–3 s.
    - Follow it with a presenter breather (about 40 % B‑roll).
  - **His gags:** stay on him when he does something physical (a prop gag).
  - **Text:** numbers and keywords live inside the picture (labels with leader lines, roll‑up counters, Arabic words around an object), not in extra captions.
- **B‑roll sources (all free):**
  - **Archive:** old ads, newsreels, documentaries.
    - Find: `agent-reach youtube search "<topic> 1950s commercial" --limit 8`, Internet Archive or Prelinger.
    - Download: `~/.local/share/ai-web-video/venv/Scripts/yt-dlp.exe -f "bv*[height<=1080]+ba/b" --download-sections "*a-b" <url>`. Download only the seconds you need.
    - Show it inside a rounded old‑TV / film‑gate frame on black, with grain and a slow push (a khaam scene around the clip).
    - Pixelate any nudity. Name the source on the card.
  - **Stock:** Pexels or Pixabay (free key, if he set one), Wikimedia Commons, or his B‑roll folder. Use short cuts; photos get a slow zoom.
  - **Evidence card:** a khaam scene with paper background, the journal or site logo, his summary of the study, and a highlighter that wipes the key phrases on his words (`w(i)`).
    - Put the citation small at the bottom, with «ملخّص وليس اقتباساً حرفياً» when it is a summary.
  - **Screen recording:** a Playwright‑recorded search or page (typing, scrolling), then a khaam zoom on the important part.
  - **AI clips from his B‑roll Factory** (free; made overnight from meta.ai photos and vibes.ai video):
    - **Where:** `<kit>/tools/broll-factory/jobs/<folder>/videos/NN - <sentence>.mp4`, where `<kit>` = `~/Desktop/Ayham Video Kit`.
      - The start photos are in `images/`.
      - Never use files from `rejected/`.
    - **Placing:**
      - Match each file to its sentence: the file name starts with the row id from `prompts.json`.
      - Place the clip at that sentence's time in the cut, trimmed to the sentence. It is 720p, so use full screen with a slow move, or the split / card layouts.
      - Use only the clips that fit the B‑roll rhythm. Not every sentence needs one.
    - Name the source on the card: «فيديو AI (Vibes): <file>».
  - **AI painted scenes made any other way** (paid generators): **not free.**
    - Only when he approves the cost or brings the images himself.
    - Otherwise use a still plus khaam camera moves and parallax, and say so.
- **Final message:** how many scenes, the source mix, and what to look at. «الستوريبورد جاهز بتبويب الستوريبورد».

## JOB GENERATE («توليد»): build the cards he kept
- **Approval.** Pressing generate is his approval of the cards as they are now. Deleted cards are gone; edited cards win. Update SCENES first.
- **Drawn scenes:** they already exist from the storyboard. Only add or redraw what he changed on the cards, and refine the motion. Check 2–3 stills per changed scene with `storyboard_still.py`.
- **Into the app.**
  - He has **not** edited since the rough cut: run `to_bstudio.py P W --name "<folder>"` (no `--cut-only`), then `convert W "<folder>" --force`.
  - He **has** edited: keep his edits.
    1. `to_bstudio.py P W --name "<folder>"`
    2. `bash "$S/studio.sh" convert W tmp --only-scenes <Comp,…> --out "<bs>/studio/tmp-scene"`
    3. Copy `media/gfx/<Comp>.mp4` into the project and add asset + item with `bash "$S/studio.sh" edit` (ids from the tmp project.json), at the card's time.
    4. Delete tmp.
- **Web shots / clips / B-roll:**
  - Get the file: Playwright screenshot of the page; `yt-dlp` plus an ffmpeg trim for a clip; or the B-roll file.
  - Then `add_media` at the card's time, with the layout op for full / split / top.
- **Zooms:** as moves on his footage (`apply`, e.g. `setSpineTf` scale 1.12 / 1.24), one per planned beat, each removable.
- **Finish:**
  - `preflight`, then `plan_mark_built` for each card.
  - Final message: what was added and anything skipped (why).

## PROMPT SHEET («اعمل برومبتات البي‑رول من السكربت»): for his overnight B‑roll Factory
- **Input:** his script (a file he names, or `P/work/words_cut.json` once cut).
- **Write** `<kit>/tools/broll-factory/jobs/<folder>/prompts.json`. Follow `example/prompts.json` exactly:
  - `style`: one fixed look for the whole video, so the clips match. Default: his reference look, 1950s gouache Americana. He may name another.
  - `items`: one per sentence:
    - `id`: from 1
    - `sentence`: his words verbatim; the file is named after it
    - `image_prompt`: the concrete picture
    - `video_prompt`: one camera move plus one gentle motion
    - `mode` (sheet-wide or per row; default `start`):
      - `start`: the photo is the start frame, 720p.
      - `startend`: also needs `end_prompt`, the same scene changed, e.g. "the doors are wide open". The best transitions, 720p.
      - `auto`: Vibes animates it by itself, 832×464.
      - `manual`: Manual animate with `video_prompt`, 832×464.
    - Prefer `start` / `startend` (720p). Use `startend` when the sentence describes a change (before → after).
- **His hard rule: no faces, no eyes.**
  - Show objects, places, hands, food, machines and maps.
  - People only from behind, as silhouettes or tiny in the distance. Animals from the side or a distance.
  - No text in the image (Arabic words are added later by khaam).
  - The tool adds its own "no people / no faces / no text" suffix and rejects anything with a face.
- **Prompt quality:**
  - One clear subject, a concrete setting, the time of day and the light.
  - Use 1–2 sentences. No camera‑brand jargon.
  - Visual metaphors for abstract lines (e.g. "the price doubled" → two price tags on a market stall, one twice as tall).
- **Final message:** how many rows, plus «قبل ما تنام: دبل كليك على 3 - Start overnight.bat». First time only: «1 - Login.bat», then «2 - Check the sites».

## NOTE (a note from the app: one moment or a range)
- **Small change** (caption text or style, move, trim, delete, zoom, gain): one `apply` with the studio tools, scoped to the time or range in the note. Don't re-read files you don't need.
- **A scene to redraw:** the GENERATE path for that one scene only.
- **A general preference** (e.g. "always…"): one line in `<k>/motion-kit/TASTE.md` §9.

## Windows notes
- `PYTHONUTF8=1` is set by the app.
- Inline scripts that name `plan.json` / `project.json` are blocked by the app's hook (use its tools).
- Restart the app: `bash "$S/studio.sh" stop`, then `bash "$S/start.sh" --no-open`. Check it isn't busy first.
