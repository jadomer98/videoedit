// node probe-advanced.mjs: opens the job's Vibes project with the factory's own profile, opens "Advanced" (and the
// Video menu), and saves a screenshot + every visible control's text to probe/advanced-*.{png,txt}. Changes nothing.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
const ROOT = "C:/Users/Ayham/Desktop/Ayham Video Kit/tools/broll-factory";
const state = JSON.parse(fs.readFileSync(path.join(ROOT, "jobs/cat-last10-real/state.json"), "utf8"));
const ctx = await chromium.launchPersistentContext(path.join(ROOT, "profile"), { channel: "chrome", headless: false, viewport: null,
  args: ["--disable-blink-features=AutomationControlled", "--start-maximized"] });
const page = ctx.pages()[0] || (await ctx.newPage());
await page.goto(state.vibesProject || "https://vibes.ai/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(8000);
const out = path.join(ROOT, "probe"); fs.mkdirSync(out, { recursive: true });
const dump = async (n) => {
  await page.screenshot({ path: path.join(out, `advanced-${n}.png`) });
  const t = await page.evaluate(() => [...document.querySelectorAll("button,[role=menuitem],[role=option],[role=radio],[role=switch],[role=slider],label,select,[role=combobox]")]
    .filter(e => e.offsetParent).map(e => `${e.tagName.toLowerCase()} | ${e.getAttribute("role") || ""} | ${(e.getAttribute("aria-label") || e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 80)}`).join("\n"));
  fs.writeFileSync(path.join(out, `advanced-${n}.txt`), page.url() + "\n" + t);
};
await dump("0-page");
const adv = page.getByRole("button", { name: /^advanced$/i }).first();
if (await adv.count()) { const b = await adv.boundingBox(); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(1500); await dump("1-advanced"); }
await page.keyboard.press("Escape"); await page.waitForTimeout(800);
const vid = page.getByRole("button", { name: /^video$/i }).first();
if (await vid.count()) { await vid.click().catch(() => {}); await page.waitForTimeout(1500); await dump("2-video-menu"); }
await ctx.close();
console.log("probe saved in", out);
