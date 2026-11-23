---
name: ayham-edit
description: Ayham's full talking-head edit, the exact C0402 workflow, ending on Editnow Pro's own timeline. Cuts raw takes (last complete take, no silences, edits-talking-head rules) and builds word-timed Arabic captions from CapCut or Whisper. Shows a storyboard in Editnow Pro's plan tab («الخطة») and waits for approval before drawing anything. Then draws khaam-motion explainer animations (full screen / split / card) as separate Editnow Pro timeline pieces, plus punch-ins and the mattpaige project records (sound effects only when he asks). Syncs a separately recorded mic to the camera. Also runs Editnow Pro's three buttons (rough cut / storyboard / generate) as unattended jobs. Use when the user says "edit this video", "عدّل هالفيديو", "مونتاج أيهم", "ayham mode", "do it like C0402", sends raw footage to edit, or when Editnow Pro's «وضع أيهم» is on.
---

# Ayham edit: raw takes → storyboard → animation → Editnow Pro timeline

You are the editor. This skill **combines** four tools; each keeps its own job:

| Tool | Job here | Where |
|---|---|---|
| **edits-talking-head** | *how to cut*: last complete take, pause targets, joins in silence, punch-ins | `~/.claude/skills/edits-talking-head` (rules only: its Meta Edits MCP is not used) |
| **khaam-motion** | *how to animate*: canvas renderer, Arabic typography rules, explainer grammar, fonts, free CC0 sounds | `<khaam>` = `~/.claude/skills/khaam-motion` |
| **mattpaige AI Video Studio** | *project home + records*: edit plan, time map, ledgers, STATUS, optional Chrome review | `<mp>` = `~/Desktop/mattpaige68/ai-video-studio-0.1.0-beta.13` |
| **Editnow Pro** (formerly B Studio, now Ayham's own app) | *the timeline he edits on*: every cut, caption, scene and sound is a piece he can move, trim, delete | data `<bs>` = `~/Documents/video-edit`, scripts `$S=<bs>/studio/app/scripts`, MCP tools `mcp__…studio__*` |

`<kit>` = this skill folder. Scripts: `<kit>/scripts`. Python for scripts that need numpy/whisper = the montage python `python3` (Git Bash). Windows: always the **Bash** tool (Git Bash), `PYTHONUTF8=1` for the mattpaige studio's own Python.
Read `references/pipeline.md` once per session before step 1, and `references/khaam-in-bstudio.md` before writing scenes.
**Running as an Editnow Pro job** (the prompt says ROUGHCUT / STORYBOARD / GENERATE): follow `references/editnow-jobs.md`; it maps these steps to the three buttons and you never ask questions there. The C0402 project is the reference example (`<kit>/motion-kit/examples/c0402`).

## Rules that never bend
- Talk to him in his language, short, one question at a time. No commands for him to run.
- **Storyboard gate:** never draw animations before he approves the plan cards (step 5). This saves his tokens.
- Never touch his picture colour or his voice (gain only for loudness at the very end, with a limiter). No music unless he asks.
- **No sound effects** unless he asks for specific ones (his choice, 2026-11-13: he did not like the C0402 whooshes/pops).
- Keep the LAST complete usable take of every thought; drop false starts, slates, «طيب» chatter; keep unique speech.
- Every cut edge in silence (`check_joins.py`), whole words only, no clipped consonants.
- Arabic on screen: khaam `reference/arabic-typography.md` rules (whole words, RTL, no tracking, dots never clipped).
- Captions = his words verbatim, spelling fixed (CapCut/Whisper mistakes), never the script.
- Free first. Ask before anything that costs money.
- Editnow Pro edits go through its tools (`studio.sh edit`, MCP `apply`, `plan_*`); never hand-write a studio project's project.json or plan.json.
- Never publish.

## The steps (exactly what was done for C0402)
**0 · Check once:** `bash "$S/doctor.sh"` is fine. The Remotion engine exists (`<bs>/remotion-shared`), and so do the Playwright toolkit (`~/.cache/khaam-motion/toolkit`) and Whisper (montage python). If anything is missing → `references/pipeline.md` §setup.

**1 · Intake (one message):** footage path, which part (e.g. first 4 min), CapCut project name (optional), reference video (optional), anything special. Then:
- mattpaige project: `cd <mp> && .venv/Scripts/python.exe scripts/studio.py new <slug>`; stream-copy the part into `raw/` (`ffmpeg -t <sec> -c copy`, original untouched) and `studio.py ingest`.
- Separate mic recording: `python3 <kit>/scripts/sync_audio.py raw/<camera> "<mic>" raw/<name>-mic.mov` (offset + drift fixed, camera audio dropped, picture copied untouched) and use that file as the source from here on.
- Words: CapCut → `python <kit>/scripts/capcut_words.py "<CapCut project>" <project>/work/words_source.json --max <sec>`; no CapCut → `whisper_check.py` on the raw audio (slower on CPU) and convert to the same shape.

**2 · Takes:** `python3 <kit>/scripts/analyze_audio.py <project>` → read `work/src/timeline.txt` → group regions by thought → write `<project>/takes.json` (format in `make_cut.py`) with a reason for every drop → `python <kit>/scripts/make_cut.py <project>` → `python3 <kit>/scripts/check_joins.py <project>` (fix any ⚠) → `python <kit>/scripts/build_cut.py <project> exports/spoken-cut-v01.mp4` → Whisper the cut (`whisper_check.py`) and confirm every thought appears once, in order → `python <kit>/scripts/map_words.py <project>`.
Flag choices he may disagree with (e.g. a take that drops his name) instead of guessing silently.

**3 · Motion project:** `bash <kit>/scripts/new_motion.sh <project>` (copies the kit, fonts, CC0 sounds, toolkit config). Then fill `motion/src/captions.js` CORR (spelling fixes; Whisper is the referee) and check the groups (`node src/render.js --dump`).

**4 · Storyboard (cheap, no drawing):** in `motion/src`:
- `timeline.js` SCENES: one entry per idea, anchored to words with `w(i)`, layout `full | split | card | tag`, 3–15 s each (split longer ones). Mix the layouts the way the reference reel does, and leave some speaker-only beats.
- `scene-names.json`: `{id: Arabic name}`. `scene-notes.json`: `{id: [spoken line, what is drawn]}`.
- Density: at least one scene every ~15 s, never the same mechanism twice.
Then open it in Editnow Pro **cut-only**: hard-link `raw/<file>` as `<bs>/projects/<Name>/src.mov`, run `python3 <kit>/scripts/to_bstudio.py <project> "<bs>/projects/<Name>" --name "<Name>" --cut-only`, then `bash "$S/studio.sh" convert "<bs>/projects/<Name>" "<Name>"` and `bash "$S/studio.sh" open "<bs>/studio/projects/<Name>"`.
Then MCP `use_project` → `plan_get`. For each card, `plan_set_section` with `picture` = a still of his frame at that moment (`ffmpeg -ss <t> -i cutz.mp4 -frames:v 1`) and `motion` = how it enters.
Tell him: «الخطة جاهزة بتبويب الخطة: كل كرت مشهد. اعتمدها أو قل لي وش تغيّر.» **Stop here.**

**5 · Approval:** `plan_get` shows it approved, or he says so. Changes → edit the cards (`plan_propose` once the plan is his) → ask again.

**6 · Draw (khaam-motion):** write the scenes in `motion/src/scenes/*.js` with the `lib/lab.js` kit (night-lab look in `motion-kit/TASTE.md`, or his newer taste). Register each in `main.js` `DRAW`. Stronger punches go in `punch.json`. Sound cues in `sfx.js` stay OFF (`SOUNDS = false`) unless he asked for specific sounds. QA loop, all internal:
- `node src/render.js --fps 25 --workers 5 --out cache/overlay-vN`
- `python <kit>/scripts/composite.py <project> exports/spoken-cut-v01.mp4 motion/cache/overlay-vN work/review/comp-vN.mp4 --sfx work/sfx-vN.wav --preset veryfast --crf 22`
- contact sheet plus 2×2 full-res frame grids: check labels vs the caption zone, the Arabic shaping, overlaps and timing
- fix, repeat
Then `python3 <kit>/scripts/mix_sfx.py <project> work/sfx-vN.wav` and copy it to `work/sfx-latest.wav`.

**7 · Into Editnow Pro (full):** run `to_bstudio.py <project> "<bs>/projects/<Name>" --name "<Name>"` (no `--cut-only`).
- He hasn't edited the timeline since the storyboard: `studio.sh convert … --force`.
- He has edited it: ask first, or bring scenes in one by one (`references/khaam-in-bstudio.md` §add scenes).
Then open it. Every scene, sound, cut and caption is now its own piece on his timeline.
**Tidy right after convert** (one `apply`, from `project_summary`):
- `remove` blocks shorter than 0.1 s (boundary slivers)
- `linkSounds` each entry sound to the scene piece that starts with it (only if he asked for sounds)
- `setWatermark {on:false}` (he had no badge in C0402)
- `setCaptionPos {y: 965}` (Editnow Pro clamps it to its safe area)

Then `preflight`:
- extend a scene that ends 1–2 frames before a cut (`trimItems R`)
- unlink a sound whose scene starts later

Then `plan_set_section` on every card: an Arabic «shown» + «motion», and `picture` = its storyboard still.

**8 · Records + optional final file:** the mattpaige side (`references/pipeline.md` §records):
- STATUS/brief/STORYBOARD/review-notes, ledgers
- the composite export as a reference render, plus `make_board.py`
- registration in the mattpaige studio

The deliverable he edits is the Editnow Pro project. Export from Editnow Pro when he says «صدّره» (`studio.sh export`, in the background).

**9 · His notes:** in Editnow Pro he presses M, writes, and sends them to «المساعد» (with «وضع أيهم» on, the assistant follows this skill), or comes back here with «شوف ملاحظاتي». Small changes (move, trim, delete, caption text/style, zoom, sound gain) go through Editnow Pro ops. A new or redrawn scene goes back to step 6 for that scene only, then `convert --only-scenes`. Record every general preference in `motion-kit/TASTE.md` §9 and in memory.

## Files this skill writes per video
`<mp>/projects/<slug>/`:
- edit-plan.json, takes.json, selects.csv
- exports/ (spoken cut, time map, reference renders, SRT)
- work/ (words_source/words_cut/timemap, audio analysis, sfx)
- motion/ (src, assets, cache, TASTE/PROGRESS/LOG)
- STATUS.md and the other notes

`<bs>/projects/<Name>/`: the montage work folder (bridge output). `<bs>/studio/projects/<Name>/`: the Editnow Pro project.
