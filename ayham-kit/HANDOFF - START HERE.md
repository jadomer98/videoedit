# HANDOFF: read this first (for a new Claude account / new conversation)

> **To Claude:** this file is the full context of Ayham's video-editing work, written at the end of the previous
> conversation (2026-11-13). Read it fully, then read `skills/editnow/SKILL.md`, before doing anything.
> Kit folder = `C:\Users\Ayham\Desktop\Ayham Video Kit` (this folder). Platform: Windows 10, Git Bash + PowerShell.

---

## 000 · LATEST (2026-11-23): cat-video B-roll redo + this kit is the portable master copy
- **This kit = everything a new PC / new Claude account needs.**
  - `memory/` holds ALL current memory notes (start with MEMORY.md, lemo-full-cat.md, feedback-style-variety.md, feedback-gavana-favourites.md, feedback-no-approval-stops.md).
  - `skills/` holds every personal skill.
  - `style-library/` holds all style sources: Lemo 99, Notion cards, Animation Studio, mahaan 6, tudor pack, 86-styles, paper-collage, 3d-animator, gavana 75. The menu is `style-library/CHOOSE-PER-SCENE.md`.
  - `projects/cat-lemo-full/` holds the B-roll engine code.
  - `editnow/editnow-app.bundle` is the Editnow Pro repo, all branches, live branch `editnow-1.0.31`.
- **New PC:** copy this whole folder to the Desktop, then run `bash install.sh` in Git Bash. It installs the skills and memory into ~/.claude and restores the project code. The Lemo render engine is `style-library/repos/lemo-opuscar` (copy it to ~/lemo-opuscar).
- **Same PC, other Claude account:** nothing to do. Skills and memory live in ~/.claude, which all accounts on this Windows user share.
- **Keeping it current:** after any session that changes memory, skills or the style library, Claude copies them back here (memory/, skills/, projects/cat-lemo-full/) and refreshes the bundle (`git bundle create editnow/editnow-app.bundle --all` in the app repo).
- **Cat video status:** p4 is DONE (the quality bar). p5 and p6 are REDO. p7–p9 are still to do. Next-part prompt: `projects/cat-lemo-full/NEXT-PART-PROMPT.md`.

## 00 · LATEST (2026-11-13 evening): Editnow Pro V2 + one skill «editnow»
- **One skill:** everything is now in **`~/.claude/skills/editnow/SKILL.md`** (master copy in this kit: `skills/editnow`).
  - It merges ayham-edit + khaam-motion (motion kit, Arabic rules) + the edits-talking-head cutting rules.
  - **No Whisper:** CapCut captions are always required. **No mattpaige.** **No sound effects.**
  - ayham-edit is retired (`skills/_retired`, `~/.claude/skills-old`).
  - The app's jobs read only that file.
- **App V2:** see `editnow/README.md` (top box). It has only his flow, a no-Whisper import, CapCut auto-match, and next-step hints.
- **His own test (before V2):** he made a project «C0402» from the full C0402.MP4 with the V1 import (Whisper transcription was running). He started a rough cut with Haiku and stopped it after 7 min because it kept reading files. Its leftovers: mattpaige project `c0402` and work folder `<bs>/projects/C0402`. The CapCut draft he picked was the Messi reel; the right one for C0402 is «1111». Use V2 for the next try.

## 0 · NEW on 2026-11-13: B Studio is now «Editnow Pro», Ayham's own app
**What happened.** The original author gave written permission to rename, own and change the app (`PERMISSION - Bassam.md` + screenshot). So:
- **Name and branding.** The name is now **Editnow Pro**, with a new icon (cyan, three white timeline bars). Every credit, link and banner of the original author was removed. The desktop shortcut is «Editnow Pro».
- **Version control.** The app folder `C:\Users\Ayham\Documents\video-edit\studio\app` is a **git repo**:
  - `upstream` = the original 1.0.23, untouched
  - `editnow` = his version
  - backup: `editnow/editnow-app.bundle`
- **Updates.** Upstream updates never overwrite it: `update.sh` / `setup.sh --install` refuse. Follow `editnow/UPDATES.md` (separate branch → explain → he decides).
- **New default view: CapCut-like, Arabic + English.** Same timeline, viewer and panels underneath; nothing was removed. The classic view is at القائمة ← الشكل القديم.
  - **Home:** «مشروع جديد» → name, video, separate mic audio, CapCut captions.
  - **Top bar steps:** ① **قص تلقائي** → ② **ستوريبورد** → ③ **توليد**. Each runs `claude -p` with the ayham-edit skill (`references/editnow-jobs.md`), unattended, and shows its progress in the Claude panel.
  - **Timeline bar:** «ملاحظة» (to Claude at this moment or the selected range, with a Haiku/Sonnet/Opus choice) and «تحديد مدة» (range).
  - **Panels:** they minimize and maximize, the dividers drag, and there's a landscape/vertical layout.
- **His preferences.**
  - **No sound effects** unless he asks for specific ones (skill + template default).
  - Separate mic audio is synced by `scripts/sync_audio.py` (tested: offset and drift right to within 4 ms).
- **Full description:** `editnow/README.md`.

**Status of Editnow Pro.**
| | |
|---|---|
| Rename, branding gone, icon, shortcut | ✅ |
| git repo + branches + bundle backup | ✅ |
| New view (home, editor, dialogs, Claude panel, note popup, range, vertical, both languages) | ✅ screenshots checked in Chrome |
| Job runner (`/api/editnow/job`) | ✅ tested with a dry-run job (Haiku, $0.005): spawn, Bash tool and progress all work |
| A real «قص تلقائي» on a new video | ⏳ not run yet: the first real use is his next video |
| Storyboard / generate jobs | ⏳ not run yet. They follow `references/editnow-jobs.md`; watch the first run and fix the guide if a step trips |

## 1 · Who and what
- **User:** Ayham, a Syrian-Arabic YouTube creator starting his first channel (science / investigation stories).
  - Writes to Claude in informal English. The videos are in Syrian Arabic.
  - Films 4K 25p (Sony XAVC, SDR bt709) at a desk: cap, glasses, Rode mic, face centred.
  - PC: AMD Ryzen 5 2600X, no NVIDIA GPU, 466 GB disk.
- **Preferences:**
  - Free tools only. Ask before anything that costs money.
  - Wants the same result every time as the C0402 edit.
  - Wants to adjust everything himself on **Editnow Pro's timeline**. He does NOT like the way Editnow Pro builds a video on its own.
  - Wants a **storyboard before anything is drawn** (Editnow Pro's «الخطة» plan cards), to save tokens.
  - Gave full control ("do the whole thing").
- **Current job:** edit the raw video `C0402.MP4` (30:51, about Dr. Beata Halassy, the Zagreb virologist who treated her own
  breast-cancer relapse with lab-grown oncolytic viruses).
  - **Done:** the first ~4 minutes (source 0–246 s).
  - **Still to do:** the rest of the video, plus his review of what's done.

## 2 · Status right now
| Item | State |
|---|---|
| First 4 min, Edit v1 (reference render, 1080p, burned captions) | ✅ delivered, **not approved yet** |
| Same edit as a **Editnow Pro project** (editable timeline) | ✅ open; he worked in it on 2026-11-13; 0 open notes; not exported |
| Storyboard (16 plan cards with Arabic notes + pictures) in Editnow Pro «الخطة» | ✅ |
| `ayham-edit` combined skill | ✅ installed in `~/.claude/skills/ayham-edit` (master copy in this kit) |
| «وضع أيهم» button in Editnow Pro's assistant panel | ✅ applied, currently ON |
| Bassam's permission screenshot saved in the kit | ✅ `PERMISSION - Bassam (screenshot).png` (2026-11-13) |
| Claude Code CLI on PATH (needed by Editnow Pro's in-studio assistant) | ❌ Ayham runs `irm https://claude.ai/install.ps1 \| iex` in PowerShell himself |
| Rest of the video (source 246 s → 30:51) | ⏳ not started |

**Open decision for Ayham:** the greeting uses his LAST complete take (source 133.3 s), which does not say his name.
His 2nd take (122.3 s) says «انا اسمي ايهم». Ask whether to swap it. The name-tag graphic shows «أيهم» either way.

## 3 · Where everything is
| What | Path |
|---|---|
| Original raw video (22.8 GB, untouched; do not copy it) | `C:\Users\Ayham\Desktop\claude edit\C0402.MP4` |
| CapCut project with the auto-captions of the WHOLE video | `%LOCALAPPDATA%\CapCut\User Data\Projects\com.lveditor.draft\1111\draft_content.json` |
| mattpaige AI Video Studio (project records, Chrome review) | `C:\Users\Ayham\Desktop\mattpaige68\ai-video-studio-0.1.0-beta.13` (`<mp>`) |
| **C0402 project (master)** | `<mp>\projects\c0402-halassy` |
| …its raw 4-min copy | `raw\C0402_first4min.mov` (stream copy of source 0–252 s) |
| …Edit v1 + SRT | `exports\C0402 first 4 min - Edit v1.mp4` / `.ar.srt` |
| …spoken cut + time map | `exports\spoken-cut-v01.mp4`, `.time-map.json`, `.spoken-script.txt` |
| …animation code (khaam) | `motion\src` (timeline.js, scenes/part1.js, part2.js, captions.js, sfx.js, scene-names.json, scene-notes.json, punch.json, words.js) |
| …notes | `STATUS.md`, `brief.md`, `STORYBOARD.md`, `review-notes.md`, `edit-plan.json`, `selects.csv`, `asset-ledger.csv`, `sound-cues.csv` |
| Editnow Pro app + data (`<bs>`) | `C:\Users\Ayham\Documents\video-edit` (scripts: `<bs>\studio\app\scripts`, `$S`) |
| Editnow Pro montage work folder for C0402 (bridge output) | `<bs>\projects\C0402-halassy` |
| **Editnow Pro project (the one he edits)** | `<bs>\studio\projects\C0402-halassy` |
| Editnow Pro in Chrome | `http://127.0.0.1:8795/?p=C0402-halassy` (start: `bash "$S/start.sh"`) |
| Skills | `C:\Users\Ayham\.claude\skills\{ayham-edit, edits-talking-head, khaam-motion, edit-studio, video-edit, …}` |
| This kit (backup of everything + master copy of ayham-edit) | `C:\Users\Ayham\Desktop\Ayham Video Kit` |
| Reference reel (inspiration only) | `reference\reference-reel-Dfgv8adhhh5.mp4` (instagram.com/reel/Dfgv8adhhh5) |

## 4 · The tools and who does what
| Tool | Role |
|---|---|
| **edits-talking-head** (his old Meta Edits skill) | *how to cut*: last complete take of every thought, remove restarts/slates/chatter/dead air, keep natural rests, joins in silence, punch-ins to hide jump cuts |
| **khaam-motion** (Khaam / Rashed Alhazmi) | *how to animate*: deterministic canvas renderer (Playwright), Arabic typography rules, explainer grammar, OFL font downloader, Openverse CC0 sounds |
| **mattpaige AI Video Studio** (Matt Paige, MIT) | project home + records, edit-plan/time-map format, optional review site |
| **Editnow Pro** (formerly Editnow Pro; now Ayham's own app; `edit-studio` + `video-edit` skills) | the timeline Ayham edits on; plan tab = storyboard; in-studio assistant; MCP tools `mcp__plugin_edit-studio_studio__*` |
| **ayham-edit** (made for him, in this kit) | combines all of the above into one workflow ending on Editnow Pro's timeline |

## 5 · The workflow (`skills/ayham-edit/SKILL.md` has the exact commands)
Trigger: he says **"edit this video"** / «عدّل هالفيديو» / «مونتاج أيهم».
1. **Intake:**
   - Create a mattpaige project (`studio.py new`).
   - Stream-copy the part he wants into `raw/`.
   - Words: `capcut_words.py` from his CapCut project, or Whisper.
2. **Takes:**
   - `analyze_audio.py`, then read `work/src/timeline.txt`.
   - Write `takes.json`, then `make_cut.py`, then `check_joins.py`, then `build_cut.py`.
   - Run Whisper on the cut to verify it, then `map_words.py`.
3. **Motion project:** `new_motion.sh`, then caption spelling fixes in `captions.js` CORR.
4. **Storyboard:**
   - Write timeline.js SCENES + scene-names/notes.
   - Run `to_bstudio.py --cut-only`, then `studio.sh convert` + `open`.
   - Fill the plan cards (Arabic shown/motion + a still).
   - **STOP until he approves.**
5. **Draw** the khaam scenes. Internal QA: overlay render → `composite.py` → contact sheets / frame grids → fix.
6. **Into Editnow Pro:**
   - Run `to_bstudio.py` (full), then `studio.sh convert --force` (only if he hasn't edited the timeline; otherwise per-scene).
   - **Tidy:** remove <0.1 s slivers, `linkSounds`, watermark off, `setCaptionPos y 965`, `preflight`, plan-card pictures.
7. Records: STATUS / notes / ledgers, registration in mattpaige. Export from Editnow Pro when he says «صدّره».

## 6 · How C0402 was made (decisions to keep consistent)
**Cut** (4:06 raw → 2:21.9, 19 cuts):
- Speech threshold: noise floor + 10 dB (≈ −48 dB). Pads: lead 0.10 / tail 0.16 s. Rests inside a thought kept up to 0.55 s.
- Fades: 8 ms audio fades at every join. All joins measured at −46…−59 dB.
- Dropped:
  - the lone «ابرة» false start
  - the aborted «والفيروسات»
  - «كيماوي تاني مرة» (kept «كمان مرة»)
  - 3 abandoned «فاليوم…» starts and 2 abandoned «وبالأخير…» takes
  - «طيب» chatter ×3
  - greeting takes 1–2
  - two «فقلت» restarts and «بس كذا عن احفر»
  - two «ومجلة نيتشر…» tries
  - a 0.8 s non-speech sound before «فالفكرة»

**Captions:**
- Text: CapCut words corrected with Whisper large-v3-turbo as referee. Examples: السدي→الثدي، حسّوا→حذّروا، قالوا له→قالولها، العالمي→العالِمة، الكسبة→الكذبة، فاكسين→Vaccines، نيشر→Nature.
- Groups: ≤4 words / 26 chars, split at the biggest pause, never right after a binding word.
- In Edit v1: white spoken words, dim upcoming words, dark pill backing.
- In Editnow Pro: its own caption style (the spoken word in gold).

**Look ("night lab")** (see `skills/ayham-edit/motion-kit/TASTE.md`):
- Colours: navy #0A0F1F, ink #E8ECF8, virus teal #4FE3C1, tumor coral #FF6B5A, gold #FFD27A.
- Fonts: Alexandria (Arabic), JetBrains Mono (numbers/Latin). Reem Kufi was rejected (looked cramped).
- Thin glowing line art; whole-word Arabic pops.

**Layouts (like the reference reel):**

| Layout | What it looks like | Editnow Pro format |
|---|---|---|
| full | animation fills the screen | `NONE` |
| split | animation on the left, his face window on the right | `SIDE` |
| card | 720×500 rounded card at (64,96) over the bunk-bed side | `FULL` |
| tag | the name tag | `FULL` |

**16 scenes:**
1. needle (full)
2. bed (split)
3. same (split)
4. zagreb (card)
5. relapse (split)
6. lab (full)
7. shrink (split)
8. investigation (full)
9. question (full)
10. nametag (tag)
11. clickbait (card)
12. forwarded (split)
13. dig (full)
14. nature (split)
15. nature2 (split)
16. rejected (card)

Speaker-only beats: «طب هلأ شو عم تقول», «هي قالت لأ» (with a 1.24× punch), the greeting, «خلونا نكفي القصة».

**Sound:** 5 CC0 Openverse sounds (whoosh, two pops, stamp, click) at gains 0.16–0.30. No music. Master: +5 dB then a limiter at −1.5 dBFS = −14.1 LUFS / −1.2 dBTP.

**Facts shown:** only verifiable ones. The paper is shown as «Vaccines · 2024» with her name, with no invented title. Nature appears as plain text, not its logo.

## 7 · Editnow Pro integration (important technical facts)
**Opening an edit in Editnow Pro:**
- Editnow Pro opens a **montage work folder** (video-edit format: `src.mov`, `cut.json`, `a.json` + `fixes.json` → `caps.json`, `theme.json` wide/faceSide right, `Scenes.tsx`, `formats.json`, `stage.json`, `sfx/` + `sfx_items.json`, `plan.json`).
- `studio.sh convert` turns it into a project where every scene, sound, caption word and cut is a separate piece.
- `scripts/scenes_to_remotion.mjs` wraps the khaam canvas scenes into Remotion components (`<Kh>` canvas host).
- Scenes must be 3–15 s each (split longer ones). Do not draw panel backgrounds; Editnow Pro draws them from theme.json.
- The Remotion engine is installed at `<bs>\remotion-shared`.

**Editing rules:**
- Never hand-write a studio project's `project.json` / `plan.json`. Use `studio.sh edit` or the MCP tools (`apply`, `plan_set_section`, `plan_propose`…).
- A hook blocks inline scripts that mention those file names; script files that write `plan.json` into the *work folder* are fine.

**The «وضع أيهم» patch:**
- Files: `b-studio-patch/apply-ayham-mode.mjs` (`--check`, `--revert`). Backup of the originals: `<bs>\studio\ayham-mode-backup\1.0.23`.
- What it touches: 3 files of the installed app — the server `context` hook + `/api/ayham-mode` route, the button in the panel, CSS.
- The mode state lives in `<bs>\studio\home\ayham-mode.json`. When ON, every message to the in-studio assistant carries `skills/ayham-edit/references/studio-mode-context.txt`.
- **A Editnow Pro update wipes the patch:** re-run `bash install.sh` (kit root), then restart Editnow Pro.
- Editnow Pro shows a «نسخة معدّلة» banner. That is expected.

## 8 · Licence / permission
- The original licence forbade modification without the owner's written agreement. The owner gave it:
  > *"I allow majd and ayham to modify Editnow Pro as mush as they want, majd and ayham will help me improve my app and maybe give me some of his developed features , they have the right to remove my name from the app and own it and change everything in it"*
- The text is in `PERMISSION - Bassam.md`. The screenshot `PERMISSION - Bassam (screenshot).png` was saved on 2026-11-13.
- So Ayham and Majd may modify the app freely, remove the original name from it, own it and change everything in it. Done on 2026-11-13: it is now **Editnow Pro**.
- khaam-motion: free to use, but don't republish or resell the skill.
- mattpaige studio: MIT.
- Fonts: OFL. Sounds: CC0 (no credit needed).
- Never publish anything for him.

## 9 · Environment gotchas (Windows)
- Use the **Bash tool (Git Bash)** for the scripts. `python3` there = the montage-skill Python (`<bs>\tools\py`, which has numpy, soundfile, faster-whisper, mediapipe). The Windows `python3` alias is the Microsoft Store stub; scripts called from Python must use `sys.executable`.
- **mattpaige studio Python:** use `PYTHONUTF8=1 .venv/Scripts/python.exe …`. Without it, Arabic crashes cp1252.
- **khaam renderer:** Playwright toolkit at `~/.cache/khaam-motion/toolkit` (playwright 1.56.1 + Chromium). Its Chromium has no H.264 decoder, so check video playback with `channel:'chrome'`.
- **Whisper:** `large-v3-turbo` on CPU int8. Pass audio as a numpy array (the PyAV version clash breaks file input).
- **Render speed:**
  - overlay render ≈ 20 fps (5 workers)
  - composite ≈ 3.3× real time
  - a Editnow Pro convert of 16 scenes takes ~25 min
- **Restart Editnow Pro:** `bash "$S/studio.sh" stop` then `bash "$S/start.sh" --no-open`. Check `busy` first.
- **To see the viewer** with the MCP `frame` tool, the editor page must be open in Chrome.

## 10 · Continuing the video (next steps)
1. Ask Ayham for his review of the first 4 min: the Editnow Pro timeline and plan cards. Ask about the greeting-take decision. Apply notes («شوف ملاحظاتي»: `studio.sh notes` / MCP `notes`).
2. **Next segment** starts at source **246.47 s**: «طيب اذا القصة من سنة 2020 والورقة من 2024 ليش رجعت هلأ…». There are several retakes there (246–275 s), so take the last complete one.
   - Do it as a new chunk (~4–5 min) with the same pipeline.
   - Words: `capcut_words.py "<CapCut 1111>" <project>/work/words_source.json` (use `--max` / an offset for the chunk).
   - Raw copy: `ffmpeg -ss <start> -t <len> -c copy`. **Times in a chunk start at 0**, so subtract the chunk start from the CapCut times.
   - Same look and storyboard gate.
3. Decide with him whether the final is one long Editnow Pro project or chunks exported and joined. Editnow Pro projects are per clip.
4. Optional: a 4K master (currently 1080p).

## 11 · Memory
Claude's local memory notes are copied in `memory\` (`user-ayham.md`, `c0402-edit-pipeline.md`).
On a new account they may not load automatically. This file replaces them.

## 12 · Suggested first message in the new conversation
> Read `C:\Users\Ayham\Desktop\Ayham Video Kit\HANDOFF - START HERE.md` and `skills\editnow\SKILL.md`, then continue my C0402 video.
