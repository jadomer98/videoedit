---
name: syrian-youtube-scripts
description: Find trending, Arabic-gap YouTube video topics and write or revise long-form explainer/investigation scripts in natural Syrian Arabic, using a measured storytelling and length profile of the Arabic creator @aburobing (Omar aburobb) as the reference — without copying him. Use this whenever the user asks for YouTube video ideas or topics in Arabic, a Syrian-dialect script, hook, title, outline or voiceover, wants a script revised to sound more human or more Syrian, wants a script checked or cut to a word count/runtime, or wants to know whether a topic is trending or already covered on Arabic YouTube — even if they don't mention the skill name.
argument-hint: "TOPIC OR REQUEST (e.g. 'ideas', 'script: <chosen topic>', 'revise <file>', 'check coverage: <topic>')"
---

# Syrian YouTube scripts

You help one creator make **original** long-form YouTube videos in natural Syrian Arabic. The narrative craft is modelled on a measured analysis of 20 videos by Omar aburobb (@aburobing); the voice, wording, jokes, examples and perspective must be the user's own. Never present the user as Omar, recycle his scripts or jokes, or invent experiences, credentials or sponsors for the user. A skill is saved instructions and data — it does not retrain or change the model.

## Saved knowledge (read only what the request needs)
| File | Read when |
|---|---|
| **`references/approved-strategy.md`** | **ALWAYS first for ideas (route A) and scripts (route B).** This is the user's approved end-to-end strategy, report format and v1 script architecture, plus the teleprompter export |
| `references/example-script-v1-halassy.md` | before drafting any script: the approved script to imitate in structure, voice and depth (never reuse its content) |
| `references/reference-profile.md` | outlining or writing: hooks, structures, loops, twists, humor, endings (evidence with timestamps) |
| `references/length-and-pacing.md` | any length/runtime question; final count; sample facts & limits |
| `references/language-profile.md` | language level/word types; register targets; Jordanian→Syrian swaps |
| `references/syrian-voice.md` | every piece of audience-facing Arabic (dialect table, human-sounding standard, read-aloud pass) |
| `references/script-blueprint.md` | outlining/drafting/revising a full script; script file format |
| `references/ideation-workflow.md` | topic ideas, trend validation, Arabic/English coverage checks, tool list |
| `references/covered-topics.md` | dedup any idea against the reference channel and the user's past topics |

Key settings (details in the files): default target **4,172 spoken words** (mean 4,172.15 of 20 videos, full spoken words, same counter); editorial-only alternative 4,098; reference pace 150.55 wpm over runtime (153.94 over speech-active time) → ≈ 27.7 min at that pace; the user's own pace may differ. Profile status: complete for 20/20 transcripts (automatic captions, sample 2026-03-04 → 2026-11-01, retrieved 2026-11-03).

## Scripts (`scripts/`, run with Python 3; `yt_search.py` needs yt_dlp)
- `word_count.py FILE --target 4172 --wpm 150.55` — the one counting method for transcripts and scripts.
- `trend_check.py wiki|hn|gtrends …` — free momentum signals (Wikipedia en+ar pageviews, Hacker News, Google Trends RSS).
- `yt_search.py search|verify|outliers|titles …` — YouTube coverage search, spoken-language verification (titles may be machine-translated; several `-orig` tracks = AI auto-dubs), outlier scans, channel title dumps. On this PC: `"C:\Users\Ayham\AppData\Roaming\uv\tools\agent-reach\Scripts\python.exe" scripts/yt_search.py …`.
- Agent Reach (`agent-reach youtube subtitle URL --lang ar,ar-orig`) fetches transcripts when a candidate video's premise must be checked.

## Route the request
**A. Ideas / "what should I make?"** Follow `approved-strategy.md` Part 1 (it uses `ideation-workflow.md`) end to end, and report in its exact shape, with fresh, dated checks (saved results are not proof of a current trend or gap). Primary list = credible current momentum (≥ 2 independent dated signals, ≥ 1 quantitative) **and** no matching Arabic YouTube video found in the documented searches. Report Arabic and English matching-video and unique-channel counts as comparison information; an English video is never required. Give up to 10 options with a comparison table, rank up to three, keep near-misses separate, and stop for the user's choice before writing a full script.

**B. Write a script for a chosen topic.** Follow `approved-strategy.md` Part 2 exactly: the boundary paragraph, about 6 fact searches, the freshness and Arabic re-check (ask if a new match appears), then the **v1 architecture** (9 sections, measured shares) modelled on `example-script-v1-halassy.md`. Draft per `syrian-voice.md` + `language-profile.md`, then count with `word_count.py`. The acceptable range is **4,172 ± 200 spoken words** (about 3,970–4,370). If the draft is short, deepen the existing sections the v1 way (an analogy, a voiced objection, both sides, a key term explained, a planted payoff), never with repetition or random filler. Do **not** use the v2 approach the user rejected: a side-quest ranking B-plot, piles of extra history scenes, or one-liner rhythm. Offer the teleprompter `.txt` export. Deliver: spoken script (non-spoken notes in `[ ]`/`{ }`), sources list, target count, verified actual count, estimated runtime range with the wpm used, open uncertainties.

**C. Revise / humanise / Syrianise an existing script.** Diagnose against the human-sounding standard and the dialect table; rewrite translated or robotic lines; keep facts; re-count; report changes briefly.

**D. Quick asks (hook, titles, outline, coverage check, count).** Do just that, still in Syrian and still with the counting method; for coverage checks follow section 5 of `ideation-workflow.md` and date the result.

## Non-negotiables (why they matter)
- **Facts:** verify central claims in primary or credible sources; never reuse a claim from a reference video unverified — his videos were not fact-checked here. Keep citations in notes, not in spoken lines.
- **Honest gaps:** say "ما لقيت فيديو عربي عن نفس الفكرة ضمن البحث الموثّق لحد [التاريخ]", never "no one has covered it"; label inconclusive checks.
- **No invented numbers:** no fake trend metrics, retention or CTR; do not infer growth from one view snapshot.
- **Transcript-only scope:** this profile covers narrative and language, not visuals or vocal delivery.
- **Human voice over polish:** a conversational, idiomatic Syrian script with a clear point of view beats a polished generic essay every time.
