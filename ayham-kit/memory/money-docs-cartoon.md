---
name: money-docs-cartoon
description: "His chosen B-roll style for cat (2026-11-21): the money-docs cartoon engine (Paper Billions look) on HIS voice, Arabic-fixed; real stock B-roll and Bassam collage were rejected"
metadata:
  node_type: memory
  type: project
  originSessionId: ffcbcfc4-7c75-4e57-b978-7030df4e42a9
  modified: 2026-11-21T21:50:41.329Z
---

**History:** for the cat video he rejected, in order: Meta AI clips, the 1950s painted style, Remotion collage boards, and real YouTube stock B-roll (2026-11-21: «i did not like it»). Then he downloaded `money-docs-skill.zip` (cartoon money documentaries in Remotion, measured from Paper Billions) and asked for that style on his own voice.

**Where it lives:** `Documents/video-edit/projects/cat/moneydocs/`.
- Engine: `skill/` (npm installed without kokoro-js and ffmpeg-static).
- Builder: `build_cat.py` (shots = his caption words, cut from `public/ep/cat2min/voice.wav`, which is built from the studio spine audio).
- Pipeline: `rebuild.sh` (lips → CapCut word times → timing → props).
- Stills: `skill/scripts/stills_cat.mjs`. Do NOT use their `stills.mjs`: it reruns `lips.py` and overwrites his word times.

**Arabic fixes made in the engine** (`arabic_patch.py`):
- Fonts: Lalezar and Aref Ruqaa as fallbacks.
- No letter-spacing; whole-word reveal.
- RTL text: anchor with `textAnchor="end"` and NO `direction="rtl"`. With rtl set, "end" flips to the left and the word ran off the right edge (he spotted a cropped place name).
- Labels are clamped inside the camera view in `build_cat.py`.

**Added drawings:** cat, owl, fire, mic, antenna, folder (`Things.tsx`).

**Running it:**
- Run their python with `PYTHONUTF8=1`.
- No SFX/music (his rule); the timeline copy renders silent.

**Pace:** 2.2 s per shot comes from the skill's measured reference (2.6 s average, 27–31 cuts a minute in the first 90 s), not from him. Offer slower if he asks.

**Status:**
- 0:00–2:06 placed on the timeline (asset `a_cartoon_0_2min`); v2 fixes the cropped words.
- Next: the rest of the video in this style, on his OK.

Related: [[editnow-pro]], [[feedback-no-sfx]], [[feedback-aburub-style]].

**Update 2026-11-22 (variety, his new edit):**
- He asked why the same places and characters repeat; he wants something new in each scene. So now:
  - `skill/src/look/SetsMore.tsx` has 15 extra places: jungle(/rain), court, congress, newsroom, forest(/owl), factory, library, airfield(/night), sky(/storm), lobby, raid, kitchen, techstore, garage, highway(/night).
  - `moneydocs/recast.py` sets each shot's place per part ("time place/variant=SIGN"), and `mdbuild.build` applies it.
  - `mdbuild.vary_cast` gives every unnamed person a new look in each story beat (between cards). Named people and Ayham are never changed.
  - Props in office/boardroom/home/kitchen/congress/techstore/library at y>=850 draw in front of the desk.
- He cut silences after 22:00 on the timeline (new length 35:40.48). The timing now differs from 25:22 on.
  - `words_v2.json` and `segs_v2.json` are in `editnow/cat/work/broll15`.
  - `public/ep/full/voice_v2.wav` is rebuilt from `a_src.pcm.wav`.
  - mdbuild uses both. `render_place2.sh` muxes voice_v2.
- Part ranges: p7 1367.76–1713.48, p8 1713.48–2140.48.
- Never redo the approved first 2 minutes (cat2min) without asking.
- **Face plan (agreed 2026-11-22):** render the whole cartoon first, then do one editing pass. Every cartoon shot of "ayham talking to camera" becomes his real face (cut the cartoon away), Abu Rub style. In 10:00–17:42, the existing Bassam-way collage clips go over his face: `projects/cat/collage/out/S*.mov`, 80 ProRes 4444 clips with alpha, 600–1062 s; face windows are in `collage/scenes.json` "win".
