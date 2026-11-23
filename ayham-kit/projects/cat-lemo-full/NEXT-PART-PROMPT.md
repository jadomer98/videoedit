Do PART 5 of the cat video B-roll redo. Get its time range and status from memory lemo-full-cat. If it is marked REDO, remove its old timeline items first (they are listed there).

Read these memory notes first: lemo-full-cat, feedback-surprise-me, feedback-no-approval-stops, feedback-style-variety,
feedback-gavana-favourites, live-broll-method, feedback-names-years, feedback-broll-rules, feedback-no-stamps,
feedback-timing-real-docs.
Then read Desktop/Ayham Video Kit/style-library/CHOOSE-PER-SCENE.md. Use find-style.py there (with --video cat) to pick the
best-quality designs from ALL sources, and open only the recipes you pick.

How to build it:
- You have creative freedom: make your own choices and surprise me. Part 4 is just one example I liked, not a template to copy.
- About 50% doc-kit made LIVE in Editnow (real stock clips + callouts drawn with draw, no pre-render; use /headline and
  /paper-desk here), about 40% serious animated styles for what a camera can't show (3–4 different ones, none used earlier
  in this video), plus one style burst. You may bend these proportions if the story is better for it.
- When I say a name or a year while my face is on screen, show it next to me (name card beside my head, big year behind me).
- Timing: EVERYTHING starts exactly on a CapCut word start (every shot, cut, photo, word of text, card, mark and camera move; Arabic
  keywords word by word). Run tools/cuelint.py on the part before rendering and check the placed items.
- Papers, letters, headlines, labels and charts show REAL information from the real source (verbatim quotes, real titles, names,
  dates and numbers, with the source), never placeholder lines. Put every fact and its source in <part>/FACTS.md.

Do everything yourself and put it all on the timeline. Don't wait for my approval.
When it's done:
1. Mark the part DONE in lemo-full-cat.
2. Add its styles to style-library/used-styles.json under "cat".
3. Sync the kit to GitHub (ayham-kit/sync-from-pc.sh, commit, push).
4. Give me a short report.
