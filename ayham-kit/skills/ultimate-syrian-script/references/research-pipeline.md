# Research pipeline: 10 videos → transcripts → digest → verified facts

Goal: know the topic better than any single video by combining the most-watched coverage in any language, then keep only facts you can stand behind.

## 1. Find the videos (any language)
- Run `yt_search.py search` with 6-10 queries:
  - English: the topic, "explained", the main person's name, the controversy, the latest event;
  - the local language of wherever the story happens;
  - big YouTube languages: Hindi, Spanish, Portuguese, French, German, Turkish.
  Use `--n 25` and sort by views.
- Pick about **10** for **different angles**, not ten copies of the same angle:
  1. the official or primary source (the company, lab or person's own channel);
  2. 2-3 human stories (the people it happened to);
  3. 2 strong explainers (big creators);
  4. 1 critic or risk video;
  5. 1 history or "who did it first" video;
  6. 1 rival or alternative angle;
  7. 1 founder or insider interview.
- Prefer videos under ~40 min. For long ones, use the chapters and `grep` the transcript instead of reading it all.
- Skip Shorts, reaction videos and reuploads. Use `verify -- ID…` to get the real date, views and spoken language.
- If the user pasted a transcript, it counts as one of the sources. Read it fully.

## 2. Transcribe
`$PY get_transcripts.py <folder>/transcripts -- ID1 ID2 …`. Each file starts with title, URL, channel, date, views, duration and transcript type, and the text is in 30-second timestamped paragraphs. Auto-captions mishear names and numbers, so treat every number as a lead until verified.

## 3. Digest: `videos.md` (the user wants to see what each video has)
For each video:
```
### N. <title>: <channel> (<views> views, <date>, <language>, <min> min)
<URL>
- Angle: …
- Best moments to learn from: [mm:ss] … (a scene, a quote, a demo, a visual)
- Facts it gives (to verify): …
- What it misses or overhypes: …
```
Then add a short "What nobody covered well" list. Those gaps are where the lens comes from.

## 4. Fact table: `sources.md`
| # | Claim used in the script | Heard in (video + time) | Verified by (source, date) | Status |
|---|---|---|---|---|
- **Status values:**
  - **verified**: a primary source (company post, peer-reviewed paper, registry, regulator) or two credible outlets;
  - **hedge on air**: one credible source, or sources disagree; say "حسب…";
  - **dropped**: can't verify.
- **Freshness:** search the news from the last 30 days for the latest status. Videos age, and a 2023 explainer's "soon" may have happened or failed by now.
- **Company videos are promotional.** Use them for what was shown on camera, not for performance claims.
- **Quotes:** only documented words. Translate the meaning into Syrian and say who said it and where.

## 5. Arabic check (always)
Run 3-5 Arabic queries and `verify` the Arabic-looking hits. List them for the user, with links, views and dates. Note their angle, so the script takes a different one.

## 6. What never to do
- Don't translate or closely paraphrase any video's narration, jokes, analogies or structure. If a creator's analogy is famous (for example "lip-reading, not mind-reading"), build your own.
- Don't present a single video's number as fact without checking it.
- Don't let the research swamp the story. Pick the facts that serve the beat map, and leave the rest in the notes.
