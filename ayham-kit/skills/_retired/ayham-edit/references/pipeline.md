# Pipeline details (read once per session)

## Setup (once per machine; free; ask before each download, say the size)
| Need | Check | Install |
|---|---|---|
| Editnow Pro + montage skill | `bash ~/.claude/skills/edit-studio/scripts/setup.sh` → «✅» | edit-studio SKILL steps 0b–4 |
| Remotion engine (Editnow Pro scenes) | `<bs>/remotion-shared/node_modules/remotion` | `bash ~/.claude/skills/video-edit/scripts/04b_remotion.sh <any work dir> engine` (~400 MB) |
| Playwright + Chromium (khaam renderer) | `~/.cache/khaam-motion/toolkit/node_modules/playwright` | `cd ~/.cache/khaam-motion/toolkit && npm init -y && npm i playwright@1.56.1 && npx playwright install chromium` |
| Whisper (verification / no CapCut) | montage `python3 -c "import faster_whisper"` | comes with the montage skill setup; model `large-v3-turbo` (~1.6 GB first use) |
| mattpaige studio | `<mp>/.venv`, `scripts/setup.py --check` | its SETUP.md |
Windows gotchas: Git Bash for everything; `python3` = montage python (the Windows `python3` alias is the Store stub);
`PYTHONUTF8=1` for the mattpaige studio's Python (Arabic crashes cp1252); Playwright's bundled Chromium has no H.264,
so check playback with `channel:'chrome'`; inline Python that names plan.json/project.json is blocked by Editnow Pro's hook:
write those only through scripts in the work folder or the studio's tools.

## Numbers that worked (C0402: Sony 4K 25p SDR, centred face, 16:9 YouTube)
- Speech threshold: noise floor p10 + 10 dB (≈ −48 dB). Merge regions < 0.15 s apart, drop blips < 0.08 s.
- Cut pads: lead 0.10 s, tail 0.16 s; rests inside a thought kept up to 0.55 s; longer → tightened to ≈0.26 s.
- Joins: all edges between −46 and −59 dB. Audio fades 8 ms at every join.
- 4:06 raw → 2:22 (19 cuts). Whisper on the cut: every thought once, in order.
- Loudness: voice −19 LUFS → +5 dB → limiter 0.84 (−1.5 dBFS) → −14.1 LUFS, −1.2 dBTP. SFX gains 0.16–0.30 linear.
- Punch-ins (composite reference render): every 2nd cut 1.12× (crop 1714×964 at x110 y30), emphasis 1.24×.
  Split speaker crop 880×990 at x532 y30 → right half. In Editnow Pro the montage zoom/stage handles this.
- Captions: groups ≤ 4 words / 26 chars, break at the largest pause, never right after a binding word (على، من، اللي…);
  end punctuation closes a group. White spoken / dim upcoming, dark pill backing, y≈985.
- Scenes: 16 in 142 s (one every ~9 s): FULL 25 % · SIDE 43 % · NONE 32 % of the time in Editnow Pro terms.
- Overlay render ~20 fps (5 workers, 1080p); composite ~3.3× realtime on a Ryzen 5 2600X.

## CapCut transcript
`capcut_words.py` reads `%LOCALAPPDATA%\CapCut\User Data\Projects\com.lveditor.draft\<name>\draft_content.json`
(text tracks → materials.texts[].words start/end ms + segment start µs). It needs the raw video as ONE unchanged clip at 0.
Ask him to run CapCut auto-captions on the **whole raw video before cutting**. Its text has mistakes: fix them in
captions.js CORR, with Whisper as referee (examples: السدي→الثدي، حسّوا→حذّروا، قالوا له→قالولها).

## Records (mattpaige studio)
- Notes: STATUS.md (exact rebuild commands), brief.md, STORYBOARD.md (table from board.json), review-notes.md.
- Ledgers: asset-ledger.csv (fonts OFL, CC0 sounds, footage) and sound-cues.csv (mix_sfx.py).
- `studio-entry.json`: artifacts = reference render (current) + storyboard board (frames from make_board.py) + spoken cut (assembly).
  Register it: `PYTHONUTF8=1 .venv/Scripts/python.exe scripts/register.py project projects/<slug>/studio-entry.json [--replace]`
  (`--replace` only over the empty intake record or after reading its decisions).
- Optional Chrome review: `PYTHONUTF8=1 .venv/Scripts/python.exe style-library/start.py` → `http://127.0.0.1:4870/#project=<slug>`.
- khaam tracking: motion/TASTE.md (style memory), PROGRESS.md (overwrite), LOG.md (append).

## Layout vocabulary (from the reference reel)
| khaam layout | looks like | Editnow Pro format |
|---|---|---|
| `full` | animation fills the frame, his voice continues | `NONE` |
| `split` | animation left 0–960 (1080), his face window right | `SIDE` (faceSide right) |
| `card` | 720×500 rounded card at (64,96) over the bunk-bed side, face untouched | `FULL` |
| `tag` | small overlay (name tag) | `FULL` |
Mix them; leave speaker-only beats (greetings, emotional lines) with a punch-in instead.
