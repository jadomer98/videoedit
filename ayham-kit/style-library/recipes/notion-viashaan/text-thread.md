# Story time: Text thread

_Part 4: 3D styles you'd actually use_ · from @viashaan's Notion

Preview: `previews/text-thread.gif`




A text conversation told on a clean light grid floor in 3D. The messages pop up off the floor one by one and hover over it with soft shadows while the camera cranes back to take in the whole thread, and the big message lands bigger than the rest. Story channels use exactly this beat, chat bubbles arriving one at a time in a 3D space, to make a private message feel like evidence. Use it for story time, DMs, testimonials.

#### The look

- Palette: a pale blue-grey floor (#EDF1F7) with fine grid lines (#D2D9E5), every fourth line a touch stronger (#C3CCDB), hazing to near white (#F5F7FB) in the distance. Their messages are white bubbles with a hairline edge and near-black text (#10141B). Your messages are one strong blue (#2B5FF7) with white text. "Read" is a soft grey (#8A93A3). Shadows are a soft cool navy at low strength.
- Type: Figtree. Messages in Medium, big (about 68 px on a 1080-wide frame). The key message in Bold and about half as big again. "Read" in SemiBold, small.
- Layout: the camera looks down at the floor at about 55 degrees. The thread lies on it like a chat: their bubbles down the left, yours down the right, the oldest furthest away at the top and the newest nearest at the bottom. Five short messages, the thread centred and about 80% of the frame's width.
- Texture: flat bubbles hovering just above the floor, each with a soft shadow pushed down and to the right by its height. A touch of depth of field so the furthest message is a little soft. No phone, no status bar, no app chrome.

#### How it moves

- Frame one is already the first message, seen close and low at an angle, with the camera moving.
- The camera cranes up and back and swings round a little to take in the whole thread, on one long ease that comes to rest at about four seconds.
- Each bubble pops up from its tail corner with about a 10% overshoot and lifts off the floor, so its shadow separates and softens.
- Before the key message, a small "..." bubble pops up and its dots ripple. Then it grows into the big message on a spring, revealing the words as it widens. That's the main beat.
- The last reply pops in, "Read" rises under it, and everything holds completely still for the last second.

#### Never

- A phone frame, a status bar, or any real app's name, colours, icons or profile pictures.
- Long messages. Two to five words a bubble, five bubbles at most.
- Bubbles that fade in or slide in from the side. They pop from their corner.
- A dark neon grid or glowing lines. The floor stays light and quiet so the words carry it.

#### Paste this into Claude (or Codex)

```
Build me a 5-second, 9:16 animation (1080x1920, 30 fps) in Remotion using a real 3D scene: a text conversation on a light grid floor. The camera looks down at a pale blue-grey floor with fine grid lines at about 55 degrees, hazing to white in the distance. Flat message bubbles hover above it with soft shadows: theirs white on the left, mine [YOUR COLOUR] on the right, oldest furthest away. The messages: [YOUR 4 OR 5 SHORT MESSAGES, WHO SENT EACH]. Frame one is close on the first message, the camera already moving; it cranes back to show the whole thread by four seconds. Each bubble pops up from its tail corner with a small overshoot. Before [YOUR KEY MESSAGE], a "..." bubble appears, then grows into it, bigger and bolder than the rest. End with a small "Read". No phone frame, no fades, and the last second completely still.
```
