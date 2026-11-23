// Editnow Pro: picks the view. The new view (ui/editnow/) is the default; the classic one stays one menu click away
// («القائمة ← الشكل القديم», or ?view=classic). Only the chosen view is loaded, so the two never run together.
let view = "editnow";
try {
  const q = new URLSearchParams(location.search).get("view");
  if (q === "classic" || q === "editnow") localStorage.setItem("editnow.view", q);
  view = localStorage.getItem("editnow.view") === "classic" ? "classic" : "editnow";
} catch {}
const m = view === "classic" ? await import("./shell-classic.js") : await import("./editnow/shell.js");
if (view !== "classic") document.documentElement.dataset.view = "editnow";
export const mountShell = m.mountShell, openShortcuts = m.openShortcuts, openPhone = m.openPhone;
export const timelineHeight = m.timelineHeight, effectiveTrack = m.effectiveTrack, breakpoint = m.breakpoint;
export const TRACK_ORDER = m.TRACK_ORDER, frameMinFor = m.frameMinFor, PHONE_READY = m.PHONE_READY;
