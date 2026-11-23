#!/usr/bin/env node
// «وضع أيهم» for B Studio — adds an on/off button to the assistant panel header. When it is on, every message to the
// in-studio assistant carries a short note: work the ayham-edit way (storyboard first, C0402 cutting + night-lab look).
//
//   node apply-ayham-mode.mjs            apply (idempotent; backs up the originals once per B Studio version)
//   node apply-ayham-mode.mjs --revert   put the original files back
//   node apply-ayham-mode.mjs --check    say whether it is applied
//
// Modification of B Studio by Ayham & Majd is with Bassam's permission (see ../PERMISSION - Bassam.md).
// An official B Studio update replaces the app: run this again afterwards. The studio must be restarted to load it.
// Touches only the installed app (<data>/studio/app), never the package in ~/.claude/skills/edit-studio, never manifest.json.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const DATA = process.env.VEB_HOME || path.join(os.homedir(), 'Documents', 'video-edit');
const APP = path.join(DATA, 'studio', 'app');
const ver = JSON.parse(fs.readFileSync(path.join(APP, 'manifest.json'), 'utf8')).version;
const BK = path.join(DATA, 'studio', 'ayham-mode-backup', ver);
const MARK = '/*AYHAM-MODE*/';
const F = {
  app: path.join(APP, 'studio/server/app.mjs'),
  panel: path.join(APP, 'studio/public/js/ui/panels/assistant.js'),
  css: path.join(APP, 'studio/public/css/assistant.css'),
};
const mode = process.argv.includes('--revert') ? 'revert' : process.argv.includes('--check') ? 'check' : 'apply';
const read = f => fs.readFileSync(f, 'utf8');
const write = (f, s) => { try { fs.chmodSync(f, 0o644); } catch {} fs.writeFileSync(f, s, 'utf8'); };
const applied = () => Object.values(F).every(f => read(f).includes(MARK));

if (mode === 'check') { console.log(applied() ? `applied (B Studio ${ver})` : `not applied (B Studio ${ver})`); process.exit(0); }
if (mode === 'revert') {
  if (!fs.existsSync(BK)) { console.log('no backup for this version: nothing to revert'); process.exit(0); }
  for (const [k, f] of Object.entries(F)) { const b = path.join(BK, k + path.extname(f)); if (fs.existsSync(b)) write(f, read(b)); }
  console.log('reverted: original B Studio files are back (restart the studio)'); process.exit(0);
}
if (applied()) { console.log(`already applied (B Studio ${ver})`); process.exit(0); }

// one backup of the untouched originals per version
fs.mkdirSync(BK, { recursive: true });
for (const [k, f] of Object.entries(F)) {
  const b = path.join(BK, k + path.extname(f));
  if (!fs.existsSync(b) && !read(f).includes(MARK)) fs.copyFileSync(f, b);
}
const need = (s, a, file) => { if (!s.includes(a)) { console.error(`✗ ${file}: anchor not found (B Studio ${ver} changed?): ${a.slice(0, 60)}…`); process.exit(1); } };

// ── server: the context hook + GET/POST /api/ayham-mode (state in <home>/ayham-mode.json) ──
let s = read(F.app);
const ctxA = 'home:p,context:()=>$?$.news():""';
const routeA = 'n.get("/api/prefs",';
need(s, ctxA, 'app.mjs'); need(s, routeA, 'app.mjs');
s = s.replace(ctxA, 'home:p,context:()=>($?$.news():"")+__ayhamCtx(p)');
s = s.replace(routeA, 'n.get("/api/ayham-mode",(t,o)=>c(o,200,__ayhamGet(p))),n.post("/api/ayham-mode",(t,o,{query:s})=>{t.resume();c(o,200,__ayhamSet(p,s.get("on")==="1"))}),' + routeA);
s += `
${MARK}
function __ayF(h){const P=process.getBuiltinModule("node:path"),O=process.getBuiltinModule("node:os");return P.join(typeof h=="string"&&h?h:O.homedir(),"ayham-mode.json")}
function __ayhamGet(h){try{return{on:!!JSON.parse(process.getBuiltinModule("node:fs").readFileSync(__ayF(h),"utf8")).on}}catch{return{on:!1}}}
function __ayhamSet(h,on){try{process.getBuiltinModule("node:fs").writeFileSync(__ayF(h),JSON.stringify({on:!!on,at:new Date().toISOString()}))}catch{}return __ayhamGet(h)}
function __ayhamCtx(h){if(!__ayhamGet(h).on)return"";const P=process.getBuiltinModule("node:path"),O=process.getBuiltinModule("node:os"),fs=process.getBuiltinModule("node:fs");try{return fs.readFileSync(P.join(process.env.CLAUDE_CONFIG_DIR||P.join(O.homedir(),".claude"),"skills","ayham-edit","references","studio-mode-context.txt"),"utf8").trim()+"\\n"}catch{return"[وضع أيهم مفعّل: اتبع مهارة ayham-edit — خطة قبل أي رسم]\\n"}}
`;
write(F.app, s);

// ── panel: «وضع أيهم» button right after «جديدة» in the assistant header ──
let j = read(F.panel);
const headA = 'const Gt=a("div",{class:"as-head"},a("span",{class:"as-title"},o("as.title")),qe,';
need(j, headA, 'assistant.js');
const btn = `${MARK}const __ay=a("button",{type:"button",class:"as-newbtn as-ayham","aria-pressed":"false",title:"وضع أيهم: المساعد يشتغل بمهارة ayham-edit — خطة (ستوري بورد) قبل أي رسم، وقص ورسوم بأسلوب C0402"},"وضع أيهم"),__ayPaint=e=>{__ay.classList.toggle("is-on",!!e),__ay.setAttribute("aria-pressed",e?"true":"false"),__ay.textContent=e?"وضع أيهم ✓":"وضع أيهم"};re(I("/api/ayham-mode")).then(e=>__ayPaint(e&&e.body&&e.body.on)).catch(()=>{}),__ay.addEventListener("click",async()=>{const e=!__ay.classList.contains("is-on"),t=await F(I("/api/ayham-mode?on="+(e?1:0)),{}).catch(()=>null);t&&t.status===200&&__ayPaint(t.body&&t.body.on)});`;
j = j.replace(headA, btn + headA.replace(',qe,', ',qe,__ay,'));
write(F.panel, j);

// ── look: gold when on ──
write(F.css, read(F.css) + `\n${MARK}\n.as-ayham{margin-inline-start:6px}.as-ayham.is-on{background:#FFD27A;color:#141414;border-color:#FFD27A}\n`);
console.log(`✓ «وضع أيهم» applied to B Studio ${ver}. Restart the studio to load it. Backup: ${BK}`);
