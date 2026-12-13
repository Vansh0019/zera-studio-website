import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";
import { pageDate } from "./src/config/pages.mjs";

export default defineConfig({
  site: "https://zera-ai.com",
  devToolbar: {
    enabled: false
  },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false
    }),
    sitemap({
      // <lastmod> from the one list of real content dates (src/config/pages.mjs), so crawlers (Bing, and through it
      // ChatGPT search) know which pages changed and when. A page missing from that list gets no date, not a made-up one.
      serialize(item) {
        const lastmod = pageDate(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      }
    })
  ],
  output: "static"
});
