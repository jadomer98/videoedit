# The user's approved strategy: follow this exactly

On 2026-11-03 the user compared two Halassy scripts. **They chose v1 (`example-script-v1-halassy.md`) and rejected v2.** v2 was the outline-first rewrite with a "top-3 self-experimenters" ranking B-plot, many extra history scenes and very short punchy lines. Whenever they ask for new topics, and then for a script on the topic they pick, repeat the v1 process below step by step. Use the same report shape, the same handling of a chosen topic, and the same script architecture.

---

## Part 1: "find me new topics"

1. Run `ideation-workflow.md` section 3 end to end with fresh, dated checks. Use the free tools that worked:
   - Wikipedia pageviews in English and Arabic (last 7 days, previous 30 days, baseline);
   - Hacker News top stories;
   - Google Trends daily RSS for 10 countries (US/GB/DE + SA/AE/EG/JO/IQ/MA);
   - the Exploding Topics homepage;
   - a recent-outlier scan of about 24 English explainer channels;
   - YouTube searches in Arabic and English (`yt_search.py`) plus web searches restricted to youtube.com.
2. Verify the **spoken language** of every Arabic-looking match with `yt_search.py verify -- ID…`, because titles can be machine-translated and AI auto-dubs exist. Any verified Arabic video with the same story excludes the topic.
3. Aim for up to 10 topics, but **never loosen the rules to reach 10**. If only 5 qualify, say so in the first line and explain why.
4. Save `topic-options.md`. For each option include:
   - a full original Syrian hook;
   - dated evidence;
   - the closest Arabic videos;
   - English references;
   - primary sources;
   - story beats;
   - open uncertainties.

   Keep excluded ideas, near-misses and the search log in appendices.
5. **Report in this exact shape** (this is the reply the user approved):
   - **Opening line:** what's finished, how many topics qualify out of the target, and why, e.g. "most big stories were already covered by Arabic channels within days, and I didn't loosen the rules".
   - **"The analysis" block, only when a new reference analysis was run:** coverage (n/n transcripts), sample dates, channel ID, retrieval time, caption limits; length (average spoken words → target, median, range, editorial-only alternative); runtime and pace; storytelling patterns; language level plus a table of dialect swaps.
   - **"The skill" block, only if it changed:** path, how to invoke it, contents, checks.
   - **"How creators find ideas, and what I actually used":** what creators do (named and dated), what I used (all free), what wasn't used and why, and the pitfalls hit.
   - **"Your topic choices":** first a line saying "Arabic counts are from the documented searches as of {date}, so 0 means 'none found', not proof that none exists". Then a table with the columns `# | Topic (Syrian title) | Why it's timely | Arabic videos / channels | English videos / channels | Make it?`. The "Why it's timely" cell holds concrete numbers: Wikipedia peak and multiple, HN points, view counts, dates. The "Make it?" cell holds "Yes, first choice" / "Yes, publish before {date}" / "Maybe, as an evergreen story".
   - **"Top three:" line** (e.g. 1 → 2 → 3).
   - **"Excluded because Arabic YouTube already covers them:"** bullet list.
   - **"Files"** list.
   - **Closing question:** "Which topic do you want me to research and script? Pick 1–N, or ask for a fresh set if none of these fit."
6. Stop and wait for the choice. Don't write a script yet.

## Part 2: the user picks a topic

1. **One short boundary paragraph.** I mirror everything measurable about Omar's craft (structure, rhythm, density, CTA placement, fast outro, ~4,172 words). I won't copy his identity: no personal facts, no catchphrases, no Jordanian words, and the dialect stays Syrian.
2. **Fact research first** (about 6 web searches):
   - the core case or event and its primary paper or source;
   - the field's history and official approvals or milestones;
   - the latest status update for the current year;
   - the publication, ethics or controversy details;
   - historical parallels (people and scenes);
   - how the mechanism works.

   Note what could NOT be confirmed and keep it out, or hedge it on air.
3. **Re-check momentum and Arabic coverage:** run `trend_check.py wiki "<topic>"`, then `yt_search.py search` with 3 Arabic queries, then `verify` any candidate. If a new Arabic match appears, ask the user with AskUserQuestion: "Keep {topic} (Recommended)", giving the reason (e.g. the match is short or low-view and ours is deeper), or switch to #1 or #2 with their status. Record the result in `topic-options.md`.
4. **Write the script in the v1 architecture below**, into `research/<channel>/scripts_out/<topic>-script.md`. Spoken lines are plain; headings, [ ] and { } are not counted.
5. **Count** with `word_count.py --target 4172 --wpm 150.55,130,170`. If it's short, deepen the existing sections the v1 way (see "How v1 got its length"). Anywhere in **4,172 ± 200** is fine.
6. Write `<topic>-sources.md` (a claim-by-claim table with status) and report: the target, the verified count, the runtime range with the wpm used, and open uncertainties.
7. If the user wants to record, also produce `<topic>-script-teleprompter.txt` (see the last section).

## The v1 script architecture (measured on the approved script: 4,172 words)
| # | Section | Words | Share | What it does |
|---|---|---|---|---|
| 1 | Cold open | 150 | 3.6% | A concrete image scene ("إبرة صغيرة، ومحلول شفّاف…"), then the facts in 3 short paragraphs, then an explicit route: "أول شي… تاني شي… تالت شي… وبالآخر رح نجاوب على السؤال اللي قسم الناس نصّين: X ولا Y؟" |
| 2 | Greeting + why I started digging | 220 | 5% | Greeting; "my first assumption was that it's a fake-cure headline"; then the real paper and the big outlet; both sides from the first line; plant the loop ("خلّو هالتفصيل ببالكن، رح نرجعلو"); why it's back now (the trend, with numbers); the viewers' recurring comment as the driving question |
| 3 | Who the person is | 330 | 8% | Credentials; one ironic detail (the Zagreb strain); a "stop for a second" honest aside (measles is dangerous); the human and psychological stakes; name the field (Arabic term + English) and end with "خلّيني فرجيك قدّيش الفكرة بسيطة… ومجنونة" |
| 4 | Mechanism + history | 850 | 20% | Analogy chain (heavy guest → building alarms → broken alarm → burglar chaos wakes the neighbours); a quick quiz question; a voiced objection; the history as one scene (Coley); the milestones with years; explain what a key word ("مشروطة") means; close with a question that leads into the next section |
| 5 | CTA | 46 | 1% | One self-deprecating original joke ("بالكاد بعرف إزرع نعنع عالبلكون"), then "اشترك، وخلّينا نكمّل" |
| 6 | Inside the lab / what exactly happened | 880 | 21% | Step-by-step method; "why two?" answered with a football-substitution analogy; how it's made (the yogurt analogy) and measured; a voiced objection in the viewer's voice ("طيب يا رجّال…"); a question to the viewer ("لو كنت إنت الطبيب…"); result with an analogy (tree roots round the pipes); the confound planted ("خلّوها ببالكن"); honest source caveat; hook into the twist |
| 7 | The controversy | 540 | 13% | "If you were the scientist, what would you do?"; the rejection; the real reason (copycats); a cautionary real case (Rigvir); **both sides presented fairly**; history of self-experimenters (Forssmann, Marshall) told as scenes inside this section; "so why criticise her?" |
| 8 | The twist | 760 | 18% | "Who actually cured her?"; callback to the planted confound; her own caveat and proposal; the ethics problem; trial explained by an everyday analogy (anise tea); then the title question answered with 4 numbered reasons ("أول سبب… رابع سبب، وهو اللي ما حدا بيحب يحكي فيه"); the irony line; the reframe ("ما في حدا عم يخبّي العلاج…") |
| 9 | Verdict + outro | 395 | 9.5% | Return to the title question; "my honest opinion"; **three-sentence answer** (does it work / could it work for others / should anyone copy it); callback to the opening image; "what surprised me most"; a regional bridge (WhatsApp cures, clinics abroad); one practical takeaway (ask your oncologist about trials); the comment question; a short sign-off |

Voice traits of v1 to keep:
- flowing conversational paragraphs, not one-liners;
- the narrator asks the viewer directly several times;
- analogies from home life (house, building, burglar, yogurt, football, mice and poison, tree roots);
- honesty lines ("ما فيني إحلف عليه", "ما حدا بيعرف أكيد");
- one main thread, with no separate side-quest B-plot;
- history woven into the sections where it explains something.

## How v1 got its length (the approved way)
v1 was drafted complete, then **deepened inside its existing sections** until it reached about 4,172 words. Every addition was real explanation:
- one more analogy for a hard idea (targeted drug = finding the lock instead of poisoning the whole house);
- a voiced viewer objection and its answer ("ما في خطر يعديها؟");
- both sides of a debate, each argued fairly;
- what a key term actually means ("مشروطة", hot vs cold tumours);
- a planted detail that pays off later (the targeted drug as the confound);
- a reason or number that answers "why"/"how" (how virus doses are counted).

Never add repetition, recaps, empty hype or random digressions.

## Teleprompter version (voice-tracking prompter)
The user records with a voice-detection teleprompter that scrolls while they speak and stops on any text they don't say. Make a `.txt` file (UTF-8) with **spoken words only**:
- remove all headings, [ ], { }, notes, quotation marks and markdown;
- write every number as Syrian spoken words (2020 → ألفين وعشرين, 1929 → ألف وتسعمية وتسعة وعشرين);
- write English terms the way they're said, in Arabic script (Nature → نيتشر, Vaccines → فاكسينز);
- one paragraph per block, with a blank line between blocks and long paragraphs split at a sentence end;
- verify that no Latin letters, digits or symbols remain, and re-count.
