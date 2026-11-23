// editnow.mjs — Editnow Pro's own server routes (readable on purpose; Ayham's code, not part of the upstream app).
//
//   GET  /api/editnow/state?folder=F        sidecar (video, separate audio, CapCut draft, links) + the folder's job
//   POST /api/editnow/state   {folder,…}    merge keys into the sidecar
//   POST /api/editnow/pick    {kind}        native chooser: kind = video | audio | folder | any → {path} | {canceled}
//   GET  /api/editnow/capcut                CapCut drafts on this computer (name, duration, date, path)
//   POST /api/editnow/job     {folder, kind, options, model}   start a Claude job: roughcut | storyboard | generate
//   GET  /api/editnow/job?folder=F          that folder's current/last job (state, steps, final message)
//   POST /api/editnow/job/stop {folder}
//   POST /api/editnow/duplicate {folder, name}   copy a project (media hard-linked, no extra disk space)
//
// A job runs the user's own Claude Code (`claude -p`) with the ayham-edit skill, exactly like asking Claude in a
// terminal; its progress is read from Claude's stream-json output and shown in the app's Claude panel.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { sendJson, readJson, HttpError } from "./http.mjs";

const KINDS = new Set(["roughcut", "storyboard", "generate"]);
const MODELS = new Set(["haiku", "sonnet", "opus"]);
const SAFE = /^[^\\/:*?"<>|\u0000-\u001f]{1,120}$/;
const isWin = process.platform === "win32";

export function editnowRoutes(h, { root, local, home, notifyProjects = () => {}, log = () => {} }) {
  const base = path.join(home, "editnow");
  const jobsDir = path.join(base, "jobs");
  fs.mkdirSync(jobsDir, { recursive: true });
  const live = new Map(); // folder → job (running or last finished in this session)
  const importing = new Set(); // folders whose playable copy is still being made

  const projDir = (folder, { must = true } = {}) => {
    if (typeof folder !== "string" || !SAFE.test(folder) || folder.startsWith(".")) throw new HttpError(400, { error: "bad-folder" });
    const d = path.join(root, folder);
    if (must && !fs.existsSync(path.join(d, "project.json"))) throw new HttpError(404, { error: "missing" });
    return d;
  };
  const sideFile = (folder) => path.join(base, `${folder}.json`);
  const readSide = (folder) => { try { return JSON.parse(fs.readFileSync(sideFile(folder), "utf8")); } catch { return {}; } };
  const writeSide = (folder, obj) => {
    const f = sideFile(folder);
    fs.writeFileSync(f + ".tmp", JSON.stringify(obj, null, 1));
    fs.renameSync(f + ".tmp", f);
  };
  const jobFile = (folder) => path.join(jobsDir, `${folder}.json`);
  const lastJob = (folder) => live.get(folder) || (() => { try { return JSON.parse(fs.readFileSync(jobFile(folder), "utf8")); } catch { return null; } })();
  const publicJob = (j) => j && {
    id: j.id, kind: j.kind, state: j.state, model: j.model, startedAt: j.startedAt, endedAt: j.endedAt || null,
    steps: j.steps.slice(-60), said: j.said || "", result: j.result || "", error: j.error || null, cost: j.cost ?? null,
  };
  const saveJob = (j) => { try { fs.writeFileSync(jobFile(j.folder), JSON.stringify(publicJob(j), null, 1)); } catch {} };

  // ── sidecar ──
  h.get("/api/editnow/state", async (req, res, F) => {
    local(F);
    const folder = F.query.get("folder");
    projDir(folder);
    sendJson(res, 200, { side: readSide(folder), job: publicJob(lastJob(folder)), importing: importing.has(folder) });
  });
  h.post("/api/editnow/state", async (req, res, F) => {
    local(F);
    const b = await readJson(req, 64 * 1024).catch(() => ({}));
    projDir(b.folder, { must: false }); // a new clip's project.json may not be written yet
    const keep = {};
    for (const k of ["video", "audio", "capcut", "language", "part"]) if (k in b) keep[k] = b[k] === null ? undefined : String(b[k]).slice(0, 2000);
    const side = { ...readSide(b.folder), ...keep, updatedAt: new Date().toISOString() };
    writeSide(b.folder, side);
    sendJson(res, 200, { side });
  });

  // ── native choosers ──
  h.post("/api/editnow/pick", async (req, res, F) => {
    local(F);
    const b = await readJson(req, 4096).catch(() => ({}));
    const kind = ["video", "audio", "folder", "any"].includes(b.kind) ? b.kind : "any";
    const picked = await choose(kind, String(b.title || ""));
    sendJson(res, 200, picked ? { path: picked, name: path.basename(picked) } : { canceled: true });
  });

  // ── CapCut drafts ──
  h.get("/api/editnow/capcut", async (req, res, F) => {
    local(F);
    const drafts = capcutDrafts();
    const video = F.query.get("video");
    if (video && fs.existsSync(video)) {
      // find the CapCut project made from this same video: same file name and same length, one clip at 0
      const dur = await probeDur(video);
      const base = path.basename(video).toLowerCase();
      for (const d of drafts) {
        const m = draftVideo(d.path);
        if (!m) continue;
        d.single = m.single;
        let score = 0;
        if (m.names.includes(base)) score += 2;
        if (dur && m.durs.some((x) => Math.abs(x - dur) < 1.5)) score += 2;
        if (m.single) score += 1;
        d.score = score;
      }
      const best = drafts.filter((d) => d.score >= 3).sort((a, b) => b.score - a.score)[0];
      if (best) best.match = true;
    }
    sendJson(res, 200, { drafts });
  });

  // ── jobs ──
  h.get("/api/editnow/job", async (req, res, F) => {
    local(F);
    const folder = F.query.get("folder");
    projDir(folder);
    sendJson(res, 200, { job: publicJob(lastJob(folder)) });
  });
  h.post("/api/editnow/job/stop", async (req, res, F) => {
    local(F);
    const b = await readJson(req, 4096).catch(() => ({}));
    const j = live.get(b.folder);
    if (j && j.state === "running") { j.stopped = true; killTree(j.child, Date.parse(j.startedAt)); }
    sendJson(res, 200, { ok: true });
  });
  h.post("/api/editnow/job", async (req, res, F) => {
    local(F);
    const b = await readJson(req, 64 * 1024).catch(() => ({}));
    const dir = projDir(b.folder);
    if (!KINDS.has(b.kind)) throw new HttpError(400, { error: "bad-kind" });
    const running = live.get(b.folder);
    if (running && running.state === "running") throw new HttpError(409, { error: "busy", job: publicJob(running) });
    if (importing.has(b.folder)) throw new HttpError(409, { error: "importing" });
    const bin = claudeBin();
    if (!bin) throw new HttpError(412, { error: "no-claude" });
    const model = MODELS.has(b.model) ? b.model : "opus";
    if (b.options && b.options.dryRun) b.options = { dryRun: true };
    let project = {};
    try { project = JSON.parse(fs.readFileSync(path.join(dir, "project.json"), "utf8")); } catch {}
    const side = readSide(b.folder);
    const dry = !!(b.options && b.options.dryRun); // a cheap end-to-end check of the job runner
    const prompt = dry
      ? "Editnow Pro connection test. Run the Bash command `echo editnow-ok` once, then reply with one short sentence in Syrian Arabic saying the connection works. Nothing else."
      : buildPrompt(b.kind, {
      folder: b.folder, name: project.name || b.folder, dir, side, sidecar: sideFile(b.folder), options: b.options || {},
      raw: rawSources(project), wide: (project.width || 0) >= (project.height || 0),
    });
    const job = {
      id: `j${Date.now().toString(36)}`, folder: b.folder, kind: b.kind, model, state: "running",
      startedAt: new Date().toISOString(), steps: [], said: "", result: "", error: null, child: null, dry,
    };
    const args = ["-p", prompt, "--output-format", "stream-json", "--verbose", "--model", model,
      "--permission-mode", "bypassPermissions"];
    const child = spawn(bin, args, {
      cwd: os.homedir(), windowsHide: true,
      env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8", EDITNOW_JOB: b.kind, EDITNOW_FOLDER: b.folder },
      stdio: ["ignore", "pipe", "pipe"],
    });
    job.child = child;
    live.set(b.folder, job);
    if (!dry) { side[`last_${b.kind}`] = { at: job.startedAt, options: b.options || {}, model }; writeSide(b.folder, side); }
    log(`[editnow] ${b.kind} ${b.folder} (${model}) pid ${child.pid}`);
    let buf = "";
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      buf += chunk;
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (line) onEvent(job, line);
      }
    });
    let err = "";
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (c) => { err = (err + c).slice(-4000); });
    child.on("error", (e) => { job.state = "failed"; job.error = String(e && e.message || e); job.endedAt = new Date().toISOString(); saveJob(job); });
    child.on("exit", (code) => {
      if (buf.trim()) onEvent(job, buf.trim());
      job.endedAt = new Date().toISOString();
      if (job.stopped) job.state = "stopped";
      else if (job.state === "running") job.state = code === 0 ? "done" : "failed";
      if (job.state === "failed" && !job.error) job.error = (err.trim().split(/\r?\n/).slice(-3).join(" ") || `exit ${code}`).slice(0, 600);
      job.child = null;
      saveJob(job);
      if (!job.dry) try { const sd = readSide(job.folder); sd[`state_${job.kind}`] = { state: job.state, at: job.endedAt }; writeSide(job.folder, sd); } catch {}
      log(`[editnow] ${job.kind} ${job.folder}: ${job.state}`);
      try { notifyProjects(); } catch {}
    });
    saveJob(job);
    sendJson(res, 202, { job: publicJob(job) });
  });

  // ── new project: the app's own light import (playable copy of the video, no transcription) ──
  h.post("/api/editnow/new", async (req, res, F) => {
    local(F);
    const b = await readJson(req, 16 * 1024).catch(() => ({}));
    const video = String(b.video || "");
    if (!path.isAbsolute(video) || !fs.existsSync(video)) throw new HttpError(400, { error: "no-video" });
    const name = String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 80);
    const folder = cleanName(name);
    if (!folder || folder.startsWith(".")) throw new HttpError(400, { error: "bad-name" });
    if (fs.existsSync(path.join(root, folder))) throw new HttpError(409, { error: "exists" });
    writeSide(folder, { video, audio: b.audio || undefined, createdAt: new Date().toISOString() });
    const tool = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "tools", "new-project.mjs");
    const child = spawn(process.execPath, [tool, "final", video, "--name", name, "--root", root], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
    importing.add(folder);
    let tail = "";
    child.stdout.on("data", (c) => { tail = (tail + c).slice(-2000); });
    child.stderr.on("data", (c) => { tail = (tail + c).slice(-2000); });
    child.on("exit", (code) => { importing.delete(folder); log(`[editnow] new ${folder}: exit ${code} ${code ? tail.slice(-300) : ""}`); try { notifyProjects(); } catch {} });
    // wait until the project file exists (the playable copy keeps building in the background)
    for (let i = 0; i < 120 && !fs.existsSync(path.join(root, folder, "project.json")) && child.exitCode === null; i++) await new Promise((r) => setTimeout(r, 250));
    if (!fs.existsSync(path.join(root, folder, "project.json"))) throw new HttpError(500, { error: "import-failed", detail: tail.slice(-400) });
    try { notifyProjects(); } catch {}
    sendJson(res, 202, { folder });
  });

  // ── duplicate ──
  h.post("/api/editnow/duplicate", async (req, res, F) => {
    local(F);
    const b = await readJson(req, 4096).catch(() => ({}));
    const src = projDir(b.folder);
    const name = String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (!name || !SAFE.test(name) || name.startsWith(".")) throw new HttpError(400, { error: "bad-name" });
    const dst = path.join(root, name);
    if (fs.existsSync(dst)) throw new HttpError(409, { error: "exists" });
    copyProject(src, dst);
    const pj = path.join(dst, "project.json");
    const p = JSON.parse(fs.readFileSync(pj, "utf8"));
    p.name = name;
    if (p.meta) { p.meta.duplicatedFrom = b.folder; p.meta.created = new Date().toISOString(); }
    fs.writeFileSync(pj, JSON.stringify(p));
    const side = readSide(b.folder);
    if (Object.keys(side).length) writeSide(name, { ...side, duplicatedFrom: b.folder });
    try { notifyProjects(); } catch {}
    sendJson(res, 200, { folder: name });
  });
}

// ── Claude stream-json → steps the panel can show ──
function onEvent(job, line) {
  let e;
  try { e = JSON.parse(line); } catch { return; }
  if (e.type === "assistant" && e.message && Array.isArray(e.message.content)) {
    for (const c of e.message.content) {
      if (c.type === "text" && c.text && c.text.trim()) {
        job.said = c.text.trim().slice(0, 4000);
        job.steps.push({ t: Date.now(), kind: "say", text: c.text.trim().slice(0, 400) });
      } else if (c.type === "tool_use") {
        job.steps.push({ t: Date.now(), kind: "tool", tool: c.name, text: toolLine(c.name, c.input || {}) });
      }
    }
  } else if (e.type === "result") {
    job.result = String(e.result || "").slice(0, 8000);
    if (typeof e.total_cost_usd === "number") job.cost = e.total_cost_usd;
    if (e.is_error || e.subtype !== "success") { job.state = "failed"; job.error = job.result.slice(0, 600) || e.subtype; }
  }
  if (job.steps.length > 400) job.steps.splice(0, job.steps.length - 400);
}
function toolLine(name, input) {
  const s = (x) => String(x || "").replace(/\s+/g, " ").trim();
  if (input.description) return s(input.description).slice(0, 160);
  if (name === "Bash") return s(input.command).slice(0, 160);
  if (input.file_path) return `${name} ${path.basename(String(input.file_path))}`;
  if (name === "Skill") return `skill ${s(input.skill)}`;
  if (/^mcp__/.test(name)) return name.replace(/^mcp__.*?__/, "studio: ");
  return name;
}

// ── prompts: short; the ayham-edit skill (references/editnow-jobs.md) holds the details ──
function buildPrompt(kind, { folder, name, dir, side, sidecar, options, raw, wide }) {
  const o = options || {};
  const lines = [
    `Editnow Pro job ${kind.toUpperCase()} (unattended: Ayham is not watching; never ask questions).`,
    `Read ~/.claude/skills/editnow/SKILL.md once — only that file, no other skills — and do "JOB ${kind.toUpperCase()}" exactly as written there.`,
    ``,
    `Project in Editnow Pro: name "${name}", folder "${folder}", studio project dir: ${dir}`,
    `Editnow sidecar (inputs and links; update its "mp" and "work" keys when you create them): ${sidecar}`,
    `Frame: ${wide ? "wide 16:9" : "vertical 9:16"}`,
  ];
  if (kind === "roughcut") {
    lines.push(
      `Camera video: ${side.video || raw[0] || "(see project meta.sources)"}`,
      raw.length > 1 ? `Other source files in the project: ${raw.slice(1).join(" | ")}` : ``,
      `Separate microphone audio: ${side.audio || "none (use the camera audio)"}`,
      `CapCut captions: find them yourself with find_capcut.py (he does not choose; usually his newest CapCut project)${side.capcut ? `; last time: ${side.capcut}` : ""}`,
      `Part to cut: ${o.part || side.part || "the whole video"}`,
      `Extra wishes: ${o.notes || "none"}`,
    );
  } else if (kind === "storyboard") {
    const list = (x) => (Array.isArray(x) && x.length ? x.join(", ") : "any");
    lines.push(
      `Visual sources allowed: ${list(o.sources)} (claude = drawn by you with khaam-motion; web-shots = screenshots of real web pages; web-video = short clips from the internet with the source noted; broll = his own B-roll folder)`,
      `His B-roll folder: ${o.broll || "none"}`,
      `Layouts allowed: ${list(o.layouts)} (full = the visual fills the screen; split = visual + his face side by side; top = small card over his video)`,
      `Zooms on his face: ${list(o.zooms)} (punch = gentle 1.12x punch-in to hide jump cuts; emphasis = strong 1.24x on key lines; none)`,
      `Reference to follow: ${o.reference || "none"}`,
      `Extra wishes: ${o.notes || "none"}`,
      `Sound effects: none (he does not want sound effects unless he asks for specific ones).`,
    );
  } else {
    lines.push(
      `Build what the approved plan cards say, scene by scene, into the existing timeline.`,
      `Only these cards (empty = all approved ones): ${Array.isArray(o.only) && o.only.length ? o.only.join(", ") : "all"}`,
      `Sound effects: none unless a card explicitly asks for one.`,
      `Extra wishes: ${o.notes || "none"}`,
    );
  }
  lines.push(``, `Finish with a short message to Ayham in Syrian Arabic: what you did, what to check on the timeline, and any choice he may want to change.`);
  return lines.filter((l, i, a) => l !== `` || a[i - 1] !== ``).join("\n");
}
// the same folder name the app makes from a project name (library.mjs cleanName)
function cleanName(t) {
  const r = path.posix.basename(String(t || "")).normalize("NFC").replace(/[‎‏‪-‮]/g, "")
    .replace(/[^\p{L}\p{N} ._-]+/gu, "_").replace(/\s+/g, " ").replace(/^[ .]+|[ .]+$/g, "");
  return (!r || r === "_" ? "clip" : r).slice(0, 120);
}
function rawSources(p) {
  const s = p && p.meta && p.meta.sources;
  const out = [];
  if (s && typeof s === "object") for (const v of Object.values(s)) if (v && v.path) out.push(v.path);
  if (p && p.meta && p.meta.raw && p.meta.raw.file) out.unshift(p.meta.raw.file);
  return [...new Set(out)];
}

// ── helpers ──
function claudeBin() {
  const cands = [];
  const PATH = (process.env.PATH || "").split(path.delimiter);
  const names = isWin ? ["claude.exe", "claude.cmd"] : ["claude"];
  for (const d of PATH) for (const n of names) cands.push(path.join(d, n));
  cands.push(path.join(os.homedir(), ".local", "bin", isWin ? "claude.exe" : "claude"));
  if (!isWin) cands.push("/opt/homebrew/bin/claude", "/usr/local/bin/claude");
  return cands.find((c) => { try { return fs.statSync(c).isFile(); } catch { return false; } }) || null;
}
function killTree(child, since = 0) {
  if (!child || !child.pid) return;
  if (isWin) {
    execFile("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true }, () => {});
    // scripts the job started through the shell can outlive Claude: stop the skill's own scripts started since the job began
    const ps = `$t=[datetime]::Parse($env:EN_SINCE).ToLocalTime(); Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -and $_.CreationDate -ge $t -and ($_.CommandLine -match 'skills.(editnow|ayham-edit).scripts' -or $_.CommandLine -match 'khaam-motion') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
    execFile("powershell.exe", ["-NoProfile", "-Command", ps], { windowsHide: true, env: { ...process.env, EN_SINCE: new Date(since || Date.now() - 3600e3).toISOString() } }, () => {});
  } else try { process.kill(-child.pid, "SIGTERM"); } catch { try { child.kill("SIGTERM"); } catch {} }
}
function capcutDrafts() {
  const roots = isWin
    ? [path.join(process.env.LOCALAPPDATA || "", "CapCut", "User Data", "Projects", "com.lveditor.draft")]
    : [path.join(os.homedir(), "Movies", "CapCut", "User Data", "Projects", "com.lveditor.draft")];
  const out = [];
  for (const r of roots) {
    let names = [];
    try { names = fs.readdirSync(r, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name); } catch { continue; }
    for (const n of names) {
      const d = path.join(r, n);
      if (!fs.existsSync(path.join(d, "draft_content.json"))) continue;
      let meta = {};
      try { meta = JSON.parse(fs.readFileSync(path.join(d, "draft_meta_info.json"), "utf8")); } catch {}
      let mtime = 0;
      try { mtime = fs.statSync(path.join(d, "draft_content.json")).mtimeMs; } catch {}
      out.push({
        name: meta.draft_name || n, path: d,
        dur: Number.isFinite(meta.tm_duration) ? Math.round(meta.tm_duration / 1e6) : null,
        modified: mtime ? new Date(mtime).toISOString() : null,
      });
    }
  }
  return out.sort((a, b) => String(b.modified).localeCompare(String(a.modified)));
}
function draftVideo(dir) {
  try {
    const f = path.join(dir, "draft_content.json");
    if (fs.statSync(f).size > 80 * 1024 * 1024) return null;
    const j = JSON.parse(fs.readFileSync(f, "utf8"));
    const vids = ((j.materials && j.materials.videos) || []).filter((v) => v && v.path);
    const segs = (j.tracks || []).filter((t) => t.type === "video").flatMap((t) => t.segments || []);
    const one = segs.length === 1 && segs[0].target_timerange && segs[0].target_timerange.start === 0 && (segs[0].speed || 1) === 1;
    return { names: vids.map((v) => path.win32.basename(String(v.path)).toLowerCase()), durs: vids.map((v) => (v.duration || 0) / 1e6), single: one };
  } catch { return null; }
}
function probeDur(file) {
  return new Promise((r) => execFile("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file],
    { windowsHide: true, timeout: 20000 }, (e, out) => r(e ? 0 : Number(String(out).trim()) || 0)));
}
function copyProject(src, dst) {
  const skipTop = new Set([".history"]);
  const skipMohrer = new Set(["assistant.json", "progress.json"]);
  const walk = (a, b, depth) => {
    fs.mkdirSync(b, { recursive: true });
    for (const e of fs.readdirSync(a, { withFileTypes: true })) {
      if (depth === 0 && skipTop.has(e.name)) continue;
      if (path.basename(a) === ".mohrer" && skipMohrer.has(e.name)) continue;
      const x = path.join(a, e.name), y = path.join(b, e.name);
      if (e.isDirectory()) walk(x, y, depth + 1);
      else if (e.isFile()) {
        let st = null;
        try { st = fs.statSync(x); } catch { continue; }
        if (st.size > 1 << 20) { try { fs.linkSync(x, y); continue; } catch {} }
        fs.copyFileSync(x, y);
      }
    }
  };
  walk(src, dst, 0);
}
function choose(kind, title) {
  return new Promise((resolve) => {
    if (isWin) {
      const filter = {
        video: "Video|*.mov;*.mp4;*.m4v;*.mts;*.mxf;*.avi;*.mkv|All files|*.*",
        audio: "Audio|*.wav;*.mp3;*.m4a;*.aac;*.flac;*.opus;*.ogg;*.aif;*.aiff|All files|*.*",
        any: "All files|*.*",
      }[kind];
      const ps = [
        "Add-Type -AssemblyName System.Windows.Forms",
        "[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false",
        "$top = New-Object System.Windows.Forms.Form; $top.TopMost = $true; $top.ShowInTaskbar = $false; $top.Opacity = 0; $top.StartPosition = 'CenterScreen'",
        "$top.Show(); $top.Activate()",
        kind === "folder"
          ? "$f = New-Object System.Windows.Forms.FolderBrowserDialog; $f.Description = $env:EN_TITLE; if ($f.ShowDialog($top) -eq 'OK') { [Console]::Out.Write($f.SelectedPath) }"
          : `$f = New-Object System.Windows.Forms.OpenFileDialog; $f.Title = $env:EN_TITLE; $f.Filter = '${filter}'; if ($f.ShowDialog($top) -eq 'OK') { [Console]::Out.Write($f.FileName) }`,
      ].join("\r\n");
      execFile("powershell.exe", ["-NoProfile", "-STA", "-EncodedCommand", Buffer.from(ps, "utf16le").toString("base64")],
        { env: { ...process.env, EN_TITLE: title || "Editnow Pro" }, windowsHide: true, timeout: 600000, encoding: "utf8" },
        (e, out) => resolve(!e && out && out.trim() ? out.trim() : null));
    } else if (process.platform === "darwin") {
      const types = { video: '{"public.movie"}', audio: '{"public.audio"}' }[kind];
      const script = kind === "folder"
        ? `POSIX path of (choose folder with prompt "${(title || "Editnow Pro").replace(/"/g, "")}")`
        : `POSIX path of (choose file with prompt "${(title || "Editnow Pro").replace(/"/g, "")}"${types ? ` of type ${types}` : ""})`;
      execFile("osascript", ["-e", script], { timeout: 600000 }, (e, out) => resolve(!e && out && out.trim() ? out.trim() : null));
    } else resolve(null);
  });
}
