// Editnow Pro — home: a big «create project» banner and the projects as cards (CapCut style).
import { h } from "../dom.js";
import { dialog } from "../dialog.js";
import { openMenu } from "../menu.js";
import { toast } from "../toast.js";
import { pageUrl } from "../../net.js";
import { T, fmtSec } from "./strings.js";

const post = (url, body) => fetch(url, {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}),
}).then(async (r) => ({ s: r.status, j: await r.json().catch(() => ({})) }), () => ({ s: 0, j: {} }));
const PLUS = '<svg viewBox="0 0 24 24" class="en-ic" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" opacity=".9"/><path d="M12 7v10M7 12h10" stroke="#0b1d24" stroke-width="2.2" stroke-linecap="round"/></svg>';
const DOTS = '<svg viewBox="0 0 24 24" class="en-ic" aria-hidden="true"><circle cx="6" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="18" cy="12" r="1.7" fill="currentColor"/></svg>';
const HOME = '<svg viewBox="0 0 24 24" class="en-ic" aria-hidden="true"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" fill="currentColor"/></svg>';

export function mountHome(root, ctx) {
  const client = ctx.projects;
  const search = h("input", { type: "search", class: "en-search", placeholder: T("search") });
  const grid = h("div", { class: "en-grid" });
  const empty = h("p", { class: "en-empty" }, T("noProjects"));
  const banner = h("button", { type: "button", class: "en-banner" },
    h("span", { class: "en-banner-ic", html: PLUS }),
    h("span", { class: "en-banner-words" }, h("strong", null, T("newProject")), h("small", null, T("newProjectSub"))));
  banner.addEventListener("click", () => newProject(ctx));
  const side = h("nav", { class: "en-home-side" },
    h("button", { type: "button", class: "en-side-item", "aria-current": "page" }, h("span", { html: HOME }), h("span", null, T("home"))));
  const main = h("div", { class: "en-home-main" },
    banner,
    h("div", { class: "en-home-bar" }, h("h2", null, T("projects")), search),
    grid, empty);
  const el = h("div", { class: "en-home" }, side, main);
  root.append(el);

  let list = [];
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const rows = list.filter((p) => !p.hidden && (!q || String(p.name || p.folder).toLowerCase().includes(q)));
    grid.replaceChildren(...rows.map(card));
    empty.hidden = rows.length > 0;
  };
  function card(p) {
    const name = p.name || p.folder;
    const busy = p.status === "preparing" || p.phase === "running";
    const pct = p.progress && Number.isFinite(p.progress.pct) ? ` ${Math.round(p.progress.pct)}%` : "";
    const img = p.thumb ? h("img", { src: p.thumb, alt: "", loading: "lazy", draggable: "false" }) : h("div", { class: "en-thumb-none" });
    const more = h("button", { type: "button", class: "en-card-more", "aria-label": T("menu"), html: DOTS });
    const c = h("div", { class: ["en-pcard", p.wide === false && "tall"], tabindex: "0", role: "button" },
      h("div", { class: "en-thumb" }, img, busy ? h("span", { class: "en-chip" }, T("preparing") + pct) : null, more),
      h("div", { class: "en-pname", dir: "auto" }, name),
      h("div", { class: "en-pmeta" }, [dateOf(p.modified || p.created), Number.isFinite(p.durationSec) ? fmtSec(p.durationSec) : ""].filter(Boolean).join(" · ")));
    const go = () => { location.href = pageUrl(p.folder); };
    c.addEventListener("click", (e) => { if (!more.contains(e.target)) go(); });
    c.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    more.addEventListener("click", (e) => {
      e.stopPropagation();
      openMenu(more, [
        { label: T("open"), run: go },
        { label: T("duplicate"), run: () => duplicate(p) },
        { label: T("reveal"), run: () => post(`/api/projects/${encodeURIComponent(p.folder)}/reveal`) },
        { sep: true },
        { label: T("trash"), danger: true, run: () => trash(p) },
      ]);
    });
    return c;
  }
  async function duplicate(p) {
    const inp = h("input", { type: "text", class: "en-input", value: T("copyOf", { name: p.name || p.folder }) });
    const r = await dialog({ title: T("duplicate"), content: h("label", { class: "en-field" }, h("span", null, T("dupName")), inp), primary: { label: T("duplicate") }, secondary: { label: T("cancel") }, onMount: () => { inp.focus(); inp.select(); } });
    if (r !== "primary" || !inp.value.trim()) return;
    const res = await post("/api/editnow/duplicate", { folder: p.folder, name: inp.value.trim() });
    if (res.s !== 200) return toast(res.j.error === "exists" ? "lib.err.exists" : "lib.folder.failed", { kind: "warn" });
    client.refresh();
  }
  async function trash(p) {
    const r = await dialog({ title: T("trash"), body: T("trashAsk", { name: p.name || p.folder }), primary: { label: T("trash"), danger: true }, secondary: { label: T("cancel") } });
    if (r !== "primary") return;
    const res = await post(`/api/projects/${encodeURIComponent(p.folder)}/trash`);
    if (res.s !== 200) toast(res.j.error || "lib.folder.failed", { kind: "warn" });
    client.refresh();
  }
  search.addEventListener("input", render);
  const off = client ? client.on((d) => { list = (d && d.projects) || []; render(); }) : () => {};
  if (client) client.refresh();
  return { el, destroy() { off(); el.remove(); } };
}

function dateOf(iso) {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "";
  return d.toLocaleDateString(document.documentElement.lang === "en" ? "en-GB" : "ar-SY-u-nu-latn", { day: "numeric", month: "short", year: "numeric" });
}

// ── new project: name · video · separate mic audio · CapCut captions ──
export async function newProject(ctx) {
  const st = { video: null, audio: null, capcut: "" };
  const name = h("input", { type: "text", class: "en-input", maxlength: "80", placeholder: T("npName") });
  const vLabel = h("span", { class: "en-file" }, T("none"));
  const aLabel = h("span", { class: "en-file" }, T("none"));
  const pick = async (kind, label, key) => {
    const r = await post("/api/editnow/pick", { kind, title: kind === "video" ? T("pickVideo") : T("pickAudio") });
    if (!r.j || !r.j.path) return;
    st[key] = r.j.path;
    label.textContent = r.j.name;
    label.title = r.j.path;
    if (key === "video" && !name.value.trim()) name.value = r.j.name.replace(/\.[^.]+$/, "");
    if (key === "audio") aClear.hidden = false;
  };
  const vBtn = h("button", { type: "button", class: "en-btn" }, T("pickVideo"));
  vBtn.addEventListener("click", () => pick("video", vLabel, "video"));
  const aBtn = h("button", { type: "button", class: "en-btn" }, T("pickAudio"));
  aBtn.addEventListener("click", () => pick("audio", aLabel, "audio"));
  const aClear = h("button", { type: "button", class: "en-link", hidden: true }, T("remove"));
  aClear.addEventListener("click", () => { st.audio = null; aLabel.textContent = T("none"); aClear.hidden = true; });

  const err = h("p", { class: "en-err", hidden: true });
  const body = h("div", { class: "en-form" },
    h("label", { class: "en-field" }, h("span", null, T("npName")), name),
    h("div", { class: "en-field" }, h("span", null, T("npVideo")), h("div", { class: "en-row" }, vBtn, vLabel)),
    h("div", { class: "en-field" }, h("span", null, T("npAudio")), h("div", { class: "en-row" }, aBtn, aLabel, aClear)),
    h("div", { class: "en-field" }, h("span", null, T("npCapcut")), h("small", { class: "en-help en-auto" }, T("capcutAuto"))),
    err);
  for (;;) {
    const r = await dialog({ title: T("npTitle"), content: body, wide: true, primary: { label: T("create") }, secondary: { label: T("cancel") }, onMount: () => name.focus() });
    if (r !== "primary") return null;
    err.hidden = true;
    if (!st.video) { err.textContent = T("needVideo"); err.hidden = false; continue; }
    if (!name.value.trim()) { err.textContent = T("needName"); err.hidden = false; continue; }
    const res = await post("/api/editnow/new", { video: st.video, name: name.value.trim(), audio: st.audio });
    if (res.s !== 202) {
      err.textContent = res.j.error === "exists" ? T("existsHelp", { name: name.value.trim() }) : `${T("failed")}: ${res.j.error || res.s}`;
      err.hidden = false;
      continue;
    }
    location.href = pageUrl(res.j.folder);
    return folder;
  }
}
