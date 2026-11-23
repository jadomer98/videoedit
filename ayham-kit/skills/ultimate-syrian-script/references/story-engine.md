# Story engine: structure (retention) + scenes (zoom-in)

## The one idea
Nobody is forced to watch. Keep a **prediction running** in the viewer's head the whole time:
1. make them care (**stakes**);
2. plant a question (**big question**);
3. let them guess (**anticipation**);
4. break the guess in a way that makes sense (**head fake**);
5. open the next question in the same breath (**re-hook**);
6. repeat.

Inside that structure, the big moments are told **from the ground, not from a helicopter** (zoom-in).

## A. Before writing: the design sheet (`beat-map.md`)
1. **Lens.** List 3-5 angles, from common to rare. Pick the rare one the Arab viewer still cares about: the "category of one". Check it against the Arabic videos found in Step 1.
2. **Last line ("last dab").** It should be so good that someone who heard only that line would share it. Write it first.
3. **Atomic sentence.** The whole video in one sentence a 13-year-old could retell to a friend.
4. **Hook stack** for the first ~60 seconds:
   1. the opening **visual** (what's on screen in second 1);
   2. **what + why**: what's happening and why it matters to *this* viewer (punchy, plot-revealing; never "مش رح تصدق");
   3. **who + how**: who's involved and how we know;
   4. **stakes**: who, what's at risk, why now;
   5. **the big question**: specific enough to guess at;
   6. **the route** (optional): "اليوم رح نشوف… وبالآخر رح نجاوب…".
5. **Villain or contrast** (a person, a company, hype, a disease, time itself) and **someone to root for**.
6. **Beat map table:**

| # | ~words | Beat | Joined by (BUT / THEREFORE) | Loop opened | Clues | Head fake / payoff | Re-hook line | Intensity | Zoom scene? | Visual |
|---|---|---|---|---|---|---|---|---|---|---|

   - **Modern arc:** start at ~70 intensity, not zero. The first big spike (~90) comes in the first 1-2 min. Then release (~30), climb to the next peak (~75), and repeat every **2-5 min**. That's every ~350-700 words, so a 4,000-word script has 6-8 peaks. Decide whether the biggest peak goes first or last.
   - There's no "AND THEN" between beats. If two beats only connect with "وبعدين", cut one or find the *but* or *therefore*.
   - Count loops opened against loops closed. Everything must close by the end.

## B. The loop, step by step
- **Stakes** need a character, something at risk and urgency. "Personally relevant" beats "dramatic". The viewer must know what's at risk, who it's happening to and why it matters now, *before* the story starts.
- **Big question:** give just enough to guess. Before any reveal, stop, back up and give the context that lets them predict. Load one massive question in the first minute; smaller questions inside each section.
- **Head fake:** write down what a normal viewer predicts right before the reveal, then reveal something that contradicts it **and** follows from clues you planted earlier. If there's no clue, plant one. In non-fiction the twist must be true.
- **Re-hook:** close one loop and open the next in the same sentence. Danger zones are section ends. Syrian connectors:
  - "…وكان ممكن تخلص القصة هون، بس…"
  - "بس هون بلّشت المشكلة الحقيقية."
  - "ولحظتها انتبهوا لشي ما حدا كان عامل حسابو."
  - "وهاد بالزبط اللي خلّى…"
  - "انحلّت وحدة… وطلعت وحدة أكبر منها."
  - "وهاد لسّا مو أغرب شي."
  - "بس قبل ما نوصل لهونيك، لازم تعرف شغلة."
  Use each phrase **once** per script; repetition kills them.
- **Re-buy:** after each payoff, give a new pain point or new stakes, so the viewer buys in again.

## C. Zoom-in scenes (for the 3-5 crucial moments)
Pick the moment the story turns on, and tell it in-scene:
| Technique | Do (Syrian example) | Don't |
|---|---|---|
| **Location** (+ time) | "كانون التاني، ألفين وأربعة وعشرين. غرفة عمليات بأريزونا." | Describe the whole room |
| **Actions** | Concrete verbs: "بيمسك الكبّاية، بيقرّبها، بيشرب." | Pile up background first |
| **Thoughts** | Raw, only if documented or clearly framed: "حسب ما حكى بعدين، أول شي فكّر فيه: خلص، انتهى دوري." | Formal thoughts; invented thoughts as fact |
| **Emotions** | Show them on the body: "ضلّ يضحك طول النهار." | Labels only ("كان مبسوط كتير") |
| **Dialogue** | Exact, short words, translated into Syrian with the source: "قالتلو: لا تضحّكني." | Reported speech, stiff lines |
- Present tense makes a past scene feel live ("بيفوت… بيقعد… بيقلّو").
- Let actions carry the meaning; one or two lines of meaning at the end, then a punch line.
- **Truth guard:** real people get documented details only. A reconstructed thought must be framed ("تخيّل…", "أكيد سأل حالو…"). Legendary quotes are flagged ("بيقولو إنّو قال…").

## D. Tactics that apply to every page
- **Rhythm:** mix short punches (3-6 words), medium lines and the occasional long, building sentence. Check the jagged edge with `rhythm_check.py`.
- **Tone:** talk *with* one friend, not *at* an audience.
- **Say it twice, differently** (once per hard idea, never as a recap): first the precise version, then the picture a kid would get. This is not repetition, because the second version adds the image.
- **Visual note for every key point** in `[ ]`.
- **Atomic shareability:** short, retellable lines at the peaks.
- **Seven mistakes to check at the end:**
  1. a slow school-style arc;
  2. an intro that opens with where/when;
  3. no re-buy after a payoff;
  4. no villain or contrast;
  5. nothing to root for;
  6. no shareable core;
  7. no visuals.
