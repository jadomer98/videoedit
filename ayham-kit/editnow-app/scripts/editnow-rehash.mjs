// editnow-rehash.mjs — after changing Editnow Pro's files, refresh manifest.json (one SHA-256 per file under
// studio/ and scripts/) and the manifest fingerprint inside studio/start.mjs, so the app reports itself as intact.
//   node scripts/editnow-rehash.mjs        (run from anywhere; it finds the app folder from its own path)
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKIP = new Set([".DS_Store", "__pycache__", ".mohrer"]);
const JUNK = /^(desktop\.ini|thumbs\.db|ehthumbs\.db|ehthumbs_vista\.db)$/i;
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

const files = {};
function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name) || e.name.endsWith(".pyc") || e.name.startsWith("._") || JUNK.test(e.name)) continue;
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(path.join(dir, e.name), r);
    else if (r !== "studio/start.mjs") files[r] = sha(fs.readFileSync(path.join(dir, e.name)));
  }
}
for (const top of ["studio", "scripts"]) walk(path.join(APP, top), top);

const mf = path.join(APP, "manifest.json");
const m = JSON.parse(fs.readFileSync(mf, "utf8"));
m.title = "Editnow Pro";
m.editnow = m.editnow || "0.1.0";
m.files = Object.fromEntries(Object.keys(files).sort().map((k) => [k, files[k]]));
const text = JSON.stringify(m, null, 1) + "\n";
fs.writeFileSync(mf, text);

const st = path.join(APP, "studio/start.mjs");
const src = fs.readFileSync(st, "utf8");
// the fingerprint is the one 64-hex constant in start.mjs; its variable name changes with every upstream build (E, M, ...)
const slots = src.match(/[A-Za-z_$][\w$]*="[0-9a-f]{64}"/g) || [];
if (slots.length !== 1) throw new Error(`fingerprint slot not found in start.mjs (${slots.length} candidates)`);
const next = src.replace(/([A-Za-z_$][\w$]*)="[0-9a-f]{64}"/, (_, v) => `${v}="${sha(Buffer.from(text, "utf8"))}"`);
fs.writeFileSync(st, next);
console.log(`manifest: ${Object.keys(files).length} files · fingerprint updated`);
