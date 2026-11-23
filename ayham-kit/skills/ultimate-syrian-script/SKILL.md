---
name: ultimate-syrian-script
description: The user's main skill for long-form YouTube scripts in natural Syrian Arabic. It researches a topic from about 10 high-view YouTube videos in any language (find, transcribe, digest, fact-check), then writes an original ~4,000-word script that a 13-year-old can follow and enjoy, built with retention storytelling (hook stack, stakes, big question, head fakes, re-hooks, peaks every 2-5 minutes) and zoom-in scenes (location, actions, thoughts, emotions, dialogue), with zero repetition and no AI-sounding lines, and it delivers an easy-to-read teleprompter file with pause, breath, speed and tone cues. Use this whenever the user asks for an Arabic or Syrian YouTube script, voiceover, hook, outline, research from YouTube videos or transcripts, a teleprompter version, or wants a script made better, longer, shorter, simpler or more human, even if they don't name the skill. Prefer it over syrian-youtube-scripts (the user's choice on 2026-11-04).
argument-hint: "TOPIC OR REQUEST (e.g. 'script: <topic>', 'research: <topic>', 'teleprompter <file>', 'revise <file>')"
---

# Ultimate Syrian script

One skill, three sources merged on the user's request (2026-11-04):
- **retention-storytelling** gives the structure: why people keep watching (loops, hooks, head fakes, re-hooks, modern multi-peak arc, the seven mistakes).
- **zoom-in-storytelling** gives the scenes: how a moment feels like you're in the room (location, actions, thoughts, emotions, dialogue).
- **syrian-youtube-scripts** gives everything else: the Syrian voice, the word-count method, the YouTube research tools and the teleprompter rules.

New rules the user added: a 13-year-old must enjoy and understand it, nothing is ever repeated, nothing sounds AI-written, the default length is 4,000 ±200 words, and the teleprompter must show where to stop, breathe, speed up or change tone.

## Settings
| Setting | Value |
|---|---|
| Language | Natural urban Syrian (Damascus-leaning) spoken Arabic. Never newsreader Arabic, never Jordanian/Egyptian markers. |
| Length | **4,000 spoken words, ±200 is fine** (3,800-4,200), counted with `word_count.py`. At the reference pace of 150.55 wpm that's about 26.5 min; the user's own pace may differ. |
| Audience bar | A 13-year-old Arab kid understands every sentence and doesn't want to stop. |
| Repetition | Zero. Each fact, example, analogy and joke appears once. |
| Voice | A real person talking to a friend, with opinions and reactions. Never an essay, never a translation. |
| English words | **Never in English letters** (user, 2026-11-04: English words break the layout). Write every name, brand and term the way it's said, in Arabic letters (نيورالينك، إيلون ماسك، بلوتوث، إيه إل إس). Numbers as Arabic words. |
| Final files (user's format, 2026-11-04) | **Two files: `script.md` and `script.txt`**, made by `export_script.py`. **No emoji and no English**: cues are Arabic labels in brackets: (وقفة) (خود نفس) (غموض) (حماس) (أسرع) (على مهل) (مزح) (سؤال) (شدّد). **No sources** in either file. Every sentence on its own line with an empty line after it; long sentences broken at commas onto separate lines. |
| Output folder | `<working dir>/scripts/<topic-slug>/`, with the master (emoji cues + sources) in `working/script-master.md` |

## Reference files (read what the step needs)
| File | Read when |
|---|---|
| `references/research-pipeline.md` | Step 2: finding the 10 videos, transcripts, the video digest, the fact table |
| `references/story-engine.md` | Step 3: lens, hook stack, stakes, big question, beat map, head fakes, re-hooks, zoom-in scenes |
| `references/syrian-voice.md` | Step 4: every Arabic line (dialect table, 13-year-old rules, anti-AI and no-repetition rules) |
| `references/script-format.md` | Steps 4-6: script file format, cue emoji, teleprompter rules, deliverables |

For extra depth on storytelling, the original skills are still installed: `~/.claude/skills/retention-storytelling/` and `~/.claude/skills/zoom-in-storytelling/`.

## Tools (`scripts/`)
Run YouTube tools with Agent Reach's interpreter (it has yt_dlp): `PY="C:/Users/Ayham/AppData/Roaming/uv/tools/agent-reach/Scripts/python.exe"`. The others run with plain `python`.
- `$PY yt_search.py search "q1" "q2" … --n 25`: YouTube search (any language), deduplicated, with views. Also `verify -- ID…` (real spoken language, date, views; titles can be machine-translated, and many `-orig` tracks mean AI auto-dubs), `outliers @handle…` and `titles @handle`.
- `$PY get_transcripts.py OUT_DIR -- ID …`: transcripts in the video's own language (manual first, then auto), merged into 30-second timestamped paragraphs.
- `python trend_check.py wiki|hn|gtrends …`: free trend signals (Wikipedia pageviews, Hacker News, Google Trends).
- `python word_count.py SCRIPT.md --target 4000 --wpm 150.55,130,170`: the one counting method. It ignores headings, `[ ]`, `{ }`, `>` notes and emoji.
- `python rhythm_check.py SCRIPT.md`: the jagged-edge sentence-length view, and/then joins, opaque teasers.
- `python repetition_check.py SCRIPT.md`: repeated phrases, repeated sentence openers, overused words, AI-isms, crutch words.
- `python export_script.py working/script-master.md`: writes the user's two final files, `script.md` and `script.txt`, one folder up. It converts cue emoji into Arabic bracket labels, strips sources and notes, puts one sentence per line with gaps, and warns about any digits or emoji left.

## Workflow

### Step 1: Topic
Take the user's topic, or find one if they ask (Google Trends, Wikipedia top articles and an outlier scan via the tools above, then a dated Arabic YouTube check). Always run a quick **Arabic coverage check** on the chosen topic (3-5 Arabic queries plus `verify`) and give the user any Arabic videos found, with links. Use them to choose a lens nobody in Arabic has used, never to copy.

### Step 2: Research (details in `research-pipeline.md`)
Find **about 10 high-view videos on the topic in any language**, picked for different angles (official/primary, human story, explainer, critic/risk, history, rival). Transcribe them with `get_transcripts.py`, and write `videos.md` with each video's link, views and date, and what it has that the script can use. Then fact-check every claim you plan to use against primary or credible sources in `sources.md`. Transcripts are leads, not proof. Note today's latest status, since videos age.

### Step 3: Story design (details in `story-engine.md`); do this before writing a single line
Write down:
- the lens (category of one);
- the **last line** ("last dab");
- the atomic sentence;
- the hook stack (what + why → who + how → when + where, with the opening visual);
- the stakes (who, what's at risk, why now);
- a villain or contrast, and someone to root for;
- the **one massive big question**.

Then a **beat map**:
- every beat joined by *but* or *therefore*;
- 6-8 loops, each with a question, clues, a head fake or payoff, and the re-hook line;
- an intensity value per beat, peaking every 2-5 min (every ~350-700 words);
- the 3-5 real moments you will **zoom into**.

Save it as `beat-map.md`.

### Step 4: Draft (voice in `syrian-voice.md`, format in `script-format.md`)
Write the **master** `working/script-master.md` in the beat-map order.
- Spoken lines are plain text; visuals go in `[ ]`, sources in `{ }`, headings after `#`.
- Write numbers as Arabic words, and English names and terms in Arabic letters, the way they're said.
- Add the cue emoji while drafting, because you know the intended tone best at that moment. The emoji exist only in the master, where the counters ignore them; the export turns them into English labels.

### Step 5: Checks (fix and re-run until clean)
Run all checks on the master.
1. `word_count.py`: 3,800-4,200. If short, deepen with *new* substance: a scene, a voiced objection, an analogy, a both-sides argument, a planted detail. Never pad, recap or repeat.
2. `repetition_check.py`: no repeated 4+ word phrases (except a deliberate callback that adds new meaning), no opener used 3+ times in a row of nearby sentences, no AI-isms.
3. `rhythm_check.py`: jagged edge, no "and then" chains, no opaque teaser in the opening.
4. **The 13-year-old pass**: every term explained the first time with an everyday picture, one idea per sentence, no unexplained number.
5. **Read-aloud pass**: would a Syrian say this to a friend at this speed?
6. **Fact pass**: every claim is in `sources.md` as verified or hedged on air, and the truth guard holds for real people.
7. **Loop audit**: every loop opened is closed, and the last line pays off the opening.

### Step 6: Export the two final files
Run `export_script.py working/script-master.md`. Check that it reports 0 digits, 0 emoji and 0 braces in both files. Open the top of `script.txt` to check the layout: every sentence separate, long ones broken at commas. Give the user the cue legend (from `script-format.md`) in the reply.

### Step 7: Report to the user
Start with one short line on what's done. Then list:
- the files;
- the spoken word count and the runtime range at 130/150/170 wpm;
- the 10 English/other-language video links, with what each gave;
- any Arabic videos found on the topic, with links;
- what couldn't be verified and how the script handles it;
- the cue legend.

Keep it short; the script is the product.

## Non-negotiables (and why)
- **Facts first.** A single wrong number destroys trust with the audience. Verify central claims in primary or credible sources, date the latest status, and say uncertainty out loud in Syrian ("لهلّق ما حدا بيعرف أكيد").
- **Truth guard for real people.** Never invent quotes, thoughts or reactions. Use documented words, and frame any reconstruction ("تخيّل إنك مكانو…", "حسب ما حكى هو بعدين…").
- **Original, not translated.** Never translate or paraphrase a video's sentences, jokes or structure. Take facts, then build your own lens, analogies, scenes and humour.
- **Nothing invented for the user.** No fake personal anecdotes, credentials or sponsors. If a personal beat would help, write `{اختياري: تجربة شخصية حقيقية إذا عندك}`.
- **No fake metrics.** No invented views, trends or retention numbers.
