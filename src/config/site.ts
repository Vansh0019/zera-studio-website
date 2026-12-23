export const siteConfig = {
  /** Product */
  name: "ZERA STUDIO",
  shortName: "Zera Studio",

  /** Company */
  company: "ZERA AI",
  companyLegalName: "ZERA AI",
  companyDescription: "Zera AI builds AI-powered software for creators.",

  /** Canonical production domain (non-www, matches deployed configuration) */
  domain: "zera-ai.com",
  url: "https://zera-ai.com",

  description:
    "Zera Studio is the AI video editor for creators on Android. Drop in a talking video and get B-roll, motion graphics, zooms and word-by-word captions, then fine-tune everything in a full editor.",

  logo: "/media/logo-256.png",
  logoSmall: "/media/logo-96.png",
  ogImage: "/og-image.jpg",

  /** Product availability */
  platform: "Android",
  status: "Available on Android",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.zerastudio.app",

  /** Founder — verified, single founder */
  founder: {
    name: "Yuvansh Batra",
    title: "Founder & CEO",
    email: "vansh@zera-ai.com",
    linkedin: "https://www.linkedin.com/in/yuvansh-batra-991202302/"
  },

  /** Public contact routes */
  supportEmail: "support@zera-ai.com",
  contactEmail: "contact@zera-ai.com",
  feedbackEmail: "feedback@zera-ai.com",

  /**
   * Optional HTTP endpoint for background feedback submissions.
   * Leave empty to send feedback through the visitor's own email client
   * (guarantees nothing is silently dropped on a static host).
   */
  feedbackFormEndpoint: "",

  /** Verifiable third-party profiles */
  companyLinkedin: "https://www.linkedin.com/company/zera-ai",
  instagram: "https://www.instagram.com/zerastudio.ai",

  nav: [
    { label: "AI B-roll", href: "#broll" },
    { label: "Captions", href: "#captions" },
    { label: "Editor", href: "#editor" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" }
  ]
} as const;

/**
 * Numbers about the people who use Zera, for the about page and `llms.txt`. Source: the daily report of 2026-12-13
 * (data for 2026-12-12): 10,644 accounts; of the 2,655 who answered the in-app "About you" question, 1,471 (55%) said
 * content creator, and Instagram (1,447) and YouTube (1,259) were the top places they post. Round down, never up, and
 * update `asOf` with the numbers.
 */
export const audience = {
  signups: "more than 10,000",
  asOf: "December 2026",
} as const;

/**
 * Credits and plans — the server's numbers (`functions/src/config/credits/config.ts`, his decisions in
 * `.ai/PRICING.md` §0). Prices are what he set on Google Play for India; Play shows local prices elsewhere.
 * When a number changes there, change it here.
 */
/**
 * B-roll is sold in reels (his call, 2026-10-23, the same as the app's store): a reel is a 30-second talking video, so
 * one costs half the server's 30 credits a minute. Amounts read "≈ 20 reels a month", never a price per minute.
 */
export const reel = { seconds: 30, credits: 15 } as const;
export const reelsFor = (credits: number) => Math.floor(credits / reel.credits);
/** "one reel" or "about 20 reels": the welcome's 30 credits make two. */
export const reelCount = (credits: number) => (reelsFor(credits) === 1 ? "one reel" : `about ${reelsFor(credits)} reels`);

/**
 * AI images (the B-roll chat's "Image") and AI backgrounds (Change background) cost the same flat 6 credits each
 * (`prices.image` / `prices.background` on the server, his decision 2026-10-29). Plans say what their credits buy in
 * pictures, the same as the app's store (2026-10-30): Starter's 200 credits, "up to 33 AI images or backgrounds".
 */
export const picture = { credits: 6 } as const;
export const picturesFor = (credits: number) => Math.floor(credits / picture.credits);

export const pricing = {
  // 30 since 2026-11-25 (his call; 25 from 2026-11-13, 50 from 2026-10-17, 100 before), the same as the server's `ops/credits.welcome`.
  welcomeCredits: 30,
  costs: [
    { feature: "AI B-roll", amount: String(reel.credits), unit: `credits / ${reel.seconds}-second reel` },
    { feature: "Auto captions (Auto, Hindi, English)", amount: "1", unit: "credit / min" },
    { feature: "Hinglish captions (Roman script)", amount: "3", unit: "credits / min" },
    { feature: "AI image or AI background", amount: String(picture.credits), unit: "credits each" },
    { feature: "Manual editor, effects, export", amount: "0", unit: "free, forever" }
  ],
  // The plans of 2026-12-22 (Starter, Pro, Studio; `.ai/PRICING.md` §0c). NOT on sale before the new app is out and they
  // are opened in Play, so this page goes live only after that.
  // `gen`: generative credits a month, for AI B-rolls (2026-12-23).
  basic: { name: "Starter", price: "₹499", credits: 200 },
  pro: [
    { name: "Pro", price: "₹1,249", credits: 600, gen: 150 },
    { name: "Studio", price: "₹2,499", credits: 1500, gen: 300 }
  ]
} as const;

/**
 * The Play Store link for one button on the site, tagged so Play Console's acquisition report can say which button
 * brought an install: `utm_source=zera-ai.com`, `utm_medium=website`, `utm_campaign=<placement>`. Play reads these
 * from the `referrer` parameter. Structured data keeps the plain `siteConfig.playStoreUrl`.
 */
export const playUrl = (placement: string) =>
  `${siteConfig.playStoreUrl}&referrer=${encodeURIComponent(`utm_source=zera-ai.com&utm_medium=website&utm_campaign=${placement}`)}`;
