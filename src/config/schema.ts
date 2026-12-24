/**
 * Structured data (schema.org JSON-LD) shared by every page, built in one place (2026-12-13).
 *
 * Why it matters here: almost all of the site's visitors have come from ChatGPT recommending the app. Assistants and
 * search engines decide what Zera Studio *is* from facts they can read without guessing: one app, one company, one
 * founder, the same names and links on every page. So every indexable page carries the same entity graph (the company,
 * the founder, the website and the app, each with a fixed `@id`), plus a WebPage node for itself with its real
 * `dateModified` (`pages.mjs`), and its own extras (FAQ, breadcrumb, article) that point back at those `@id`s.
 *
 * Every fact here must be true of the app today, the same rule as `features.ts`: prices from `site.ts`, features from
 * `features.ts`. No rating or review counts: there are none we can show from a source.
 */
import { pricing, reel, siteConfig } from "@/config/site";
import { pageDate } from "@/config/pages.mjs";

export type Node = Record<string, unknown>;

export const ids = {
  organization: `${siteConfig.url}/#organization`,
  founder: `${siteConfig.url}/#founder`,
  website: `${siteConfig.url}/#website`,
  app: `${siteConfig.url}/#app`,
};

/** What the app does, in plain words, for `featureList` and `llms.txt`. Each line is a fact from `features.ts`. */
export const featureFacts = [
  "AI B-roll: stock footage from Pexels matched to what you say in a talking video",
  "AI motion graphics: animated titles, lists, numbers and charts, timed to your words, with full-screen drawn scenes on paid plans",
  "Punch-in zooms on the lines that land",
  "Word-by-word auto captions in English, Hindi (Devanagari), Hinglish (Roman letters) and other languages in their own script, with more than 40 styles and 28 animations",
  "A camera with a free teleprompter that follows the words you say and waits when you stop",
  "Script Ideas: three video ideas a day and full scripts in your own style, learned from your videos",
  "Relight: add face, window, studio or coloured light to a talking video after recording, free",
  "Background removal without a green screen, chroma key, your own photo or an AI-made room behind you",
  "Clear voice: background noise taken out of a video's sound, free, on the phone",
  "A multi-track timeline editor: keyframes, masking, filters, speed from 0.25x to 4x, picture-in-picture, transitions, animated text and music",
  "Free export from 480p to 4K, at 30 or 60 fps, with no watermark",
];

const organization: Node = {
  "@type": "Organization",
  "@id": ids.organization,
  name: siteConfig.company,
  legalName: siteConfig.companyLegalName,
  description: siteConfig.companyDescription,
  url: siteConfig.url,
  logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}`, width: 256, height: 256 },
  email: siteConfig.contactEmail,
  founder: { "@id": ids.founder },
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [siteConfig.companyLinkedin, siteConfig.instagram],
  contactPoint: [
    { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.supportEmail, availableLanguage: ["English", "Hindi"] },
    { "@type": "ContactPoint", contactType: "general enquiries", email: siteConfig.contactEmail, availableLanguage: ["English", "Hindi"] },
  ],
};

const founder: Node = {
  "@type": "Person",
  "@id": ids.founder,
  name: siteConfig.founder.name,
  jobTitle: siteConfig.founder.title,
  email: siteConfig.founder.email,
  worksFor: { "@id": ids.organization },
  sameAs: [siteConfig.founder.linkedin],
};

const website: Node = {
  "@type": "WebSite",
  "@id": ids.website,
  name: siteConfig.shortName,
  alternateName: ["Zera", "Zera AI"],
  url: `${siteConfig.url}/`,
  publisher: { "@id": ids.organization },
  inLanguage: "en",
};

const app: Node = {
  "@type": "MobileApplication",
  "@id": ids.app,
  name: siteConfig.shortName,
  alternateName: "Zera",
  description: siteConfig.description,
  url: `${siteConfig.url}/`,
  sameAs: [siteConfig.playStoreUrl],
  applicationCategory: "MultimediaApplication",
  applicationSubCategory: "Video editor",
  operatingSystem: "Android",
  installUrl: siteConfig.playStoreUrl,
  downloadUrl: siteConfig.playStoreUrl,
  isAccessibleForFree: true,
  inLanguage: "en",
  image: `${siteConfig.url}${siteConfig.logo}`,
  screenshot: ["app_home_new"].map((s) => `${siteConfig.url}/media/site/${s}.webp`),
  featureList: featureFacts,
  publisher: { "@id": ids.organization },
  author: { "@id": ids.organization },
  offers: [
    {
      "@type": "Offer",
      name: "Free",
      price: "0",
      priceCurrency: "INR",
      description: `Full editor and export, free, no watermark (with ads). ${pricing.welcomeCredits} credits once per phone for the AI features.`,
      url: siteConfig.playStoreUrl,
    },
    {
      "@type": "Offer",
      name: pricing.basic.name,
      price: pricing.basic.price.replace(/[^\d]/g, ""),
      priceCurrency: "INR",
      description: `${pricing.basic.credits} credits a month (about ${Math.floor(pricing.basic.credits / reel.credits)} AI B-roll reels of ${reel.seconds} seconds), no ads. Monthly; Google Play shows the local price.`,
      url: siteConfig.playStoreUrl,
    },
    ...pricing.pro.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price.replace(/[^\d]/g, ""),
      priceCurrency: "INR",
      description: `${p.credits} credits a month, no ads. Monthly; Google Play shows the local price.`,
      url: siteConfig.playStoreUrl,
    })),
  ],
};

/** The four nodes every page shares. */
export const entities: Node[] = [organization, founder, website, app];

export interface PageMeta {
  /** The page's path, e.g. `/auto-b-roll/`. */
  path: string;
  title: string;
  description: string;
  /** Social card path, e.g. `/og/home.png`. */
  image?: string;
  /** `WebPage` by default; `AboutPage`, `CollectionPage`… where it fits. */
  type?: string;
  /** The page is about the app (feature pages, home): links its WebPage to the app's node. */
  aboutApp?: boolean;
  /** `@id` of the page's BreadcrumbList, when it has one. */
  breadcrumb?: string;
}

/** The page's own WebPage node, dated from `pages.mjs`. */
export function webPage(m: PageMeta): Node {
  const url = new URL(m.path, siteConfig.url).toString();
  const modified = pageDate(m.path);
  return {
    "@type": m.type ?? "WebPage",
    "@id": `${url}#page`,
    url,
    name: m.title,
    description: m.description,
    inLanguage: "en",
    isPartOf: { "@id": ids.website },
    publisher: { "@id": ids.organization },
    ...(m.aboutApp ? { about: { "@id": ids.app }, mainEntity: { "@id": ids.app } } : {}),
    ...(m.image ? { primaryImageOfPage: { "@type": "ImageObject", url: new URL(m.image, siteConfig.url).toString(), width: 1200, height: 630 } } : {}),
    ...(m.breadcrumb ? { breadcrumb: { "@id": m.breadcrumb } } : {}),
    ...(modified ? { dateModified: modified } : {}),
  };
}

/** A two-level breadcrumb (home › this page). */
export function breadcrumb(path: string, name: string): Node {
  const url = new URL(path, siteConfig.url).toString();
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteConfig.shortName, item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

/** An FAQPage node from question/answer pairs. */
export function faqPage(path: string, items: { q: string; a: string }[]): Node {
  const url = new URL(path, siteConfig.url).toString();
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    isPartOf: { "@id": `${url}#page` },
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** The whole JSON-LD document: the shared entities, the page, and the page's extras. */
export function graph(page: PageMeta, extra: Node[] = []): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [...entities, webPage(page), ...extra] });
}
