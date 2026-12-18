// Usage: node scripts/shot.mjs <url> <out.png> [width] [height]  (design QA helper)
// Full-page screenshot at the Figma frame size, for side-by-side design checks.
import { chromium } from "playwright";
const [url, out, w = "1440", h = "1024"] = process.argv.slice(2);
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
await page.screenshot({ path: out, fullPage: false });
await browser.close();
console.log("saved", out);
