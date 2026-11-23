---
name: live-broll-method
description: "Route A, tested 2026-11-22: real stock clips + doc-kit callouts + names/years drawn LIVE in Editnow (no pre-render); snippets, gotchas, export timing"
metadata:
  node_type: memory
  type: project
  originSessionId: 76f0cad7-1a27-48c6-a5bc-2a8ea08f3631
  modified: 2026-11-22T22:30:29.707Z
---

**What:** B-roll built straight on the Editnow timeline instead of rendered first. Approved idea; tested on cat p4 on 2026-11-22. It only renders once, at his export.

**How:**
- **Stock clip:** `add_media {url}` (Pixabay large mp4; the studio makes a 720p playback copy), then `apply addItems {f: sec*25}`, `set "<id>.dur"` (frames), `setProps {'audio.mute': true}`, `setMotion {on: true}`.
- **Doc-kit look over it:** `draw` the same at/dur with `style-library/live-snippets/doc-grade-bars.js`. Its grade block (darken + vignette + low band) is reusable on any shot; callouts are drawn live.
- **Names beside him:** `live-snippets/name-card.js`, on the free wall x 1200–1650, y 300–520.
- **Year behind him:** `live-snippets/year-behind.js` with `draw {behind: true}`. His matte puts his cap in front of the digits.
- **Menu:** `style-library/CHOOSE-PER-SCENE.md`.

**Gotchas:**
- Redrawing with `id` DROPS `bindWords` unless you pass them again. Without them the words come out as "undefined" or nothing is drawn.
- CapCut years look like "1,977": strip non-digits in the code.
- A leading "−18" flips to the wrong side in Arabic: write «أقل بـ 18 شهر».
- A line drawn behind him still showed across his face: don't draw lines behind him.
- The `frame` tool shows video items ONLY while the editor tab is open: `Start-Process http://127.0.0.1:8795/?p=cat`. Without it, only draws show.
- The studio server died once when the MCP reconnected. Restart with `bash ~/Documents/video-edit/studio/app/scripts/studio.sh open "C:/Users/Ayham/Documents/video-edit/studio/projects/cat"`, then `use_project cat`.
- A `title` call that errors while the studio is down can still land later. Check `overview` for duplicates.

**Timing:** exporting 11.2 s (`studio.sh export … --range 14380:14660`) gave 4K and took 2 min 41 s, including start-up. The old doc kit took ~10 min per minute of B-roll to pre-render, plus the export on top.

**Test items left on cat p4 (real content, keep or improve):**
- `x_ip3w38`: Pixabay 151868 watches, 575.72–585.6;
- `x_33504z`: «مدة تطوير سيارة جديدة» bars, 43→25 شهر;
- `x_xlicqu`: name مارك دوي / صحفي استقصائي, 703.16;
- `x_780vx8`: 1977 behind him, 707.44.

Pixabay 151868 is now used: never reuse it.

Related: [[lemo-full-cat]], [[doc-kit]], [[feedback-style-variety]], [[feedback-names-years]], [[editnow-pro]].
