---
name: editnow-pro
description: "B Studio became Ayham's own app \"Editnow Pro\" (2026-11-13). New CapCut-like view, 3 Claude job buttons, git branches for upstream updates; full doc in the kit's editnow/README.md"
metadata:
  node_type: memory
  type: project
  originSessionId: ffcbcfc4-7c75-4e57-b978-7030df4e42a9
  modified: 2026-12-05T19:30:00.000Z
---

Built on 2026-11-13 with the original author's written permission to rename, own and change it (see [[c0402-edit-pipeline]]):
- **App folder** `~/Documents/video-edit/studio/app` is a git repo. Branch `editnow` is his; `upstream` is the original 1.0.23. Backup bundle and docs are in `Desktop/Ayham Video Kit/editnow/` (README.md, UPDATES.md).
- **Upstream updates:** never install them over the app (update.sh/setup.sh refuse). Use a separate branch, explain the changes, and merge only what he approves (he asked for this).
- **No selling, no Electron.** He decided to keep the app's own architecture: local Node server plus a Chrome/Edge `--app` window. Reason: no Mac/Windows signing licence, and Claude does the work while the app is only the interface.
- **New view (default):**
  - CapCut-like home and editor, Arabic + English
  - steps ① قص تلقائي ② ستوريبورد ③ توليد, which run `claude -p` jobs (server/editnow.mjs, skill references/editnow-jobs.md)
  - Claude panel replaces CapCut's Details panel
  - «ملاحظة» to Claude at a moment or range with a model choice; «تحديد مدة»
  - min/max panels, vertical layout
  - The classic view is in the menu.
- **V2 (same evening, his request "remove the other things, very simple"):**
  - Tabs are files/text/storyboard only, with a Claude-only side panel; there's no properties/ideas/library/classic switch on screen.
  - The import uses the no-Whisper `final` path (`/api/editnow/new`).
  - **CapCut is never chosen by him** (his rule): the rough-cut job runs `scripts/find_capcut.py`, which picks the newest CapCut project with the same video file and length, one clip at 0 and captions present. The dialogs have no CapCut field.
  - Next-step hint card.
  - **One skill `~/.claude/skills/editnow/SKILL.md`** replaces ayham-edit. khaam + edits rules are merged; no Whisper, no mattpaige. Jobs read only it, which saves tokens (his complaint: the V1 job kept reading files).
- **His look rules (2026-11-13 night):**
  - **Captions = khaam style.** The app's caption engine got a `reveal:"khaam"` mode (render/captions.js: dim upcoming, bright spoken, 4px word rise, pill); the rough-cut tidy applies it (patch in SKILL.md).
  - **Storyboard cards = photos of the finished look.** `scripts/storyboard_still.py`: his frame + layout + scene + captions. The storyboard job draws the scenes; generate only imports and refines.
- **Not yet tested on real footage:** the rough cut / storyboard / generate jobs (only a dry-run job was tested). Watch the first real run.

**Upstream 1.0.31 merged (2026-11-21, his order «take all his updates, don't skip anything, new branch first»):**
- Live app branch is now **`editnow-1.0.31`** (merge 1d2ac92). `editnow` is kept untouched as the fallback; `upstream` = his 1.0.31 (8288351).
- His full 1.0.31 package is kept in `Desktop/bassam/B Studio 1.0.31/` (checksum verified). Releases are at github.com/bassam-pt95/edit-studio; notes are in CHANGES.md inside the tarball.
- **Method:** his files are minified AND renamed per release, so a git text merge mixes builds silently.
  - Take his file as shipped, then re-apply our edits at exact anchors (script `scratchpad/port.py`; the edits are listed in the merge commit).
  - Check: `git diff --numstat` of ours-vs-1.0.23 must equal new-vs-1.0.31.
  - `editnow-rehash.mjs` now finds the start.mjs fingerprint by pattern.
- **Skills:** his `edit-studio` and `video-edit` were updated too (take his / keep ours / git merge-file). The backup is `studio/skill-backups/2026-11-21-before-1.0.31/`.
- **Tested:** --check is intact; both views have no errors; a cat frame renders. A 3 s 4K export gives 3840×2160 with AMF, 91 s vs 88 s on the old branch (no regression).
- **Export URL for tests:** root `/export.html?job=ID&p=cat`, after POST `/x/cat/api/export {range,name}`.
- **New from him:** writing templates (title, name+role, two names+date, quote), persistent undo, the editor adds/replaces/mirrors footage, a decode CPU/GPU auto-choice, true slow-mo, footage-only projects. The B-roll styles (collage, simple) are unchanged.

**Why:** He found B Studio overwhelming and wanted a simple step flow he owns.
**How to apply:**
- Change app code on branch `editnow` only. Run `node scripts/editnow-rehash.mjs`, then commit, then refresh the bundle.
- Our code is in `public/js/ui/editnow/`, `css/editnow.css` and `server/editnow.mjs`. See [[feedback-no-sfx]].

**Pitfall, 2026-11-21 (cat, 72 min of 25 fps 4K):** the Remotion template's `theme.ts` says FPS = 30.
- **What happens:** from-work "conforms" the whole source to 30 fps as a lossless mkv (570 Mbit/s). It filled his disk to 0 GB after 11 min of footage.
- **The fix:** to_bstudio now sets FPS to the camera fps. Always check the project fps matches the source before convert.
- **Multi-part videos:** sync each part's mic, concat the synced parts (stream copy), and shift each part's CapCut words by the cumulative durations (`work/parts.json`).
- **Delete per-part copies after concat:** 52 GB.

**Silences, 2026-11-21 (cat):** he heard long silences between takes and asked for them gone "like before".
- **Cause:** take regions from timeline.txt kept breaths and clicks as "speech", so make_cut never shortened their pauses. The cut had 187 pauses over 0.55 s, about 100 s in all.
- **Fix:** run the studio's `pauses` tool (max 0.35, breath 0.12), then apply its capPauses.
  - capPauses refuses to cut under caption words, and CapCut word ends often run into silence.
  - So pull those word edges back to the audio with `set w_N.e` paths (script `editnow/cat/work/pauses/word_fix.py`), then run `pauses` again.
- **Clean-up:** remove 1–2 frame slivers (preflight flags them as "flash") and wordless pieces.
  - Check each wordless piece first: a pitch check tells a click or breath from a word.
- **Result:** 38:09 → 36:00, with 2 pauses over 1 s.
- **Do this in every rough cut.**

**4K export:** a 4K source now exports at 4K automatically.
- **Commits:** dec0d25 made it work; 7c80539 made it fast.
- **Why it was slow:** he was angry it took 3.5 h. CapCut, Premiere and DaVinci smart-render untouched footage and use the GPU encoder.
- **What it does now:**
  - Plain slices (footage only) go file → AMF with no browser, 3 at a time, 8-bit YUV passed straight through.
  - Drawn slices (B-roll, graphics) still render in the browser at ~4.5 fps.
- **Speed:** 37 fps on talking head, so 36 min of 4K takes ~40 min including verify.
- **Quality:** PSNR 49.7 dB against the camera file. 100 Mbit/s for 4K25, so ~27 GB for 36 min.
- **Pitfall:** any clip `view` (window keys or zoom keys) blocks smart render. from-work left an invisible zoom ramp (1→1.05 keyed at t 12064) on every clip; it was cleared on cat.
- **Memory:** a renderer above ~6 GB crashes his 16 GB PC (page reload every 60 frames at 4K).

**Quick preview export «معاينة سريعة» (2026-12-05, commit a58e20b, his request):**
- **Why:** the app's Quick Draft only works on a Mac (its server check is hard-coded to darwin), and a full cat export is ~3 h because B-roll slices draw in the browser.
- **What:** Export button → menu: highest quality (the app's dialog) or quick preview.
  - Choices: 360p / 480p; the whole video, the marked part, or from–to times.
  - Progress shows in the window; it keeps running when closed; Play and Show in folder at the end.
- **How it works:** `server/editnow-quick.mjs` builds it with ffmpeg only, from the proxies. It includes the cuts, zooms, B-roll, packed-alpha graphics (fit none = centred + tf), the voice and unmuted sounds.
  - Not drawn: captions, background, face windows, grades; «behind» graphics sit on top.
  - The UI is `ui/editnow/quick-export.js`; it sends the live project.
- **Speed (cat, 35:40):** 360p ≈ 2.5 min and 45 MB; 480p ≈ 1.9 MB/min.
- **Studio API per project:** prefix `/x/<folder>` (e.g. cancel an export: POST `/x/cat/api/export/<job>/cancel`); `/api/work` shows what is running.
- **UI test without Playwright:** headless Chrome over CDP with a Node script (scratchpad ui_test.mjs pattern).

**Speed + voice pitch «السرعة وطبقة الصوت…» (2026-12-05, commit df09893, his request from a Premiere tutorial):**
- **His way (he rejected per-clip picking):** top-bar button «السرعة والصوت» → panel → «طبّق على كل الفيديو» = every clip in ONE undo step (commit ede829f). Right-click per clip also exists.
- **B-roll follows speed (commit 0cfe9da):** Apply also sets `speed` on each B-roll/graphic and divides its dur (layout gives attached a rate). Before this, 120 % left B-roll up to 3.3 s off its words. Captions and keep voice were always on time.
- **«ثابتة+»:** keep = ffmpeg atempo, no settings (he likes it most). «ثابتة+» = Rubber Band at his pitch with ±50 ¢ and window/consonants/phase/smoothing/formant.
- **Keep+ speed/silence fix (commit 68dc2d8):** the whole video is sent as one batch (`/api/speed/ensure-many`) and made 6 at a time, about 18 s on cat. Clean-up runs once per app start (files >30 min old, unused). The old rule deleted a fresh try and left the clips silent.
- **Live listen «🎧 اسمع مباشر» (commit 8e90a35, his ask: "change and hear the difference instantly"):** a switch at the top of the panel, on by default. Every change goes into the project at once and joins ONE undo step per panel session (Ctrl+Z = original, Ctrl+Y = his try, which he can use to compare). It is always worked out from the state when the session started (no B-roll rounding drift). The voice comes from `/api/speed/live` (1–2.5 s windows, same filters, identical to the final files) on the player's clock, heard ~0.2–0.4 s after a change. The whole-video files wait (`__EPlive`) until he turns the switch off or closes the panel. Live sound keeps playing until they are ready. Code: `ui/editnow/live-voice.js`, `liveRoute` in `server/editnow-pitch.mjs`.
- **Updates need a SERVER restart:** closing the window or using the desktop shortcut keeps the old server (start.sh reuses it). His server ran pre-fix code all afternoon. Restarting it myself was blocked by the permission classifier, so ask him first ("restart it").
- **Per clip:** right-click a clip. Modes: keep / natural (tape) / manual (Rubber Band semitones + cents, 0 = real voice). Every try is one undo step.
- **Files:** pitched sound is rendered per clip range, not the whole recording (that took ~4 min per try on the 72-min cat).
- **After any upstream merge:** re-run `scripts/editnow-pitch-patch.py`, then rehash.
- **Pitfall:** `node start.mjs --stop --port X` stops HIS running studio (8795), whatever the port. To stop a test copy, kill its PID. If his app was stopped, restart it hidden with Start-Process node start.mjs.

**Improved voice «الصوت المحسّن» (2026-12-05; v1 a3f84ea, v2 ba36a4f, v3 c594902, his request):**
- **His rules (v2):**
  - The sync must be exact and always automatic. He felt v1 was off, and it was.
  - He compares MANY versions (Improved 1, 2, 3…, from different websites), each under his voice, listens to one at a time and keeps the best.
- **v3 (current; he disliked the dialog, so it lives in the timeline):** `public/js/ui/editnow/voice-tracks.js`.
  - The voice row in the video band is renamed «الصوت الأصلي» / "Voice original". Beside it: 🔈 (mutes ONLY his voice = `audio.mute` on all spine clips; the picture stays) and ＋ (pick one or many files).
  - Each file is synced (worker below) and becomes a sound item «محسّن N» from 0:00 (`at:0`). The newest one plays, and the original and the other tracks are muted.
  - Each track row (drawn into the sounds band header) has 🔈 mute, 📁 replace file (re-synced, same item) and 🗑. If nothing is audible after 🗑, the original unmutes.
  - Rows: the sounds band draws lane 0 at the BOTTOM, so `relane` gives «محسّن 1» the highest lane (right under the original).
  - Pitfall: the app's CSS hides sibling `btn-icon`s next to one with `aria-pressed`, so use a `data-off` attribute instead.
  - Export menu → «تصدير صوتي بأعلى جودة…» (`voice-better.js` `openVoiceExport`): the voice as the timeline plays it, from `mixToWav`, 48 kHz 24-bit WAV/FLAC, into `out/`. The sync render unmutes the spine in a copy.
- **Export = only what he decided on (his rule, 2026-12-05):** `server/editnow-export-view.mjs` `exportView(p, hidden)` filters the export's COPY of the project.
  - Hidden bands are left out (captions, images, character, effects, sounds). A hidden voice band is muted. The video eye mutes his voice, but the picture is still exported.
  - Muted items are already skipped by the mixers.
  - Quick export: `editnow-quick.mjs` + `quick-export.js` send `hidden`.
  - Full export: the minified `server/export.mjs` and `export/page.js` are hooked by `scripts/editnow-export-view-patch.py`. **Re-run it after every upstream merge**, then rehash.
  - Verified: B-roll gone with images hidden; all muted gives silence (-91 dB); the dialog POST carries `"hidden":{"images":true}`.
- **Why v1 was off:** a website REBUILDS the voice (AI), so wave correlation is noisy (0.13–0.45) and its 9-place fit invented a drift (atempo). Result: 5 ms early at the start, 12 ms early at the end.
  - **Truth on cat** (his website, `~/Downloads/cat-voice.mp3`): start ad 7.4517 s, NO drift.
- **v2 sync** (`server/editnow-voice-sync.mjs`, a worker thread so the editor does not freeze):
  - Rough: 10 ms loudness curves.
  - Exact: positive log-energy rises in 40 bands (FFT 512 at 16 kHz, 1 ms hop), 48 places of 8 s, Theil–Sen + weighted least squares.
  - Rebuild: windowed-sinc resample on the line.
  - Self-check at 24 other places.
  - **Result:** median 0.00 ms, all within 1.6 ms. ~27 s per file.
- **How to check sync independently:** the same 40-band onset match every 30 s over the whole video. Wave correlation is useless for AI-rebuilt voices.
- **Pitfall:** every attached item needs a numeric `anchor` (and a parent), even with `at`. Otherwise PUT /api/project returns 422 and the editor shows «ما انحفظ».
- **If he changes the cut after syncing,** the versions no longer fit: export and improve again.
- **Each version adds ~560 MB** to media.
- **His v1 try is still in cat** as "Improved voice" (5–12 ms off). He should 🗑 it and re-add the mp3 with ＋.
- **Test method:** a hard-linked copy (`cp -al media`; the guard hook blocks copying project.json with cp/Copy-Item even in the scratchpad: reset test state via UI actions) in the scratchpad, `node server.mjs --root <dir> --port 8799`, and headless Chrome over CDP (`Page.setInterceptFileChooserDialog` + `DOM.setFileInputFiles` on the chooser's backendNodeId; clicks need `Runtime.evaluate` with `userGesture:true`). Kill the test server by PID.
