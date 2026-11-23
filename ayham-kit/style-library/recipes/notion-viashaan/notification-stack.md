# Proof: Notification stack

_Part 3: more styles you'd actually use_ · from @viashaan's Notion




A phone lock screen fills the frame and the orders start pouring in, each one dropping onto the stack while the running total ticks up. It is one of the most copied looks in business content because it proves a result without a single claim: you just watch the money arrive. Use it for results and launch reels, "my phone after posting", sales or sign-up proof, client wins.

#### The look

- Palette: a dark, soft wallpaper of blurred colour blobs, deep blue #0E2A5A and teal #0F4C5C over near-black #070A12, blended so smoothly and dithered so finely that it never bands. One accent only, the app's green #1FB872. Everything else is white at different strengths. No purple, no neon.
- Type: Inter. A small date line in semibold at about 75% white, then a big time ("9:41") in semibold around 200 px with tight spacing. Notification titles are semibold, body lines medium, the little "now" is muted. Every number sits on fixed-width digits so nothing shifts as it counts.
- Layout:
    - The lock screen with no phone frame drawn: a small island at the top, signal, wifi and battery, a padlock, then the date and time.
    - A rounded frosted bar under the time: a small green app icon, "Today", the order count and a big running total on the right.
    - Under it, a stack of wide frosted notification cards, each with a rounded-square app icon (an invented shop app, a white bag on a green square), the app name, "now" on the right, and a body line like "New order: $129.00 · 2 items". Amounts and item counts change from card to card.
    - Four cards sit in full. Older ones tuck behind into a stack: smaller, offset downward and a little darker. A small "+38 more" pill sits under the stack.
    - The bottom stays calm: just the flashlight and camera buttons and the home bar.
- Texture: the cards are white at about 15-18% over the wallpaper with a hairline lighter edge and soft rounded corners. A very fine static grain sits over everything so the dark gradients stay smooth.

#### How it moves

- **Frame one already reads.** The time, the bar and one notification are all there. Nothing builds from empty.
- **Each new order drops in from above** the stack on a quick spring with a small overshoot, sliding out from under the bar and pushing the older cards down. The gaps start wide, about one every 9 frames, and tighten to about one every 4 so the run speeds up into a cascade.
- **From the fifth card on, the oldest cards tuck behind** the stack instead of running off screen: they shrink, slide under the card in front and darken a step at a time.
- **The total steps up on every arrival.** Each digit that changes rolls up into place on fixed-width figures, with a touch of vertical blur while it moves. The order count rolls with it.
- **After the cascade the stack settles,** the "+38 more" pill pops in under it, and one late order lands on its own. Then everything comes to rest and the last second is completely still.

#### Never

- Cards that fade in. They drop, push and tuck.
- Digits that change width while they count, or a total that jumps without rolling.
- A phone frame, a real phone maker's logo, or a real app's name or icon. Use an invented app.
- Purple, neon glows or a bright wallpaper. The cards have to glow against dark, not compete with it.
- The same amount on every card. Vary the amounts and item counts so it reads as real orders.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion of a phone lock screen full of order notifications for [MY SHOP OR APP], no phone frame. Dark, soft blue and teal wallpaper, dithered so it never bands. A date, a big time, then a frosted bar with my app icon, "Today", an order count and a running total starting at [MY TOTAL]. Under it, frosted cards with my icon, my app name, "now" and "New order: [AMOUNT] · [N] items".

Frame one already shows the time, the bar and one card. New cards drop in from above on a quick spring with a small overshoot, pushing the older ones down: every 9 frames at first, then every 4. From the fifth card on, the oldest tuck behind into a smaller, darker stack. The total's digits roll up on every arrival. Then a "+[N] more" pill pops in, and the last second holds still.
```
