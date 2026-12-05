---
name: real-broll
description: Ayham's rules and workflow for REAL B-roll from the internet (stock videos, archive photos) placed on his Editnow Pro timeline. Use whenever he asks to find, add, fix or replace B-roll / «بي رول» / «برول» / stock footage for any minute of a video, in any chat, or asks what the B-roll rules are.
---

# Real B-roll for Ayham's videos — his rules (always follow all of them)

## The rules
1. **Real video first.** A photo only when no video of that thing exists (a real building, a real place, a real archive moment).
2. **A photo is never still.** Every photo gets a slow camera move: zoom in, zoom out, or a pan (left↔right, up↔down). Vary the moves.
3. **No women. At all.** Not in the clip, not in the background, not blurred, not hands, not statues of women (e.g. Lady Justice).
   Check every shot by eye (middle AND last frames, not only the preview). If unsure → swap the shot.
4. **Fast and many.** Shots of ~1–3 s, in blocks of 2–5 shots, **his face between the blocks**. About 55–70 % B-roll per minute.
5. **Every shot starts exactly on one of his words** and shows **literally what he says** at that moment.
6. **Never repeat a clip** anywhere in the video. The list of used clips is `C:\Users\Ayham\Documents\video-edit\projects\cat\used_broll.json`
   (`source:id`). Search hides used ones; the cutter adds new ones. One video = one used-list (make a new file for a new video).
7. **Resolution: your choice per shot** — 4K or 1080p, whichever looks better. Mixkit 720p only when nothing better fits.
   (His Editnow export is 4K from his 4K camera footage; smaller B-roll is upscaled.)
8. **No sound** on B-roll. No music, no sound effects (he does not want them).
9. **Clean pictures:** no burned-in text or watermarks, no vertical clips, no AI-made clips, and no readable company logo in a
   crash/scandal moment. (Why: text and watermarks look cheap and fight his story; vertical clips leave black bars or get
   cropped badly; a brand logo next to "accident / scandal" can bring a trademark or defamation complaint on YouTube.)
10. **Each shot appears ONCE on the timeline.** Never run a placer twice without checking. If something is placed twice, remove the extra copies.

## Never
- Never hand-edit the studio's `project.json` / `plan.json` (read only). Timeline changes go through the studio's tools.
- Never print his API key. Pixabay key: `C:\Users\Ayham\.config\broll-keys\pixabay.txt` (read from the file only).
- Never log in for him. Never press "Full Quality" in the studio / start a full 4K encode (burns his PC for an hour).
- One heavy job at a time. Do not touch his colour, his voice, or other minutes.

## Sources (free)
| Source | Use |
|---|---|
| **Pixabay videos** (his key) | first choice; API `https://pixabay.com/api/videos/?key=KEY&q=…&per_page=12&safesearch=true`, pick the best rendition (often 4K) |
| **Mixkit** | `mixkit.co/free-stock-video/<words>/`, 720p only (1080p link is 403) |
| **Wikimedia Commons** | real places/people/archives (photos); slow, rate-limits (429) — one by one with pauses |
| **Internet Archive / NASA** | real history footage, space |
| ✗ Coverr (search ignores the query), ✗ Pexels (no key) | do not use |

## The workflow and tools
Full step-by-step guide (also used by Codex): `C:\Users\Ayham\Documents\video-edit\projects\cat\stock28\BROLL-WORKFLOW.md`.
Tools in that folder (copy the folder per minute, e.g. `stock30`):
1. `rebuild_words.py` — his word times on the CURRENT timeline (run after he edits the timeline) → `words_v2.json`.
2. Plan the shots (blocks, face gaps, 2–4 search phrases per shot, `v` video / `p` photo).
3. `search.py` (edit `SHOTS`) → candidates + contact sheets `sheets/*.jpg`; already-used clips are hidden.
4. Pick by eye (no women, no text, matches his words, good quality).
5. `make28.py` (edit `SHOTS`) → cuts on his word starts, removes audio, keeps 4K, moves photos; records used clips.
6. Check middle + last frames of every clip again.
7. `place28.mjs` then `trim28.mjs` → on the timeline (skips shots already placed), then
   `node C:\Users\Ayham\Documents\video-edit\projects\cat\moneydocs\move_down.mjs "^stockNN_"` → all clips on the bottom layer.
8. Look at 2–3 frames in the studio, then tell him short and simple: minute, number of shots, B-roll %, what plays on which words, limits.

Related memory: `cat-broll-rules.md` (all B-roll rules, merged), `feedback-aburub-style.md` (pace reference: Omar Abu Rub ~52 % B-roll, hook ~62 %).

## Always (Ayham, 2026-11-23)
- **Timing = CapCut words, for everything:** every clip cut, photo, label, keyword word (word by word), card and mark starts exactly on a CapCut word start. Never shift by a constant; check placed items with `get`.
- **Real content only:** any paper, headline, label, number or chart shows real information from a real source (verbatim, with a source line). Never use placeholder lines or invented data. See memory `cat-broll-rules`.
