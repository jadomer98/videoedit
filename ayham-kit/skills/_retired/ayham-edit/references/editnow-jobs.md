# Editnow Pro jobs (the app's three buttons)

Editnow Pro (formerly B Studio) runs `claude -p` with this skill when Ayham presses a button:
① «قص تلقائي» ROUGHCUT → ② «ستوريبورد» STORYBOARD → ③ «توليد» GENERATE.

The prompt gives you:
- the studio project name, folder and dir
- the **sidecar** JSON (`<bs>/studio/home/editnow/<folder>.json`), which holds his inputs (`video`, `audio`, `capcut`, `part`) and your links (`mp`, `work`)
- his options

The job is unattended:
- Never ask him anything. Decide with the rules in SKILL.md, and list the choices he may disagree with in your final message (short, Syrian Arabic).
- Never leave the app half-written. If a step fails, stop and say what failed in plain words.
- Paths: `<kit>` = `~/.claude/skills/ayham-edit`, `<mp>` = `~/Desktop/mattpaige68/ai-video-studio-0.1.0-beta.13`, `<bs>` = `~/Documents/video-edit`, `$S` = `<bs>/studio/app/scripts`.
- Use the Bash tool (Git Bash on Windows). `python3` there is the montage Python.

## ROUGHCUT: cut only, no graphics, no sounds
1. **mattpaige project.** Use a slug from the name (ascii, lowercase, e.g. `c0405-topic`): `cd <mp> && PYTHONUTF8=1 .venv/Scripts/python.exe scripts/studio.py new <slug>`.
   - Whole video: hard-link the camera file into `raw/` (`cmd //c mklink /H` on Windows, `ln` on Mac). Never copy 20 GB.
   - A part ("first 4 minutes"): `ffmpeg -ss/-t … -c copy` into `raw/`.
   - Write `"mp": "<slug>"` into the sidecar now.
2. **Separate mic** (sidecar `audio`, when set):
   - Run `python3 <kit>/scripts/sync_audio.py raw/<camera> "<mic>" raw/<name>-mic.mov`.
   - From here on, `raw/<name>-mic.mov` is the source: it has the camera picture and the mic sound only, with the camera audio gone.
   - Exit 2 means low confidence. Continue, but say so in the final message.
   - Do it after cutting a part: sync the part, not the whole file.
3. **Words.**
   - CapCut draft (sidecar `capcut`): `capcut_words.py "<draft dir>" <project>/work/words_source.json` (`--max` for a part). If the draft refuses (it is not one unchanged clip at 0), fall back to Whisper and say so.
   - Otherwise use `whisper_check.py` on the source.
4. **Takes + cut:** SKILL.md step 2 exactly:
   - analyze_audio → takes.json (last complete take, with a reason for every drop) → make_cut → check_joins → build_cut
   - Whisper the cut → map_words
5. **Captions:** SKILL.md step 3 (new_motion.sh, CORR fixes). `SCENES` stays empty.
6. **Into the app:**
   - Work folder `<bs>/projects/<folder>/`. Hard-link the source as `src.mov`, replacing any old one.
   - `python3 <kit>/scripts/to_bstudio.py <project> "<bs>/projects/<folder>" --name "<folder>" --cut-only`
   - `bash "$S/studio.sh" convert "<bs>/projects/<folder>" "<folder>" --force`. This replaces the freshly imported clip in place; the app reloads it when the job ends.
   - Write `"work"` into the sidecar.
7. **Tidy** with the studio MCP tools (`use_project <folder>` first, one `apply`):
   - remove slivers under 0.1 s
   - `setWatermark {on:false}`
   - `setCaptionPos {y: 965}` (wide)
   - then `preflight`
8. **Final message:**
   - what was removed (counts, total before → after)
   - takes he might want back (with times)
   - how the sync went

## STORYBOARD: plan only (SKILL.md step 4), nothing drawn
- **Find the project.** Read the sidecar for `mp`/`work`. For an older project without them (e.g. C0402-halassy), find the mattpaige project whose STATUS/studio-entry names this folder.
- **His options:**
  - sources: `claude` (khaam-motion drawing), `web-shots` (screenshots of real pages), `web-video` (short internet clips; source URL kept), `broll` (his folder: look at the files and pick by content)
  - layouts: `full`, `split`, `top` (= card over his video)
  - zooms: `punch` (1.12× to hide jump cuts), `emphasis` (1.24× on key lines), `none`
  - reference: follow it for pacing and layout mix, never copy it
  - Sound effects: none.
- **Writing the scenes.**
  - Write `motion/src/timeline.js` SCENES + `scene-names.json` + `scene-notes.json` as usual, so GENERATE can draw them.
  - Plan the zooms as their own entries in `motion/src/punch.json`.
- **Writing the cards.** Write the plan cards with the studio MCP tools on the existing project (`use_project`, then `plan_get`, then `plan_propose` / `plan_set_section`). Do **not** convert again: he may have edited the timeline after the rough cut. One card per scene:
  - title (Arabic), A/B times on the cut clock
  - `said` = his words there
  - `shown`, which says three things:
    - the visual
    - its layout in Arabic (ملء الشاشة / نص ونص / فوق الفيديو)
    - **the source**: «رسم Claude», «لقطة شاشة: <site>», «فيديو من النت: <url>» or «بي-رول: <file>»
  - `motion` = how it enters, plus the zoom if any
  - `picture` = a still of his frame there (for web/B-roll, a still of the candidate itself)
- **Web material.**
  - Only find and preview at this stage. Download nothing big.
  - Prefer official or primary pages, and note the URL.
  - Never present fake screenshots as real.
- **Final message:** «الستوريبورد جاهز بتبويب الستوريبورد…», plus how many scenes, the source mix, and what he should look at.

## GENERATE: build the cards he kept
- **Approval.** Pressing «توليد» is his approval of the cards as they stand now. Cards he deleted are gone. Edited cards win over timeline.js: update SCENES to match them first.
- **Drawn scenes:**
  - SKILL.md step 6: draw, QA renders, fix.
  - Then bring them in without losing his timeline edits: `references/khaam-in-bstudio.md` §Convert/update, "Add or redraw one scene" (`--only-scenes` into a tmp project, then add each scene with `studio.sh edit`).
  - Use `convert --force` only if the project has no edits since the rough cut (`project_summary`; ask nobody, check).
- **Web shots / web videos / B-roll:**
  - Download the chosen item (yt-dlp for a short clip, trimmed with ffmpeg; Playwright screenshot for a page).
  - Add it with the studio tools at the card's time and layout (`add_media`, then the layout op).
  - Keep the source URL in the card.
- **Zooms:** set them as moves on his footage with `apply` (the app's ops, e.g. `setSpineTf`), at the planned beats only.
- **Sounds:** no sound effects unless a card asks for one.
- **Finish:**
  - Tidy and `preflight` as in SKILL.md step 7.
  - Mark the built cards (`plan_mark_built`).
  - Final message: what was added, and anything skipped and why.
