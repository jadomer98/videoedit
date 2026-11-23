// Editnow Pro — the editing flow on top of the editor:
//   top bar steps  ① قص تلقائي → ② ستوريبورد → ③ توليد   (each runs a Claude job with the ayham-edit skill)
//   Claude panel   a live card for the running/last job (steps, Claude's last words, reload / open storyboard)
//   timeline bar   «ملاحظة لـClaude» (this moment or the selected range, with a model choice) and «تحديد مدة»
import { h } from "../dom.js";
import { dialog } from "../dialog.js";
import { toast } from "../toast.js";
import { api } from "../../net.js";
import { T, fmtSec } from "./strings.js";
import { icon } from "./icons.js";

const post = (url, body) => fetch(url, {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}),
}).then(async (r) => ({ s: r.status, j: await r.json().catch(() => ({})) }), () => ({ s: 0, j: {} }));
const getJson = (url) => fetch(url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
const LS = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const KIND_LABEL = { roughcut: "step1", storyboard: "step2", generate: "step3" };

export function mountFlow(ctx, { steps, jobBox, toolbar, timelineEl, shell, openLeft, maximizeLeft }) {
  const folder = ctx.folder;
  const cleanups = [];
  let side = {}, job = null, pollT = 0, cardOpen = true, reloadArmed = null, importing = false, importT = 0;
  let cardSmall = LS.get("editnow.cardSmall", false); // the job card folded to one line, so the chat keeps its room

  // ── top bar steps ──
  const stepBtn = {};
  [["roughcut", "step1", "step1Tip", openRoughCut], ["storyboard", "step2", "step2Tip", openStoryboard], ["generate", "step3", "step3Tip", openGenerate]]
    .forEach(([k, label, tip, run], i) => {
      const b = h("button", { type: "button", class: "en-step", title: T(tip), "data-kind": k },
        h("span", { class: "en-step-n" }, String(i + 1)), h("span", { class: "en-step-label" }, T(label)));
      b.addEventListener("click", run);
      if (i) steps.append(h("span", { class: "en-step-sep", "aria-hidden": "true" }));
      steps.append(b);
      stepBtn[k] = b;
    });
  function paintSteps() {
    for (const [k, b] of Object.entries(stepBtn)) {
      const running = job && job.state === "running" && job.kind === k;
      const s = side[`state_${k}`];
      const meta = (ctx.store.state.p && ctx.store.state.p.meta) || {}, fw = meta.kind === "work" && meta.fromWork;
      const old = { roughcut: !!fw, storyboard: !!fw, generate: !!(fw && fw.blocks === "render") }[k];
      b.dataset.state = running ? "running" : (s ? s.state === "done" : old) ? "done" : "";
      b.disabled = !!(job && job.state === "running" && !running) || importing;
      b.title = importing ? T("importing") : T({ roughcut: "step1Tip", storyboard: "step2Tip", generate: "step3Tip" }[k]);
      const n = b.querySelector(".en-step-n");
      n.replaceChildren(b.dataset.state === "done" ? icon("check") : document.createTextNode(String(["roughcut", "storyboard", "generate"].indexOf(k) + 1)));
    }
  }

  // ── state + job polling ──
  async function refresh() {
    const d = await getJson(`/api/editnow/state?folder=${encodeURIComponent(folder)}`);
    if (d) { side = d.side || {}; importing = !!d.importing; setJob(d.job); }
    paintSteps();
    clearTimeout(importT);
    if (importing) importT = setTimeout(async () => { const was = importing; await refresh(); if (was && !importing) location.reload(); }, 3000);
  }
  function setJob(j) {
    const was = job && job.state;
    job = j;
    paintCard();
    paintSteps();
    clearTimeout(pollT);
    if (job && job.state === "running") pollT = setTimeout(poll, 1500);
    if (was === "running" && job && job.state !== "running") {
      refreshSideOnly();
      if (job.state === "done" && (job.kind === "roughcut" || job.kind === "generate")) armReload();
      if (job.state === "done" && job.kind === "storyboard") { openLeft("plan"); }
    }
  }
  async function poll() {
    const d = await getJson(`/api/editnow/job?folder=${encodeURIComponent(folder)}`);
    if (d) setJob(d.job);
    else pollT = setTimeout(poll, 4000);
  }
  async function refreshSideOnly() {
    const d = await getJson(`/api/editnow/state?folder=${encodeURIComponent(folder)}`);
    if (d) { side = d.side || {}; paintSteps(); }
  }
  function armReload() {
    // the job rebuilt the project on disk: load it (a few seconds, so he sees the card first)
    clearTimeout(reloadArmed);
    reloadArmed = setTimeout(() => location.reload(), 4000);
  }

  async function startJob(kind, options, model) {
    const r = await post("/api/editnow/job", { folder, kind, options, model });
    if (r.s === 202) { cardOpen = true; setJob(r.j.job); shell.setPanel("assistant"); return true; }
    toast(r.s === 412 ? T("noClaude") : r.s === 409 ? T("busy") : `${T("failed")}: ${r.j.error || r.s}`, { kind: "warn" });
    return false;
  }

  // ── job card in the Claude panel ──
  function paintCard() {
    if (!job || !cardOpen) return paintHint();
    jobBox.hidden = false;
    const head = {
      running: T("jobRunning"), done: T("jobDone"), failed: T("jobFailed"), stopped: T("jobStopped"),
    }[job.state] || T("jobRunning");
    const tools = job.steps.filter((s) => s.kind === "tool").slice(-5);
    const actions = h("div", { class: "en-job-actions" });
    if (job.state === "running") {
      const stop = h("button", { type: "button", class: "en-btn danger" }, T("stop"));
      stop.addEventListener("click", () => post("/api/editnow/job/stop", { folder }));
      actions.append(stop);
    } else {
      if (job.kind === "storyboard" && job.state === "done") {
        const b = h("button", { type: "button", class: "en-btn primary" }, T("openStoryboard"));
        b.addEventListener("click", () => { openLeft("plan"); maximizeLeft(); });
        actions.append(b);
      }
      if (job.kind !== "storyboard" && job.state === "done") {
        const b = h("button", { type: "button", class: "en-btn primary" }, T("jobReload"));
        b.addEventListener("click", () => location.reload());
        actions.append(b);
      }
      const x = h("button", { type: "button", class: "en-btn" }, T("close"));
      x.addEventListener("click", () => { cardOpen = false; clearTimeout(reloadArmed); paintCard(); });
      actions.append(x);
    }
    const all = h("details", { class: "en-job-all" }, h("summary", null, `${T("jobSteps")} (${job.steps.filter((s) => s.kind === "tool").length})`),
      h("ol", null, ...job.steps.filter((s) => s.kind === "tool").map((s) => h("li", { dir: "auto" }, s.text))));
    const words = job.state === "running" ? job.said : job.result || job.said || job.error || "";
    const fold = h("button", { type: "button", class: "en-job-fold", title: T(cardSmall ? "showMore" : "showLess"), "aria-expanded": String(!cardSmall) }, cardSmall ? "▾" : "▴");
    fold.addEventListener("click", () => { cardSmall = !cardSmall; LS.set("editnow.cardSmall", cardSmall); paintCard(); });
    const headRow = h("div", { class: "en-job-head" }, h("span", { class: "en-job-dot" }), h("strong", null, head), h("span", { class: "en-job-kind" }, `· ${T(KIND_LABEL[job.kind] || "step1")}`),
      job.cost != null ? h("span", { class: "en-job-cost", "data-latin": "" }, `$${job.cost.toFixed(2)}`) : null, fold);
    if (cardSmall) {
      // folded: one line (what Claude does now, or the first line of its answer) + the buttons
      const one = job.state === "running" ? (tools.length ? tools[tools.length - 1].text : job.said) : String(words).split("\n")[0];
      jobBox.replaceChildren(h("div", { class: "en-job small", "data-state": job.state }, headRow,
        one ? h("div", { class: "en-job-one", dir: "auto" }, one) : null, actions));
      return;
    }
    jobBox.replaceChildren(h("div", { class: "en-job", "data-state": job.state }, headRow,
      job.state === "running" && tools.length ? h("ul", { class: "en-job-live" }, ...tools.map((s, i) => h("li", { class: i === tools.length - 1 ? "now" : "", dir: "auto" }, s.text))) : null,
      words ? h("div", { class: "en-job-words", dir: "auto" }, words) : null,
      job.state === "failed" && job.error && words !== job.error ? h("div", { class: "en-job-err", dir: "auto" }, job.error) : null,
      all, actions));
  }

  // «what next»: one sentence for whoever opens the app, with the button to press
  function paintHint() {
    // a project built before V2 (converted from a work folder) already went through the steps
    const meta = (ctx.store.state.p && ctx.store.state.p.meta) || {};
    const fw = meta.kind === "work" && meta.fromWork;
    const old = { roughcut: !!fw, storyboard: !!fw, generate: !!(fw && fw.blocks === "render") };
    const done = (k) => (side[`state_${k}`] ? side[`state_${k}`].state === "done" : old[k]);
    const [key, kind] = importing ? ["importing", null]
      : !done("roughcut") ? ["hint1", "roughcut"] : !done("storyboard") ? ["hint2", "storyboard"] : !done("generate") ? ["hint3", "generate"] : ["hint4", null];
    const go = kind ? h("button", { type: "button", class: "en-btn primary" }, `${T("hintGo")}: ${T(KIND_LABEL[kind])}`) : null;
    if (go) go.addEventListener("click", () => stepBtn[kind].click());
    jobBox.hidden = false;
    jobBox.replaceChildren(h("div", { class: "en-job en-hint" },
      h("div", { class: "en-job-head" }, h("span", { class: "en-job-dot" }), h("strong", null, T("hintTitle"))),
      h("div", { class: "en-job-words", dir: "auto" }, T(key)),
      go ? h("div", { class: "en-job-actions" }, go) : null));
  }

  // ── dialogs ──
  const modelSelect = (key, def) => {
    const s = h("select", { class: "en-select" },
      h("option", { value: "opus" }, T("modelOpus")), h("option", { value: "sonnet" }, T("modelSonnet")), h("option", { value: "haiku" }, T("modelHaiku")));
    s.value = LS.get(key, def);
    s.addEventListener("change", () => LS.set(key, s.value));
    return s;
  };
  const field = (label, ...kids) => h("div", { class: "en-field" }, h("span", null, label), ...kids);
  const chips = (items, chosen) => {
    const box = h("div", { class: "en-chips" });
    const set = new Set(chosen);
    for (const [v, label] of items) {
      const c = h("button", { type: "button", class: "en-chipbtn", "aria-pressed": String(set.has(v)) }, label);
      c.addEventListener("click", () => { set.has(v) ? set.delete(v) : set.add(v); c.setAttribute("aria-pressed", String(set.has(v))); box.dispatchEvent(new Event("change")); });
      box.append(c);
    }
    box.values = () => [...set];
    return box;
  };

  async function openRoughCut() {
    await refreshSideOnly();
    const st = { audio: side.audio || null };
    const aLabel = h("span", { class: "en-file", title: st.audio || "" }, st.audio ? st.audio.split(/[\\/]/).pop() : T("none"));
    const aBtn = h("button", { type: "button", class: "en-btn" }, st.audio ? T("change") : T("pickAudio"));
    const aClear = h("button", { type: "button", class: "en-link", hidden: !st.audio }, T("remove"));
    aBtn.addEventListener("click", async () => {
      const r = await post("/api/editnow/pick", { kind: "audio", title: T("pickAudio") });
      if (r.j && r.j.path) { st.audio = r.j.path; aLabel.textContent = r.j.name; aLabel.title = r.j.path; aBtn.textContent = T("change"); aClear.hidden = false; }
    });
    aClear.addEventListener("click", () => { st.audio = null; aLabel.textContent = T("none"); aBtn.textContent = T("pickAudio"); aClear.hidden = true; });
    const part = h("input", { type: "text", class: "en-input", placeholder: T("rcPartPh"), value: side.part || "" });
    const notes = h("textarea", { class: "en-input", rows: "2", placeholder: T("notesPh") });
    const model = modelSelect("editnow.model.roughcut", "opus");
    const video = side.video || "";
    const body = h("div", { class: "en-form" },
      h("p", { class: "en-lead" }, T("rcBody")),
      video ? field(T("npVideo"), h("span", { class: "en-file", title: video }, video.split(/[\\/]/).pop())) : null,
      field(T("npAudio"), h("div", { class: "en-row" }, aBtn, aLabel, aClear)),
      field(T("npCapcut"), h("small", { class: "en-help en-auto" }, T("capcutAuto"))),
      field(T("rcPart"), part),
      field(T("notes"), notes),
      field(T("model"), model),
      h("p", { class: "en-warn" }, T("rcReplace")));
    const r = await dialog({ title: T("rcTitle"), content: body, wide: true, primary: { label: T("start") }, secondary: { label: T("cancel") } });
    if (r !== "primary") return;
    await post("/api/editnow/state", { folder, audio: st.audio, part: part.value.trim() || null });
    // the app's own analysis of a freshly imported clip is not needed for this: stop it so nothing writes meanwhile
    const meta = (ctx.store.state.p && ctx.store.state.p.meta) || {};
    if (meta.status === "preparing") await post(`/api/projects/${encodeURIComponent(folder)}/stop`);
    startJob("roughcut", { part: part.value.trim(), notes: notes.value.trim() }, model.value);
  }

  async function openStoryboard() {
    const last = LS.get("editnow.sb", { sources: ["claude"], layouts: ["full", "split", "top"], zooms: ["punch"], broll: "", reference: "" });
    const sources = chips([["claude", T("srcClaude")], ["web-shots", T("srcShots")], ["web-video", T("srcVideo")], ["broll", T("srcBroll")]], last.sources);
    let broll = last.broll || "";
    const bLabel = h("span", { class: "en-file", title: broll }, broll ? broll.split(/[\\/]/).pop() : T("none"));
    const bBtn = h("button", { type: "button", class: "en-btn" }, T("pickFolder"));
    bBtn.addEventListener("click", async () => {
      const r = await post("/api/editnow/pick", { kind: "folder", title: T("srcBroll") });
      if (r.j && r.j.path) { broll = r.j.path; bLabel.textContent = r.j.name; bLabel.title = r.j.path; }
    });
    const bRow = h("div", { class: "en-row" }, bBtn, bLabel);
    const showB = () => (bRow.hidden = !sources.values().includes("broll"));
    sources.addEventListener("change", showB);
    showB();
    const layouts = chips([["full", T("layFull")], ["split", T("laySplit")], ["top", T("layTop")]], last.layouts);
    const zooms = chips([["punch", T("zoomPunch")], ["emphasis", T("zoomEmph")], ["none", T("zoomNone")]], last.zooms);
    const ref = h("input", { type: "text", class: "en-input", value: last.reference || "", placeholder: "https://…" });
    const notes = h("textarea", { class: "en-input", rows: "2", placeholder: T("notesPh") });
    const model = modelSelect("editnow.model.storyboard", "opus");
    const body = h("div", { class: "en-form" },
      h("p", { class: "en-lead" }, T("sbBody")),
      field(T("sbSources"), sources, bRow),
      field(T("sbLayouts"), layouts),
      field(T("sbZooms"), zooms),
      field(T("sbRef"), ref),
      field(T("notes"), notes),
      field(T("model"), model));
    const r = await dialog({ title: T("sbTitle"), content: body, wide: true, primary: { label: T("sbMake") }, secondary: { label: T("cancel") } });
    if (r !== "primary") return;
    const opts = { sources: sources.values(), layouts: layouts.values(), zooms: zooms.values(), broll: sources.values().includes("broll") ? broll : "", reference: ref.value.trim(), notes: notes.value.trim() };
    LS.set("editnow.sb", opts);
    startJob("storyboard", opts, model.value);
  }

  async function openGenerate() {
    const notes = h("textarea", { class: "en-input", rows: "2", placeholder: T("notesPh") });
    const model = modelSelect("editnow.model.generate", "opus");
    const body = h("div", { class: "en-form" }, h("p", { class: "en-lead" }, T("genBody")), field(T("notes"), notes), field(T("model"), model));
    const r = await dialog({ title: T("genTitle"), content: body, wide: true, primary: { label: T("genGo") }, secondary: { label: T("cancel") } });
    if (r !== "primary") return;
    startJob("generate", { notes: notes.value.trim() }, model.value);
  }

  // ── timeline toolbar: range + note buttons next to the record button ──
  const fps = () => (ctx.store.state.L && ctx.store.state.L.fps) || 30;
  const playF = () => (ctx.timeline && Number.isFinite(ctx.timeline.playhead) ? ctx.timeline.playhead : ctx.ui.get().playhead || 0);
  const fmtF = (f) => (ctx.timeline && ctx.timeline.fmtTC ? ctx.timeline.fmtTC(f) : fmtSec(f / fps()));
  const marks = () => { const m = ctx.ui.get().marks; return m && m.i != null && m.o != null && m.o > m.i ? m : null; };
  const rangeBtn = h("button", { type: "button", class: "btn tb-toggle en-tb-btn", title: T("rangeTip") },
    svgRange(), h("span", { class: "tb-label en-range-label", dir: "auto" }, T("range")));
  const noteBtn = h("button", { type: "button", class: "btn en-tb-btn en-tb-note", title: T("noteTip") },
    icon("claude"), h("span", { class: "tb-label", dir: "auto" }, T("noteShort")));
  rangeBtn.addEventListener("click", () => togglePop(rangeBtn, rangePop));
  // a narrow timeline bar keeps only the icons of these two buttons (the tooltips still say what they do)
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => toolbar.classList.toggle("en-narrow", toolbar.clientWidth < 1180));
    ro.observe(toolbar);
    cleanups.push(() => ro.disconnect());
  }
  noteBtn.addEventListener("click", () => togglePop(noteBtn, notePop));
  const placeButtons = () => {
    const right = toolbar.querySelector(".tb-right");
    if (!right || right.contains(noteBtn)) return !!right;
    const rec = right.querySelector(".tb-rec");
    right.insertBefore(rangeBtn, rec || right.firstChild);
    right.insertBefore(noteBtn, rec || right.firstChild);
    return true;
  };
  if (!placeButtons()) {
    const mo = new MutationObserver(() => { if (placeButtons()) mo.disconnect(); });
    mo.observe(toolbar, { childList: true, subtree: true });
    cleanups.push(() => mo.disconnect());
  }
  const paintRange = () => {
    const m = marks();
    rangeBtn.setAttribute("aria-pressed", String(!!m || dragging));
    rangeBtn.querySelector(".en-range-label").textContent = m ? `${fmtSec((m.o - m.i) / fps())}` : T("range");
  };
  cleanups.push(ctx.ui.on((s, c) => { if (c && "marks" in c) paintRange(); }));

  // popovers
  let pop = null;
  function closePop() { if (pop) { pop.el.remove(); document.removeEventListener("pointerdown", pop.away, true); pop = null; } }
  function togglePop(anchor, build) {
    if (pop && pop.anchor === anchor) return closePop();
    closePop();
    const el = build();
    el.classList.add("en-pop", "glass");
    document.body.append(el);
    const r = anchor.getBoundingClientRect();
    const w = el.offsetWidth, hh = el.offsetHeight;
    el.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
    el.style.top = `${Math.max(8, r.top - hh - 8)}px`;
    const away = (e) => { if (!el.contains(e.target) && !anchor.contains(e.target)) closePop(); };
    document.addEventListener("pointerdown", away, true);
    pop = { el, anchor, away };
    const f = el.querySelector("textarea, input");
    if (f) f.focus();
  }
  cleanups.push(closePop);

  function rangePop() {
    const el = h("div", { class: "en-range-pop", dir: document.documentElement.dir || "rtl" });
    const row = h("div", { class: "en-chips" });
    for (const n of [5, 10, 15, 20, 30]) {
      const b = h("button", { type: "button", class: "en-chipbtn" }, T("rangeSec", { n }));
      b.addEventListener("click", () => {
        const a = Math.round(playF()), total = ctx.store.state.L.total || a + n * fps();
        ctx.ui.set({ marks: { i: a, o: Math.min(total, a + Math.round(n * fps())) } });
        closePop();
      });
      row.append(b);
    }
    const drag = h("button", { type: "button", class: "en-btn primary" }, T("rangeDrag"));
    drag.addEventListener("click", () => { closePop(); startDrag(); });
    const clear = h("button", { type: "button", class: "en-link" }, T("rangeClear"));
    clear.addEventListener("click", () => { ctx.ui.set({ marks: null }); closePop(); });
    el.append(h("p", { class: "en-pop-tip" }, T("rangeTip")), row, h("div", { class: "en-row" }, drag, marks() ? clear : null));
    return el;
  }

  // drag on the timeline to set the range (the timeline draws it like its own in/out marks)
  let dragging = false;
  function startDrag() {
    const tl = ctx.timeline;
    if (!tl || !tl.el || !tl.el.lanes) return;
    dragging = true; paintRange();
    const cover = h("div", { class: "en-range-cover" });
    timelineEl.append(cover);
    const frameAt = (ev) => {
      const b = tl.toBand(ev.clientX, ev.clientY);
      return Math.max(0, Math.round(tl.view.f0 + b.x / tl.view.ppf));
    };
    let a = null;
    cover.addEventListener("pointerdown", (e) => { e.preventDefault(); cover.setPointerCapture(e.pointerId); a = frameAt(e); ctx.ui.set({ marks: { i: a, o: a + 1 } }); });
    cover.addEventListener("pointermove", (e) => { if (a === null) return; const b = frameAt(e); ctx.ui.set({ marks: { i: Math.min(a, b), o: Math.max(a, b) } }); });
    const end = () => { cover.remove(); dragging = false; paintRange(); window.removeEventListener("keydown", esc, true); };
    const esc = (e) => { if (e.key === "Escape") { e.stopPropagation(); end(); } };
    cover.addEventListener("pointerup", () => { end(); if (marks()) togglePop(noteBtn, notePop); });
    window.addEventListener("keydown", esc, true);
  }

  function notePop() {
    const m = marks();
    const at = m ? T("noteRange", { a: fmtF(m.i), b: fmtF(m.o) }) : T("noteAt", { t: fmtF(playF()) });
    const ta = h("textarea", { class: "en-input", rows: "3", placeholder: T("notePh"), dir: "auto" });
    const model = modelSelect("editnow.model.note", "sonnet");
    const send = h("button", { type: "button", class: "en-btn primary" }, T("send"));
    const go = async () => {
      const text = ta.value.trim();
      if (!text) return ta.focus();
      send.disabled = true;
      const f0 = m ? m.i : playF(), f1 = m ? m.o : playF();
      const s0 = Math.round((f0 / fps()) * 100) / 100, s1 = Math.round((f1 / fps()) * 100) / 100;
      const where = m ? `[on the timeline from ${fmtF(m.i)} to ${fmtF(m.o)} = ${s0}–${s1} s]` : `[on the timeline at ${fmtF(f0)} = ${s0} s]`;
      const picks = clipsBetween(f0, Math.max(f1, f0 + 1)).map((id) => ({ kind: "clip", ids: [id], label: "", s: s0, e: s1 }));
      const r = await post(api("/api/assistant/send"), { text: `${where}\n${text}`, model: model.value, queue: true, ...(picks.length ? { picks: picks.slice(0, 8) } : {}) });
      send.disabled = false;
      if (r.s === 202) { closePop(); toast(T("sent")); shell.setPanel("assistant"); }
      else toast(r.s === 412 ? T("noClaude") : `${T("sendFailed")} (${r.j.error || r.s})`, { kind: "warn" });
    };
    send.addEventListener("click", go);
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); } e.stopPropagation(); });
    return h("div", { class: "en-note-pop", dir: document.documentElement.dir || "rtl" },
      h("div", { class: "en-note-head" }, icon("claude"), h("strong", null, T("note")), h("span", { class: "en-note-at", "data-latin": "" }, at)),
      ta, h("div", { class: "en-row en-note-foot" }, model, send));
  }
  function clipsBetween(a, b) {
    const { p, L } = ctx.store.state;
    const out = [];
    for (const c of (p && p.spine) || []) {
      const r = L.index && L.index.get(c.id);
      if (r && r.start < b && r.end > a) out.push(c.id);
    }
    return out;
  }

  refresh();
  const onFocus = () => refresh();
  window.addEventListener("focus", onFocus);
  cleanups.push(() => window.removeEventListener("focus", onFocus), () => clearTimeout(pollT), () => clearTimeout(reloadArmed));
  return () => { for (const c of cleanups) try { c(); } catch {} };
}

function svgRange() {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "en-ic"); s.setAttribute("aria-hidden", "true");
  s.innerHTML = '<path d="M5 5v14M19 5v14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 12h8M8 12l2.5-2.5M8 12l2.5 2.5M16 12l-2.5-2.5M16 12l-2.5 2.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  return s;
}
