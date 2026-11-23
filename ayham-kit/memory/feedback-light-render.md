---
name: feedback-light-render
description: "Always follow the \"RENDER guide\" rules for any video edit/render (weak PC): stills first, layers, one encode, one heavy job, 720p previews; never at the cost of quality"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ffcbcfc4-7c75-4e57-b978-7030df4e42a9
  modified: 2026-11-13T19:25:48.320Z
---

For every video edit or render, follow the light-machine rules. He gave them on 2026-11-13, from a RENDER guide by someone with a weak PC like his. The full text is in the editnow SKILL.md §"Light-machine render rules".

The rules:
- **Approve before rendering:** stills of every graphic, caption and title on a real frame before any video, and a 10 s full-quality sample for a new look.
- **Name the layer** of every change: sound / one graphic / whole picture.
- **His words:** never cut, reword or speed up a line without asking.
- **Graphics:** a transparent layer, composited in one encode. Never rebuild his footage.
- **Cache:** render each graphic once and reuse it.
- **Sound:** kept separate from picture.
- **One heavy job at a time.** Report the encoder `speed=` and the time left.
- **720p previews**, then full resolution once.
- **Resume** from the part that failed.
- **Optional HEVC posting copy.**
- **Notes:** batch them.

**Why:** his PC is weak. Separate notes caused repeated full renders.

**How to apply:**
- Use these rules everywhere: Editnow Pro jobs, khaam renders, analysis jobs (e.g. make a 1080p working copy before analysing a 4K file).
- Only where they don't lower quality. If a rule would cost quality, keep the quality and say so.
- Related: [[editnow-pro]], [[feedback-no-sfx]].

**Lesson, 2026-11-21 (cat video, 72 min of 4K):** he was rightly angry that a rough cut "needed 2 hours of rendering". CapCut and Premiere render nothing while editing.
- **Never render an intermediate file the app doesn't use.** cutz.mp4 and its yuv444 copy were only for the old Remotion preview. to_bstudio now skips them for the cut-only stage.
- **Before any render longer than ~10 min,** say what it is for and its ETA, and check whether it is avoidable.
- **His hardware:** Ryzen 5 2600X (6c/12t) + AMD Radeon RX 5600 XT.
  - `-hwaccel d3d11va` decode is about 1.4x faster on his 4K footage (3.1x vs 2.2x real time for a 1080p proxy).
  - The h264_amf encoder was NOT faster (frame copies).
