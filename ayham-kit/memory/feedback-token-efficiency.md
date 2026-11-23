---
name: feedback-token-efficiency
description: "He asked (2026-11-23, after the very costly cat p5 chat) for the same quality with far fewer tokens: research first, check before render, no big files in chat, small check images, batch calls, short chats"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ecbee1ef-afb7-4a11-b11d-31eb709063a2
  modified: 2026-11-23T19:22:13.710Z
---

On 2026-11-23 he stopped the cat p5 fix chat: «you are taking forever and you spent a lot of tokens». He asked what caused it and how to get the same result for less, without losing quality.

**Why it cost so much (p5):**
- **Rework.** The part was built twice and then re-rendered a third time: placeholder papers, off-word cues, and the half-frame rounding found late.
- **One very long chat.** About 250 tool calls, each re-reading a huge context.
- **Code through the chat twice.** Draw code was printed with `cat`, then pasted again into the studio's draw tool.
- **Images.** About 60 big check images.
- **Failures resent.** Broken heredoc commands, fetch agents on bot-blocked pages, unfiltered long outputs.

**How to apply (every part, every video):**
1. **Research first.** Write `<part>/FACTS.md` before designing. Use APIs that don't block bots: NCBI E-utilities for PubMed/PMC, USDA FDC with DEMO_KEY, Wikimedia thumbs. Don't spawn fetch agents for PMC/PubMed pages.
2. **Check before rendering.** Run `tools/cuelint.py`, use the studio's word-frame rounding, and do one stills pass. Render once, place once. See [[feedback-timing-real-docs]].
3. **Never print big files into the chat.** Scripts write files and print one line. To try first: send studio draws from a file (`edit_graphic`/`redraw`) instead of pasting code. Otherwise paste the `live_min` version once, without printing it first.
4. **Small check images.** One sheet of about 8 frames at 320–480 px per check, and only of what changed.
5. **Batch tool calls.** Run independent `add_media`/draws in one message, chain shell steps, and write big patches with the Write tool (no fragile heredocs with mixed quotes).
6. **Read only what's needed.** The parts of a style recipe that matter, filtered summaries (python on the saved `project_summary` file), and narrow time ranges in `overview`.
7. **Keep chats short.** One part per chat. Once a part is placed, fixes go in a NEW chat with a short handoff, not in the long one.

Related: [[lemo-full-cat]], [[feedback-timing-real-docs]], [[feedback-light-render]].
