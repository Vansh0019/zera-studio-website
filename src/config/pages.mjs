/**
 * When each page's words last changed (YYYY-MM-DD, IST). One list, read by the sitemap's <lastmod>
 * (`astro.config.mjs`), by each page's `dateModified` in its structured data, and by the "Updated" line on the
 * feature, comparison and about pages.
 *
 * Search engines and AI assistants (ChatGPT search reads Bing's index) use these dates to decide what to fetch again
 * and how fresh a page is, and they stop trusting a site whose dates change when nothing did. So: change a page's date
 * only when its own words or facts change, never on every deploy, and never for a nav, footer or styling change.
 *
 * Plain JavaScript, not TypeScript, so that `astro.config.mjs` can import it too.
 */
/** @type {Record<string, string>} */
export const pageDates = {
  "/": "2026-12-24",
  "/talking-head-video-editor/": "2026-12-24",
  "/auto-b-roll/": "2026-12-24",
  "/ai-motion-graphics/": "2026-12-24",
  "/auto-captions/": "2026-12-24",
  "/hinglish-captions/": "2026-12-24",
  "/video-editor/": "2026-12-24",
  "/free-video-editor-no-watermark/": "2026-12-24",
  "/capcut-alternative-india/": "2026-12-24",
  "/teleprompter-app/": "2026-12-24",
  "/ai-script-ideas/": "2026-12-24",
  "/relight-video/": "2026-12-24",
  "/change-video-background/": "2026-12-24",
  "/remove-background-noise/": "2026-12-24",
  "/about/": "2026-12-24",
  "/hindi-to-hinglish-converter/": "2026-12-24",
  "/teleprompter/": "2026-12-24",
  "/ai-use/": "2026-11-21",
  "/privacy-policy/": "2026-12-24",
  "/terms/": "2026-11-20",
  "/account-deletion/": "2026-12-24",
};

/**
 * A page's date by its path (with or without the trailing slash); undefined when the page is not listed.
 * @param {string} path
 * @returns {string | undefined}
 */
export function pageDate(path) {
  const p = path.endsWith("/") ? path : `${path}/`;
  return pageDates[p];
}
