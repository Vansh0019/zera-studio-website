// Tell search engines that pages changed, through IndexNow (2026-12-13). Bing (whose index ChatGPT search reads),
// Yandex, Seznam, Naver and Yep share one IndexNow endpoint, so one request reaches all of them.
//
//   node scripts/indexnow.mjs              submit every URL in the LIVE sitemap (run it right after a deploy)
//   node scripts/indexnow.mjs --dry-run    print what would be sent, send nothing
//
// It reads the live https://zera-ai.com/sitemap-0.xml, not dist/, so it can only ever announce pages that are really
// deployed. The key is public by design: IndexNow checks that https://zera-ai.com/<key>.txt contains it, which proves
// the request comes from the site's owner. That file is public/b37eb78e042bcfb4938a8bf0ff949f0d.txt; keep it.
//
// Run it after a deploy that changed words, not on a timer: submitting unchanged pages again and again teaches the
// engines to ignore the site's pings.

const HOST = "zera-ai.com";
const KEY = "b37eb78e042bcfb4938a8bf0ff949f0d";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP = `https://${HOST}/sitemap-0.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const dryRun = process.argv.includes("--dry-run");

async function text(url) {
  const res = await fetch(url, { headers: { "user-agent": "zera-indexnow/1.0" }, redirect: "follow" });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
}

const key = (await text(KEY_LOCATION)).trim();
if (key !== KEY) throw new Error(`${KEY_LOCATION} does not contain the key (got "${key.slice(0, 40)}"); deploy public/${KEY}.txt first`);

const sitemap = await text(SITEMAP);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => new URL(u).host === HOST);
if (!urls.length) throw new Error(`no URLs in ${SITEMAP}`);

console.log(`${urls.length} URLs from ${SITEMAP}:`);
for (const u of urls) console.log(`  ${u}`);
if (dryRun) {
  console.log("dry run: nothing sent");
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});
const body = await res.text();
// 200: accepted. 202: accepted, key check pending. 4xx: see https://www.indexnow.org/documentation
console.log(`IndexNow answered ${res.status}${body ? `: ${body.slice(0, 300)}` : ""}`);
if (res.status !== 200 && res.status !== 202) process.exit(1);
