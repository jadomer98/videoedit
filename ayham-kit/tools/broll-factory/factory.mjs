// B-roll Factory: prompts sheet -> meta.ai photo -> vibes.ai video (photo as start frame) -> files named after the sentence.
// Runs for hours unattended, resumes where it stopped, waits out daily limits, keeps the PC awake.
//
//   node factory.mjs login                     open the tool's browser; log in to meta.ai and vibes.ai once, then close it
//   node factory.mjs probe                     (after login) screenshots + control lists of both sites -> probe/   (nothing is generated)
//   node factory.mjs run <prompts.json> [--mode start|startend|auto|manual] [--images-only | --videos-only] [--only 03,07] [--max-hours 10]
//                                       [--cooldown 45] [--res 720p] [--headless]
// Modes (per row "mode", or sheet "mode"): start = 1 photo as start frame (720p) · startend = 2 photos, start + end frame (720p)
//   · auto = Edit image -> Auto animate (Vibes gives 832x464) · manual = Manual animate with video_prompt (832x464)
//
// Output, next to prompts.json: images/ (main photo per sentence + alt/), videos/, rejected/ (had faces), debug/, log.txt, state.json
import { chromium } from "playwright";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = import.meta.dirname;
const PY = process.env.BROLL_PY || "C:/Users/Ayham/Desktop/mattpaige68/ai-video-studio-0.1.0-beta.13/.venv/Scripts/python.exe";
const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (k, d) => { const i = argv.indexOf("--" + k); return i < 0 ? d : (argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : true); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const jitter = (a, b) => Math.round(a + Math.random() * (b - a));

const IMG_SUFFIX = process.env.BROLL_IMG_SUFFIX ?? " Wide 16:9 landscape image. No people, no human faces, no eyes, no text, no letters, no logos, no watermark.";
const VID_SUFFIX = process.env.BROLL_VID_SUFFIX ?? " Slow cinematic camera move, gentle natural motion. No people, no faces and no eyes appear. No text.";
const LIMIT_RE = /(reached (your|the) (daily |)limit|limit reached|out of (credits|generations)|try again (later|tomorrow|in)|come back (later|tomorrow)|too many requests|you've used all|no more (generations|credits))/i;
const ERROR_RE = /(something went wrong|couldn.t (generate|create)|unable to (generate|create)|generation failed|can.t (generate|create) (this|that))/i;

let LOG = null;
function log(...a) {
  const line = `[${new Date().toLocaleString("en-GB")}] ` + a.join(" ");
  console.log(line);
  if (LOG) fs.appendFileSync(LOG, line + "\n");
}

async function openBrowser(headless = false, profile = "profile") {
  const mock = !!process.env.BROLL_MOCK;           // self-test: fake sites, a throw-away profile
  // headed: a normal maximized window that fits his screen (a fixed 1440x900 page did not fit on his laptop)
  const ctx = await chromium.launchPersistentContext(path.join(ROOT, mock ? "selftest/profile" : profile), {
    channel: "chrome", headless, viewport: headless ? { width: 1440, height: 900 } : null, acceptDownloads: true,
    args: ["--disable-blink-features=AutomationControlled", ...(headless ? [] : ["--start-maximized"])],
  });
  if (mock) await (await import("./selftest/mock.mjs")).installMocks(ctx);
  return ctx;
}

// ---------- page helpers ----------
async function firstVisible(cands, timeout = 0) {
  const end = Date.now() + timeout;
  do {
    for (const c of cands) {
      const n = await c.count().catch(() => 0);
      for (let i = 0; i < n; i++) if (await c.nth(i).isVisible().catch(() => false)) return c.nth(i);
    }
    if (timeout) await sleep(500);
  } while (Date.now() < end);
  return null;
}
const btn = (page, re) => page.getByRole("button", { name: re });
async function controls(page) {
  return page.evaluate(() => {
    const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    return [...document.querySelectorAll("button,a,[role=button],[role=menuitem],[role=option],[role=tab],textarea,input,[contenteditable]")]
      .filter(vis).slice(0, 150).map(el => [el.tagName.toLowerCase(), el.getAttribute("role"), (el.innerText || el.value || "").trim().slice(0, 50),
        el.getAttribute("aria-label"), el.getAttribute("placeholder") || el.getAttribute("aria-placeholder") || el.getAttribute("data-placeholder"),
        el.getAttribute("type")].filter(Boolean).join(" | "));
  });
}
async function debugDump(page, dir, name) {
  fs.mkdirSync(dir, { recursive: true });
  const base = path.join(dir, `${Date.now()}-${name}`);
  await page.screenshot({ path: base + ".png" }).catch(() => {});
  fs.writeFileSync(base + ".txt", (await controls(page).catch(() => [])).join("\n"));
  return base + ".png";
}
// BROLL_TRACE=1: screenshot + control list at every step (for fitting the tool to the real sites)
let TRACE_DIR = null, traceN = 0;
async function trace(page, name) {
  if (!process.env.BROLL_TRACE || !TRACE_DIR) return;
  await debugDump(page, TRACE_DIR, `${String(++traceN).padStart(2, "0")}-${name}`);
}
async function pageText(page) { return page.evaluate(() => document.body?.innerText || "").catch(() => ""); }
// siteErrors=false on the Vibes project page: an old "Couldn't generate" tile stays in the grid, and reading it as
// OUR error failed every later sentence (that cost items 9-12 on 2026-11-21). Vibes errors are read per tile instead.
async function checkLimit(page, { siteErrors = true } = {}) {
  const t = await pageText(page);
  const m = t.match(LIMIT_RE);
  if (m) throw Object.assign(new Error("LIMIT: " + m[0]), { code: "LIMIT" });
  if (!siteErrors) return;
  const e = t.match(ERROR_RE);
  if (e) throw Object.assign(new Error("SITE ERROR: " + e[0]), { code: "SITE" });
}
async function mediaSrcs(page, tag) {
  return page.evaluate(tag => {
    const out = [];
    for (const el of document.querySelectorAll(tag)) {
      const r = el.getBoundingClientRect();
      const src = el.currentSrc || el.src || el.querySelector?.("source")?.src || "";
      if (!src || src.startsWith("data:image/svg")) continue;
      out.push({ src, w: el.naturalWidth || el.videoWidth || 0, h: el.naturalHeight || el.videoHeight || 0, vis: r.width > 60 && r.height > 60 });
    }
    return out;
  }, tag);
}
async function pageFetch(page, url, dest) {     // download from inside the page (blob:, data:, or as the page itself)
  const b64 = await page.evaluate(async u => {
    const r = await fetch(u);
    if (!r.ok) throw new Error("fetch " + r.status);
    const buf = new Uint8Array(await r.arrayBuffer());
    let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    return btoa(s);
  }, url);
  fs.writeFileSync(dest, Buffer.from(b64, "base64"));
}
async function saveUrl(page, url, dest) {
  if (url.startsWith("blob:") || url.startsWith("data:")) await pageFetch(page, url, dest);
  else {
    try {
      const r = await page.context().request.get(url, { timeout: 120000, headers: { referer: page.url() } });
      if (!r.ok()) throw new Error(`download ${r.status()}`);
      fs.writeFileSync(dest, await r.body());
    } catch (e) { await pageFetch(page, url, dest); }   // second way: from inside the page
  }
  const size = fs.statSync(dest).size;
  if (size < 10000) throw new Error(`download too small (${size} bytes)`);
  return dest;
}
async function typeInto(page, box, text) {
  await box.click();
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Backspace");
  await page.keyboard.insertText(text);
  await sleep(600);
}
// python checks run without blocking (the photo tab and the video tab keep working meanwhile)
function pyJson(script, args) {
  return new Promise(res => {
    const p = spawn(PY, ["-I", path.join(ROOT, script), ...args], { windowsHide: true });
    let out = "", err = "";
    p.stdout.on("data", d => out += d); p.stderr.on("data", d => err += d);
    p.on("error", e => res({ error: String(e) }));
    p.on("close", () => { try { res(JSON.parse(out.trim().split("\n").pop())); } catch { res({ error: err.slice(-200) }); } });
  });
}
async function faceCheck(file) {
  if (process.env.BROLL_NO_FACECHECK) return { faces: 0 };   // masked people allowed (2026-11-22): the prompt rules carry it
  const r = await pyJson("facecheck.py", [file]);
  return typeof r.faces === "number" ? r : { faces: 0, ...r };
}
// cookie banners and welcome pop-ups: take the privacy-friendly choice and move on
async function dismissDialogs(page) {
  for (let k = 0; k < 3; k++) {
    const b = await firstVisible([btn(page, /decline optional cookies|only allow essential cookies|reject optional/i), btn(page, /^continue$/i)]);
    if (!b) return;
    await b.click().catch(() => {});
    await sleep(1500);
  }
}
const loggedOut = async page => {
  await dismissDialogs(page);
  return !!(await firstVisible([btn(page, /^log ?in$|continue with (facebook|instagram)/i), page.getByRole("link", { name: /^log ?in$/i })]));
};

// ---------- meta.ai: one photo prompt -> up to 4 images ----------
async function metaImage(page, prompt, outMain, altDir, dbg, opts = {}) {
  if (!opts.followUp) {                          // a new chat for every sentence (clean); the end frame follows up in the same chat
    await page.goto("https://www.meta.ai/", { waitUntil: "domcontentloaded", timeout: 90000 });
    await sleep(jitter(5000, 8000));
  }
  if (await loggedOut(page)) throw Object.assign(new Error("not logged in to meta.ai"), { code: "LOGIN" });
  // the chat box (real UI: a contenteditable div role=textbox at the bottom). Inside a chat there is also a
  // "Conversation title" input: never type there.
  const box = await firstVisible([
    page.locator('[data-testid="composer-input"]').last(),
    page.locator('div[role="textbox"][contenteditable="true"]').last(),
    page.locator('input[aria-label="Ask Meta AI"], textarea[aria-label="Ask Meta AI"]'),
    page.locator('[contenteditable="true"]:not(input)').last(),
  ], 20000);
  if (!box) { await debugDump(page, dbg, "meta-no-box"); throw new Error("meta.ai: prompt box not found"); }
  const before = new Set((await mediaSrcs(page, "img")).map(m => m.src));
  const text = "Imagine " + prompt;
  let sent = false;
  for (let k = 0; k < 3 && !sent; k++) {
    await box.click();
    // meta.ai's box ignores pasted text right after "select all + delete" on an empty box: clear only when needed,
    // type the first letter like a keyboard, paste the rest; last try types everything letter by letter
    if ((await box.innerText().catch(() => "")).trim()) { await page.keyboard.press("Control+A"); await page.keyboard.press("Backspace"); await sleep(300); }
    if (k < 2) { await page.keyboard.type(text.slice(0, 1)); await page.keyboard.insertText(text.slice(1)); }
    else await page.keyboard.type(text, { delay: 8 });
    await sleep(800);
    const typed = (await box.innerText().catch(() => "")).trim();
    if (!typed.includes(text.slice(0, 30))) { log("  meta.ai: text did not land in the chat box, retrying"); continue; }
    const urlBefore = page.url();
    const send = await firstVisible([btn(page, /^send$/i)], 2000);
    if (send && await send.isEnabled().catch(() => false)) await send.click(); else await page.keyboard.press("Enter");
    for (let t = 0; t < 10 && !sent; t++) {        // really sent: the box empties or the chat page opens
      await sleep(1000);
      const left = (await box.innerText().catch(() => "")).trim();
      sent = page.url() !== urlBefore || !left.includes(text.slice(0, 30));
    }
    if (!sent) log("  meta.ai: message did not leave, retrying");
  }
  if (!sent) { await debugDump(page, dbg, "meta-not-sent"); throw new Error("meta.ai: could not send the prompt"); }
  log("  meta.ai: prompt sent, waiting for images");
  await trace(page, "meta-sent");
  let last = "", stable = 0, fresh = [];
  for (let t = 0; t < 75; t++) {          // up to ~3.7 min
    await sleep(3000);
    await checkLimit(page);
    fresh = (await mediaSrcs(page, "img")).filter(m => !before.has(m.src) && m.vis && Math.max(m.w, m.h) >= 400 &&
      !/landing|orbit-logo|profile|emoji|static\.xx|rsrc\.php/.test(m.src));
    const sig = fresh.map(f => f.src + f.w).join();
    stable = sig && sig === last ? stable + 1 : 0;
    last = sig;
    if (fresh.length >= 4 && stable >= 2) break;
    if (fresh.length >= 1 && stable >= 4) break;
  }
  await trace(page, "meta-result");
  if (!fresh.length) { await debugDump(page, dbg, "meta-no-image"); throw new Error("meta.ai: no image appeared"); }
  fresh.sort((a, b) => b.w * b.h - a.w * a.h);
  const seen = new Set(), saved = [];
  for (const f of fresh) {
    const key = f.src.split("?")[0];
    if (seen.has(key) || saved.length >= 4) continue;
    seen.add(key);
    const ext = /\.png/i.test(key) ? ".png" : /\.webp/i.test(key) ? ".webp" : ".jpg";
    const dest = saved.length === 0 ? outMain.replace(/\.jpg$/, ext) : path.join(altDir, path.basename(outMain, ".jpg") + ` alt${saved.length}${ext}`);
    try { saved.push(await saveUrl(page, f.src, dest)); } catch (e) { log("  image download failed:", e.message); }
  }
  if (!saved.length) throw new Error("meta.ai: images appeared but none downloaded");
  return saved;
}

// ---------- vibes.ai (real UI, learned with Ayham on 2026-11-14) ----------
// Each job has its own Vibes project (state.vibesProject), made with "Create new" on vibes.ai and named after the job.
// Photos go in with "Upload media" (its "Upload images" window has a normal file input; uploads only work inside a real
// /projects/<id> page). Tiles are recognised by their picture ID (tileKey), NEVER by position: his older media live there too.
// Modes: start (1 photo as start frame) · startend (2 photos) · auto (Edit image -> Auto animate) · manual (-> Manual animate + prompt)
const VIBES = "https://vibes.ai";
const PROJECT_RE = /\/projects\/[0-9a-f]{8}-[0-9a-f-]{27}/i;
function tileKey(src) {
  try {
    const u = new URL(src);
    const inner = u.searchParams.get("url");
    const real = new URL(inner ? decodeURIComponent(inner) : src);
    return real.pathname.split("/").filter(Boolean).pop().replace(/\.[a-z0-9]+$/i, "");
  } catch { return String(src).split("?")[0]; }
}
// Tiles of the project page. id = Vibes' own media id (data-analytics-media-id): STABLE. The picture address (key) is
// not stable: on 2026-11-21 it made the tool animate photo 14 for sentence 20. key is kept only for the frame picker.
// label = the name Vibes shows: "Uploaded media" for photos, "NN - <our file name>..." for videos made from our photo.
const TILE_SEL = '[data-analytics-id="creation_gallery.thumbnail_click"]';
const tileLoc = (page, id) => page.locator(`${TILE_SEL}[data-analytics-media-id="${id}"]`);
async function gridTiles(page) {
  const raw = await page.evaluate(sel => [...document.querySelectorAll(sel)].filter(g => !g.closest('[role="dialog"]')).map(g => {
    const m = g.querySelector("video,img");
    const text = (g.innerText || "").trim().replace(/\s+/g, " ");
    return { id: g.getAttribute("data-analytics-media-id") || "", src: m ? (m.currentSrc || m.src || m.poster || "") : "",
      video: !!(m && m.tagName === "VIDEO" && (m.currentSrc || m.src)), label: (g.querySelector("span")?.innerText || text).trim(),
      failed: /couldn.t (generate|create)|generation failed|something went wrong/i.test(text) };
  }), TILE_SEL).catch(() => []);
  return raw.map(t => ({ ...t, key: t.src && !t.src.startsWith("data:") ? tileKey(t.src) : "", id: t.id || tileKey(t.src) }));
}
const failCount = page => pageText(page).then(t => (t.match(/couldn.t (generate|create)/gi) || []).length);
async function waitTiles(page) {                       // the grid fills in a moment after the page loads
  for (let t = 0; t < 24; t++) { if ((await gridTiles(page)).length) { await sleep(800); return; } await sleep(500); }
}
async function vibesProject(page, state, saveState, name, dbg) {
  if (state.vibesProject && page.url().split("?")[0] === state.vibesProject && (await gridTiles(page)).length) return;
  if (state.vibesProject) {
    await page.goto(state.vibesProject, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitTiles(page);
    if (await loggedOut(page)) throw Object.assign(new Error("not logged in to vibes.ai"), { code: "LOGIN" });
    if (PROJECT_RE.test(page.url())) return;
  }
  await page.goto(VIBES + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await sleep(jitter(6000, 8000));
  if (await loggedOut(page)) throw Object.assign(new Error("not logged in to vibes.ai"), { code: "LOGIN" });
  const c = await firstVisible([btn(page, /^create new$/i), page.getByRole("link", { name: /^create new$/i })], 8000);
  if (!c) { await debugDump(page, dbg, "vibes-no-create-new"); throw new Error("vibes.ai: 'Create new' not found"); }
  await c.click();
  for (let t = 0; t < 30 && !PROJECT_RE.test(page.url()); t++) await sleep(1000);
  await trace(page, "vibes-new-project");
  if (!PROJECT_RE.test(page.url())) { await debugDump(page, dbg, "vibes-no-project"); throw new Error("vibes.ai: 'Create new' did not open a project (" + page.url() + ")"); }
  state.vibesProject = page.url().split("?")[0].replace(/\/content\/.*$/, "");
  saveState();
  log(`  vibes.ai: new project for this job: ${state.vibesProject}`);
}
async function backToProject(page, state) {
  if (page.url().split("?")[0] !== state.vibesProject) {
    await page.goto(state.vibesProject, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitTiles(page);
  } else if (await page.getByRole("dialog").count().catch(() => 0)) {   // a viewer / pop-up left open
    await page.keyboard.press("Escape").catch(() => {}); await sleep(500);
  }
}
// click that recovers from a leftover pop-up layer: Escape and retry, up to 3 times
async function sclick(page, loc, what) {
  for (let k = 0; k < 3; k++) {
    try { await loc.click({ timeout: 8000 }); return; }
    catch (e) {
      if (k === 2) throw new Error(`vibes.ai: could not click ${what} (something covers it)`);
      await page.keyboard.press("Escape").catch(() => {}); await sleep(700);
      await page.keyboard.press("Escape").catch(() => {}); await sleep(1200);
    }
  }
}
// "Upload media" -> "Upload images" window -> file -> Upload -> the new tile's key
async function vibesUpload(page, file, dbg) {
  const before = new Set((await gridTiles(page)).map(t => t.id));
  const um = await firstVisible([btn(page, /^upload media$/i)], 8000);
  if (!um) { await debugDump(page, dbg, "vibes-no-upload-media"); throw new Error("vibes.ai: 'Upload media' not found"); }
  await sclick(page, um, "'Upload media'");
  await sleep(1800);
  const dlg = page.getByRole("dialog").filter({ hasText: /upload images/i }).last();
  if (!(await dlg.count())) { await debugDump(page, dbg, "vibes-no-upload-window"); throw new Error("vibes.ai: the 'Upload images' window did not open"); }
  const fi = dlg.locator('input[type="file"]');
  await ((await fi.count()) ? fi.first() : page.locator('input[type="file"]').first()).setInputFiles(file);
  await sleep(2000);
  const up = dlg.getByRole("button", { name: /^upload$/i }).last();
  for (let t = 0; t < 30 && !(await up.isEnabled().catch(() => false)); t++) await sleep(500);
  await trace(page, "vibes-upload-ready");
  await up.click();
  // the new tile is confirmed by its PICTURE (thumbnail vs our photo): a grid that was still loading made old photos look
  // "new" and the tool animated photos 19, 18, 18 for sentences 9, 10, 11 (2026-11-21)
  const checked = new Set();
  const tmp = path.join(path.dirname(file), `.thumb-${Date.now()}.jpg`);
  try {
    for (let t = 0; t < 60; t++) {
      await sleep(1000);
      const fresh = (await gridTiles(page)).filter(x => !before.has(x.id) && !x.video && x.src && !checked.has(x.id));
      for (const c of fresh.slice(0, 4)) {
        checked.add(c.id);
        try {
          const r = await page.context().request.get(c.src, { timeout: 30000, headers: { referer: page.url() } });
          if (!r.ok()) { checked.delete(c.id); continue; }
          fs.writeFileSync(tmp, await r.body());
        } catch { checked.delete(c.id); continue; }
        const diff = await sameStart(tmp, file);
        if (diff <= 15) { await trace(page, "vibes-uploaded"); return { mid: c.id, key: c.key }; }
      }
    }
  } finally { fs.rmSync(tmp, { force: true }); }
  await debugDump(page, dbg, "vibes-upload-no-tile");
  throw new Error("vibes.ai: uploaded, but no new photo appeared in the project");
}
// state value { mid, key }; an old plain-string value (picture address) is not trusted any more -> upload again
async function ensureUploaded(page, state, saveState, sKey, file, dbg) {
  const have = state[sKey];
  if (have && typeof have === "object" && (await gridTiles(page)).some(t => t.id === have.mid)) return have;   // resume
  const k = await vibesUpload(page, file, dbg);
  state[sKey] = k; saveState();
  return k;
}
// "Start, end frame" -> "Add start|end frame" -> "This project" -> OUR tile (by key) -> "Add to video"
async function vibesPickFrame(page, which, key, dbg) {
  await checkLimit(page, { siteErrors: false });   // "Too many requests" banner: wait it out instead of failing (2026-11-22)
  const slotRe = new RegExp(`^add ${which} frame$`, "i");
  // Vibes now keeps the last video's frames in the composer: take them out first (2026-11-22)
  for (const w of which === "start" ? ["start", "end"] : [which]) {
    for (let t = 0; t < 3; t++) {
      const rm = await firstVisible([btn(page, new RegExp(`^remove ${w} frame$`, "i"))], 700);
      if (!rm) break;
      await rm.click({ timeout: 3000 }).catch(() => rm.evaluate(e => e.click(), null, { timeout: 3000 })).catch(() => {});   // covered by a layer: a DOM click; gone already: fine
      await sleep(900);
    }
  }
  let slot = await firstVisible([btn(page, slotRe)], 1500);
  if (!slot) {
    const opener = await firstVisible([btn(page, /start,? ?end frame/i)], 5000);
    if (!opener) { await debugDump(page, dbg, "vibes-no-frame-button"); throw new Error("vibes.ai: 'Start, end frame' not found"); }
    await sclick(page, opener, "'Start, end frame'"); await sleep(1200);
    slot = await firstVisible([btn(page, slotRe)], 5000);
  }
  if (!slot) { await debugDump(page, dbg, `vibes-no-${which}-slot`); throw new Error(`vibes.ai: 'Add ${which} frame' not found`); }
  await sclick(page, slot, `'Add ${which} frame'`);
  await sleep(2500);
  const dlg = page.getByRole("dialog").filter({ hasText: new RegExp(`select ${which} frame`, "i") }).last();
  const tab = dlg.getByRole("tab", { name: /this project/i });
  if (await tab.count()) { await tab.first().click().catch(() => {}); await sleep(1500); }
  let target = null, seen = [];
  for (let t = 0; t < 10 && !target; t++) {
    const imgs = dlg.locator("img");
    seen = [];
    for (let i = 0; i < await imgs.count(); i++) {
      const k = tileKey(await imgs.nth(i).evaluate(e => e.currentSrc || e.src));
      seen.push(k);
      if (k === key) { target = imgs.nth(i); break; }
    }
    if (!target) await sleep(1000);
  }
  await trace(page, `vibes-${which}-window`);
  if (!target) {
    await debugDump(page, dbg, `vibes-${which}-not-found`);
    throw new Error(`vibes.ai: our photo is not in 'Select ${which} frame' (looking for ${key.slice(0, 16)}, saw ${seen.map(s => s.slice(0, 10)).join(",")})`);
  }
  await target.click();
  await sleep(1200);
  const add = dlg.getByRole("button", { name: /add to video/i }).last();
  for (let t = 0; t < 20 && !(await add.isEnabled().catch(() => false)); t++) await sleep(500);
  await add.click();
  await sleep(2000);
  await trace(page, `vibes-${which}-added`);
}
async function vibesSetMode(page, mode) {          // "Video" | "Image"
  const other = mode === "Video" ? /^\s*Image\s*$/ : /^\s*Video\s*$/;
  const cur = await firstVisible([btn(page, other)]);
  if (!cur) return;
  await cur.click(); await sleep(800);
  const it = await firstVisible([page.getByRole("menuitem", { name: new RegExp(`^${mode}$`, "i") })], 4000);
  if (it) { await it.click(); await sleep(800); }
}
async function vibesResolution(page, res) {
  const adv = await firstVisible([btn(page, /^advanced$/i)], 3000);
  if (!adv) return false;
  await adv.click(); await sleep(800);
  const r = await firstVisible([btn(page, new RegExp(`^${res}$`, "i"))], 3000);
  const ab = await adv.boundingBox();
  if (r) await r.click();
  await sleep(700);
  for (let k = 0; k < 3 && r && await r.isVisible().catch(() => false); k++) {
    if (ab) await page.mouse.click(ab.x + ab.width / 2, ab.y + ab.height / 2); else await page.keyboard.press("Escape");
    await sleep(900);
  }
  await trace(page, "vibes-720p");
  return !!r;
}
// composer: frames are already set; write the prompt and press Generate (the button, not the tab)
async function vibesGenerate(page, prompt, dbg, res) {
  const box = await firstVisible([page.locator('[role="textbox"][aria-placeholder*="describe a video" i]'), page.getByRole("textbox", { name: /describe a video/i }),
    page.locator('[role="textbox"]')], 6000);
  if (!box) { await debugDump(page, dbg, "vibes-no-prompt-box"); throw new Error("vibes.ai: 'Describe a video...' not found"); }
  await box.focus();
  await sleep(300);
  await page.keyboard.press("Control+A"); await page.keyboard.press("Backspace");
  await page.keyboard.insertText(prompt);
  await sleep(700);
  if (res) await vibesResolution(page, res);
  const gen = await firstVisible([page.getByRole("button", { name: /^generate$/i })], 4000);
  if (!gen) { await debugDump(page, dbg, "vibes-no-generate"); throw new Error("vibes.ai: 'Generate' not found"); }
  for (let t = 0; t < 20 && !(await gen.isEnabled().catch(() => false)); t++) await sleep(500);
  await trace(page, "vibes-before-generate");
  await sclick(page, gen, "'Generate'");
  await sleep(2500);
  await trace(page, "vibes-after-generate");
  log("  vibes.ai: generating");
}
// open OUR uploaded photo -> Edit image -> Auto animate, or Manual animate + prompt -> Animate
async function vibesAnimate(page, mid, manualPrompt, dbg) {
  const target = tileLoc(page, mid).first();
  if (!(await target.count())) { await debugDump(page, dbg, "vibes-animate-no-tile"); throw new Error("vibes.ai: our photo is not in the project grid"); }
  await target.click();
  await sleep(2500);
  await trace(page, "vibes-edit-image");
  if (!manualPrompt) {
    const a = await firstVisible([btn(page, /^auto animate$/i)], 6000);
    if (!a) { await debugDump(page, dbg, "vibes-no-auto-animate"); throw new Error("vibes.ai: 'Auto animate' not found"); }
    await a.click();
  } else {
    const m = await firstVisible([btn(page, /^manual animate$/i)], 6000);
    if (!m) { await debugDump(page, dbg, "vibes-no-manual-animate"); throw new Error("vibes.ai: 'Manual animate' not found"); }
    await m.click();
    await sleep(1800);
    const box = await firstVisible([page.locator('[aria-placeholder*="animate" i], [data-placeholder*="animate" i], [placeholder*="animate" i]'),
      page.locator('[role="dialog"] [role="textbox"], [role="dialog"] textarea'), page.locator('[role="textbox"], textarea')], 5000);
    if (!box) { await debugDump(page, dbg, "vibes-no-animate-box"); throw new Error("vibes.ai: 'Describe how you want to animate' not found"); }
    await typeInto(page, box, manualPrompt);
    const go = page.getByRole("button", { name: /^animate$/i }).last();       // the send arrow (the first "Animate" is the section title)
    for (let t = 0; t < 20 && !(await go.isEnabled().catch(() => false)); t++) await sleep(500);
    await trace(page, "vibes-before-animate");
    await go.click();
  }
  await sleep(2500);
  await trace(page, "vibes-animate-started");
}
// A video is kept only if its FIRST FRAME matches the photo we uploaded (samecheck.py, same ~3, different >35).
async function sameStart(video, photo) {
  const r = await pyJson("samecheck.py", [video, photo]);
  return typeof r.diff === "number" ? r.diff : 255;
}
// open one finished tile and save it with Vibes' own Download button (full quality); the <video> address as a second way
async function vibesSaveTile(page, state, t, dest) {
  const loc = tileLoc(page, t.id).first();
  if (!(await loc.count())) return false;
  await loc.click().catch(() => {});
  let isVideo = false;
  for (let k = 0; k < 12 && !isVideo; k++) {
    await sleep(500);
    isVideo = await page.evaluate(() => [...document.querySelectorAll("video")].some(v => v.getBoundingClientRect().width > 200 && (v.currentSrc || v.src))).catch(() => false);
  }
  if (!isVideo) { await backToProject(page, state); return false; }
  try {
    const dl = await firstVisible([btn(page, /^download$/i)], 6000);
    if (!dl) throw new Error("no Download button");
    const dlp = page.waitForEvent("download", { timeout: 90000 });
    dlp.catch(() => {});
    await dl.click();
    const menu = await firstVisible([page.getByRole("menuitem", { name: /download/i })], 2500);
    if (menu) await menu.click();
    await (await dlp).saveAs(dest);
  } catch (e) {
    const src = await page.evaluate(() => [...document.querySelectorAll("video")].filter(v => v.getBoundingClientRect().width > 200).map(v => v.currentSrc || v.src)[0]).catch(() => null);
    if (!src) { await backToProject(page, state); return false; }
    await saveUrl(page, src, dest);
  }
  await trace(page, "vibes-video-open");
  await backToProject(page, state);
  return true;
}
// start one sentence on Vibes (upload if needed, then animate / generate); collecting is done by the run loop
async function vibesStart(page, ctx, it, mode, imgs, prompt, dbg) {
  const { state, saveState, res, name } = ctx;
  await vibesProject(page, state, saveState, name, dbg);
  const start = await ensureUploaded(page, state, saveState, `up-${it.id}-start`, imgs.start, dbg);
  const end = mode === "startend" ? await ensureUploaded(page, state, saveState, `up-${it.id}-end`, imgs.end, dbg) : null;
  if (mode === "auto" || mode === "manual") {
    await vibesAnimate(page, start.mid, mode === "manual" ? prompt : null, dbg);
  } else {
    await vibesSetMode(page, "Video");
    await vibesPickFrame(page, "start", start.key, dbg);
    if (end) await vibesPickFrame(page, "end", end.key, dbg);
    await vibesGenerate(page, prompt, dbg, res);
  }
  await backToProject(page, state);
  return true;
}

// meta.ai gives .webp; upload a lossless PNG copy so Vibes surely accepts it (no quality loss)
// the copy is named after the SENTENCE, not the photo: Vibes labels the video with it and the tool finds it by "NN - "
function uploadable(img, tmpDir, name) {
  fs.mkdirSync(tmpDir, { recursive: true });
  const webp = /\.webp$/i.test(img);
  const out = path.join(tmpDir, (name || path.basename(img, path.extname(img))) + (webp ? ".png" : path.extname(img)));
  if (!fs.existsSync(out)) { if (webp) spawnSync("ffmpeg", ["-v", "error", "-y", "-i", img, out]); else fs.copyFileSync(img, out); }
  return fs.existsSync(out) ? out : img;
}

// ---------- keep the PC awake while running (Windows) ----------
function keepAwake() {
  if (process.platform !== "win32") return () => {};
  const ps = `$s=Add-Type -Name A -Namespace W -PassThru -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);';` +
    `while($true){ [void]$s::SetThreadExecutionState(0x80000041); Start-Sleep 50 }`;
  const p = spawn("powershell", ["-NoProfile", "-Command", ps], { stdio: "ignore", windowsHide: true });
  return () => { try { p.kill(); } catch {} };
}

// ---------- names ----------
function safeName(s, n = 70) {
  return s.replace(/[\\/:*?"<>|\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n).trim() || "untitled";
}
function fileBase(item) { return `${String(item.id).padStart(2, "0")} - ${safeName(item.sentence || item.image_prompt)}`; }
const findFile = (dir, base, exts) => exts.map(e => path.join(dir, base + e)).find(p => fs.existsSync(p));

// ---------- commands ----------
async function login() {
  const prof = String(opt("profile", "profile"));
  const ctx = await openBrowser(false, prof);
  const p1 = ctx.pages()[0] || (await ctx.newPage());
  await p1.goto("https://www.meta.ai/");
  if (prof !== "profile") {                       // a second Meta account, only for photos
    console.log(`\nLog in to meta.ai with your SECOND Meta account, then CLOSE the browser window. Kept in tools/broll-factory/${prof}.\n`);
    await new Promise(r => ctx.on("close", r));
    return;
  }
  const p2 = await ctx.newPage();
  await p2.goto("https://vibes.ai/");
  console.log("\nLog in on BOTH tabs (meta.ai and vibes.ai) with your Meta / Facebook / Instagram account.\nWhen both show you logged in, just CLOSE the browser window. The login is kept in tools/broll-factory/profile.\n");
  await new Promise(r => ctx.on("close", r));
}

async function probe() {
  const dir = path.join(ROOT, "probe");
  fs.mkdirSync(dir, { recursive: true });
  const ctx = await openBrowser(false);
  const page = ctx.pages()[0] || (await ctx.newPage());
  const snap = async n => { await page.screenshot({ path: path.join(dir, n + ".png") }); fs.writeFileSync(path.join(dir, n + ".txt"), (await controls(page)).join("\n")); console.log("probe", n); };
  await page.goto("https://www.meta.ai/"); await sleep(8000); await snap("1-meta-home");
  console.log("meta.ai logged out?", await loggedOut(page));
  await page.goto("https://vibes.ai/create"); await sleep(9000); await snap("2-vibes-create");
  console.log("vibes.ai logged out?", await loggedOut(page));
  for (const [n, re] of [["3-vibes-mode", /^\s*(Video|Image)\s*$/], ["4-vibes-ingredients", /ingredients/i], ["5-vibes-frames", /start,? ?end frame|frames/i], ["6-vibes-advanced", /advanced/i]]) {
    const b = await firstVisible([btn(page, re)], 3000);
    if (!b) { console.log("probe: no button", re); continue; }
    await b.click().catch(() => {}); await sleep(1500); await snap(n);
    await page.keyboard.press("Escape").catch(() => {}); await sleep(700);
  }
  await ctx.close();
  console.log("probe done ->", dir);
}

async function run() {
  let sheet = argv[1] && !argv[1].startsWith("--") ? path.resolve(argv[1]) : "";
  if (!sheet) {                                  // no file given: the newest jobs/<name>/prompts.json
    const jobs = path.join(ROOT, "jobs");
    const cands = fs.existsSync(jobs) ? fs.readdirSync(jobs).map(d => path.join(jobs, d, "prompts.json")).filter(p => fs.existsSync(p)) : [];
    sheet = cands.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0] || "";
  }
  if (!fs.existsSync(sheet)) { console.log("usage: node factory.mjs run <prompts.json>   (or put one in jobs/<name>/prompts.json)"); process.exit(1); }
  const S = JSON.parse(fs.readFileSync(sheet, "utf8"));
  const out = path.dirname(sheet);
  const dirs = Object.fromEntries(["images", "images/alt", "videos", "rejected", "debug"].map(d => [d, path.join(out, d)]));
  Object.values(dirs).forEach(d => fs.mkdirSync(d, { recursive: true }));
  LOG = path.join(out, "log.txt");
  TRACE_DIR = path.join(out, "trace");
  const statePath = path.join(out, "state.json");
  const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : {};
  const saveState = () => fs.writeFileSync(statePath, JSON.stringify(state, null, 1));
  const only = opt("only") ? String(opt("only")).split(",").map(s => s.trim()) : null;
  const doImages = !opt("videos-only"), doVideos = !opt("images-only");
  const maxEnd = Date.now() + Number(opt("max-hours", 10)) * 3600e3;
  const cooldown = Number(opt("cooldown", 45)) * 60e3;
  const res = opt("res", "720p");
  const style = S.style ? S.style.trim() + " " : "";
  const items = S.items.filter(it => !only || only.includes(String(it.id)) || only.includes(String(it.id).padStart(2, "0")));
  log(`START ${path.basename(sheet)}: ${items.length} sentences, images=${doImages}, videos=${doVideos} ${res}, max ${opt("max-hours", 10)} h`);
  const stopAwake = keepAwake();
  // Speed (2026-11-21): two tabs. The PHOTO tab (meta.ai) works ahead through the sheet; the VIDEO tab (vibes.ai) keeps
  // up to --parallel videos generating at once and collects each one by its Vibes label "NN - ..." (+ first-frame check).
  const PAR = Math.max(1, Number(opt("parallel", 3)));
  const GEN_TIMEOUT = Number(opt("gen-minutes", 8)) * 60e3;
  const ctx = await openBrowser(!!opt("headless"));
  const pm = ctx.pages()[0] || (await ctx.newPage());
  const pv = await ctx.newPage();
  // photo accounts: the main one + profile-meta2... (log in with «1b - Login second Meta account.bat»)
  const metaPages = [pm], extraCtx = [];
  for (const d of fs.readdirSync(ROOT).filter(d => /^profile-meta\d+$/.test(d)).sort()) {
    try { const c = await openBrowser(!!opt("headless"), d); extraCtx.push(c); metaPages.push(c.pages()[0] || (await c.newPage())); log(`  photos can also use the Meta account in ${d}`); }
    catch (e) { log(`  could not open ${d}: ${e.message}`); }
  }
  let mi = 0; const limitedAt = metaPages.map(() => 0);
  const P = () => metaPages[mi];
  // this account is out of credits: switch to one that is not; true = switched (no waiting)
  const switchMeta = () => {
    limitedAt[mi] = Date.now();
    const j = metaPages.findIndex((_, k) => k !== mi && Date.now() - limitedAt[k] > cooldown);
    if (j < 0) return false;
    mi = j; log(`  meta.ai: out of credits -> switching to Meta account ${j + 1}`);
    return true;
  };
  const made = { img: 0, vid: 0 };
  let stop = null;
  const mkAttempt = (onLimit = () => false) => {
    let fails = 0;
    return async (key, fn) => {
      for (;;) {
        if (stop) throw stop;
        if (Date.now() > maxEnd) throw Object.assign(new Error("time is up"), { code: "TIME" });
        try { const r = await fn(); fails = 0; return r; }
        catch (e) {
          if (["LOGIN", "TIME", "STUCK"].includes(e.code)) throw e;
          if (e.code === "LIMIT") {
            if (onLimit()) continue;
            log(`  daily/rate limit (${e.message}); waiting ${cooldown / 60e3} min then retrying`);
            await sleep(cooldown); continue;
          }
          state[key] = (state[key] || 0) + 1; saveState();
          fails++;
          log(`  FAILED (${state[key]}x): ${e.message}`);
          if (fails >= 4) throw Object.assign(new Error("4 failures in a row: the site may have changed or logged you out; see debug/"), { code: "STUCK" });
          if (state[key] >= 3) return null;      // give up on this one, go on with the next sentence
          await sleep(jitter(8000, 15000));
        }
      }
    };
  };
  const attP = mkAttempt(switchMeta), attV = mkAttempt();
  const modeOf = it => String(it.mode || S.mode || opt("mode", "start")).toLowerCase();
  // one photo (start, or end = same chat follow-up) with the face check; returns the saved path or null
  const makePhoto = async (it, base, kind) => {
    const isEnd = kind === "end";
    const name = isEnd ? base + " END" : base;
    let have = findFile(dirs.images, name, [".jpg", ".png", ".webp"]);
    if (have) return have;
    const p = isEnd
      ? `the same scene, same art style, same framing, same light, but: ${it.end_prompt}. ${style}`
      : style + it.image_prompt;
    let extra = "";
    for (let tries = 0; tries < 3; tries++) {
      const follow = isEnd && /meta\.ai/.test(P().url()) && tries === 0 && it.__startChat === P().url();
      const saved = await attP(`img-${it.id}-${kind}`, () =>
        metaImage(P(), p + IMG_SUFFIX + extra, path.join(dirs.images, name + ".jpg"), dirs["images/alt"], dirs.debug, { followUp: follow }));
      if (!saved) return null;
      const checks = await Promise.all(saved.map(f => faceCheck(f)));   // faces: -1 = unreadable, also not usable
      const ok = [];
      saved.forEach((f, i) => { if (checks[i].faces === 0) ok.push(f); else fs.renameSync(f, path.join(dirs.rejected, path.basename(f))); });
      if (ok[0]) {
        const main = path.join(dirs.images, name + path.extname(ok[0]));
        if (ok[0] !== main) fs.renameSync(ok[0], main);
        made.img++;
        log(`#${it.id} ${isEnd ? "end" : "start"} photo saved`);
        if (!isEnd) it.__startChat = P().url();
        return main;
      }
      log(`#${it.id} all photos had faces -> rejected/, trying again`);
      extra = " Absolutely no humans or human figures anywhere in the image.";
      await sleep(jitter(4000, 8000));
    }
    return null;
  };
  const jobName = "B-roll " + path.basename(out);
  const work = items.filter(it => {
    const mode = modeOf(it);
    if (!["start", "startend", "auto", "manual"].includes(mode)) { log(`#${it.id}: unknown mode "${mode}" (start | startend | auto | manual), skipped`); return false; }
    return !doVideos || !findFile(dirs.videos, fileBase(it), [".mp4"]);
  });
  log(`  ${items.length - work.length} already have a video; ${work.length} to do, ${PAR} videos at a time`);
  // photos: one slot per sentence, filled by the photo tab, waited for by the video tab
  const slots = new Map(work.map(it => { const s = { done: false }; s.p = new Promise(r => s.r = v => { if (!s.done) { s.done = true; r(v); } }); return [it, s]; }));

  const photoLoop = async () => {
    try {
      for (const it of work) {
        if (stop) break;
        const base = fileBase(it), mode = modeOf(it);
        let start = findFile(dirs.images, base, [".jpg", ".png", ".webp"]);
        // start_image "alt:<id>:<n>": another of the 4 pictures meta.ai made for sentence <id> (one prompt -> several clips)
        const alt = String(it.start_image || "").match(/^alt:(\d+):(\d+)$/);
        if (!start && alt) {
          const main = S.items.find(x => String(x.id) === alt[1]);
          const pre = main ? fileBase(main) + " alt" : null;
          const want = f => (f.startsWith(pre + alt[2] + ".") ? 0 : 1);
          const hit = pre && fs.readdirSync(dirs["images/alt"]).filter(f => f.startsWith(pre)).sort((a, b) => want(a) - want(b))
            .find(f => !S.items.some(o => o !== it && o.__alt === f));
          if (hit) { it.__alt = hit; start = path.join(dirs["images/alt"], hit); log(`#${it.id} photo = another picture of #${alt[1]}`); }
        }
        if (!start && it.start_image && !alt && fs.existsSync(it.start_image)) start = it.start_image;
        if (!start && doImages && it.image_prompt) start = await makePhoto(it, base, "start");
        let end = null;
        if (mode === "startend") {
          end = it.end_image && fs.existsSync(it.end_image) ? it.end_image : findFile(dirs.images, base + " END", [".jpg", ".png", ".webp"]);
          if (!end && doImages && start && it.end_prompt) end = await makePhoto(it, base, "end");
        }
        slots.get(it).r({ start, end });
      }
    } catch (e) { if (!stop) stop = e; }
    finally { for (const s of slots.values()) s.r({ start: null }); }
  };

  const videoLoop = async () => {
    if (!doVideos) return;
    const vctx = { state, saveState, res, name: jobName };
    const queue = [...work], inflight = [], judged = new Set(), faceJobs = [], refaced = new Set();
    let qi = 0, initial = null, lastFails = 0;
    const begin = async p => {
      const ok = await attV(`v2-${p.it.id}`, () => vibesStart(pv, vctx, p.it, p.mode, p.imgs, p.prompt, dirs.debug));
      if (!ok) { log(`#${p.it.id} gave up (Vibes would not start it)`); return; }
      p.t0 = Date.now(); p.gens++; p.failed = false;
      log(`#${p.it.id} video ${p.gens > 1 ? "re-" : ""}started on Vibes (${inflight.length + 1} generating)`);
      inflight.push(p);
    };
    try {
      await vibesProject(pv, state, saveState, jobName, dirs.debug);
      initial = new Set((await gridTiles(pv)).map(t => t.id));
      lastFails = await failCount(pv);
      while (!stop) {
        // fill: start new sentences while there is room and their photo is ready (never block while videos are cooking)
        while (inflight.length < PAR && qi < queue.length && Date.now() < maxEnd && !stop) {
          const it = queue[qi], slot = slots.get(it);
          if (!slot.done && inflight.length) break;
          const { start, end } = await slot.p;
          qi++;
          const mode = modeOf(it), base = fileBase(it);
          if (!start) { log(`#${it.id}: no photo -> skipped`); continue; }
          if (mode === "startend" && !end) { log(`#${it.id}: no end photo (needs end_prompt) -> skipped`); continue; }
          const up = path.join(dirs.images, "upload");
          await begin({ it, mode, base, gens: 0, prefix: String(it.id).padStart(2, "0") + " - ",
            imgs: { start: uploadable(start, up, base), end: end ? uploadable(end, up, base + " END") : null },
            prompt: String(it.id).padStart(2, "0") + " - " + (it.video_prompt || "Slow push-in, subtle natural motion.") + VID_SUFFIX,   // Vibes names the video after the prompt (2026-11-22)
            dest: path.join(dirs.videos, base + ".mp4") });
        }
        if (!inflight.length) {
          if (qi < queue.length && Date.now() < maxEnd) continue;
          await Promise.all(faceJobs);                         // a video rejected for a face re-queues its sentence
          if (qi < queue.length && Date.now() < maxEnd) continue;
          break;
        }
        await sleep(6000);
        await backToProject(pv, state);
        try { await checkLimit(pv, { siteErrors: false }); }
        catch (e) { log(`  daily/rate limit (${e.message}); waiting ${cooldown / 60e3} min`); await sleep(cooldown); continue; }
        const tiles = await gridTiles(pv);
        let tileFails = 0;
        for (const p of [...inflight]) {
          const vp = (p.it.video_prompt || "").trim();
          const byPrompt = t => { const lab = t.label.replace(/(\.{3}|…)\s*$/, "").trim(); return lab.length >= 12 && vp.startsWith(lab); };   // videos made before the prefix fix
          const mine = tiles.filter(t => (t.label.startsWith(p.prefix) || byPrompt(t)) && !judged.has(t.id));
          for (const t of mine.filter(t => t.failed)) { judged.add(t.id); p.failed = true; tileFails++; }
          let got = null;
          for (const t of mine.filter(t => t.video)) {
            const tmp = p.dest.replace(/\.mp4$/, ".part.mp4");
            const ok = await vibesSaveTile(pv, state, t, tmp).catch(e => { log(`#${p.it.id} download failed: ${e.message}`); return false; });
            if (!ok) continue;
            judged.add(t.id);
            const diff = await sameStart(tmp, p.imgs.start);
            if (diff > 15) { fs.rmSync(tmp, { force: true }); log(`#${p.it.id} (a video with our name but another first frame, diff ${diff}: skipped)`); continue; }
            fs.renameSync(tmp, p.dest); got = p.dest;
            log(`#${p.it.id} video downloaded after ${Math.round((Date.now() - p.t0) / 1000)} s (matches our photo, diff ${diff})`);
            break;
          }
          if (got) {
            inflight.splice(inflight.indexOf(p), 1);
            faceJobs.push(faceCheck(got).then(fc => {
              if (fc.faces) {
                fs.renameSync(got, path.join(dirs.rejected, path.basename(got)));
                log(`#${p.it.id} video had a face at ${fc.where} s -> rejected/${refaced.has(p.it.id) ? "" : ", making another one"}`);
                if (!refaced.has(p.it.id)) { refaced.add(p.it.id); queue.push(p.it); }
              } else { made.vid++; log(`#${p.it.id} video saved: ${path.basename(got)}`); }
            }));
          }
        }
        // a failed tile that does not show our name: give it to the oldest sentence still waiting
        const fc = await failCount(pv);
        let orphan = Math.max(0, fc - lastFails - tileFails);
        lastFails = fc;
        for (const p of inflight) if (orphan > 0 && !p.failed && Date.now() - p.t0 > 20000) { p.failed = true; orphan--; }
        for (const p of [...inflight]) {
          if (!p.failed && Date.now() - p.t0 < GEN_TIMEOUT) continue;
          inflight.splice(inflight.indexOf(p), 1);
          if (!p.failed) { fs.writeFileSync(path.join(dirs.debug, `${Date.now()}-timeout-${p.it.id}-labels.txt`), [`looking for: ${p.prefix}`, ...tiles.map(t => `${t.label} | video=${!!t.video} failed=${!!t.failed}`)].join(String.fromCharCode(10))); await debugDump(pv, dirs.debug, `timeout-${p.it.id}`).catch(() => {}); }
          log(`#${p.it.id} ${p.failed ? "Vibes could not generate it" : `no video after ${GEN_TIMEOUT / 60e3} min`}${p.gens < 2 ? ", trying once more" : ", gave up"}`);
          if (p.gens < 2 && !stop) await begin(p);
        }
      }
      await Promise.all(faceJobs);
      // a sentence re-queued after a face may have been added after the loop ended: it is picked up next run
    } catch (e) { if (!stop) stop = e; }
  };

  try {
    await Promise.all([photoLoop(), videoLoop()]);
    if (stop) throw stop;
    log(`DONE: ${made.img} photos, ${made.vid} videos made this run`);
  } catch (e) {
    log(`STOPPED: ${e.message}  (${made.img} photos, ${made.vid} videos made this run)`);
    if (e.code === "LOGIN") log("  -> run 'Login' again (double-click «1 - Login.bat») and log in, then start again; finished files are kept.");
  } finally {
    stopAwake();
    for (const c of extraCtx) await c.close().catch(() => {});
    await ctx.close().catch(() => {});
  }
}

if (cmd === "login") await login();
else if (cmd === "probe") await probe();
else if (cmd === "run") await run();
else console.log(fs.readFileSync(import.meta.filename, "utf8").split("\n").slice(0, 9).join("\n"));
