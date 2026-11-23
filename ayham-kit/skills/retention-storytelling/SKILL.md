---
name: retention-storytelling
description: Write, structure, audit and fix scripts and stories so viewers keep watching, using the beginner-to-advanced system from Kallaway's video "How to Master Storytelling" - six core tactics (context/conflict dance with but/therefore, sentence rhythm, conversational tone, writing from the end, story lens, punchy and visual hooks), the six-level dopamine ladder, the four-step addiction loop (stakes, big question, head fake, re-hook), the modern multi-peak story arc and seven common storytelling mistakes. Use it whenever the user writes or revises a YouTube video, short, reel, TikTok, voiceover, explainer, talk, newsletter, post or sales story and cares about hooks, retention, watch time, pacing, open loops, curiosity, twists, re-hooks or angles, or asks to outline or beat-sheet a video, score a script, find a unique angle, or reverse-engineer why a video works. Trigger even when they only say "make this script better" or "why is this boring".
argument-hint: "REQUEST (e.g. 'script: <topic>', 'audit <file>', 'hooks for <topic>', 'angle for <topic>', 'beat map <file>')"
---

# Retention storytelling

## The one idea
On the internet nobody is captive. Every viewer has an **invisible timer** (5, 15, 30 seconds), and when it hits zero without a reason to stay, they're gone. A story holds attention by keeping a **prediction always running** in the viewer's head:

> make them care (**stakes**) → plant a question they want answered (**big question**) → let them guess (**anticipation**) → break the guess in a way that makes sense (**head fake**) → open the next question before the last one closes (**re-hook**) → repeat until the end.

Every tactic below is a way to start, sustain or restart that loop. The creator's own image: a vending machine (predictable, so nobody's hooked) versus a slot machine (uncertain, so you can't get up).

## Toolkit at a glance

### Six core tactics (beginner)
1. **The dance: context ↔ conflict.** Give a little context (the character is on a mission), then a conflict, then more context, then the next conflict. Conflicts open loops; context closes them. **Tactical rule (credited to South Park's creators):** between any two beats of your outline the connecting word should be **"but"** or **"therefore"**, never **"and then"**. "And then" piles detail on detail and the viewer drifts. His best short had four but/then loops in its first 30 seconds.
2. **Rhythm.** Same-length sentences in a row drone like a stuck record, and people swipe without knowing why. Mix short, medium and occasionally long sentences. **Check:** put every sentence on its own line; the right edge should look *jagged*. Run `scripts/rhythm_check.py` to see it.
3. **Tone.** Talk *with* the viewer, not *at* them, as if speaking to one close friend (Steve Jobs at the first iPhone keynote, Casey Neistat, Emma Chamberlain). It dissolves the "am I being sold to?" barrier. **Tactic:** write the script as if it's a text or voice note to that one friend.
4. **Direction: start from the end.** Decide the final line first, the **"last dab"**: so memorable that if it were all someone heard, they'd share it. Then write the first line, leave space, and build the dance in between. In short-form the last line should set up the first line as the video loops.
5. **Story lens.** A topic alone isn't enough, because dozens of people cover it. The lens is your unique angle on the same light beam. List the common lenses, then a less common one, then a rare one. Pick the one that makes you a **category of one** for *your* audience (his example: on Taylor Swift at the Super Bowl, he ignored outfits and reactions and covered her business impact on the NFL, and got 1M views).
6. **Hook.** (a) The first line is **punchy and indicative of the plot**: it says what this is about. Avoid opaque teasers like "wait till you see this" or "you won't believe this". (b) **Show while you tell:** a visual that confirms the topic on screen in the first moment, because eyes perceive faster than ears (he calls visual hooks roughly 10× stronger than audio-only, from his own testing).

### Framework A: the dopamine ladder (the viewer's six-stage journey)
| Level | Name | What happens | Script lever |
|---|---|---|---|
| 1 | **Stimulation** | First 1–2 s: colour, motion, contrast, brightness stop the scroll (pre-conscious) | Specify the opening visual. Make it distinctive, because copied looks desensitise. |
| 2 | **Captivation** | A question pops in the viewer's head: curiosity | The question must be big or non-obvious **and** relevant to the target viewer. Ask it outright or imply it with details. Triggers: compare a known thing to an unknown one; a shocking or weird premise. |
| 3 | **Anticipation** | The viewer guesses the answer | Feed clear facts that bring them closer. Peak curiosity comes just *before* the answer, so yank it away with a head fake, or answer and immediately pop a second question. Rogue or confusing details make them bounce. |
| 4 | **Validation** | The loop closes | Pay off with something **non-obvious**. Education: concrete, usable value. Entertainment: resolve the loose ends. An unclosed loop leaves them unsatisfied. |
| 5 | **Affection** | They start liking the messenger | Personality, vibe, warmth/joy, and above all **actually solving their problem**. This is hard for faceless content. |
| 6 | **Revelation** | They realise you're a *consistent* source of value: the Pavlovian bond | Deliver non-obvious, differentiated value video after video. This is far easier for education than entertainment. |
Levels 1–4 are the **message** (this video); 5–6 are the **messenger** (the channel).

### Framework B: the addiction loop (run it on repeat)
1. **Stakes:** turn the prediction machine on. You need (a) a **character** to root for (you, a client, "a creator I talked to"), (b) **something at risk**, and (c) **urgency** ("in 48 hours" beats "eventually"). Stakes don't mean life or death; they mean *personally relevant to the ideal viewer*. Before the story starts, the viewer must know **what's at risk, who it's happening to, and why it matters right now**.
2. **Big question:** specific enough to predict from, not so detailed it overwhelms. "Within 30 minutes she tells me something that changes my strategy for six months" pops a question; "the call went well" or "something crazy happened" doesn't. **Tactic:** before any important reveal, stop, back up, and give the context that lets them form a guess. Load one massive big question near the start; the earlier, the longer the drip.
3. **Head fake:** a reveal that **breaks the prediction but clicks instantly**, because the clues were there (a magician shows the empty hat first). A cheap surprise is random and confuses; a great one is unexpected yet obviously true in hindsight. **Steps:** (1) state what a normal viewer would predict at this point; (2) reveal something that contrasts with it *and* is logical given what you already showed.
4. **Re-hook:** close one loop and open the next **in the same breath**, with no dead air (a casino optimises "time per hand"; a relay baton passes while both runners are moving). Connective phrases: *"…which would have been great, except…"*, *"but here's the problem with that…"*, *"and that's when I realised…"*, *"which is exactly why…"*. **Danger zones** are wherever a section ends, so put a re-hook there.

### Seven mistakes → fixes
| # | Mistake | Fix |
|---|---|---|
| 1 | Using the school **single bell-curve arc** (slow background → rising action → climax) | **Modern arc:** start at ~70/100 intensity, first conflict spike ~90 within the first 1–2 min, release to ~30, build to the next peak (~75), release, and repeat every **2–5 min**. The biggest peak goes first (ramping down) or last (ramping up). You earn attention in ~5-minute increments. |
| 2 | **Jumbling the W's:** opening with where/when → who/what → how/why | **Hook stack: what + why → who + how → when + where.** Lead with what's happening and why it matters to the viewer, then who says so and how they know (credibility), then time and place as colour. "Lead with the cake, not the icing." |
| 3 | Hooking once, never getting them to **re-buy** | After each peak, tee up **new stakes or a new pain point**: "but the truth is, even great X is wasted unless you fix Y." After 3–4 closed loops they trust you more, because it feels like you solved four problems. |
| 4 | **No villain** | Give the hero an antagonist: a person, group, brand, system or habit ("they do this; we do that"). The distance from hero to villain is contrast. |
| 5 | **Nothing to root for** | A likable hero or relatable situation; build common ground so the viewer sees themselves as the protagonist (or part of the movement). Optimism wins. |
| 6 | No **atomic shareability** | Condense the idea into the smallest retellable unit (the "Paul Revere effect": "The British are coming"). Use simple words and punchy sentences. For complex points, **say it twice**: once as you'd tell a colleague, then again with a metaphor for a child. |
| 7 | **Not painting the picture** | Pair every key point with a visual. Without one, words must do all the work and comprehension drops. Write visual notes into the script. |

Depth, timestamps and the creator's own examples are in the reference files (read as needed):
| File | Read when |
|---|---|
| `references/tactics-and-mistakes.md` | applying any of the six tactics or seven mistakes in depth; hook and lens work |
| `references/dopamine-frameworks.md` | building or analysing loops, head fakes and re-hooks; the ladder with a full worked breakdown |
| `references/templates-and-examples.md` | before drafting: beat-map template, hook-stack template, flat-vs-loop worked example, re-hook phrase bank, audit scorecard |

**Script:** `python <this skill's directory>/scripts/rhythm_check.py SCRIPT.md` prints every sentence as a bar (the jagged-edge view) with stats, monotone runs, very long sentences, and/then vs but/therefore counts, plus opaque teasers (louder if they're in the opening). It works for English and Arabic. It ignores `#`, `>` and `|` lines and anything in `[ ]` or `{ }`, so stage directions and notes aren't counted. Useful flags: `--run 4 --tolerance 2` (monotone run size and spread), `--long 30`, `--paragraphs` for hard-wrapped prose, `--json`, and `-` to read stdin. Connector and teaser matching is keyword-based, so treat hits as lines to re-read, not verdicts.

## Workflows

### A. Write a new script or story
1. **Lens.** List 3–5 angles from common to rare; choose the category-of-one that the target viewer still cares about. State the target viewer in one line.
2. **Last line first.** Write the "last dab" (shareable; in short-form it leads back into line 1).
3. **Atomic idea.** Write the whole video as one retellable sentence. If you can't, the idea isn't sharp yet.
4. **Hook stack.** Line 1 = what + why (plot-indicative, punchy). Then who/how (credibility). Then when/where as colour. Note the **opening visual** (stimulation) and the **question it should pop** (captivation).
5. **Stakes + villain + someone to root for**, inside the opening.
6. **Beat map.** Every beat is joined by *but* or *therefore*. Plan the loops: each has a question, the clues that drive anticipation, the head fake or answer, and the re-hook into the next. Draw the intensity curve with the modern arc (peaks every 2–5 min in long-form; every few seconds in short-form).
7. **Draft** to one friend, conversationally, in the spoken register of the script's language. One sentence per line, with varied lengths. Write every number and fact so a viewer can follow it; nothing rogue.
8. **Re-hooks** at every section end. **Say complex points twice** (colleague version, then a metaphor).
9. **Visual notes** for every key point.
10. **Check:** run `python scripts/rhythm_check.py <file>` and go through the audit checklist below. Fix, then re-run.

### B. Audit / diagnose an existing script
Read it fully first. Produce the **audit scorecard** (template in `references/templates-and-examples.md`): hook-stack order, the question the first lines pop, stakes (who/what's at risk/why now), the big question and when it's loaded, the loop map with every head fake and whether it's logical, dead-air transitions, the intensity curve, villain, rooting interest, atomic sentence, visuals, rhythm results, and "and then" chains. End with the **top 5 fixes ranked by retention impact, each with the rewritten line**.

### C. Hooks only
Give 3–5 options using different triggers (known-vs-unknown contrast, shocking premise, stakes-first, a specific big question). For each, show the opening visual, line 1 (what + why), the question it pops, and why this viewer cares. Never use an opaque teaser as line 1.

### D. Angle / lens only
List the common lenses, then the less common ones, then the rare ones, each with the question it would pop and who it's for. Recommend one and say why it's category-of-one.

### E. Fix pacing / transitions
Find every "and then" junction and every section end. Rewrite each as but/therefore, or as a re-hook in the same sentence.

### F. Reverse-engineer someone else's video
Walk it through ladder levels 1–6 and the four loop steps with timestamps, the way the creator does with his example in the video. Extract the *mechanics* only, never their wording or content.

## Judgment and honesty notes
- **Treat the numbers as the creator's heuristics, not laws:** "10× visual hooks", "lose 50% in the first 30 seconds", intensity 70/90/30/75, the 2–5 min cadence. Use them as targets, and don't state them as facts in the user's script.
- **"Dopamine is the prediction chemical"** is his simplified framing of reward-prediction research. It works as a writing model; fact-check it before saying it on camera.
- **Head fakes in non-fiction must be true.** The twist has to be a real, sourced fact the clues set up. Misleading the viewer, or teasing something that never pays off, breaks validation (level 4) and the trust the messenger levels (5–6) depend on.
- **Don't over-loop.** Not every beat needs a big question, but every video needs one massive one near the start.
- **Delivery levers** (attractiveness, posture, smiling) sit outside the script. In writing, push personality, warmth, clear opinions and genuinely solving the viewer's problem. If the content is faceless, lean even harder on voice and consistent value.
- **Language:** all of this is language-independent. Write in the spoken register of the target language or dialect; the rhythm script handles English and Arabic (and space-separated languages generally).

## Audit checklist (quick)
- [ ] Line 1 says what this is and why it matters, with no opaque teaser.
- [ ] An opening visual is specified and confirms the topic.
- [ ] Stakes are clear early: who, what's at risk, why now.
- [ ] A massive big question is loaded in the opening.
- [ ] Beats connect with but/therefore, with no "and then" chains.
- [ ] Every head fake is unexpected yet logical, with clues planted earlier.
- [ ] Every section end has a re-hook in the same breath.
- [ ] Intensity peaks recur (every 2–5 min long-form; every few seconds short-form), and the intro isn't low-energy.
- [ ] There's a villain or contrast, and someone or something to root for.
- [ ] The idea fits in one retellable sentence; complex points are said twice.
- [ ] Rhythm is jagged (rhythm_check shows no long monotone runs).
- [ ] The tone sounds like talking to one friend.
- [ ] The last line is a "last dab" (and loops back to the start in short-form).
- [ ] Every loop opened is closed by the end (validation).

(For making individual scenes and anecdotes vivid, with location, actions, raw thoughts, shown emotions and dialogue, use the companion skill `zoom-in-storytelling`.)
