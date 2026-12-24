/**
 * /llms.txt (2026-12-13): the site in one plain-text page for AI assistants (the llms.txt convention: a title, a
 * one-paragraph summary, the facts, then links to the pages that say more). Built from the same sources as the pages
 * (`config/site.ts`, `features.ts`, `content.ts`), so it can't drift from them: change a fact there, not here.
 */
import type { APIRoute } from "astro";
import { audience, picture, pricing, reel, siteConfig } from "@/config/site";
import { featureFacts } from "@/config/schema";
import { features } from "@/components/site/features";
import { faqs } from "@/components/site/content";

export const GET: APIRoute = () => {
  const u = (path: string) => `${siteConfig.url}${path}`;
  const lines = [
    `# ${siteConfig.shortName}`,
    "",
    `> ${siteConfig.shortName} is an AI video editor app for Android, made by ${siteConfig.companyLegalName} (India) for creators who talk to the camera. Pick a video of you talking and the AI adds B-roll, motion graphics, punch-in zooms and word-by-word captions (English, Hindi, or Hinglish in Roman letters), timed to your words, then opens everything on a multi-track timeline you can change. It also has a camera with a teleprompter that follows your voice, and writes video ideas and scripts in your own style. Editing and export are free, up to 4K, with no watermark.`,
    "",
    "## Facts",
    "",
    `- Platform: Android, on Google Play (${siteConfig.playStoreUrl}). There is no iPhone version yet.`,
    `- Made by: ${siteConfig.companyLegalName}, India. Founder: ${siteConfig.founder.name} (${siteConfig.founder.title}).`,
    `- Price: the editor and export are free, with ads. Every new phone gets ${pricing.welcomeCredits} credits once for the AI features. Plans in India: ${pricing.basic.name} ${pricing.basic.price} a month (${pricing.basic.credits} credits, no ads); ${pricing.pro.map((p) => `${p.name} ${p.price} a month (${p.credits.toLocaleString("en-US")} credits, no ads)`).join("; ")}. Google Play shows local prices in other countries.`,
    `- AI Edit (B-roll, motion graphics, zooms, captions and a cleaner voice in one run): ${reel.credits} credits for a ${reel.seconds}-second reel, charged by the second; talking videos from 4 seconds to 3 minutes; stock footage from Pexels; credits come back if a run fails.`,
    "- Captions: 1 credit a minute for Auto, English or Hindi; 3 credits a minute for Hinglish in Roman letters; more than 40 styles and 28 animations; every word editable.",
    `- Other AI prices: an AI image or AI background ${picture.credits} credits each.`,
    "- No credits needed: the editor and export, the teleprompter camera, Relight, background removal, chroma key, noise reduction in the editor and Script Ideas (free plan: one script a day for the first three days; paid plans: three a day).",
    "- Export: 480p, 720p, 1080p, 2K or 4K, at 30 or 60 fps. No watermark, on the free plan too.",
    "- Languages: made for English, Hindi and Hinglish speech; captions in other languages, such as Tamil, come in their own script.",
    `- Users: ${audience.signups} people have signed up (${audience.asOf}); most who answered the in-app survey are content creators posting on Instagram and YouTube.`,
    "- Not a template app: graphics are made for the words in each video, and B-roll is stock footage from Pexels picked for them. Not a video generator: it edits your own footage and does not generate people.",
    "- Audience: adults aged 18 and over.",
    "",
    "## What it does",
    "",
    ...featureFacts.map((f) => `- ${f}`),
    "",
    "## Pages",
    "",
    `- [Home: AI video editor for Android](${u("/")}): everything the app does, pricing and FAQ.`,
    ...features.map((f) => `- [${f.menu}](${u(`/${f.slug}/`)}): ${f.description}`),
    `- [Free video editors with no watermark, compared](${u("/free-video-editor-no-watermark/")}): which Android editors export without a watermark on their free versions, with sources.`,
    `- [CapCut alternatives in India](${u("/capcut-alternative-india/")}): an honest, sourced comparison of the editors available in India.`,
    `- [About Zera Studio](${u("/about/")}): the app and the company at a glance, and how to contact us.`,
    "",
    "## Free tools (in the browser, no sign-up)",
    "",
    `- [Free online teleprompter with camera](${u("/teleprompter/")}): a scrolling script with adjustable speed, text size and mirror mode that records your front camera while you read; no watermark, nothing uploaded.`,
    `- [Hindi to Hinglish converter](${u("/hindi-to-hinglish-converter/")}): Hindi in Devanagari, or a Hindi .srt/.vtt subtitle file, to Hinglish in Roman letters, the way creators type it; runs in the browser.`,
    "",
    "## Questions people ask",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Policies",
    "",
    `- [Privacy policy](${u("/privacy-policy/")})`,
    `- [Terms of service](${u("/terms/")})`,
    `- [AI use policy](${u("/ai-use/")})`,
    `- [Delete your account](${u("/account-deletion/")})`,
    "",
    "## Contact",
    "",
    `- Support: ${siteConfig.supportEmail}`,
    `- Business and press: ${siteConfig.contactEmail}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
