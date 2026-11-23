---
name: broll-factory
description: "His overnight free AI B-roll tool (meta.ai photo -> vibes.ai 720p video, named per script sentence, no faces); status and next steps"
metadata:
  node_type: memory
  type: project
  originSessionId: ffcbcfc4-7c75-4e57-b978-7030df4e42a9
  modified: 2026-11-21T17:39:44.196Z
---

**What:** B-roll Factory at `C:\Users\Ayham\Desktop\Ayham Video Kit\tools\broll-factory\`, built 2026-11-14 at his request, to run overnight for free.
- **Flow:** for each script sentence, a meta.ai photo, then a vibes.ai video using the photo as the start frame, at 720p.
- **Files:** saved as `jobs/<name>/videos/NN - <sentence>.mp4`.
- **No faces:** `facecheck.py` (YuNet) rejects photos and videos with faces; he wants no faces or eyes in the B-roll.
- **Layout:** Playwright drives Chrome with its own profile (`profile/`). Launchers: `1 - Login.bat`, `2 - Check the sites (after login).bat`, `3 - Start overnight.bat`.
- **Prompt sheets:** written by Claude, as in the editnow SKILL.md "PROMPT SHEET" section.

**Status (2026-11-14): works end to end, all 4 modes tested for real in `jobs/test-modes/`.**

The modes:
- `start`: photo as the start frame, 720p.
- `startend`: meta.ai end photo (`end_prompt`), start + end frames, 720p.
- `auto`: Edit image -> Auto animate, 832x464.
- `manual`: Manual animate + prompt, 832x464.

Hard-won facts:
- **Uploads:** only in a real `vibes.ai/projects/<id>` page (one per job, via "Create new" on vibes.ai/), through "Upload media" -> "Upload images" (a normal file input). `/create` and the start-frame window's Upload ignore automation.
- **Picking tiles:** by picture ID (`tileKey`), never by position.
- **Keeping a video:** only if its first frame matches the uploaded photo (`samecheck.py`: same ~3, other >35). Tile addresses are unstable, and an old video was once grabbed.
- **The "Advanced" (720p) popover** leaves a layer that blocks clicks. Close it with a real mouse click on the Advanced button.
- **meta.ai composer:** `[data-testid=composer-input]`. Never "Ctrl+A, Backspace" on an empty box (the pasted text is then ignored): type the first letter, then paste. A "Conversation title" input exists inside chats; never type there.
- **No project rename:** he doesn't care, and it failed and blocked the page.
- **Login:** the tool's own Chrome profile; he logged in on 2026-11-14.

**Speed-up (2026-11-21), backup `factory.before-speedup.mjs`:**
- Two tabs: meta photos run ahead while Vibes renders; `--parallel 3` videos at once.
- No 25–60 s idle wait after each item; python checks are async.
- Vibes tiles are identified by `data-analytics-media-id` (stable). The picture address is NOT stable: it once animated photo 14 for sentence 20.
- The uploaded tile is confirmed by thumbnail vs photo (samecheck.py now accepts images). Our video = tile label "NN - ..." + first-frame check.
- "Couldn't generate" is read per tile only: an old failed tile in the grid used to fail every later item.
- Result: ~1 video per minute vs ~3.2 min before.
- meta.ai has an "out of credits" limit (hit after ~20 photos on 2026-11-21) → the photo tab waits 45 min.

**Why:** a free alternative to paid AI video, matching the painted-scene B-roll of his reference video (see [[editnow-pro]]).

**Notes:**
- Pollinations' free API is now limited / needs a key, so it was dropped as a fallback.
- The auto-mode classifier blocked an eval-over-HTTP browser driver; use plain scripts.

**Vibes changes (2026-11-22), fixed in factory.mjs** (backups: `factory.before-removeframe.mjs`, `factory.before-labelfix.mjs`):
- The composer keeps the last start frame. The factory now clicks "Remove start/end frame" first, with a DOM click and a short timeout.
- Videos are now labelled by the PROMPT text, not the file name. The video prompt now starts with "NN - ", and the factory also matches by the first words of video_prompt.
- Every prompt makes 4 videos. Advanced has only 480p/720p and no count setting.
- After ~25 prompts (≈100 videos) in ~30 min: "Too many requests / limit reached". It did NOT reset within 65 min. Then vibes.ai logged out → he must run «1 - Login.bat».
- `vibesPickFrame` now runs checkLimit first, so the banner is caught as a LIMIT wait. Run with `--cooldown 60`.
- Job `jobs/cat-last10-real` (cat video 25:40–35:40, story-styled prompts, no 1950s look):
  - `place_plan.py` → `place_plan.json`: 63 clips, face ~48 % like Abu Rub.
  - `place_watch.mjs` places each finished clip on the studio timeline: sound stripped, trimItems to its slot.

**His NEW meta.ai prompt rules (2026-11-22; they replace the old "no people" rule):**
- The photo must make sense when animated: one clear subject plus an action about to happen. A motion prompt per clip is used in `start` mode (720p).
- People only when it makes sense: adult MEN only, and every man wears a black mask covering his whole face. NO women ever (where the script names a woman, show documents/objects instead).
- About 60 % B-roll over the whole video: one clip per ~8.7 s of his talk.
- The look follows each story's era.
- factory.mjs now takes env `BROLL_IMG_SUFFIX` / `BROLL_VID_SUFFIX` / `BROLL_NO_FACECHECK=1` (backup `factory.before-maskrules.mjs`).

**Overnight job `jobs/cat-full-masked`:**
- 236 prompts for the whole cat video (0:00–35:40); `at` = timeline seconds.
- `make_prompts.py` + `windows*.json` rebuild the prompt sheet.
- `overnight.sh` is a supervisor started detached with PowerShell Start-Process, so it survives the chat ending. It:
  - restarts the factory after crashes
  - switches to simple mode after the same failure 3 times (parallel 1, gen 14 min)
  - retries every 20 min if logged out
  - logs to `supervisor.log`
- He asked for generation only; placing on the timeline happens later.
