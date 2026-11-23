// FILE CARDS · the 7 black 3 s slots on the main video (silent: no words under them). Spy Titles look, dark inks.
'use strict';
(() => {
  const C = [
    [54.04, 'القطة الجاسوسة', 'cat'],
    [319.76, 'ليش الآيفون صار أبطأ؟', 'phone'],
    [546.16, 'فورد بينتو', 'car'],
    [848.04, 'السكر اللي اختفى من الاتهام', 'cubes'],
    [1098.52, 'لما صار المطر جزء من خطة عسكرية', 'cloud'],
    [1364.76, 'عملية سنو وايت', 'doc'],
    [1710.48, 'شو بيصير ببوهيميان غروف؟', 'owl'],
  ];
  C.forEach(([t, title, icon], i) => PART('card' + (i + 1), t, t + 3, [B(t, 'spy', (c, T, s) => SP.card(c, T - s.t0, i + 1, title, icon))]));
})();
