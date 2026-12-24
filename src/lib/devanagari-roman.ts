// Copied from the app repo (Vansh0019/zera-studio-v2, functions/src/config/devanagari-roman.ts, main of 2026-12-10)
// for the free Hindi to Hinglish converter (`/hindi-to-hinglish-converter/`), which runs it in the visitor's browser.
// It is the same rule the app's B-roll captions fall back on, so the page shows real Zera output. When the app's copy
// gains words or rules, copy it here again; `hinglish()` at the end is the page's own addition.
/**
 * Devanagari to Roman (Hinglish) by rule, with no AI call. The B-roll director's last resort for captions.
 *
 * ## Why it exists
 *
 * The speech model writes Hindi in Devanagari whatever it is told, and B-roll captions are Roman by default, so a
 * text call respells the transcript (`respellToRoman`). When that call failed, the run shipped with no captions at
 * all: 10 of 231 successful runs in the 30 days to 2026-10-20, out of 21 runs where planned captions were lost
 * (`.ai/research/2026-10-20/broll-a1-blueprint.md` §1). A caption spelled "laik de" where the model would have
 * recovered "leg day" is still far better than no caption, and this cannot fail.
 *
 * ## How
 *
 * Akshara by akshara: consonants carry an inherent "a" unless a matra or a virama removes it; nukta forms map to
 * their Urdu/Hinglish sounds; anusvara and chandrabindu are "n". Then the usual Hindi schwa deletion: the inherent
 * "a" of a word's last consonant goes, and inside a word "a" goes between a vowel-bearing letter and a consonant that
 * has its own vowel (VC_CV: करना is "karna", not "karana"). Finally the spellings creators actually type: a word-final
 * "aa" and "ee" become "a" and "i" (tha, nahi), and a short list of very common words is looked up whole.
 */

const CONSONANTS: Record<string, string> = {
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n",
  "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
  "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
  "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
  "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
  "य": "y", "र": "r", "ल": "l", "ळ": "l", "व": "v",
  "श": "sh", "ष": "sh", "स": "s", "ह": "h",
  // Precomposed nukta forms.
  "क़": "q", "ख़": "kh", "ग़": "gh", "ज़": "z", "ड़": "d", "ढ़": "dh", "फ़": "f", "य़": "y", "ऱ": "r", "ऩ": "n",
};

/** A consonant followed by a separate nukta sign (U+093C). */
const NUKTA_FORMS: Record<string, string> = { "क": "q", "ख": "kh", "ग": "gh", "ज": "z", "ड": "d", "ढ": "dh", "फ": "f", "य": "y" };

const VOWELS: Record<string, string> = {
  "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ऋ": "ri",
  "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऑ": "o", "ऍ": "e", "ऎ": "e", "ऒ": "o",
};

const MATRAS: Record<string, string> = {
  "ा": "aa", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "ृ": "ri",
  "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॉ": "o", "ॅ": "e", "ॆ": "e", "ॊ": "o",
};

const VIRAMA = "्";
const NUKTA = "़";
const NASALS = new Set(["ं", "ँ"]);
const VISARGA = "ः";

/** Whole words creators type one way, where the rule above would give a correct but unusual spelling. */
const COMMON: Record<string, string> = {
  "है": "hai", "हैं": "hain", "नहीं": "nahi", "नही": "nahi", "में": "mein", "मैं": "main", "मै": "main",
  "तो": "toh", "क्या": "kya", "कि": "ki", "की": "ki", "के": "ke", "का": "ka", "को": "ko", "से": "se", "पे": "pe",
  "पर": "par", "हूँ": "hoon", "हूं": "hoon", "हुँ": "hun", "ये": "ye", "यह": "yeh", "वो": "vo", "वह": "voh",
  "और": "aur", "भी": "bhi", "बहुत": "bahut", "अच्छा": "accha", "अच्छी": "acchi", "अच्छे": "acche",
  "क्योंकि": "kyunki", "क्यों": "kyun", "लेकिन": "lekin", "फिर": "phir", "कुछ": "kuch", "एक": "ek",
  "ज़्यादा": "zyada", "ज्यादा": "zyada", "ज़्यादातर": "zyadatar", "थोड़ा": "thoda", "पैसा": "paisa", "पैसे": "paise",
  "यार": "yaar", "भाई": "bhai", "बात": "baat", "सही": "sahi", "आप": "aap", "हम": "hum", "तुम": "tum",
  "मुझे": "mujhe", "तुम्हें": "tumhe", "आपको": "aapko", "हमें": "hume", "उन्हें": "unhe", "इसे": "ise",
  "करो": "karo", "करें": "karein", "करते": "karte", "करता": "karta", "करती": "karti", "किया": "kiya",
  "रहा": "raha", "रही": "rahi", "रहे": "rahe", "था": "tha", "थी": "thi", "थे": "the", "हो": "ho", "गया": "gaya",
  "दोस्तों": "doston", "वीडियो": "video", "चैनल": "channel", "सब्सक्राइब": "subscribe", "लाइक": "like",
  "शेयर": "share", "कमेंट": "comment", "ठीक": "theek", "मतलब": "matlab", "जैसे": "jaise", "ऐसे": "aise",
  "कैसे": "kaise", "वैसे": "vaise", "अगर": "agar", "जब": "jab", "तब": "tab", "अब": "ab", "सब": "sab",
};

/**
 * English words creators say in Hinglish, as the speech model writes them in Devanagari, and more everyday Hindi
 * words (2026-12-10). The rule spells English by its sounds ("vaayral", "pholoing", "kvaaliti" in his 10 Dec run, when
 * the respelling call timed out), so the words a creator's video is most likely to hold are looked up whole. Keys are
 * matched in NFC, with and without the nukta. Left out on purpose: words that are also
 * Hindi words (गोल is "goal" and "round", पेड़ is "tree").
 */
const LOANWORDS: Record<string, string> = {
  "वायरल": "viral", "यूज": "use", "यूज़": "use", "फॉलोइंग": "following", "फॉलोविंग": "following", "फॉलोअर्स": "followers",
  "फॉलोवर्स": "followers", "फॉलो": "follow", "सस्टेनेबल": "sustainable", "इनकम": "income", "क्वालिटी": "quality",
  "इक्विपमेंट": "equipment", "इक्विपमेंट्स": "equipments", "कैमरा": "camera", "लाइटिंग": "lighting", "लाइट": "light",
  "सेटअप": "setup", "माइक": "mic", "माइक्रोफोन": "microphone", "कंटेंट": "content", "कॉन्टेंट": "content",
  "क्रिएटर": "creator", "क्रिएटर्स": "creators", "इन्फ्लुएंसर": "influencer", "इंफ्लुएंसर": "influencer",
  "इन्फ्लुएंसर्स": "influencers", "प्रोफेशनल": "professional", "प्रोफेशनली": "professionally", "कैंपेन": "campaign",
  "कैम्पेन": "campaign", "कैंपेन्स": "campaigns", "ब्रांड": "brand", "ब्रांड्स": "brands", "मैटर": "matter",
  "जर्नी": "journey", "स्टेप": "step", "स्टेप्स": "steps", "स्टार्ट": "start", "फोन": "phone", "मोबाइल": "mobile",
  "माइंड": "mind", "बट": "but", "मिस": "miss", "टॉक": "talk", "डाउन": "down", "बिलो": "below", "वीडियोस": "videos",
  "वीडियोज": "videos", "रील": "reel", "रील्स": "reels", "इंस्टाग्राम": "Instagram", "यूट्यूब": "YouTube",
  "एडिट": "edit", "एडिटिंग": "editing", "एडिटर": "editor", "ऐप": "app", "फीचर": "feature", "फीचर्स": "features",
  "ऑडियंस": "audience", "व्यूज": "views", "व्यूस": "views", "एंगेजमेंट": "engagement", "एल्गोरिदम": "algorithm",
  "एल्गोरिथम": "algorithm", "पोस्ट": "post", "स्टोरी": "story", "ट्रेंड": "trend", "ट्रेंडिंग": "trending",
  "बिजनेस": "business", "मार्केटिंग": "marketing", "स्किल": "skill", "स्किल्स": "skills", "टिप्स": "tips",
  "गाइड": "guide", "प्रोडक्ट": "product", "ऑनलाइन": "online", "स्ट्रेटेजी": "strategy", "प्लान": "plan",
  "टाइम": "time", "लाइफ": "life", "सक्सेस": "success", "सक्सेसफुल": "successful", "ग्रोथ": "growth",
  "ऑप्शन": "option", "सिंपल": "simple", "बेसिक": "basic", "एक्सपीरियंस": "experience", "प्रॉब्लम": "problem",
  "प्रोब्लम": "problem", "सॉल्यूशन": "solution", "आइडिया": "idea", "आइडियाज": "ideas", "एक्चुअली": "actually",
  "बेसिकली": "basically", "लिटरली": "literally", "ओके": "okay", "थैंक्यू": "thank you", "थैंक्स": "thanks",
  "प्लीज": "please", "लिंक": "link", "बायो": "bio", "फ्री": "free", "प्राइस": "price", "क्लाइंट": "client",
  "क्लाइंट्स": "clients", "जॉब": "job", "कंपनी": "company", "ऑफिस": "office", "कॉलेज": "college", "स्कूल": "school",
  "स्टूडेंट": "student", "स्टूडेंट्स": "students", "जिम": "gym", "डाइट": "diet", "वर्कआउट": "workout",
  "हेल्थ": "health", "फिटनेस": "fitness", "प्रोटीन": "protein", "लेवल": "level", "अपग्रेड": "upgrade",
  "शूट": "shoot", "शूटिंग": "shooting", "रिकॉर्ड": "record", "बैकग्राउंड": "background", "फ्रेम": "frame",
  "लेंस": "lens", "सब्सक्राइबर्स": "subscribers", "कमेंट्स": "comments", "पेड": "paid", "इन्वेस्ट": "invest",
  "इन्वेस्टमेंट": "investment", "सेविंग्स": "savings", "लोन": "loan", "बैंक": "bank", "मार्केट": "market",
  "एआई": "AI", "डिजिटल": "digital", "सोशल": "social", "मीडिया": "media", "पर्सनल": "personal",
  "ब्रांडिंग": "branding", "टीम": "team", "पेज": "page", "अकाउंट": "account", "फॉर्मेट": "format", "हुक": "hook",
  "स्क्रिप्ट": "script", "थंबनेल": "thumbnail", "टॉपिक": "topic", "नॉलेज": "knowledge", "मोटिवेशन": "motivation",
  "कॉन्फिडेंस": "confidence", "फोकस": "focus", "गोल्स": "goals",
};

const MORE_HINDI: Record<string, string> = {
  "चीज": "cheez", "आ": "aa", "चीजें": "cheezein", "चीजों": "cheezon", "इसमें": "ismein", "उसमें": "usmein", "फर्क": "fark",
  "जमीन": "zameen", "आसमान": "aasman", "पड़ता": "padta", "पड़ती": "padti", "पड़ते": "padte", "पड़ेगा": "padega",
  "चाहिए": "chahiye", "चाहिये": "chahiye", "मैंने": "maine", "मेरा": "mera", "मेरी": "meri", "मेरे": "mere",
  "आज": "aaj", "अपना": "apna", "अपनी": "apni", "अपने": "apne", "आपकी": "aapki", "आपका": "aapka", "आपके": "aapke",
  "हमेशा": "hamesha", "सिर्फ": "sirf", "लोग": "log", "लोगों": "logon", "होता": "hota", "होती": "hoti",
  "होते": "hote", "जाते": "jaate", "जाती": "jaati", "जाता": "jaata", "आती": "aati", "आता": "aata", "बनाना": "banana",
  "बनाने": "banane", "बनाओ": "banao", "करनी": "karni", "करना": "karna", "करने": "karne", "सकती": "sakti",
  "सकता": "sakta", "सकते": "sakte", "रखो": "rakho", "जिंदगी": "zindagi", "पहले": "pehle", "बाद": "baad",
  "सच": "sach", "वाला": "wala", "वाली": "wali", "वाले": "wale", "यहां": "yahan", "यहाँ": "yahan", "वहां": "wahan",
  "वहाँ": "wahan", "बिल्कुल": "bilkul", "बिलकुल": "bilkul", "जरूर": "zaroor", "मुझसे": "mujhse", "इसलिए": "isliye",
  "इसीलिए": "isiliye", "सबसे": "sabse", "कभी": "kabhi", "अभी": "abhi", "सकें": "sakein", "होगा": "hoga",
  "होगी": "hogi", "जाओ": "jao", "देखो": "dekho", "सुनो": "suno", "समझ": "samajh", "समझो": "samjho",
};

interface Unit {
  kind: "C" | "V" | "N" | "X";
  text: string;
  /** For a consonant: true while it still carries its inherent "a". */
  schwa?: boolean;
  /** For a consonant: the vowel a matra gave it. */
  vowel?: string;
}

/** Every whole-word spelling, keys in NFC (a nukta is its own sign there, as in the words looked up). */
const LOOKUP = new Map<string, string>(
  Object.entries({ ...LOANWORDS, ...MORE_HINDI }).map(([k, v]) => [k.normalize("NFC"), v])
);

/** One Devanagari word (no spaces) in Roman letters. Characters that are not Devanagari pass through unchanged. */
export function romanizeWord(word: string): string {
  const bare = word.normalize("NFC");
  const lead = bare.match(/^[^ऀ-ॿ]*/)?.[0] ?? "";
  const trail = bare.match(/[^ऀ-ॿ]*$/)?.[0] ?? "";
  const core = bare.slice(lead.length, bare.length - trail.length);
  if (!core) return word;
  const bareCore = core.replace(/़/g, "");
  const known = COMMON[core] ?? COMMON[bareCore] ?? LOOKUP.get(core) ?? LOOKUP.get(bareCore);
  if (known) return lead + known + trail;

  const units: Unit[] = [];
  const chars = Array.from(core);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const last = units[units.length - 1];
    if (CONSONANTS[ch] !== undefined) {
      const nukta = chars[i + 1] === NUKTA && NUKTA_FORMS[ch] !== undefined;
      units.push({ kind: "C", text: nukta ? NUKTA_FORMS[ch] : CONSONANTS[ch], schwa: true });
      if (nukta) i++;
    } else if (ch === NUKTA) {
      continue;
    } else if (MATRAS[ch] !== undefined && last?.kind === "C") {
      last.schwa = false;
      last.vowel = MATRAS[ch];
    } else if (ch === VIRAMA && last?.kind === "C") {
      last.schwa = false;
    } else if (VOWELS[ch] !== undefined) {
      units.push({ kind: "V", text: VOWELS[ch] });
    } else if (NASALS.has(ch)) {
      units.push({ kind: "N", text: "n" });
    } else if (ch === VISARGA) {
      units.push({ kind: "X", text: "h" });
    } else if (ch >= "०" && ch <= "९") {
      units.push({ kind: "X", text: String(ch.charCodeAt(0) - "०".charCodeAt(0)) });
    } else if (ch === "।" || ch === "॥") {
      units.push({ kind: "X", text: "." });
    } else if (ch !== "‌" && ch !== "‍") {
      units.push({ kind: "X", text: ch });
    }
  }

  const hasVowel = (u: Unit | undefined): boolean => !!u && (u.kind === "V" || (u.kind === "C" && (u.schwa || !!u.vowel)));
  // Final schwa: the last consonant of a word with more than one letter loses its "a" (राम is "ram").
  const lastC = units.length - 1 - [...units].reverse().findIndex((u) => u.kind !== "N");
  if (units.length > 1 && units[lastC]?.kind === "C" && units[lastC].schwa) units[lastC].schwa = false;
  // Medial schwa, right to left: a → ∅ / VC_CV.
  for (let i = units.length - 2; i >= 1; i--) {
    const u = units[i];
    if (u.kind !== "C" || !u.schwa) continue;
    const next = units[i + 1];
    if (next?.kind !== "C" || !hasVowel(next)) continue;
    if (!hasVowel(units[i - 1])) continue;
    u.schwa = false;
  }

  let out = "";
  units.forEach((u, i) => {
    if (u.kind === "C") {
      out += u.text + (u.vowel ?? (u.schwa ? "a" : ""));
    } else if (u.kind === "V" && u.text === "aa" && i < units.length - 1 && units[i + 1].kind === "V") {
      out += "a";
    } else {
      out += u.text;
    }
  });
  // How people type it: tha, nahi, bhi — not thaa, nahee, bhee.
  out = out.replace(/aa$/, "a").replace(/ee$/, "i").replace(/aa(?=[aeiou])/g, "a");
  return lead + out + trail;
}

/** True when [text] has any Devanagari letter in it. */
export function hasDevanagari(text: string): boolean {
  return /[ऀ-ॿ]/.test(text);
}

/** Every word of [text] in Roman letters, spacing kept. */
export function romanize(text: string): string {
  return text.split(/(\s+)/).map((w) => (/\s/.test(w) ? w : romanizeWord(w))).join("");
}

/**
 * More words people type one way, for the converter page only (2026-12-15): pronouns, future forms ("bataunga", not
 * "bataoonga"), "liye", and words from video captions. Checked before the app's rule. Keys in NFC; the app's own lists
 * above are left as the app has them.
 */
const WEB_WORDS = new Map<string, string>(
  Object.entries({
    "लिए": "liye", "लिये": "liye", "हमारी": "hamari", "हमारा": "hamara", "हमारे": "hamare", "तुम्हारा": "tumhara",
    "तुम्हारी": "tumhari", "तुम्हारे": "tumhare", "उनका": "unka", "उनकी": "unki", "उनके": "unke", "इसका": "iska",
    "इसकी": "iski", "इसके": "iske", "उसका": "uska", "उसकी": "uski", "उसके": "uske", "बनाते": "banate", "बनाता": "banata",
    "बनाती": "banati", "बताऊंगा": "bataunga", "बताऊँगा": "bataunga", "बताता": "batata", "बताते": "batate",
    "बताती": "batati", "बताओ": "batao", "करूंगा": "karunga", "करूँगा": "karunga", "करूंगी": "karungi",
    "जाऊंगा": "jaunga", "जाऊँगा": "jaunga", "दिखाऊंगा": "dikhaunga", "दिखाऊँगा": "dikhaunga", "समझाऊंगा": "samjhaunga",
    "समझाता": "samjhata", "ट्रिक": "trick", "ट्रिक्स": "tricks", "रोज़": "roz", "रोज": "roz", "ज़रूरत": "zaroorat",
    "जरूरत": "zaroorat", "ज़रूरी": "zaroori", "जरूरी": "zaroori", "रात": "raat", "साल": "saal", "महीने": "mahine",
    "पहला": "pehla", "पहली": "pehli", "दूसरा": "doosra", "दूसरी": "doosri", "तीसरा": "teesra", "चलो": "chalo",
    "देखिए": "dekhiye", "बताइए": "bataiye", "कीजिए": "kijiye", "नमस्ते": "namaste", "धन्यवाद": "dhanyavaad",
    "शुक्रिया": "shukriya", "ऑडियो": "audio", "वॉइस": "voice", "कैप्शन": "caption", "कैप्शंस": "captions",
    "कैप्शन्स": "captions", "सबटाइटल": "subtitle", "सबटाइटल्स": "subtitles", "शॉर्ट्स": "shorts", "इंस्टा": "insta",
    "यूट्यूबर": "YouTuber", "ब्लॉग": "blog", "व्लॉग": "vlog", "कमाई": "kamai", "कमाना": "kamana", "पैसों": "paison",
    "लाख": "lakh", "करोड़": "crore", "रुपये": "rupaye", "रुपए": "rupaye", "सीखो": "seekho", "सीखना": "seekhna",
    "ज़रा": "zara", "जरा": "zara", "शायद": "shayad", "मुझको": "mujhko", "वाकई": "waqai", "असली": "asli",
    "सवाल": "sawaal", "जवाब": "jawaab", "गलती": "galti", "ग़लती": "galti", "खुद": "khud", "ख़ुद": "khud",
    "खास": "khaas", "ख़ास": "khaas", "कोई": "koi", "किसी": "kisi", "कितना": "kitna", "कितने": "kitne", "कितनी": "kitni",
    "इतना": "itna", "उतना": "utna", "जितना": "jitna", "यानी": "yaani", "ताकि": "taaki", "दिया": "diya", "दी": "di",
    "दिए": "diye", "लिया": "liya", "ली": "li", "चाहता": "chahta", "चाहती": "chahti", "चाहते": "chahte",
  }).map(([k, v]) => [k.normalize("NFC"), v])
);

/**
 * The converter page's entry point: [romanize] for a whole text or subtitle file. A danda (।) or double danda (॥)
 * becomes a full stop first, so a word before it ("है।") is still looked up whole ("hai."). Lines without Devanagari
 * (subtitle numbers, timings, WEBVTT headers, English) come out unchanged.
 */
export function hinglish(text: string): string {
  return text
    .replace(/\s*[।॥]+/g, ".")
    .split(/(\s+)/)
    .map((w) => {
      if (!w || /\s/.test(w) || !hasDevanagari(w)) return w;
      const bare = w.normalize("NFC");
      const lead = bare.match(/^[^ऀ-ॿ]*/)?.[0] ?? "";
      const trail = bare.match(/[^ऀ-ॿ]*$/)?.[0] ?? "";
      const core = bare.slice(lead.length, bare.length - trail.length);
      const known = WEB_WORDS.get(core) ?? WEB_WORDS.get(core.replace(/़/g, ""));
      return known ? lead + known + trail : romanizeWord(w);
    })
    .join("");
}

/** How many words of [text] have Devanagari in them: the "words converted" count on the page. */
export function devanagariWords(text: string): number {
  return text.split(/\s+/).filter((w) => hasDevanagari(w)).length;
}
