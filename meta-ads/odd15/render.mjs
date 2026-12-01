// Exporte chaque visuel src/NN-*.html en JPEG dans export/.
// Usage : node render.mjs            (tous)
//         node render.mjs 01 03      (seulement ceux qui commencent par 01 ou 03)
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { readdirSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "src");
const out = join(here, "export");
mkdirSync(out, { recursive: true });

const only = process.argv.slice(2);
const files = readdirSync(src)
  .filter((f) => /^\d\d-.*\.html$/.test(f))
  .filter((f) => !only.length || only.some((p) => f.startsWith(p)));

const browser = await chromium.launch();
for (const f of files) {
  const story = f.includes("story");
  const page = await browser.newPage({ viewport: { width: 1080, height: story ? 1920 : 1350 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(join(src, f)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  const dest = join(out, f.replace(/\.html$/, ".jpg"));
  await page.screenshot({ path: dest, type: "jpeg", quality: 93 });
  console.log("ok", dest);
  await page.close();
}
await browser.close();
