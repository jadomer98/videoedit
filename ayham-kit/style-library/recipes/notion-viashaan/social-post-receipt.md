# Receipts: Social post receipt

_Part 3: more styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/social-post.gif`




The post card that commentary channels cut to when someone's own words are the evidence: a clean light card, the numbers racing up, replies stacking underneath, one line underlined in red. It works for any "look what they said" moment, and it ends parked so the viewer can read all of it. Use it for commentary and reaction videos, "receipts", news explainers, showing what someone said.

#### The look

- Palette:
    - a soft light field, #F1F3F6 fading to #E7EBF0, with one very faint large blurred shape for depth and a fine dither so it never bands
    - pure white cards, ink #0F1419, greys #6B7684 and #5B6674, hairlines #E3E7EC
    - one warm red, #F4385E, used for the liked heart, its count and the marker underline, and nothing else
    - a tiny blue check badge #2B7BF2 and muted gradient avatars (deep blue, teal, slate) are the only other colour
- Type: Inter throughout. The name is bold with the check badge beside it, the handle is regular grey, and the post is Medium at a large readable size, about 55 px on a 1080 wide frame. The timestamp and the counts are grey. Every digit sits in an equal-width box, so a changing number never shifts.
- Layout:
    - a small grey setup line sits centred at the top ("Posted Tuesday. Deleted Thursday.")
    - the main post fills nearly the full width of the middle band: initials avatar, name, handle and job title, the post, a timestamp, a hairline, then one row of replies, reposts, likes and views with simple line icons
    - two smaller quote posts stack underneath, each nudged a little left or right and overlapping the card above, each with its own avatar, one line and its own like count
    - everything that matters sits in the middle band, and the bottom fifth stays empty
- Texture: soft layered shadows under each card and a hairline ring around it, so white sits cleanly on pale grey. The people, company and platform are all invented, with no real logo anywhere.

#### How it moves

- **The card is already there on frame one,** tilted back, turned a little and slightly oversized, mid-spring. It settles flat in about half a second with a small overshoot.
- **The counts climb fast on an ease-out,** likes from 4 to 83.9K and views to 12.4M. The heart snaps red at 1.25 times its size and springs back, and its count turns red with it.
- **The quote posts rise from below the frame** on a spring with a little overshoot and real motion blur, each landing on top of the one above, with a clear beat between them. The second landing shoves the whole stack up a touch. Their like counts tick up as they land.
- **A red marker underlines the key line,** left to right, quick to start, easing off the end, with a rough edge and a slanted tip, so it looks drawn by hand.
- **A very slow pull-back and background drift** run under everything and finish before the last second, which is a true hold.

#### Never

- Use a real platform's logo, name or real people. Invent all of them.
- Fade the cards in. They spring and slide, and the numbers climb.
- Let the numbers jiggle. Equal-width digits only.
- Use red for anything but the heart, its count and the underline, or add glows.
- Draw the underline as a clean straight bar.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a social post used as a receipt in a commentary video. Invent a person, a company and a post that says "[MY QUOTE]". Draw a clean white card on a soft pale grey field, dithered so it never bands: round initials avatar, bold name with a small blue check, grey handle, the post in Inter at a large readable size, a grey timestamp, a hairline, then replies, reposts, likes and views with line icons. Frame one shows the card tilted and slightly oversized, settling on a spring. The counts climb fast and the heart pops red. Two smaller quote posts saying "[MY TWO REPLIES]" rise from below with motion blur and stack, the second pushing the stack up. Then a red marker underlines "[MY KEY LINE]". Red is the only accent. Hold the last second.
```
