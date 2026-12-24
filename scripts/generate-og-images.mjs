// Per-page social cards (Open Graph / Twitter): writes public/og/<page>.png, 1200×630, one per main page.
//
//   node scripts/generate-og-images.mjs            (all cards)
//   node scripts/generate-og-images.mjs terms      (one card)
//
// The cards are static files in the repo, so `npm run build` never needs this script or a browser; run it again when a
// page's headline changes or a page is added (then add the page's `image` prop, see SiteLayout.astro).
//
// Drawn by headless Chrome (`CHROME=/path` if it isn't found), because the headlines are the site's own `.d` style
// (Archivo 800, 72% width, capitals) and librsvg can't use a font's width axis. Colours are site.css's (2026-12-24: the
// near-black, ivory and amber look; the cards were still in the old blue).
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/og");
const CHROME = process.env.CHROME ?? "chromium";

// headline: `|` breaks the line; the last line is amber. picture: a still from public/media/site, down the right side.
const PAGES = [
  { id: "home", path: "/", headline: "You talk.|Zera edits.", picture: "talk_edit.webp" },
  { id: "auto-b-roll", path: "/auto-b-roll/", headline: "Add B-roll to|talking videos,|automatically", picture: "broll_edit.webp" },
  { id: "auto-captions", path: "/auto-captions/", headline: "Auto captions,|word by word", picture: "cap_0.webp" },
  { id: "hinglish-captions", path: "/hinglish-captions/", headline: "Hinglish|captions|for Reels", picture: "cap_1.webp" },
  { id: "video-editor", path: "/video-editor/", headline: "A free|multi-track|editor", picture: "app_home_new.webp" },
  { id: "talking-head-video-editor", path: "/talking-head-video-editor/", headline: "An AI editor|for talking|videos", picture: "hero_edit.webp" },
  { id: "ai-motion-graphics", path: "/ai-motion-graphics/", headline: "Motion graphics|from your|own words", picture: "broll_edit.webp" },
  { id: "teleprompter-app", path: "/teleprompter-app/", headline: "A teleprompter|that waits|for you", picture: "cap_2.webp" },
  { id: "ai-script-ideas", path: "/ai-script-ideas/", headline: "Reel scripts|that sound|like you", picture: "cap_3.webp" },
  { id: "relight-video", path: "/relight-video/", headline: "Fix the light|after you|record", picture: "relight_neon.webp" },
  { id: "change-video-background", path: "/change-video-background/", headline: "New background,|no green|screen", picture: "bg_after.webp" },
  { id: "remove-background-noise", path: "/remove-background-noise/", headline: "Keep the voice,|lose|the noise", picture: "talk_raw.webp" },
  { id: "capcut-alternative-india", path: "/capcut-alternative-india/", headline: "CapCut|alternatives|in India" },
  { id: "free-video-editor-no-watermark", path: "/free-video-editor-no-watermark/", headline: "Free editors|with no|watermark" },
  { id: "teleprompter", path: "/teleprompter/", headline: "Free online|teleprompter|with camera" },
  { id: "hindi-to-hinglish-converter", path: "/hindi-to-hinglish-converter/", headline: "Hindi to|Hinglish|converter" },
  { id: "about", path: "/about/", headline: "About|Zera Studio" },
  { id: "privacy-policy", path: "/privacy-policy/", headline: "Privacy|Policy" },
  { id: "terms", path: "/terms/", headline: "Terms of|Service" },
  { id: "account-deletion", path: "/account-deletion/", headline: "Delete your|account" },
];

const url = (file) => pathToFileURL(path.join(ROOT, file)).href;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const css = `
@font-face { font-family: "Archivo"; src: url(${url("node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2")}) format("woff2"); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #0b0908; color: #f3ede3; font-family: "Archivo"; }
.card { width: 1200px; height: 630px; padding: 64px 72px 56px; display: flex; flex-direction: column; justify-content: space-between; }
h1 { font-weight: 800; font-stretch: 72%; text-transform: uppercase; line-height: 0.88; letter-spacing: -0.012em; }
h1 span { display: block; white-space: nowrap; }
h1 .b { color: #ffb547; }
.foot { display: flex; align-items: center; gap: 16px; font: 700 28px/1 "Archivo"; }
.foot img { height: 45px; }
.foot small { margin-left: 8px; font: 500 22px/1 "Archivo"; color: #b3a89a; }
.pic { position: absolute; top: 0; right: 0; width: 400px; height: 630px; object-fit: cover; object-position: center 30%; }
`;

function html(p) {
  const lines = p.headline.split("|");
  const column = p.picture ? 680 : 1050;
  // the biggest size that keeps the longest line in its column (these capitals run about 0.52em a letter)
  const fs = Math.min(190, Math.floor(column / (Math.max(...lines.map((l) => l.length)) * 0.52)), Math.floor(430 / (lines.length * 0.88)));
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="card">
<h1 style="font-size:${fs}px">${lines.map((l, i) => `<span${i === lines.length - 1 ? ' class="b"' : ""}>${esc(l)}</span>`).join("")}</h1>
<div class="foot"><img src="${url("public/media/logo-96.png")}" />Zera Studio<small>zera-ai.com</small></div>
${p.picture ? `<img class="pic" src="${url(`public/media/site/${p.picture}`)}" />` : ""}</div></body></html>`;
}

const only = process.argv[2];
const pages = only ? PAGES.filter((p) => p.id === only) : PAGES;
if (!pages.length) throw new Error(`no page "${only}"; ids: ${PAGES.map((p) => p.id).join(", ")}`);
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(path.join(tmpdir(), "zera-og-"));
for (const p of pages) {
  const file = path.join(tmp, `${p.id}.html`);
  writeFileSync(file, html(p));
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=2000", `--user-data-dir=${path.join(tmp, "profile")}`, `--screenshot=${path.join(OUT, `${p.id}.png`)}`, pathToFileURL(file).href], { stdio: "ignore" });
  console.log(`og/${p.id}.png`);
}
rmSync(tmp, { recursive: true, force: true });
