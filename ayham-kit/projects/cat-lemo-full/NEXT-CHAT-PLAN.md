# Next chat: finish the cat video in one plan (agreed with Ayham, 2026-11-23)

Paste this into a NEW chat:

> Read `Documents/video-edit/projects/cat/lemo-full/NEXT-CHAT-PLAN.md` and do it, step by step, without waiting for my approval.

## Steps
1. **p5 is finished** (done in another chat, 2026-11-23). Just sync the kit to GitHub at the end with the rest.
2. **Merge the memory notes into ONE rules note** (`cat-broll-rules.md`) that keeps EVERY rule. Only remove repetition, never a rule.
   - Merge: feedback-surprise-me, feedback-no-approval-stops, feedback-style-variety, feedback-gavana-favourites, live-broll-method, feedback-names-years, feedback-broll-rules, feedback-no-stamps, feedback-timing-real-docs, feedback-capcut-text-and-fresh-broll.
   - Keep the old notes in the kit's `memory/archive/` for reference, and point MEMORY.md to the new one.
3. **Add `--sections` to `style-library/find-style.py`.** It prints only chosen sections of a Lemo STYLE.md.
   - Building a style needs §1 Essence, §2 Materials & rendering, §3 Colour, §5 Motion, §6 Camera, §8 Native moves, §9 Pitfalls.
   - Skip §4 Type/subtitles (no captions), §7 Sound (no SFX/music), §10 Engine (we use our own canvas engine) and §11 Variation.
   - Default to those 7 sections.
4. **Plan p6–p9 in this chat (no building here).**
   - Research all facts first, into `<part>/FACTS.md` (real sources, verbatim quotes, real data).
   - Pick styles for all four parts at once, none repeated in the video.
   - Choose fresh real-B-roll treatments: see memory `feedback-capcut-text-and-fresh-broll`.
   - Write one plan file, `PLAN-p6-p9.md`. Every shot gets its CapCut cue words (text corrected), its style or treatment, and its sources.
   - Remove the old rejected p6 items as listed in memory `lemo-full-cat`.
5. **Build each part with a helper agent** (one per part, its own small context).
   - Give the agent only its section of the plan and the tool names: engine, cuelint, mkdraws, drawmin, cutlive, render_part.
   - It builds, lints (`tools/cuelint.py`), checks one small stills sheet, renders, places, and replies with a short result (ids placed, anything open).
   - Run them one after another, since the studio is one timeline.
6. **At the end,** update memory and `used-styles.json`, then sync the kit (`ayham-kit/sync-from-pc.sh`, commit, push) and give one short report for the whole video.

## Rules that never bend
They're all in the merged rules note. Timing comes from CapCut word starts. On-screen text uses the corrected word. Documents show real content. There are no women, no repeated stock, no tilted English stamps, and no captions, SFX or music. Names and years appear beside him. No style is reused in the video.

## Token habits
See memory `feedback-token-efficiency`:
- research first;
- lint before rendering;
- no big files printed into the chat;
- small check images;
- batched tool calls;
- the main chat stays small.
