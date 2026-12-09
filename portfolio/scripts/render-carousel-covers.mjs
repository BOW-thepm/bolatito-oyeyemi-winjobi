// Renders the homepage carousel's text-led project covers (owner-approved) to WebP.
// The FlexCarousel draws images with WebGL, so each cover must be an image file. Every
// cover is typography only: the project's name, its confirmed details and a tinted
// ground. No interface, screenshot or generated imagery is drawn.
//
// MSC keeps its genuine design export (msc-h5.webp), cropped to the cards' 4:3 shape.
// (msc.webp is a 4:3 crop of msc-h5.webp, x 400–1600, made once with an image editor.)
//
// Usage (from portfolio/): node --experimental-strip-types scripts/render-carousel-covers.mjs
/* global document, Image -- these run inside the browser page (tab.evaluate) */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { displayMeta, projects } from "../app/content/projects.ts";

const root = resolve(import.meta.dirname, "..");
const out = resolve(root, "app/assets/images/carousel");
const W = 1200;
const H = 900;

// Same tones as app/content/covers.ts.
const tones = {
  bubblr: "#e87fb8",
  paydayhub: "#5b8def",
  "cosmic-defender": "#38d6e8",
  "todo-plus-plus": "#e8b04a",
  jeangenie: "#7c83f0",
  feetz: "#ef7a4f",
  refucare: "#4fc28a",
};

const font = (pkg, file) =>
  readFileSync(resolve(root, "node_modules/@fontsource-variable", pkg, "files", file)).toString(
    "base64",
  );
const inter = font("inter", "inter-latin-wght-normal.woff2");
const grotesk = font("space-grotesk", "space-grotesk-latin-wght-normal.woff2");

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function page(project, index) {
  const tone = tones[project.slug];
  const meta = displayMeta(project);
  const soon = project.status === "coming-soon";
  const label = soon ? "Coming soon" : "Case study";
  const size = project.title.length > 10 ? 150 : 200;
  return `<!doctype html><html><head><style>
@font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Grotesk; src: url(data:font/woff2;base64,${grotesk}) format("woff2"); font-weight: 300 700; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; }
body { position: relative; overflow: hidden; background: #111115; color: #f2f2f4; font-family: Inter; --tone: ${tone}; }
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
.top { display: flex; justify-content: space-between; align-items: center; font-size: 22px; letter-spacing: .2em; text-transform: uppercase; color: #a3a3ad; }
.index { display: flex; align-items: center; gap: 18px; }
.mark { width: 16px; height: 16px; border-radius: 4px; background: var(--tone); }
.pill { padding: 12px 22px; border-radius: 999px; font-size: 20px; letter-spacing: .18em;
  border: 1.5px solid ${soon ? "color-mix(in oklab, var(--tone) 70%, white)" : "rgb(255 255 255 / .22)"};
  color: ${soon ? "#f2f2f4" : "#c9c9d1"}; background: ${soon ? "color-mix(in oklab, var(--tone) 22%, transparent)" : "transparent"}; }
h1 { font: 600 ${size}px/.9 Grotesk; letter-spacing: -.045em; max-width: 13ch; }
.meta { margin-top: 34px; display: flex; gap: 28px; font-size: 26px; color: #c9c9d1; }
.meta span + span::before { content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--tone); margin-right: 28px; vertical-align: middle; }
.rule { height: 2px; width: 120px; background: var(--tone); margin-bottom: 40px; }
</style></head><body>
<div class="glow"></div><div class="grid"></div>
<div class="letter">${escape(project.title[0])}</div>
<div class="frame">
  <div class="top"><span class="index"><span class="mark"></span>${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</span><span class="pill">${label}</span></div>
  <div>
    <div class="rule"></div>
    <h1>${escape(project.title)}</h1>
    ${meta ? `<div class="meta"><span>${escape(meta.category)}</span><span>${escape(meta.year)}</span></div>` : ""}
  </div>
</div>
</body></html>`;
}

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: W, height: H } });
for (const [index, project] of projects.entries()) {
  if (!tones[project.slug]) continue;
  await tab.setContent(page(project, index));
  await tab.evaluate(() => document.fonts.ready);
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
  mkdirSync(out, { recursive: true });
  writeFileSync(resolve(out, `${project.slug}.webp`), Buffer.from(webp, "base64"));
  console.log(`cover: ${project.slug}.webp`);
}
await browser.close();
