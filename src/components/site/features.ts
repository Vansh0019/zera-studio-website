import { picture, pricing, reel, reelCount, reelsFor } from "@/config/site";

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
      "Pick a talking video up to 3 minutes. Zera listens and adds stock B-roll, motion graphics, zooms and captions, all editable on your phone.",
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
      "Stock B-roll for what you are saying, searched from Pexels' library and checked by AI before it goes in",
      "Animated motion graphics for your words: titles, lists, numbers and callouts, plus full-screen drawn scenes on paid plans",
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
      { q: "Where does the B-roll come from?", a: "From Pexels, a library of stock footage that is free to use. Zera searches it for the moments it picks, and the AI looks at each clip before using it. If nothing fits a line, it leaves your shot alone, so some videos get more B-roll than others." },
      { q: "Can I replace a clip I don't like?", a: "Yes. Every piece of the edit is a separate item on the timeline, so you can swap a B-roll clip for your own footage, trim it, move it, or delete it." },
      { q: "Does it work for Hindi or Hinglish videos?", a: "Yes. Zera listens to English, Hindi and Hinglish speech and plans the edit from it. Captions follow the language you speak, with Hindi in Roman letters unless you ask for Devanagari in your note." },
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
      "Full-screen drawn scenes on paid plans, invented for what you are saying",
      "B-roll, zooms and captions in the same run",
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
      ["Choosing a template", "Not needed: the AI writes the graphics for the words in each video"],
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
      { q: "Do I have to pick a template?", a: "No. There is nothing to browse or fill in: the AI writes the graphics for the words in each video you give it." },
      { q: "What do paid plans add to the graphics?", a: "Full-screen drawn scenes: for a few seconds the picture becomes an animated 3D scene about what you are saying, then it comes back to you. The AI invents each one for your video. Titles, lists, numbers and charts are on the free plan too." },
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
      "More than 40 ready-made caption styles, and 28 animations: Pop, Wave, Type, Bounce, Glow and more",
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
      "More than 40 ready-made styles, from quiet to loud",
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
      { q: "Which languages does it support?", a: "Choose Auto and Zera works out the language you speak and writes it in its own script, such as English, Hindi in Devanagari, or Tamil. Choose Hinglish to get Hindi and mixed Hindi-English speech in Roman letters." },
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
      "Relight, background removal and chroma key",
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
    example: "Edit and export as much as you like without spending a credit. Credits are only for AI features such as AI Edit, auto captions, AI images and AI backgrounds.",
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
      { q: "Can I fix bad light or change the background?", a: "Yes. Relight adds light to a person in a video, background removal works without a green screen, and there is chroma key for a real one. All three are free, and so is noise reduction." },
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
      { t: "Film yourself talking", d: "One take is enough. Record in Zera with a teleprompter that follows your words, or pick a video from your gallery and add a note if you like." },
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
      { q: "Do I need a script or a prompt?", a: "No. Zera works from what you say in the video, and you can add a note to steer the edit. If you would like a script, Script Ideas writes one in your own style and the built-in teleprompter follows you as you read it." },
      { q: "Can I change what the AI did?", a: "Yes. Every B-roll clip, graphic, zoom and caption is its own item on the timeline, so you can trim, replace, move or delete any of it before you export." },
      { q: "Which languages does it understand?", a: "English, Hindi and Hinglish speech. Captions can be written in English, in Hindi (Devanagari) or in Hinglish (Roman letters)." },
      { q: "How long can my video be?", a: "From 4 seconds up to three minutes. For a longer recording, cut the part you want first in the editor, then run the AI on it." },
      { q: "Is there a watermark?", a: "No. Exports have no watermark, on the free plan too." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    // 2026-12-24: the app's own camera (1.0.14). The browser tool at /teleprompter/ is a different, simpler thing: the
    // two pages link to each other and this one is about the app. Facts: the app's `.ai/CREATOR_CAMERA.md`.
    slug: "teleprompter-app",
    menu: "Teleprompter camera",
    title: "Teleprompter App for Android That Follows Your Voice | Zera",
    description:
      "Record yourself while the script follows the words you say and waits when you stop. Free, no watermark, and the script never shows in your video.",
    kicker: "Teleprompter camera",
    h1: "Teleprompter app that follows your voice",
    lead:
      "Most teleprompters scroll at one speed and leave you chasing the text. Zera's camera listens as you read: the next word is lit, the words you have said go dim, and the script stops when you stop. It sits near the lens, so your eyes stay close to the camera, and it never appears in the video.",
    facts: [["Free", "no credits"], ["Follows", "your words"], ["1080p", "front or back camera"], ["No watermark", "on your video"]],
    steps: [
      { t: "Add your script", d: "Write it, paste it, or tap Record on a script from Script Ideas and the words are already there." },
      { t: "Record and just talk", d: "Pause, repeat a line or skip one: the script finds its place again. Pause and resume the recording whenever you like." },
      { t: "Edit it in one tap", d: "Watch the take, then send it to AI Edit for graphics, zooms and captions, open it in the editor, or just save it." },
    ],
    does: [
      "Follows Hindi, Hinglish and English scripts word by word, on the phone itself",
      "Shows how much of the script is left while you talk",
      "Starts after a 3, 5 or 10 second timer, or from a volume key or Bluetooth remote",
      "Saves every take you keep to your gallery",
    ],
    yours: [
      "Move the script up or down, make its box taller or shorter, and change the text size",
      "Switch to a steady speed if you prefer a normal scroll",
      "Front or back camera, with tap to focus, zoom, and a light on the back camera",
      "Keep a take or delete it before you record again",
    ],
    limits: [
      ["Cost", "Free: the camera and teleprompter use no credits"],
      ["Word by word", "Android 13 or newer, after a one-time speech pack from Google. Other phones move the script while you talk and wait while you are silent"],
      ["Languages", "Hindi, Hinglish and English are followed word by word; other languages move with your voice"],
      ["Video", "Upright (9:16), 1080p or the best your camera can do below that, up to 10 minutes a take"],
    ],
    example: "Write a 30-second script, read it to the camera, and tap Edit with AI. The recording is free; the AI Edit of a 30-second take uses 15 credits.",
    who: [
      { t: "People who freeze on camera", d: "Know what to say next without learning it by heart." },
      { t: "Teachers and coaches", d: "Get every point in, in the right order, in one take." },
      { t: "Small businesses", d: "Say the offer, the price and the address correctly the first time." },
      { t: "Anyone who posts daily", d: "Fewer retakes between the idea and the finished reel." },
    ],
    faqs: [
      { q: "Is the teleprompter free?", a: "Yes. Recording with the teleprompter uses no credits and puts no watermark on the video. Only the AI features, such as AI Edit, use credits." },
      { q: "How does it follow my voice?", a: "On Android 13 and newer it uses the phone's own offline speech recognition to find the word you are on. The first time, Android may ask to download a speech pack. On other phones the script moves while you talk and waits while you are silent." },
      { q: "Will people see the script in my video?", a: "No. The script is only on your screen while you record." },
      { q: "Does it work in Hindi and Hinglish?", a: "Yes. Hindi, Hinglish and English scripts are followed word by word." },
      { q: "Is my recording uploaded?", a: "No. Recordings stay on your phone until you choose to edit them with AI." },
      { q: "Can I use a teleprompter without installing an app?", a: "Yes. We also have a free online teleprompter that runs in the browser, on a phone or a computer. It scrolls at a speed you set and does not follow your voice." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play. The online teleprompter works on iPhone in Safari." },
    ],
  },
  {
    // 2026-12-24. Facts: the app's `.ai/SCRIPT_IDEAS.md` and the server's `script-ideas/ops.ts` defaults
    // (freeScriptsPerDay 1, freeDays 3, scriptsPerDay 3, moreIdeasPerDay 2). Change a number there, change it here.
    slug: "ai-script-ideas",
    menu: "Script Ideas",
    title: "AI Script Writer for Reels, in Your Own Voice | Zera",
    description:
      "Three video ideas a day from what you already talk about, and full scripts that sound like you. In English or Hinglish, then record with a teleprompter.",
    kicker: "Script Ideas",
    h1: "Reel scripts that sound like you",
    lead:
      "Ask a chatbot for a reel script and you get everyone else's reel. Zera starts from your own videos: it learns what you talk about and how you say it, then gives you three ideas a day and writes the full script when you pick one. Read it, change it, and record it with the teleprompter.",
    facts: [["3 ideas", "every day"], ["Your style", "from your own videos"], ["English", "or Hinglish"], ["No credits", "for scripts"]],
    steps: [
      { t: "Make one AI Edit", d: "Zera learns from what you say in it. Ideas start after your first video and get sharper after three." },
      { t: "Pick an idea, or type your own", d: "Swipe through the day's ideas, each with an opening line. Or say what you want to talk about." },
      { t: "Record it", d: "Edit or copy the script, or tap Record and it opens in the teleprompter." },
    ],
    does: [
      "Suggests three topics a day, with up to two more sets of three when you ask",
      "Writes a full script in the language and style of your videos",
      "Looks facts up with Google Search when you type your own topic, and shows the sources it found",
      "Sends one idea a day around the time you usually post, if you allow notifications",
    ],
    yours: [
      "Every script can be edited, copied or written again",
      "Creator Memory shows what Zera has learned about you: change it, delete it or pause it",
      "Tell it to forget a video, or not to learn from one",
      "Turn the daily notification off whenever you like",
    ],
    limits: [
      ["Free", "One script a day for the first three days. The daily ideas carry on after that"],
      ["Paid plans", "Three scripts a day, on every plan"],
      ["Cost", "Ideas and scripts use no credits"],
      ["Before you start", "You need one finished AI Edit, so there is something to learn from"],
    ],
    example: "You make videos about running a small bakery. Tomorrow's idea might be the mistake that cost you a batch, with a first line to open on, rather than \"5 tips for entrepreneurs\".",
    who: [
      { t: "Creators who post often", d: "Open the app to a topic instead of a blank page." },
      { t: "Hinglish creators", d: "Scripts written the way you talk, not in textbook Hindi or stiff English." },
      { t: "Coaches and experts", d: "Turn what you know into short videos, one clear point at a time." },
      { t: "Shop and business owners", d: "Something to say this week that is about your work." },
    ],
    faqs: [
      { q: "How is this different from asking ChatGPT for a script?", a: "A general assistant knows only what you type into it. Zera learns from the videos you edit, so it already knows your topics, your phrases and the language you speak, and the script opens straight in a teleprompter." },
      { q: "How many scripts can I write for free?", a: "One a day for three days, counted from your first script. Paid plans get three a day. The daily ideas stay free, and scripts never use credits." },
      { q: "Does it write in Hinglish?", a: "Yes. Scripts follow the language of your latest video, so if you speak Hinglish the script is in Hinglish, in Roman letters." },
      { q: "Are the facts in a script correct?", a: "When you type your own topic, Zera looks it up with Google Search and shows the sources it found. AI can still get things wrong, so check any fact that matters before you record." },
      { q: "What is Creator Memory?", a: "What Zera has learned about you from your videos: your topics, your audience and how you talk. You can see all of it in the app, correct it, delete it, or pause learning." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    // 2026-12-24. Facts: the app's `.ai/RELIGHT.md`; 17 looks in `assets/relight/relight_presets.json`. Free: the server
    // has no price for it, and it runs on the phone.
    slug: "relight-video",
    menu: "Relight",
    title: "Relight Video on Android: Fix Bad Lighting Free | Zera",
    description:
      "Shot in a dark room? Add a face light, window light, sunset or studio look to a talking video after you record it. Free, on your phone, no watermark.",
    kicker: "Relight",
    h1: "Fix the light after you record",
    lead:
      "Good light is what makes a phone video look professional, and it is the part most of us don't have. Relight adds it afterwards. It finds the person in your video and puts virtual lights on them and on the room behind, so a flat bedroom clip can get a soft face light, a warm lamp or a dark studio look.",
    facts: [["17 looks", "to start from"], ["Up to 3 lights", "you can move"], ["Free", "no credits"], ["On your phone", "nothing is uploaded"]],
    steps: [
      { t: "Pick your video", d: "Open a talking video in the editor, or tap Relight straight after recording in Zera's camera." },
      { t: "Choose a look", d: "Tap Relight on the clip. Face light goes on first; swipe through the others and see each on your own video." },
      { t: "Adjust and export", d: "Set how strong it is, move the lights, change their colours, then export in up to 4K." },
    ],
    does: [
      "Lights your face: face light, side light, ring light or window light",
      "Lights the room: warm lamp, sunset, golden hour, pastel, teal and amber, red and blue",
      "Sets a mood: dark studio, back spotlight, moonlight, rim light",
      "Follows the person as they move",
    ],
    yours: [
      "Strength of the whole look, and how bright the room stays",
      "How much light is on the face, and from which side",
      "Each light's place, size, distance and colour, and whether it falls on you, the background or both",
      "One tap puts the same light on every clip on the main track",
    ],
    limits: [
      ["Cost", "Free: Relight uses no credits"],
      ["Works on", "Videos with a person in the shot, not photos"],
      ["First time on a clip", "The phone reads the video once, which takes longer on longer clips and slower phones"],
      ["What it can't do", "Bring back a face that is completely black, or remove a blown-out window"],
    ],
    example: "You filmed a good take at night under one ceiling bulb. Put Window light on it, lower the room a little, and keep the take instead of filming again.",
    who: [
      { t: "Creators filming at home", d: "A better-looking video without buying a ring light." },
      { t: "People who film at night", d: "Bring the face forward when the room is dull." },
      { t: "Anyone with one great take", d: "Fix the light and keep the performance." },
    ],
    faqs: [
      { q: "What does relighting a video mean?", a: "Changing the light after the video is recorded. Zera finds the person in every frame and adds light to them and to the background, so the result looks closer to a clip filmed with proper lights." },
      { q: "Is Relight free?", a: "Yes. It uses no credits, and exports have no watermark." },
      { q: "Does it change my face?", a: "No. It changes only the light and colour. Your face is not redrawn or replaced by AI." },
      { q: "Is my video uploaded for Relight?", a: "No. When you use Relight in the editor, the work is done on your phone." },
      { q: "Is it the same as a filter?", a: "No. A filter changes the whole picture the same way. Relight knows where the person is, so it can light the face and leave the wall dark, or the other way round." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    // 2026-12-24. Remove BG (Auto removal, Chroma key) and Background (AI room, own photo). Facts: the app's
    // `.ai/AI_BACKGROUND.md`; the price is the server's `prices.background` (6), `picture.credits` here.
    slug: "change-video-background",
    menu: "Change background",
    title: "Change Video Background Without a Green Screen | Zera",
    description:
      "Remove the background of a talking video on Android, put your own photo behind you, or let AI make a new room. Green screen (chroma key) works too.",
    kicker: "Background",
    h1: "Change your video background, no green screen",
    lead:
      "Your take is good but the room isn't. Zera separates you from the background on your phone, then you decide what goes behind you: nothing, a photo of your own, or a new room that AI makes from your own video. If you did film on a green screen, chroma key is there as well.",
    facts: [["No green screen", "needed"], ["Free", "to remove or use a photo"], [`${picture.credits} credits`, "for an AI room"], ["No watermark", "on export"]],
    steps: [
      { t: "Open your video", d: "A video of you talking to the camera works best, with the phone kept still." },
      { t: "Choose what goes behind you", d: "Remove the background, pick a photo from your gallery, or ask AI for a new room." },
      { t: "Compare and export", d: "Slide between before and after, keep the one you like, and export in up to 4K." },
    ],
    does: [
      "Cuts you out of the video, frame by frame, with no green screen",
      "Makes a new room with AI from a frame of your own video, so the angle fits",
      "Matches the light and sharpness of the new background to your video",
      "Removes a green, blue or any other plain colour with chroma key",
    ],
    yours: [
      "Use your own photo as the background",
      "Every room you make is saved on your phone, ready for the next video",
      "Put titles or clips behind you by layering a cut-out over them",
      "Relight yourself to fit the new room",
    ],
    limits: [
      ["Removing the background", "Free, done on your phone"],
      ["Your own photo", "Free"],
      ["AI background", `${picture.credits} credits for each room it makes; the credits come back if it fails`],
      ["Works best with", "One person, a steady camera and a clear edge between you and the wall"],
    ],
    example: `A new phone's ${W} free credits are enough for ${Math.floor(W / picture.credits)} AI backgrounds, or keep them for AI Edits and use your own photos for free.`,
    who: [
      { t: "Creators in shared rooms", d: "Hide the bed, the cupboard and the laundry." },
      { t: "Coaches and consultants", d: "The same tidy background in every video." },
      { t: "Sellers", d: "Put your shop or product photo behind you." },
    ],
    faqs: [
      { q: "Can I change a video background without a green screen?", a: "Yes. Zera finds the person in the video and removes what is behind them. No green screen is needed, though a plain wall and a steady camera give cleaner edges." },
      { q: "Is it free?", a: `Removing the background, chroma key and using your own photo are free. An AI background costs ${picture.credits} credits for each room, and every new phone gets ${W} credits once.` },
      { q: "How does the AI background work?", a: "One frame of your video is sent to the AI, which makes a new version of the room from the same angle. Your phone then puts it behind you for the whole video." },
      { q: "Will it look real?", a: "On a steady clip of one person it can look very natural, because the light is matched. Fast movement, loose hair against a busy wall, or a moving camera can show at the edges, so check the preview before you export." },
      { q: "Does the app support chroma key?", a: "Yes. Pick the colour to remove from your green or blue screen and adjust it on a layer or a main clip." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
  {
    // 2026-12-24. "Reduce noise" in the editor (Clear voice). Free and on the phone while the app's `ops/voice.local` is
    // on (it is, checked 24 Dec; switched off it would cost 1 credit a minute, so change this page with it). At most
    // 3 minutes at a time (`LocalDenoiseService`). AI Edit cleans the voice in the same run.
    slug: "remove-background-noise",
    menu: "Clear voice",
    title: "Remove Background Noise From Video on Android | Zera",
    description:
      "Take fan, traffic and room noise out of a talking video and keep your voice. One tap in the editor, free, done on your phone, and included in every AI Edit.",
    kicker: "Clear voice",
    h1: "Remove background noise from your video",
    lead:
      "People will forgive a soft picture, but not a voice they can't make out. Zera takes the fan, the traffic and the room out of your sound and leaves your voice. Tap Reduce noise on a clip in the editor, or run an AI Edit and it is done for you.",
    facts: [["Free", "no credits"], ["On your phone", "nothing is uploaded"], ["Up to 3 min", "at a time"], ["Original kept", "switch back any time"]],
    steps: [
      { t: "Open your video", d: "Any clip with someone talking, filmed on any phone." },
      { t: "Tap Reduce noise", d: "Your phone cleans the sound and puts it back on the same clip. You can cancel while it works." },
      { t: "Listen and export", d: "Compare it with the original, keep the one you like, and export." },
    ],
    does: [
      "Lowers steady noise such as fans, air conditioners and traffic",
      "Keeps the voice in time with the picture",
      "Runs inside AI Edit, along with graphics, zooms and captions",
    ],
    yours: [
      "The original sound stays in the project: switch back whenever you want",
      "Volume and fades on every clip",
      "Add music under the cleaner voice",
    ],
    limits: [
      ["Cost", "Free in the editor, and no extra charge inside an AI Edit"],
      ["Length", "Up to 3 minutes at a time; split a longer clip"],
      ["Time", "It runs on your phone, so a long clip can take several minutes on a slower one"],
      ["What it can't do", "Rebuild words that were never recorded clearly, or separate two people talking at once"],
    ],
    example: "You recorded a one-minute tip under a loud ceiling fan. Tap Reduce noise, wait while your phone works, and listen to the clean version. It costs nothing.",
    who: [
      { t: "Creators without a mic", d: "Get closer to a mic's sound from the phone alone." },
      { t: "People filming outside", d: "Keep the words, lose the road." },
      { t: "Teachers at home", d: "Lessons without the fan running over them." },
    ],
    faqs: [
      { q: "How do I remove background noise from a video on Android?", a: "In Zera Studio, open the video in the editor, select the clip and tap Reduce noise. Your phone cleans the sound and puts it back on the clip." },
      { q: "Is it free?", a: "Yes. Reduce noise uses no credits in the editor, and it is included in an AI Edit at no extra charge." },
      { q: "Will my voice sound different?", a: "It should sound like you, with less of the room. With very loud noise you may hear a small change, and you can go back to the original sound at any time." },
      { q: "Is my video uploaded?", a: "Not when you use Reduce noise in the editor: the sound is cleaned on your phone. An AI Edit does upload the video, because the AI has to listen to it; the Privacy Policy explains how that is handled." },
      { q: "Is it available on iPhone?", a: "Not yet. Zera Studio is on Android, through Google Play." },
    ],
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug)!;
