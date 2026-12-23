import { pricing, reel, reelsFor, siteConfig } from "@/config/site";

/**
 * Words on the site, in one place. Facts here must match the app and the server
 * (`functions/src/config/credits/config.ts`, `src/config/site.ts`). Since 2026-10-13 there are no ad credits: the welcome
 * credits are the only free credits, the editor and export stay free with ads, and every plan is ad-free.
 */

export const faqs = [
  {
    question: "What is Zera Studio?",
    answer:
      "An AI video editor for Android, made for creators who talk to the camera. Pick a video of you talking and the AI adds motion graphics, zooms and word-by-word captions, timed to your words. Every AI edit opens in a full multi-track editor where you can change anything.",
  },
  {
    question: "Is it free?",
    answer: `Yes. The editor and export are free forever, with ads, up to 4K and with no watermark. Every new phone gets ${pricing.welcomeCredits} credits once to try the AI features. For more credits and no ads, there are monthly plans from ${pricing.basic.price} in India; Google Play shows the price in your own currency.`,
  },
  {
    question: "Is there a watermark?",
    answer: "No. Exports never carry a watermark, on the free plan too, at any quality from 480p up to 4K, at 30 or 60 fps.",
  },
  {
    question: "How is Zera different from template apps?",
    answer:
      "Template apps give you a ready-made look to fill in. Zera starts from your own talking video: it listens to what you say and makes the motion graphics, zooms and captions for those words, then opens all of it on a timeline you can change.",
  },
  {
    question: "How many credits does each AI feature use?",
    answer:
      `An AI Edit uses ${reel.credits} credits for a ${reel.seconds}-second reel, so the Starter plan's ${pricing.basic.credits} credits make about ${reelsFor(pricing.basic.credits)} reels a month. Auto captions use 1 credit per minute (3 for Hinglish). Both are charged by the second. The price is shown before you start, and a run that fails gives its credits back.`,
  },
  {
    question: "Do Hinglish captions come out in Hindi script?",
    answer: "No. Choose Hinglish and the captions are written in Roman letters, the way people type Hinglish. Choose Hindi for Devanagari.",
  },
  {
    question: "Which languages does Zera understand?",
    answer:
      "The AI features understand English, Hindi and Hinglish speech, and write captions in English, in Hindi (Devanagari) or in Hinglish (Roman letters). The editor itself works with any video.",
  },
  {
    question: "How long can my video be?",
    answer: "AI Edit works on talking videos from 4 seconds up to 3 minutes. For a longer recording, cut the part you want in the editor first, then run AI Edit on it.",
  },
  {
    question: "Which phones are supported?",
    answer: "Android phones, through Google Play. An iPhone version is not available yet.",
  },
  {
    question: "Who makes Zera Studio?",
    answer: `${siteConfig.companyLegalName}, a startup in India founded by ${siteConfig.founder.name}. You can reach the team at ${siteConfig.contactEmail}.`,
  },
  {
    question: "How do I get support, or delete my account?",
    answer: `Write to ${siteConfig.supportEmail}. You can delete your account inside the app (Settings) or by following the account deletion page.`,
  },
];

/** The ten caption styles shown live on the site, named as in the app's Animate tab. The app has 28. */
export const captionStyles = [
  { id: "pop", name: "Pop" },
  { id: "wave", name: "Wave" },
  { id: "type", name: "Type" },
  { id: "reveal", name: "Reveal" },
  { id: "drop", name: "Letter Drop" },
  { id: "glow", name: "Glow" },
  { id: "slide", name: "Slide L" },
  { id: "scramble", name: "Scramble" },
  { id: "bounce", name: "Bounce" },
  { id: "jitter", name: "Jitter" },
];

/** Named, priced and counted as in the app's store. */
export const plans = [
  { name: "Free", price: "₹0", per: "", reels: "One reel, once.", more: "Full editor and export, with ads." },
  ...[pricing.basic, ...pricing.pro].map((p) => ({
    name: p.name, price: p.price, per: "a month", reels: `About ${reelsFor(p.credits)} reels a month.`, more: `${p.credits.toLocaleString("en-IN")} credits${"gen" in p ? `, and ${p.gen} generative credits for AI B-rolls` : ""}. No ads.`,
  })),
];
