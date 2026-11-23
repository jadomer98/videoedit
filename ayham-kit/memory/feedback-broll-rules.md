---
name: feedback-broll-rules
description: "His B-roll rules (2026-11-22) - real stock videos first, photos only with a camera move, never any women, fast and many, his face between blocks"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ffcbcfc4-7c75-4e57-b978-7030df4e42a9
  modified: 2026-11-22T03:01:20.760Z
---

He said on 2026-11-22: «why even this whole ai thing, why not have very lots of videos of b rolls that are great of what i am saying».

**The rules:**
- **Real B-roll videos first.** Use a photo only when no video exists for that topic.
- **A photo is never still.** It always gets a camera move: zoom in, zoom out, or a pan (left/right, up/down).
- **No women at all** in any B-roll, video or photo, not even in the background. Check every shot by eye. Crop the woman out or swap the shot; if unsure, swap.
- **Fast and many:** about 1–3 s shots in blocks, with his face shown between the blocks. Place them straight on the timeline.

**Why:** he wants the best B-roll; the AI clips and the cartoon were tests.

**How to apply:**
- Sources that work without an account:
  - Mixkit videos: `mixkit.co/free-stock-video/<words>/`, 720p direct; 1080p is 403.
  - Wikimedia Commons photos for real places and archives (slow down, it rate-limits 429).
- Coverr search ignores the query, and Pexels/Pixabay block scraping without an API key.
- Tooling: `projects/cat/stock28/`. `search.py` finds candidates and builds contact sheets, `make28.py` cuts the shots on his word starts, and `place28.mjs` + `trim28.mjs` place and trim them.

Related: [[feedback-aburub-style]], [[broll-factory]], [[money-docs-cartoon]].

**Pixabay key (2026-11-22):** stored in `C:\Users\Ayham\.config\broll-keys\pixabay.txt`. It works: the video API (`pixabay.com/api/videos/?key=…`) gives 1920x1080 "large" files. Read it from the file and never print it. He could not make a Pexels key.

**Added 2026-11-22 (afternoon):**
- **Never repeat a B-roll clip** anywhere in the video. Track the used source ids (Pixabay/Mixkit id, Wikimedia file) across all minutes.
- **Resolution is my choice per shot:** 4K or 1080p, whichever suits better. He does not demand 4K. Mixkit 720p only as a last resort.
- He hates slow scans and long waits for simple tasks: answer from what is already known, keep disk/file scans small and targeted.
