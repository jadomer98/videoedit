# Editnow Pro

> **V2 (2026-11-13, later the same day): the simple version.**
> - **Tabs:** left = الوسائط / النص / الستوريبورد only. Right = Claude only; the properties, ideas, library and classic-view switch are gone from the screen.
> - **New project:** uses the app's light import (`/api/editnow/new` → `new-project.mjs final`). It makes a playable copy only, with **no Whisper**.
> - **CapCut:** the CapCut project is **required**, and the one made from the same video is preselected with ✓.
> - **Hints:** a «الخطوة الجاية» card in the Claude panel always says what to press next.
> - **Jobs:** they read **one file**: `~/.claude/skills/editnow/SKILL.md` (it replaces ayham-edit; khaam and the edits rules are merged in; no Whisper, no mattpaige, no sound effects). The old skills are in the kit's `skills/_retired/`.

Ayham's own video editor. It was B Studio 1.0.23; its original author gave written permission to rename it, own it and change everything (see `PERMISSION - Bassam.md` in the kit root).

**How it runs.** A small local server (Node) plus the editor page in its own window (Chrome/Edge `--app`, no tabs). Desktop icon: «Editnow Pro». The export and the edit itself are ffmpeg + Claude Code. The window only shows them.

**Where the code is.**
- Live app: `C:\Users\Ayham\Documents\video-edit\studio\app`, a git repo. Branch `editnow` is his; `upstream` is the original.
- Backup: `editnow-app.bundle` (all branches).
- The parts we wrote:
  - `studio/public/js/ui/editnow/`:
    - `shell.js` — the layout
    - `home.js` — home + new project
    - `flow.js` — the 3 steps, job card, note-to-Claude, range select
    - `strings.js` — Arabic/English words
    - `icons.js`
  - `studio/public/css/editnow.css` — the look (CapCut-like, cyan accent)
  - `studio/public/js/ui/shell.js` — picks the new view or the classic one (`shell-classic.js`). Only one loads.
  - `studio/server/editnow.mjs` — routes:
    - `/api/editnow/state`: sidecar per project in `studio/home/editnow/<folder>.json`
    - `/api/editnow/pick`: the native file/folder chooser
    - `/api/editnow/capcut`: lists his CapCut drafts
    - `/api/editnow/job`: runs `claude -p` with the ayham-edit skill (stream-json progress)
    - `/api/editnow/duplicate`
  - `scripts/editnow-rehash.mjs`: run after changing files, so the app says its files are intact.
- Small hooks in upstream files:
  - `server/root.mjs` (registers editnow routes)
  - `ui/panels/assistant.js` (the Claude panel counts as visible)
  - `index.html` (view boot + css link)
  - `public/studio/brand.*`
  - names in i18n, manifest, start.mjs, server strings, scripts
  - update.sh/setup.sh guards

**The flow he asked for.**
1. Home → «مشروع جديد»: name, video, separate mic audio (optional), CapCut captions (optional). This creates the project via the app's own import (`/api/raw/start`, mode manual).
2. «① قص تلقائي»: an ayham-edit ROUGHCUT job.
   - syncs the mic (`sync_audio.py`) and drops the camera audio
   - CapCut words or Whisper
   - last complete takes, silences out
   - convert `--force` into the same project, then the page reloads
   - no graphics, no sounds
3. He checks the timeline, then «② ستوريبورد», a window with:
   - sources: Claude drawing / web screenshots / web videos / his B-roll folder
   - layouts: full / split / on top
   - zooms: gentle / strong / none
   - a reference, notes, and the model

   This runs a STORYBOARD job: plan cards in the «الستوريبورد» tab, nothing drawn.
4. «③ توليد» runs a GENERATE job that builds the cards as separate timeline pieces.
5. Timeline bar:
   - «ملاحظة»: tell Claude what to change at this moment or the selected range, with Haiku/Sonnet/Opus. It goes to the in-app assistant (`/api/assistant/send` with model + range + clip picks).
   - «تحديد مدة»: 5/10/15/20/30 s from the playhead, or drag on the timeline. It sets the in/out marks.
6. **Layout and language.**
   - Panels: each side minimises to a rail or maximises (Esc restores); drag the dividers to resize; the timeline is resized by its top edge (double-click = automatic).
   - Layout button: landscape / vertical. Vertical is CapCut's tall player column; it is the default for 9:16 projects.
   - Menu: home, classic view, appearance, English/Arabic, shortcuts, versions.

**No sound effects** unless he asks for specific ones. This is set in the skill and in the motion template (`SOUNDS = false`).

**Updates from the original:** `UPDATES.md`. Never run the old update/setup over the app.
