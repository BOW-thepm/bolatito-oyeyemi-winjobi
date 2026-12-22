// Renders the project-card images for the FlexCarousel (homepage Selected work and the
// Projects page) to WebP. The carousel draws images with WebGL, so each card must be an
// image file.
//
// - Every project's name appears once, inside its card (MSC as "MSC", owner's request).
// - Text-led covers (owner-approved): the name and a tinted ground, plus a Coming soon
//   badge on upcoming projects. No interface, screenshot or generated imagery is drawn.
// - MSC keeps its genuine design export: msc-h5.webp scaled 120% and cropped to 4:3 around the two
//   phones, with only its name set over a soft shade at the bottom.
//
// - Bubblr, PaydayHub and Property Boss are not rendered: their cards are the owner's approved
//   images, used as supplied (app/assets/images/bubblr/TV - 1(1).webp,
//   app/assets/images/paydayhub/paydayhub-thumbnail.webp and
//   app/assets/images/property-boss/property-boss-devices-in-cinematic-rocks.webp, see
//   app/content/carousel.ts). Nor is RefuCare: its card is its case study's mobile mockup
//   (app/assets/images/refucare/mobile-web.webp) until the owner supplies a replacement; its
//   former text-led card, carousel/refucare.webp, is kept.
//
// The project name and year are shown under the card by the page.
//
// Usage (from portfolio/): node --experimental-strip-types scripts/render-carousel-covers.mjs [slug ...]
// With slugs, only those cards are rendered and the others are left untouched.
/* global document, Image -- these run inside the browser page (tab.evaluate) */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { cardTitle, projects } from "../app/content/projects.ts";

const root = resolve(import.meta.dirname, "..");
const out = resolve(root, "app/assets/images/carousel");
const W = 1200;
const H = 900;

// Same tones as app/content/covers.ts. MSC's tone is its brand teal, taken from the export.
const tones = {
  "cosmic-defender": "#38d6e8",
  msc: "#2bb9a0",
  "todo-plus-plus": "#e8b04a",
  jeangenie: "#7c83f0",
  feetz: "#ef7a4f",
  refucare: "#4fc28a",
};

const read64 = (...p) => readFileSync(resolve(root, ...p)).toString("base64");
const font = (pkg, file) => read64("node_modules/@fontsource-variable", pkg, "files", file);
const inter = font("inter", "inter-latin-wght-normal.woff2");
const grotesk = font("space-grotesk", "space-grotesk-latin-wght-normal.woff2");
const mscExport = read64("app/assets/images/msc-h5.webp");

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function page(project) {
  const tone = tones[project.slug];
  const name = cardTitle(project);
  const soon = project.status === "coming-soon";
  const photo = project.slug === "msc";
  const size = name.length > 10 ? 150 : 200;
  return `<!doctype html><html><head><style>
@font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Grotesk; src: url(data:font/woff2;base64,${grotesk}) format("woff2"); font-weight: 300 700; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; }
body { position: relative; overflow: hidden; background: #111115; color: #f2f2f4; font-family: Inter; --tone: ${tone}; }
.photo { position: absolute; top: -90px; left: -720px; width: 1920px; height: 1080px; }
.shade { position: absolute; inset: 0; background: linear-gradient(to top, rgb(10 10 12 / .88), rgb(10 10 12 / .35) 38%, transparent 62%); }
.glow { position: absolute; inset: 0;
  background:
    radial-gradient(70% 75% at 92% 0%, color-mix(in oklab, var(--tone) 46%, transparent), transparent 70%),
    radial-gradient(60% 60% at 0% 100%, color-mix(in oklab, var(--tone) 18%, transparent), transparent 72%); }
.grid { position: absolute; inset: 0;
  background-image: linear-gradient(to right, rgb(255 255 255 / .045) 1px, transparent 1px),
                    linear-gradient(to bottom, rgb(255 255 255 / .045) 1px, transparent 1px);
  background-size: 60px 60px; -webkit-mask-image: linear-gradient(to bottom, #000, transparent 90%); }
.letter { position: absolute; right: -40px; bottom: -150px; font: 600 760px/1 Grotesk; letter-spacing: -.06em;
  color: transparent; -webkit-text-stroke: 2px color-mix(in oklab, var(--tone) 55%, transparent); opacity: .55; }
.frame { position: absolute; inset: 0; padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; }
.top { display: flex; justify-content: space-between; align-items: center; min-height: 50px; }
.mark { width: 16px; height: 16px; border-radius: 4px; background: var(--tone); }
.pill { display: inline-flex; align-items: center; gap: 14px; padding: 13px 24px; border-radius: 999px;
  font-size: 21px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; color: #f2f2f4;
  border: 1.5px solid color-mix(in oklab, var(--tone) 70%, white);
  background: color-mix(in oklab, var(--tone) 24%, rgb(10 10 12 / .6)); }
.pill::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--tone); }
h1 { font: 600 ${size}px/.9 Grotesk; letter-spacing: -.045em; max-width: 13ch; }
.rule { height: 2px; width: 120px; background: var(--tone); margin-bottom: 40px; }
</style></head><body>
${
  photo
    ? `<img class="photo" src="data:image/webp;base64,${mscExport}" alt=""><div class="shade"></div>`
    : `<div class="glow"></div><div class="grid"></div><div class="letter">${escape(name[0])}</div>`
}
<div class="frame">
  <div class="top"><span class="mark"></span>${soon ? '<span class="pill">Coming soon</span>' : ""}</div>
  <div><div class="rule"></div><h1>${escape(name)}</h1></div>
</div>
</body></html>`;
}

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: W, height: H } });
const only = process.argv.slice(2);
for (const project of projects) {
  if (["bubblr", "paydayhub", "property-boss", "refucare"].includes(project.slug)) continue;
  if (only.length && !only.includes(project.slug)) continue;
  await tab.setContent(page(project));
  await tab.evaluate(() => document.fonts.ready);
  await tab.waitForTimeout(100);
  const png = await tab.screenshot({ type: "png" });
  // Chromium cannot encode WebP from a screenshot; convert with a canvas in the page.
  const webp = await tab.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    c.getContext("2d").drawImage(img, 0, 0);
    return c.toDataURL("image/webp", 0.9).split(",")[1];
  }, png.toString("base64"));
  writeFileSync(resolve(out, `${project.slug}.webp`), Buffer.from(webp, "base64"));
  console.log(`card: ${project.slug}.webp`);
}
await browser.close();
