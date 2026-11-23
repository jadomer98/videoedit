# Master format, delivery cues, the user's two final files, deliverables

## 1. The master: `working/script-master.md`
The working file you write and check. The user doesn't read it.
```
# 1. الافتتاحية                         ← heading: section break (not spoken, not counted)
[لقطة: روبوت Neuralink عم يغرز الخيوط]   ← visual / direction (not counted)
🤫 هاد روبوت… وشغلتو الوحيدة إنّو…       ← spoken line, starting with a tone cue (cue not counted)
⏸                                       ← a cue alone on its line = a stop here
{مصدر: Neuralink, 2026-09-18}           ← source note (not counted; never reaches the user's files)
{اختياري: تحيّة القناة بكلامك}           ← placeholder for the user (shown in script.md only)
> ملاحظة: تأكد من الرقم                  ← note line (not counted)
```
- Write spoken text in **paragraphs of 1-4 sentences**. The export splits sentences for you.
- **Numbers as spoken Syrian words:** 2024 → ألفين وأربعة وعشرين, 1,500 → ألف وخمسمية. No digits in spoken text, except inside an English name (P1, Formula 1).
- **No English letters anywhere** (the user's rule, 2026-11-04: they break the layout). Write English words the way they're said, in Arabic letters:
  - نيورالينك، إيلون ماسك، بلوتوث، واتساب، آيفون، يو إس بي سي، إيه إل إس، هالو وورلد، ماريو كارت;
  - prefixes attach normally: بنيورالينك، وبراد، الإيه إل إس;
  - everyday Arabized loanwords stay Arabic: فيديو، كمبيوتر، موبايل، ماوس، روبوت، ماتش، تلفزيون;
  - place names with Arabic forms stay Arabic: أمريكا، أريزونا، الصين، أبوظبي.
- **No quotation marks** in spoken lines; introduce quotes with قال/قالت + a colon.

## 2. Delivery cues
In the master, use emoji, because they're short and the counters ignore them. In the user's files they become **Arabic labels in brackets**, because the user wants no emoji and no English.
| In master | In the user's files | Meaning | Use it for |
|---|---|---|---|
| ⏸ | (وقفة) | stop for 1-2 seconds; let it land | after a reveal or head fake, before a re-hook |
| 🫁 | (خود نفس) | take a breath here | before a long passage or a new block |
| 🤫 | (غموض) | lower, slower voice | big questions, setups, "something's wrong" |
| 🔥 | (حماس) | louder, smile | wins, wow facts, peaks |
| ⚡ | (أسرع) | speed up | lists, building tension |
| 🐢 | (على مهل) | slow and heavy | sad or serious moments, illness, deaths |
| 😏 | (مزح) | light, joking tone | jokes, irony |
| ❓ | (سؤال) | ask the camera, rising tone, small pause after | direct questions to the viewer |
| ❗ | (شدّد) | punch this line | key lines, atomic sentences |

Rules:
- Tone cues go at the start of a paragraph and apply to it; the export prints the label on its own line above the sentence.
- ⏸ and 🫁 go alone on their own line.
- About one cue every 2-4 sentences.

## 3. The user's two final files (`export_script.py working/script-master.md`)
Written one folder above `working/`:
- **`script.md`**:
  - section headings (`##`) and visual notes in italics;
  - cue labels in bold, on their own line;
  - the `{اختياري…}` placeholders as italic notes;
  - **no sources**;
  - two trailing spaces keep the lines of one sentence together when rendered.
- **`script.txt`**: ready to copy and paste. Spoken words plus cue labels only: no headings, visuals or notes. Sections are separated by empty lines.
- **Layout in both:**
  - every sentence starts on a new line and is followed by an **empty line**;
  - a sentence longer than 8 words is broken at commas, colons and "…" onto separate lines, **without** empty lines between the parts.

  So the user always sees where a sentence ends. Example:
  ```
  (حماس)
  اليوم رح نفوت لجوّا الراس.

  رح نتعرّف على أول إنسان زرع هالشريحة،
  ونشوف شو خرب معو بعد أسابيع،
  وشو الشي اللي ما بتحب الشركة تحكي عنو.
  ```
- The export must report **0 digits, 0 emoji, 0 braces** in both files, and there must be no Latin letters.

## 4. Deliverables (folder `scripts/<topic-slug>/`)
- `script.md` and `script.txt`: the user's two files
- `working/script-master.md`: the master, with emoji cues and sources (for checks and future edits)
- `beat-map.md`: lens, last line, atomic sentence, hook stack, loops, intensity
- `videos.md`: the ~10 videos, with links, views and what each has
- `sources.md`: the claim-by-claim fact table (sources live here, never in script.md)
- `transcripts/`: raw transcripts
- **In the reply:**
  - the word count (target 4,000 ±200) and the runtime at 130/150/170 wpm;
  - the Arabic videos found, with links;
  - the open uncertainties;
  - the cue legend.
