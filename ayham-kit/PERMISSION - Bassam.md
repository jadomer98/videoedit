# Permission from Bassam (B Studio owner)

B Studio's licence (LICENSE.md, item 9) says outside development happens «بدعوة منه وباتفاق مكتوب» (by his invitation and written agreement).

Bassam's written message, received 2026-11-11 and saved as a screenshot on 2026-11-13: `PERMISSION - Bassam (screenshot).png` (next to this file).

> I allow majd and ayham to modify B Studio as mush as they want, majd and ayham will help me improve my app and maybe give me some of his developed features , they have the right to remove my name from the app and own it and change everything in it

(Quoted exactly as written, including the typo "mush".)

What it grants Ayham and Majd:
- modify B Studio as much as they want
- remove Bassam's name from the app
- own it and change everything in it

Changes made under this permission:
- `b-studio-patch/apply-ayham-mode.mjs`: the «وضع أيهم» button in the assistant panel. It touches 3 files of the installed app only (server/app.mjs, public/js/ui/panels/assistant.js, public/css/assistant.css); originals are backed up and `--revert` restores them.
