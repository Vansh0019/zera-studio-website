import { pricing, reel, reelCount, reelsFor } from "@/config/site";

/**
 * The feature pages (2026-10-13, his ask: rank for every feature, "AI video editor" above all). One entry per page,
 * rendered by `FeaturePage.astro` at `/<slug>/`. The home page targets "AI video editor (for Android)"; each page
 * here targets one feature's searches, picked from the keyword research of 2026-10-13: winnable long-tail queries
 * with real intent (Hinglish captions for reels, auto B-roll on Android).
 *
 * Every fact must be true of the app today. Sources: `functions/src/config/credits/config.ts` (prices, pro-rata by the
 * second), `brollPlan.function.ts` (3 min, Pexels, 3 a day), `ai_hub_screen.dart` (B-roll needs at least 4 s),
 * `engine/export/ExportSettings.kt` (480p–4K, 30/60 fps), no watermark anywhere in the export path. Change a number
 * there, change it here.
 *
 * The reference edit ("copy a reel's editing style") was retired from the app in 1.0.11 (2026-10-22); its page,
 * `/copy-reel-editing-style/`, now redirects to `/auto-b-roll/` (`firebase.json`). It comes back rebuilt, with beat
 * sync, in a future update: say no more than that, and never a date.
 */

export interface Feature {
  slug: string;
  /** Label in the menu and the related-features list. */
  menu: string;
  /** `<title>`, at most 60 characters. */
  title: string;
  /** Meta description, at most ~155 characters. */
  description: string;
  kicker: string;
  /** The page's one H1: the search phrase, said the way a person would. */
  h1: string;
  lead: string;
  facts: [string, string][];
  steps: { t: string; d: string }[];
  /** "What Zera does" and "what stays yours to change". */
  does: string[];
  yours: string[];
  /** Limits and cost, as rows. */
  limits: [string, string][];
  example: string;
  who: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
}

const W = pricing.welcomeCredits;

export const features: Feature[] = [
  {
    slug: "auto-b-roll",
    menu: "AI B-roll",
    title: "Auto B-Roll App for Android: AI Adds B-Roll | Zera",
    description:
      "Upload a talking video up to 3 minutes. Zera transcribes it and adds stock B-roll, motion graphics, zooms and captions you can edit on your phone.",
    kicker: "AI B-roll",
    h1: "Add B-roll to talking videos, automatically",
    lead:
      "Record yourself talking and drop the clip into Zera. The AI does the part that usually takes hours: it listens to every line, finds the moments that need something to look at, and cuts in B-roll, motion graphics, punch-in zooms and word-by-word captions. The edit opens on a real timeline, so every choice it made is yours to change.",
    facts: [["Up to 3 min", "per video"], [`${reel.credits} credits`, `a ${reel.seconds}-second reel`], ["English, Hindi", "and Hinglish speech"], ["No watermark", "on export"]],
    steps: [
      { t: "Pick a talking video", d: "Any clip up to three minutes from your gallery: a tip, a review, a story, a vlog. One take is enough." },
      { t: "Zera listens and plans", d: "It transcribes what you say, works out what each line is about, and plans where B-roll, graphics, zooms and captions go." },
      { t: "Finish it in the editor", d: "The edit opens on the timeline. Swap a clip, move a zoom, restyle the captions, then export in up to 4K." },
    ],
    does: [
      "Stock B-roll matched to what you are saying, searched from Pexels' library of free-to-use footage",
      "Animated motion graphics for your words: titles, lists, numbers and callouts",
      "Punch-in zooms on the lines that land",
      "Word-by-word captions, in English, Hindi or Hinglish",
    ],
    yours: [
      "Every B-roll clip, graphic, zoom and caption is its own item on the timeline: trim it, replace it, move it or delete it",
      "Restyle the captions: 28 animations, font, colour, glow and outline",
      "Add music, filters, transitions and text like any other project",
      "Export at 480p, 720p, 1080p, 2K or 4K, at 30 or 60 fps",
    ],
    limits: [
      ["Your video", "A talking video, from 4 seconds up to 3 minutes"],
      ["Cost", `${reel.credits} credits for a ${reel.seconds}-second reel, charged by the second`],
      ["If it fails", "The credits come back"],
      ["Result", "Opens in the editor; export from 480p to 4K"],
    ],
    example: `A ${reel.seconds}-second reel costs ${reel.credits} credits, so the ${W} free credits every new phone gets make ${reelCount(W)}, and the Starter plan makes about ${reelsFor(pricing.basic.credits)} a month.`,
    who: [
      { t: "Talking-head creators", d: "Tips, explainers and opinions that need visuals between the words." },
      { t: "Coaches and teachers", d: "Lessons that land better when the screen shows what you describe." },
      { t: "Small businesses", d: "Product and shop videos without hiring an editor." },
      { t: "Podcasters", d: "Short clips from an episode that hold attention on Reels and Shorts." },
    ],
    faqs: [
      { q: "What is B-roll?", a: "B-roll is the footage that plays over your talking shot to show what you are describing: the city you mention, the gym, the laptop, the money. It keeps viewers watching through the parts where a talking head alone might lose them." },
      { q: "Where does the B-roll come from?", a: "From Pexels, a library of stock footage that is free to use. Zera searches it for each moment it picks, so the clips follow what you say." },
      { q: "Can I replace a clip I don't like?", a: "Yes. Every piece of the edit is a separate item on the timeline, so you can swap a B-roll clip for your own footage, trim it, move it, or delete it." },
      { q: "Does it work for Hindi or Hinglish videos?", a: "Yes. Zera transcribes English, Hindi and Hinglish speech and plans the edit from it. Captions can be written in English, in Hindi (Devanagari) or in Hinglish (Roman letters)." },
      { q: "How long can my video be?", a: "From 4 seconds up to three minutes for AI B-roll. For longer recordings, cut the part you want first in the editor, then run AI B-roll on it." },
      { q: "Is there a watermark?", a: "No. Exports have no watermark, on the free plan too." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    // 2026-12-13: the motion-graphics half of an AI B-roll run, on its own page for the people who ask for "animated
    // text", "kinetic typography" or "charts" rather than "B-roll". Same run, same price: no new claim about the app.
    slug: "ai-motion-graphics",
    menu: "Motion graphics",
    title: "AI Motion Graphics for Talking Videos: Titles, Charts | Zera",
    description:
      "Zera reads what you say and animates it: titles, lists, numbers and charts timed to your words, plus B-roll, zooms and captions. Android app.",
    kicker: "AI motion graphics",
    h1: "Motion graphics made from your words",
    lead:
      "Graphics are what make a talking video feel produced: a title as you name the topic, a list that builds as you count, a chart as you give the number. Zera listens to your video and makes those moments for you, timed to the second you say them. They come with every AI B-roll run, alongside stock B-roll, zooms and captions, and every one of them lands on a timeline you can change.",
    facts: [["Titles, lists", "numbers and charts"], ["Timed", "to your words"], ["Editable", "on the timeline"], [`${reel.credits} credits`, `a ${reel.seconds}-second reel, B-roll included`]],
    steps: [
      { t: "Pick a talking video", d: "Any clip of you talking, up to three minutes: a tip, a lesson, a breakdown, a story." },
      { t: "Zera finds the moments", d: "It transcribes what you say and picks the lines that deserve a graphic: a topic, a list, a number, a comparison." },
      { t: "Fine-tune and export", d: "The graphics open on the timeline with the rest of the edit. Move, trim or delete any of them, then export in up to 4K." },
    ],
    does: [
      "Animated titles and text for the topic you introduce",
      "Lists and checklists that build as you count through your points",
      "Numbers and charts for the figures you mention",
      "Callouts for the lines that matter, plus B-roll, zooms and captions in the same run",
    ],
    yours: [
      "Every graphic is its own item on the timeline: move it, trim it or delete it",
      "Keep the graphics and swap the B-roll for your own footage, or the other way round",
      "Restyle the captions: 28 animations, font, colour, glow and outline",
      "Export at 480p, 720p, 1080p, 2K or 4K, at 30 or 60 fps, with no watermark",
    ],
    limits: [
      ["Your video", "A talking video, from 4 seconds up to 3 minutes"],
      ["Cost", `${reel.credits} credits for a ${reel.seconds}-second reel, charged by the second; graphics, B-roll, zooms and captions are one run`],
      ["If it fails", "The credits come back"],
      ["Templates", "None: the graphics are made for the words in each video"],
    ],
    example: `A ${reel.seconds}-second reel costs ${reel.credits} credits for the whole edit, graphics included, so the ${W} free credits every new phone gets make ${reelCount(W)}, and the Starter plan makes about ${reelsFor(pricing.basic.credits)} a month.`,
    who: [
      { t: "Explainers and educators", d: "Lessons and breakdowns where a title, a list or a number on screen makes the point stick." },
      { t: "Money, fitness and tech creators", d: "Videos full of figures that read better as a number or a chart." },
      { t: "Coaches and consultants", d: "Talking videos that look produced without hiring a motion designer." },
      { t: "Brands and small businesses", d: "Product and offer videos with the key facts on screen." },
    ],
    faqs: [
      { q: "What are motion graphics?", a: "Animated text and shapes laid over a video: a title, a list, a number, a chart. They make a talking video easier to follow, and they make it look edited rather than just recorded." },
      { q: "Do I have to design anything?", a: "No. Zera picks the moments from what you say and makes the graphics for them. You can still move, trim or delete each one on the timeline before you export." },
      { q: "Does Zera use templates?", a: "No. There is no template library: the graphics are made for the words in each video you give it." },
      { q: "How much do the motion graphics cost?", a: `They come with AI B-roll: ${reel.credits} credits for a ${reel.seconds}-second reel, charged by the second, for the whole edit. There is no separate charge for the graphics, and a run that fails gives its credits back.` },
      { q: "Which languages does it work in?", a: "Zera understands English, Hindi and Hinglish speech, and the captions can be written in English, in Hindi (Devanagari) or in Hinglish (Roman letters)." },
      { q: "Is there a watermark?", a: "No. Exports have no watermark, on the free plan too." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    slug: "hinglish-captions",
    menu: "Hinglish captions",
    title: "Hinglish Captions for Reels: Roman Hindi Subtitles | Zera",
    description:
      "Auto captions for Hindi-English speech: Hinglish in Roman letters or Hindi in Devanagari, word by word, with 28 animations. Android app.",
    kicker: "Hinglish captions",
    h1: "Hinglish captions for Reels, word by word",
    lead:
      "Most caption apps hear Hinglish and either write it in Devanagari or translate it into stiff English. Zera writes it the way you would type it to a friend: Roman letters, your own words, each one timed to the moment you say it. Want Devanagari instead? Pick Hindi. Speaking English? Pick English.",
    facts: [["Roman letters", "the way people type"], ["Word by word", "timed to your voice"], ["28 animations", "to style them"], ["3 credits", "a minute"]],
    steps: [
      { t: "Open your video", d: "A Reel, a Short, a vlog: any video where you talk in Hindi, English or a mix of both." },
      { t: "Choose Hinglish", d: "Zera listens and writes every word in Roman letters, timed to your voice." },
      { t: "Style it and export", d: "Fix any word, pick one of 28 animations, set the font and colour, then export and post." },
    ],
    does: [
      "Writes Hindi and Hindi-English speech in Roman letters, the way it is typed on Instagram and WhatsApp",
      "Times every word to the moment you say it",
      "Keeps English words in English, as you said them",
      "Works for Reels, Shorts and any video where you talk",
    ],
    yours: [
      "Edit any word, or the spelling of a name, before you export",
      "28 caption animations: Pop, Wave, Type, Bounce, Glow and more",
      "Font, colour, glow and outline",
      "Switch to Hindi (Devanagari) or English captions for the same video",
    ],
    limits: [
      ["Hinglish (Roman)", "3 credits a minute"],
      ["Hindi, English or Auto", "1 credit a minute"],
      ["Charged", "By the second, shown before it starts"],
      ["Editing captions", "Free"],
    ],
    example: `A one-minute Reel with Hinglish captions costs 3 credits, so the ${W} free credits on a new phone cover ${Math.floor(W / 3)} minutes of Hinglish captioning.`,
    who: [
      { t: "Indian creators", d: "Reels and Shorts in the language your audience actually speaks." },
      { t: "Educators", d: "Hindi-English explainers that viewers can follow with the sound off." },
      { t: "Brands and sellers", d: "Product videos for Indian buyers, captioned the way they read." },
    ],
    faqs: [
      { q: "What are Hinglish captions?", a: "Captions that write Hindi or mixed Hindi-English speech in Roman letters, like \"ye trick try karo\", instead of Devanagari (\"ये ट्रिक ट्राई करो\") or a translation. It is how most people type Hindi on their phones, so it is how most viewers read fastest." },
      { q: "Why not just use Hindi captions?", a: "You can: choose Hindi and Zera writes in Devanagari. Many viewers, especially on Instagram, read Roman Hinglish faster, and the English words you use stay as they are." },
      { q: "Can I fix a word the AI got wrong?", a: "Yes. Every caption is editable before you export: correct a word, change a spelling, or delete a line." },
      { q: "How much does it cost?", a: `Hinglish captions cost 3 credits a minute; Hindi, English and Auto cost 1 credit a minute. Every new phone gets ${W} free credits once, and the price is shown before the captions start.` },
      { q: "Does it work for YouTube Shorts and Instagram Reels?", a: "Yes. The captions are part of the exported video, so you can post it anywhere." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    slug: "auto-captions",
    menu: "Auto captions",
    title: "Auto Captions App: Word-by-Word Animated Captions | Zera",
    description:
      "Auto captions in English, Hindi and Hinglish, word by word, with 28 animations. Edit font, colour, glow and outline. Android app, 1 credit a minute.",
    kicker: "Auto captions",
    h1: "Auto captions, word by word, in 28 animations",
    lead:
      "Most people watch with the sound off, so a video without captions loses them in the first second. Zera listens to your video and writes captions that appear word by word, right as each word is said, in the style you pick: 28 animations, any font and colour, with glow and outline.",
    facts: [["28 animations", "from Pop to Scramble"], ["English, Hindi", "and Hinglish"], ["1 credit", "a minute"], ["Every word", "editable"]],
    steps: [
      { t: "Open your video", d: "Any video where someone talks, from your gallery." },
      { t: "Pick the language", d: "Auto, English, Hindi (Devanagari) or Hinglish (Roman letters). Zera writes and times every word." },
      { t: "Pick a style and export", d: "Choose an animation, set the font, colour, glow and outline, fix any word, and export." },
    ],
    does: [
      "Transcribes speech and times each word to the audio",
      "Shows the words as they are spoken, a few at a time, so they are easy to follow",
      "Handles English, Hindi and Hinglish",
      "Animates them in the style you choose",
    ],
    yours: [
      "28 animations, including Pop, Wave, Type, Reveal, Letter Drop, Glow, Slide, Scramble, Bounce and Jitter",
      "Font, colour, glow and outline",
      "Edit, fix or delete any word",
      "Combine with AI B-roll, music, text and everything else in the editor",
    ],
    limits: [
      ["Auto, English or Hindi", "1 credit a minute"],
      ["Hinglish (Roman)", "3 credits a minute"],
      ["Charged", "By the second, shown before it starts"],
      ["Restyling and editing", "Free"],
    ],
    example: `A 45-second Reel with English captions costs 1 credit. The ${W} free credits on a new phone caption ${W} minutes of video.`,
    who: [
      { t: "Reels and Shorts creators", d: "Captions that keep viewers watching with the sound off." },
      { t: "Podcast and interview clips", d: "Readable, timed text for every line spoken." },
      { t: "Teachers and explainers", d: "Accessible videos that are easier to follow." },
    ],
    faqs: [
      { q: "Which languages does it support?", a: "English, Hindi (written in Devanagari) and Hinglish (Hindi and English written in Roman letters). Choose Auto and Zera detects the language from the speech." },
      { q: "What do the 28 animations look like?", a: "They range from simple to loud: Pop, Wave, Type, Reveal, Letter Drop, Glow, Slide, Scramble, Bounce, Jitter and more. You can see ten of them running on the home page." },
      { q: "Can I edit the captions?", a: "Yes. Every word can be corrected, and the style can be changed as often as you like without paying again." },
      { q: "How much do auto captions cost?", a: `1 credit a minute for Auto, English and Hindi, 3 credits a minute for Hinglish, charged by the second. New phones get ${W} free credits once.` },
      { q: "Are the captions burned into the video?", a: "Yes. They are part of the exported video, so they show up on every platform you post to." },
      { q: "Is there a watermark?", a: "No. Exports have no watermark." },
    ],
  },
  {
    slug: "video-editor",
    menu: "Video editor",
    // 2026-12-13: "no watermark" and "4K" in the title, the words people put in the question when they ask an assistant
    // for a free editor. Every fact was already on the page.
    title: "Free Video Editor for Android: No Watermark, 4K | Zera",
    description:
      "A free multi-track video editor for Android: keyframes, masking, filters, 0.25–4x speed, PiP, transitions, text and music. 4K export, no watermark.",
    kicker: "The editor",
    h1: "A free multi-track video editor for Android",
    lead:
      "Every AI edit in Zera opens on a real multi-track timeline, and the same editor is there when you want to edit by hand. Keyframes, masks, filters, speed, overlays, transitions, animated text and music, built for the phone you film on. Editing and export never cost credits, and exports carry no watermark.",
    facts: [["Free", "editing and export"], ["4K", "at 30 or 60 fps"], ["No watermark", "ever"], ["Multi-track", "timeline"]],
    steps: [
      { t: "Bring your footage", d: "Videos and photos from your gallery, or an AI edit to finish." },
      { t: "Edit on the timeline", d: "Separate tracks for video, text, effects, overlays and music, with a playhead you scrub by hand." },
      { t: "Export", d: "480p to 4K, at 30 or 60 fps, with no watermark." },
    ],
    does: [
      "Keyframes: animate position, scale and more over time",
      "Masking, filters and colour adjustments",
      "Speed from 0.25× to 4×",
      "Overlays and picture-in-picture",
    ],
    yours: [
      "Transitions between clips",
      "Text with 28 animations",
      "Music with a visible waveform to cut on",
      "Crop and frame for any platform",
    ],
    limits: [
      ["Editing", "Free"],
      ["Export", "Free; 480p, 720p, 1080p, 2K or 4K; 30 or 60 fps"],
      ["Watermark", "None"],
      ["Ads", "On the free plan; none on paid plans"],
    ],
    example: "Edit and export as much as you like without spending a credit. Credits are only for the AI features: B-roll and captions.",
    who: [
      { t: "Creators who edit on the go", d: "A full timeline on your phone, no laptop needed." },
      { t: "AI-edit finishers", d: "Take an AI B-roll edit and make it yours." },
      { t: "Beginners", d: "Start simple, grow into keyframes and masks." },
    ],
    faqs: [
      { q: "Is the editor really free?", a: "Yes. Editing and export are free forever, with ads. Paid plans add AI credits and remove the ads." },
      { q: "Is there a watermark?", a: "No. Exports never carry a watermark." },
      { q: "Can I export in 4K?", a: "Yes: 480p, 720p, 1080p, 2K and 4K, at 30 or 60 fps." },
      { q: "Does it have keyframes and masking?", a: "Yes, along with filters and adjustments, speed from 0.25× to 4×, overlays and picture-in-picture, transitions, animated text and music with a waveform." },
      { q: "Are there ads?", a: "On the free plan, yes. Paid plans have no ads. Ads never end up in your video." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    // 2026-12-13: the use case the app is built for, said the way people ask for it ("an app to edit talking-head
    // videos", "AI editor for talking videos"). Every fact is the AI B-roll run's, from the entry above.
    slug: "talking-head-video-editor",
    menu: "Talking-head videos",
    title: "AI Video Editor for Talking-Head Videos on Android | Zera",
    description:
      "Film yourself talking; Zera adds B-roll, motion graphics, punch-in zooms and word-by-word captions on your words, then opens it all on a timeline.",
    kicker: "Talking-head videos",
    h1: "An AI editor for talking-head videos",
    lead:
      "A talking head on its own loses viewers in seconds, and editing one by hand takes hours: finding B-roll, typing captions, keyframing zooms. Zera does that pass for you. It listens to what you say, builds the edit around your words, and hands you a real multi-track timeline, so the final call is always yours.",
    facts: [["One run", "B-roll, graphics, zooms, captions"], ["Up to 3 min", "per video"], ["English, Hindi", "and Hinglish speech"], ["No watermark", "on export"]],
    steps: [
      { t: "Film yourself talking", d: "One take on your phone is enough: a tip, an opinion, a lesson, a review. Pick it from your gallery and add a note if you like." },
      { t: "Zera builds the edit", d: "It transcribes every word, works out what each line is about, and places B-roll, motion graphics, zooms and captions where they help." },
      { t: "Make it yours", d: "Everything opens on the timeline. Swap a clip, move a zoom, restyle the captions, add music, then export in up to 4K." },
    ],
    does: [
      "Cuts in stock B-roll from Pexels where you describe something worth seeing",
      "Animated titles, lists, numbers and charts for the points you make",
      "Punch-in zooms on the lines that land",
      "Word-by-word captions in English, Hindi (Devanagari) or Hinglish (Roman letters)",
    ],
    yours: [
      "Every clip, graphic, zoom and caption is a separate item on the timeline",
      "Swap any B-roll clip for your own footage, or delete it",
      "Restyle the captions: 28 animations, font, colour, glow and outline",
      "Add music, filters and transitions, then export at up to 4K and 60 fps",
    ],
    limits: [
      ["Your video", "A talking video, from 4 seconds up to 3 minutes"],
      ["Cost", `${reel.credits} credits for a ${reel.seconds}-second reel, charged by the second`],
      ["If it fails", "The credits come back"],
      ["Editing and export", "Free, with no watermark"],
    ],
    example: `A ${reel.seconds}-second reel costs ${reel.credits} credits, so the ${W} free credits every new phone gets make ${reelCount(W)}, and the Starter plan makes about ${reelsFor(pricing.basic.credits)} a month.`,
    who: [
      { t: "Reels, Shorts and TikTok creators", d: "Short talking videos that need visuals between the words to hold attention." },
      { t: "Coaches, teachers and consultants", d: "Lessons and advice that land better when the screen shows what you say." },
      { t: "Podcasters", d: "Clips from an episode, turned into edited shorts." },
      { t: "Founders and small businesses", d: "Product, offer and update videos without hiring an editor." },
    ],
    faqs: [
      { q: "What is a talking-head video?", a: "A video where one person speaks to the camera: a tip, an opinion, a lesson, a review. It is the most common format on Reels, Shorts and TikTok, and the one that needs the most editing to keep people watching." },
      { q: "What does Zera add to a talking-head video?", a: "In one run: stock B-roll where you describe something, animated motion graphics (titles, lists, numbers, charts) for the points you make, punch-in zooms on key lines, and word-by-word captions, all timed to your words." },
      { q: "Do I need a script or a prompt?", a: "No. Zera works from what you say in the video. You can add a short note if you want to steer the edit." },
      { q: "Can I change what the AI did?", a: "Yes. Every B-roll clip, graphic, zoom and caption is its own item on the timeline, so you can trim, replace, move or delete any of it before you export." },
      { q: "Which languages does it understand?", a: "English, Hindi and Hinglish speech. Captions can be written in English, in Hindi (Devanagari) or in Hinglish (Roman letters)." },
      { q: "How long can my video be?", a: "From 4 seconds up to three minutes. For a longer recording, cut the part you want first in the editor, then run the AI on it." },
      { q: "Is there a watermark?", a: "No. Exports have no watermark, on the free plan too." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug)!;
