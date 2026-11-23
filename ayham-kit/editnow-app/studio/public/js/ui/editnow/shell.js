// Editnow Pro — the new view. Same contract as the classic shell (slots, setPanel, setSaveState…), so every panel,
// the viewer, the timeline and the toolbar mount exactly as before; only the layout and the top bar are new.
//   top bar · [left panel with tabs] [player] [Claude / properties] · divider · timeline toolbar · timeline
//   layout "v" (vertical videos): the player becomes a tall column on the side, CapCut style.
// Every side panel can be minimized to a thin rail or maximized over the work area; widths and the timeline height
// are dragged and remembered.
import { h, raf, installGlassLight } from "../dom.js";
import { langDir, otherLang, LANG_KEY } from "../i18n.js";
import { openMenu } from "../menu.js";
import { runCommand } from "../../state/commands.js";
import { apiFor } from "../../net.js";
import {
  openShortcuts, openPhone, timelineHeight, effectiveTrack, breakpoint, TRACK_ORDER, frameMinFor, PHONE_READY,
} from "../shell-classic.js";
import { T } from "./strings.js";
import { mountHome } from "./home.js";
import { mountFlow } from "./flow.js";
import { IC, icon } from "./icons.js";
export { IC, icon };

const LS = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};


const RENAME = (p, _L, { name }) => (p.name === name ? { p } : { p: { ...p, name } });
RENAME.label = "hd.rename";

function mountShell(root, ctx, o = {}) {
  const { store, ui } = ctx;
  const cleanups = [];
  const projKey = ctx.folder || "default";
  const isRoot = ctx.mode === "root";
  const p0 = (store.state && store.state.p) || {};
  const meta0 = p0.meta || {};
  const rawCut = !ctx.empty && !!(meta0.raw && !meta0.raw.cut);

  // ── state ──
  const tall = (p0.height || 0) > (p0.width || 0);
  const st = {
    layout: LS.get(`editnow.layout.${projKey}`, tall ? "v" : "h"),
    left: LS.get("editnow.left", "open"),         // open | min | max
    right: LS.get("editnow.right", "open"),
    leftW: LS.get("editnow.leftW", 380),
    rightW: LS.get("editnow.rightW", 360),
    rightTab: LS.get("editnow.rightTab", "claude"), // claude | props
    vplayerW: LS.get("editnow.vplayerW", null),
    leftTab: null,
  };
  // V2: only what his flow needs (media · text · storyboard); the cut panel only for an old raw import
  const TABS = ["files", "transcript", "plan", ...(rawCut ? ["cut"] : [])];
  const TAB_LABEL = { library: "tabLibrary", files: "tabFiles", transcript: "tabTranscript", plan: "tabPlan", inspire: "tabInspire", cut: "tabCut" };
  const TAB_ICON = { library: "library", files: "files", transcript: "text", plan: "plan", inspire: "inspire", cut: "cut" };
  const want = ui.get().panel;
  st.leftTab = TABS.includes(want) ? want : rawCut ? "cut" : "transcript";
  st.rightTab = "claude";

  // ── top bar ──
  const btn = (cls, kids, onClick, title) => {
    const b = h("button", { type: "button", class: cls, title: title || null, "aria-label": title || null }, kids);
    if (onClick) b.addEventListener("click", onClick);
    return b;
  };
  const brand = btn("en-brand", [icon("logo", "en-logo"), h("span", { class: "en-brand-name" }, T("brand"))],
    () => { if (!ctx.empty) location.href = "/"; }, T("home"));
  const menuBtn = btn("en-btn en-menu", [h("span", null, T("menu")), icon("chevron")], () => openMainMenu(menuBtn));
  const nameBtn = h("button", { type: "button", class: "hd-name en-name" });
  const saveDot = h("span", { class: "save-dot", "data-state": "saved" });
  const saveText = h("span", { class: "save-text" }, T("saved"));
  const saveEl = h("button", { type: "button", class: "hd-save en-save", "data-state": "saved", on: { click: () => o.onVersions && o.onVersions() } }, saveDot, saveText);
  const undoBtn = btn("en-icbtn", icon("undo"), () => runCommand("undo"), T("undo"));
  const redoBtn = btn("en-icbtn", icon("redo"), () => runCommand("redo"), T("redo"));
  const layoutBtn = btn("en-icbtn en-layout", icon(st.layout === "v" ? "layoutV" : "layoutH"), () => {
    st.layout = st.layout === "v" ? "h" : "v";
    LS.set(`editnow.layout.${projKey}`, st.layout);
    layoutBtn.replaceChildren(icon(st.layout === "v" ? "layoutV" : "layoutH"));
    apply();
  }, T("layout"));
  const exportBtn = btn("en-export", [icon("export"), h("span", null, T("export"))], () => o.onExport && o.onExport());
  const steps = h("div", { class: "en-steps" });
  // the classic header is kept hidden: «open clips» and a few modules still look for .hd-center
  const stub = h("div", { class: "hd en-stub", hidden: true }, h("div", { class: "hd-left" }), h("div", { class: "hd-center" }), h("div", { class: "hd-right" }));
  const top = h("header", { class: "en-top" },
    h("div", { class: "en-top-start" }, brand, menuBtn),
    h("div", { class: "en-top-mid" }, ctx.empty ? null : steps),
    h("div", { class: "en-top-end" }, ctx.empty ? null : [h("span", { class: "en-title" }, nameBtn, saveEl), undoBtn, redoBtn, layoutBtn, exportBtn]),
    stub);

  // ── left panel ──
  const panes = {};
  for (const k of ["library", "transcript", "files", "plan", "inspire", "assistant", "cut"])
    panes[k] = h("div", { class: "panel-pane", "data-pane": k, ...(k === "library" || k === "files" || k === "inspire" ? { "data-drop": k } : {}) });
  const tabBar = h("div", { class: "en-tabs", role: "tablist" });
  const tabBtns = {};
  for (const k of TABS) {
    const b = btn("en-tab", [icon(TAB_ICON[k]), h("span", null, T(TAB_LABEL[k]))], () => setLeftTab(k), T(TAB_LABEL[k]));
    b.dataset.tab = k;
    tabBtns[k] = b;
    tabBar.append(b);
  }
  const leftTools = h("div", { class: "en-ptools" },
    btn("en-icbtn sm", icon("min"), () => setSide("left", st.left === "min" ? "open" : "min"), T("minimize")),
    btn("en-icbtn sm en-maxbtn", icon("max"), () => setSide("left", st.left === "max" ? "open" : "max"), T("maximize")));
  const leftBody = h("div", { class: "en-pbody" }, panes.library, panes.transcript, panes.files, panes.plan, panes.inspire, panes.cut);
  const left = h("aside", { class: "panel en-left en-card", "data-slot": "panel" }, h("div", { class: "en-phead" }, tabBar, leftTools), leftBody);

  // ── player ──
  const viewer = h("main", { class: "viewer-col en-viewer", "data-slot": "viewer", "data-drop": "viewer" });
  const viewerCard = h("section", { class: "en-player en-card" }, viewer);

  // ── right panel: Claude + properties ──
  const inspector = h("aside", { class: "inspector en-insp", "data-slot": "inspector" });
  const jobBox = h("div", { class: "en-jobs" });
  const claudeBody = h("div", { class: "en-claude" }, jobBox, panes.assistant);
  const rTabs = {
    claude: btn("en-tab", [icon("claude"), h("span", null, T("claude"))], () => setRightTab("claude", true), T("claude")),
    props: btn("en-tab", [icon("props"), h("span", null, T("props"))], () => setRightTab("props", true), T("props")),
  };
  const rightTools = h("div", { class: "en-ptools" },
    btn("en-icbtn sm", icon("min"), () => setSide("right", st.right === "min" ? "open" : "min"), T("minimize")),
    btn("en-icbtn sm en-maxbtn", icon("max"), () => setSide("right", st.right === "max" ? "open" : "max"), T("maximize")));
  const right = h("aside", { class: "en-right en-card" },
    h("div", { class: "en-phead" }, h("div", { class: "en-tabs" }, rTabs.claude), rightTools),
    h("div", { class: "en-pbody" }, claudeBody, inspector));

  // ── resizers, timeline ──
  const vdivL = h("div", { class: "en-vdiv", "data-side": "left", role: "separator", "aria-orientation": "vertical" });
  const vdivR = h("div", { class: "en-vdiv", "data-side": "right", role: "separator", "aria-orientation": "vertical" });
  const divider = h("div", { class: "tl-divider en-hdiv", role: "separator", "aria-orientation": "horizontal" });
  const toolbar = h("div", { class: "toolbar en-toolbar", "data-slot": "toolbar", dir: "ltr" });
  const timeline = h("div", { class: "timeline en-timeline", "data-slot": "timeline", "data-drop": "timeline", dir: "ltr" });
  const work = h("div", { class: "en-work" }, left, vdivL, viewerCard, vdivR, right);

  root.replaceChildren();
  root.classList.add("shell");
  root.dataset.view = "editnow";
  document.documentElement.dataset.view = "editnow";
  if (ctx.empty) root.dataset.empty = "1"; else delete root.dataset.empty;
  root.append(top, work, divider, toolbar, timeline);

  let home = null;
  if (ctx.empty) {
    work.hidden = divider.hidden = toolbar.hidden = timeline.hidden = true;
    home = mountHome(root, ctx);
  }

  // ── behaviour ──
  function setLeftTab(k) {
    if (!TABS.includes(k)) return;
    st.leftTab = k;
    if (st.left === "min") st.left = "open";
    LS.set("editnow.left", st.left);
    o.onPanel && o.onPanel(k);
    if (ui.get().panel !== k) ui.set({ panel: k, _shell: 1 });
    apply();
  }
  function setRightTab(k, user) {
    st.rightTab = k;
    LS.set("editnow.rightTab", k);
    if (st.right === "min") st.right = "open";
    if (k === "claude") { o.onPanel && o.onPanel("assistant"); ui.set({ panel: "assistant" }); }
    else if (k === "props") { ui.set({ inspectorOpen: true }); }
    apply();
  }
  function setSide(side, v) {
    st[side] = v;
    if (v === "max") st[side === "left" ? "right" : "left"] = st[side === "left" ? "right" : "left"] === "max" ? "open" : st[side === "left" ? "right" : "left"];
    LS.set(`editnow.${side}`, v);
    if (side === "right" && v !== "min" && st.rightTab === "claude") o.onPanel && o.onPanel("assistant");
    apply();
  }
  function apply() {
    root.dataset.layout = st.layout;
    root.dataset.left = st.left;
    root.dataset.right = st.right;
    root.dataset.panel = st.left !== "min" || st.right !== "min" ? "push" : "none";
    root.dataset.inspector = st.rightTab === "props" && st.right !== "min" ? "open" : "closed";
    for (const [k, b] of Object.entries(tabBtns)) b.setAttribute("aria-selected", String(k === st.leftTab));
    for (const [k, b] of Object.entries(rTabs)) b.setAttribute("aria-selected", String(k === st.rightTab));
    for (const [k, el] of Object.entries(panes)) if (k !== "assistant") el.hidden = k !== st.leftTab;
    claudeBody.hidden = st.rightTab !== "claude";
    inspector.hidden = st.rightTab !== "props";
    left.dataset.mode = st.leftTab;
    for (const el of [left, right]) {
      const s = el === left ? st.left : st.right;
      const mb = el.querySelector(".en-maxbtn");
      mb.replaceChildren(icon(s === "max" ? "unmax" : "max"));
      mb.title = T(s === "max" ? "restore" : "maximize");
    }
    relayout();
  }

  // grid columns: computed here so min/max/drag all meet in one place
  // grid order — h: left | div | player | div | right ;  v: left | div | right | div | tall player
  function columns(vw) {
    const W = document.documentElement.clientWidth;
    const rail = 52;
    const lw = st.left === "min" ? rail : Math.max(260, Math.min(st.leftW, W * 0.45));
    const rw = st.right === "min" ? rail : Math.max(280, Math.min(st.rightW, W * 0.45));
    const fr = "minmax(0,1fr)";
    const size = { left: `${lw}px`, vl: "6px", viewer: fr, vr: "6px", right: `${rw}px` };
    if (st.layout === "v") { size.right = st.right === "min" ? `${rail}px` : fr; size.viewer = `${vw}px`; if (st.right === "min") size.left = st.left === "min" ? `${rail}px` : fr; }
    if (st.left === "max" || st.right === "max") {
      const big = st.left === "max" ? "left" : "right", other = big === "left" ? "right" : "left";
      for (const k of Object.keys(size)) size[k] = "0px";
      size[big] = fr;
      if (st[other] === "min") size[other] = `${rail}px`;
    }
    const order = st.layout === "v" ? ["left", "vl", "right", "vr", "viewer"] : ["left", "vl", "viewer", "vr", "right"];
    return order.map((k) => size[k]).join(" ");
  }
  let lastKey = "";
  function relayout() {
    const W = document.documentElement.clientWidth, H = document.documentElement.clientHeight;
    const bp = breakpoint(W);
    if (root.dataset.bp !== bp) root.dataset.bp = bp;
    const tl = ctx.timeline;
    const d = ui.get().timelineH;
    const size = ui.get().trackSize || "m";
    const eff = effectiveTrack(size, H, d, (k) => (tl && typeof tl.preferredHeight === "function" ? tl.preferredHeight(k) : null));
    const compact = eff !== size;
    if (ui.get().trackEff !== eff || !!ui.get().autoCompact !== compact) ui.set({ trackEff: eff, autoCompact: compact });
    const pref = tl ? (tl.preferredHeight ? tl.preferredHeight(eff) : typeof tl.fitHeight === "function" ? tl.fitHeight() : null) : null;
    const tlH = timelineHeight(H, pref, d);
    const auto = Math.round(Math.max(300, (H - 120) * 9 / 16 + 40));
    const vw = Math.round(Math.min(W * 0.5, Math.max(260, st.vplayerW || auto)));
    const cols = columns(vw);
    const key = `${W}|${H}|${tlH}|${cols}|${st.layout}`;
    if (key === lastKey) return;
    lastKey = key;
    root.style.setProperty("--tl-h", `${tlH}px`);
    root.style.setProperty("--en-cols", cols);
    root.style.setProperty("--panel-shown", "0px");
    root.style.setProperty("--insp-shown", "0px");
    o.onLayout && o.onLayout();
  }

  // vertical dividers: drag to resize the side panels
  for (const dv of [vdivL, vdivR]) {
    dv.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      dv.setPointerCapture(e.pointerId);
      const side = dv.dataset.side;
      const x0 = e.clientX;
      // in the vertical layout the second divider sizes the tall player instead of the Claude panel
      const target = side === "left" ? "leftW" : st.layout === "v" ? "vplayerW" : "rightW";
      const w0 = target === "vplayerW" ? viewerCard.getBoundingClientRect().width : st[target];
      const rtl = getComputedStyle(root).direction === "rtl";
      const move = (ev) => {
        let dx = ev.clientX - x0;
        if (rtl) dx = -dx;
        st[target] = Math.round(target === "leftW" ? w0 + dx : w0 - dx);
        lastKey = "";
        relayout();
      };
      const up = () => {
        dv.removeEventListener("pointermove", move);
        dv.removeEventListener("pointerup", up);
        LS.set("editnow.leftW", st.leftW);
        LS.set("editnow.rightW", st.rightW);
        LS.set("editnow.vplayerW", st.vplayerW || null);
      };
      dv.addEventListener("pointermove", move);
      dv.addEventListener("pointerup", up);
    });
  }
  // timeline height: same drag as before (double-click = automatic)
  divider.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    divider.setPointerCapture(e.pointerId);
    const y0 = e.clientY, h0 = timeline.getBoundingClientRect().height;
    divider.classList.add("dragging");
    const move = (ev) => { ui.set({ timelineH: Math.round(h0 - (ev.clientY - y0)) }); lastKey = ""; relayout(); };
    const up = () => {
      divider.classList.remove("dragging");
      divider.removeEventListener("pointermove", move);
      divider.removeEventListener("pointerup", up);
    };
    divider.addEventListener("pointermove", move);
    divider.addEventListener("pointerup", up);
  });
  divider.addEventListener("dblclick", () => { ui.set({ timelineH: null }); lastKey = ""; relayout(); });

  // name + save state
  nameBtn.addEventListener("click", () => {
    if (o.onName) return o.onName(nameBtn);
    rename();
  });
  function rename() {
    if (ctx.empty || ctx.readOnly || !nameBtn.isConnected) return;
    const inp = h("input", { type: "text", class: "hd-name-input", value: store.state.p.name || "", maxlength: "120" });
    nameBtn.replaceWith(inp);
    inp.focus(); inp.select();
    let done = false;
    const end = (ok) => {
      if (done) return;
      done = true;
      const v = inp.value.trim();
      inp.replaceWith(nameBtn);
      if (ok && v && v !== store.state.p.name) ctx.ctl.apply(RENAME, { name: v }, "hd.rename");
      update();
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); end(true); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(false); }
    });
    inp.addEventListener("blur", () => end(true));
  }
  function update() {
    const name = ctx.empty ? T("brand") : store.state.p.name || T("brand");
    if (nameBtn.textContent !== name) nameBtn.textContent = name;
    const title = ctx.empty ? T("brand") : `${name} · ${T("brand")}`;
    if (document.title !== title) document.title = title;
    undoBtn.disabled = !store.canUndo();
    redoBtn.disabled = !store.canRedo();
  }
  let saveState = ctx.empty ? "readonly" : "saved", progress = null;

  function openMainMenu(anchor) {
    const items = [];
    if (!ctx.empty) items.push({ label: T("home"), run: () => { location.href = "/"; } }, { sep: true });
    if (ctx.appearance) {
      const dark = ctx.appearance.mode() !== "light";
      items.push({ label: T(dark ? "lightMode" : "darkMode"), run: () => ctx.appearance.set(dark ? "light" : "dark") });
    }
    items.push({
      label: T("language"), run: () => {
        try { localStorage.setItem(LANG_KEY, otherLang()); } catch { return; }
        o.beforeLang && o.beforeLang();
        const u = new URL(location.href); u.searchParams.delete("lang"); location.replace(u.href);
      },
    });
    items.push({ label: T("shortcuts"), run: () => openShortcuts() });
    if (!ctx.empty && o.onVersions) items.push({ label: T("versions"), run: () => o.onVersions() });
    openMenu(anchor, items);
  }

  const onResize = raf(() => { lastKey = ""; relayout(); });
  window.addEventListener("resize", onResize);
  cleanups.push(() => window.removeEventListener("resize", onResize));
  cleanups.push(store.on("change", update), store.on("saved", update));
  cleanups.push(ui.on((s, changed) => {
    if (changed && "panel" in changed && !("_shell" in changed)) {
      const p = changed.panel;
      if (p === "assistant") { if (st.rightTab !== "claude" || st.right === "min") { st.rightTab = "claude"; if (st.right === "min") st.right = "open"; o.onPanel && o.onPanel("assistant"); apply(); } }
      else if (p && TABS.includes(p) && p !== st.leftTab) { st.leftTab = p; if (st.left === "min") st.left = "open"; o.onPanel && o.onPanel(p); apply(); }
    }
    if (changed && "inspectorOpen" in changed && changed.inspectorOpen && st.rightTab !== "props") { /* properties stay one click away */ }
    if (changed && ("trackSize" in changed || "hidden" in changed)) { lastKey = ""; requestAnimationFrame(relayout); }
  }));
  cleanups.push(installGlassLight(document));

  const api = {
    root,
    slots: {
      panel: left, panelLibrary: panes.library, panelTranscript: panes.transcript, panelFiles: panes.files,
      panelPlan: panes.plan, panelInspire: panes.inspire, panelAssistant: panes.assistant, panelCut: panes.cut,
      viewer, inspector, toolbar, timeline,
    },
    modes: [...TABS, "assistant"],
    header: {
      panelSeg: { set() {}, el: tabBar }, assistBtn: { el: rTabs.claude }, undoBtn: { el: undoBtn, setDisabled: (v) => (undoBtn.disabled = v) },
      redoBtn: { el: redoBtn, setDisabled: (v) => (redoBtn.disabled = v) }, nameBtn, saveEl,
      phoneBtn: { el: h("span"), setDisabled() {} }, exportBtn: { el: exportBtn, setDisabled: (v) => (exportBtn.disabled = v) }, inspBtn: { el: rTabs.props, set() {} },
    },
    bp: () => root.dataset.bp,
    setPanel(k) {
      if (k === null) { setSide("left", "min"); return; }
      if (k === "assistant") { setRightTab("claude"); return; }
      setLeftTab(k);
    },
    setInspector() { /* V2: no properties panel; Claude does those changes */ },
    setSaveState(s) {
      saveState = s;
      if (progress !== null) return;
      saveEl.dataset.state = s; saveDot.dataset.state = s;
      saveText.textContent = T(s === "saving" ? "saving" : s === "failed" ? "saveFailed" : "saved");
      saveEl.hidden = s === "readonly" || !!ctx.empty;
    },
    setProgress(t) {
      progress = t == null ? null : String(t);
      if (progress === null) return api.setSaveState(saveState);
      saveEl.hidden = false; saveEl.dataset.state = "saving"; saveDot.dataset.state = "saving"; saveText.textContent = progress;
    },
    rename,
    update,
    relayout: () => { lastKey = ""; relayout(); },
    openShortcuts,
    openPhone,
    closeDrawer() { if (st.left === "max" || st.right === "max") { if (st.left === "max") setSide("left", "open"); if (st.right === "max") setSide("right", "open"); return true; } return false; },
    destroy() { for (const c of cleanups) try { c(); } catch {} root.replaceChildren(); if (home) home.destroy(); },
  };

  // Escape closes a maximized panel
  const onKey = (e) => { if (e.key === "Escape" && (st.left === "max" || st.right === "max") && !e.target.closest("input,textarea,[contenteditable]")) api.closeDrawer(); };
  window.addEventListener("keydown", onKey);
  cleanups.push(() => window.removeEventListener("keydown", onKey));

  root.dataset.bp = "";
  api.setSaveState(saveState);
  apply();
  update();
  // mount both sides: the left tab's panel and Claude
  queueMicrotask(() => {
    if (ctx.empty) return;
    o.onPanel && o.onPanel(st.leftTab);
    if (st.rightTab === "claude") o.onPanel && o.onPanel("assistant");
    ui.set({ panel: st.right !== "min" && st.rightTab === "claude" ? "assistant" : st.leftTab });
    // the Claude box must not steal the keyboard on open (Space = play, not a space in the chat)
    let touched = false;
    const mark = () => { touched = true; };
    window.addEventListener("pointerdown", mark, { once: true, capture: true });
    for (const ms of [200, 900, 2500]) setTimeout(() => {
      const a = document.activeElement;
      if (!touched && a && a !== document.body && (panes.assistant.contains(a) || panes.transcript.contains(a))) a.blur();
    }, ms);
  });
  if (!ctx.empty) {
    fetch(apiFor(ctx.folder, "/api/ayham-mode?on=1"), { method: "POST" }).catch(() => {});
    try { cleanups.push(mountFlow(ctx, { root, steps, jobBox, toolbar, timelineEl: timeline, shell: api, openLeft: (k) => setLeftTab(k), maximizeLeft: () => setSide("left", "max") })); }
    catch (e) { console.warn("[editnow] flow failed to mount", e); }
  }
  return api;
}

export { mountShell, openShortcuts, openPhone, timelineHeight, effectiveTrack, breakpoint, TRACK_ORDER, frameMinFor, PHONE_READY };
