export type LanguageCode =
  | "te"
  | "hi"
  | "ta"
  | "ml"
  | "kn"
  | "mr"
  | "gu"
  | "bn"
  | "en";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  bcp47: string;
  greeting: string;
}

/** Ordered per user specification */
export const LANGUAGES: LanguageOption[] = [
  { code: "te", name: "Telugu", nativeName: "తెలుగు", bcp47: "te-IN", greeting: "నమస్కారం" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", bcp47: "hi-IN", greeting: "नमस्ते" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", bcp47: "ta-IN", greeting: "வணக்கம்" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", bcp47: "ml-IN", greeting: "നമസ്കാരം" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", bcp47: "kn-IN", greeting: "ನಮಸ್ಕಾರ" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", bcp47: "mr-IN", greeting: "नमस्कार" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", bcp47: "gu-IN", greeting: "નમસ્તે" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", bcp47: "bn-IN", greeting: "নমস্কার" },
  { code: "en", name: "English", nativeName: "English", bcp47: "en-IN", greeting: "Welcome" },
];

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES[8];
}

export const EN_UI_DICTIONARY = {
  // Brand & Nav
  brandName: "Adya Sadhana",
  navOverview: "Overview",
  navPaths: "Sadhana Paths",
  navPractice: "Daily Practice",
  navProgress: "Progress",
  ctaStartSession: "Start Session",
  settingsTitle: "Language & Voice Settings",
  settingsSubtitle: "Choose your preferred reading language, narration voice, and playback speed. Your selection is saved automatically.",
  chooseLanguage: "Choose Language",
  readEntirePage: "Read Entire Page",
  translatingLabel: "Translating content into your language...",
  translationError: "Unable to translate automatically right now. Please try again in a moment.",
  close: "Close",
  changeLanguage: "Language",

  // Hero
  heroKicker: "Beginner Sadhana Companion · Referenced from KaliPutra Mission",
  heroTitle: "A calm, guided path into Kali Mata Sadhana",
  heroDescription:
    "Step-by-step daily rituals with spoken voice guidance, authentic deity imagery, a 108-bead japa counter, and day-based progress tracking.",
  heroPrimaryCta: "Begin Daily Nitya Sadhana",
  heroSecondaryCta: "Explore All Sadhana Types",
  metricPaths: "{count} Sadhana Paths",
  metricPathsSub: "Kali, Mahavidya, Shiva, Vishnu & Hanuman",
  metricDays: "7 to 330 Days",
  metricDaysSub: "Customizable daily cycles",
  metricVoice: "AI Voice Narration",
  metricVoiceSub: "9 Indian languages & English",
  metricLogged: "{count} Days Logged",
  metricLoggedSub: "{mantras} mantras tracked locally",

  // Stages section
  stagesKicker: "Lineage Framework",
  stagesTitle: "How beginners grow on this path",
  stagesDesc:
    "Following the public guidance at kaliputra.com/sadhana, steady daily devotion and grounding through Bhairava prepare the heart naturally for deeper forms of Maa Kali.",
  stage1Tag: "01. Foundation",
  stage1Title: "Daily Nitya Sadhana",
  stage1Body:
    "Establish clean daily purification (Achamana), Maha Ganapathy and Manasik Guru invocation, lamp lighting, simple offerings, nama japa, kavacham, and quiet samarpana.",
  stage1Cta: "Start 21-Day Cycle",
  stage2Tag: "02. Stability",
  stage2Title: "Bhairava Anchor",
  stage2Body:
    "Build steadiness, courage, and detachment through Batuka Bhairava or Swarnakarshana Bhairava before stepping into longer, more intense forms of Kali Upasana.",
  stage2Cta: "Explore Batuka Bhairava",
  stage3Tag: "03. Upasana",
  stage3Title: "Adya & Dakshina Kali",
  stage3Body:
    "Progress steadily into 41-day Dakshina Kali worship or the structured 11-month (330-day) Adya Maha Kali framework with Sahasranamavali reflection and surrender.",
  stage3Cta: "View 330-Day Track",

  // Featured & Paths
  featuredKicker: "Guided Ritual Library",
  featuredTitle: "Types of Sadhana",
  filterAllPaths: "Filter all {count} paths",
  startPractice: "Start Practice",
  viewSteps: "View Steps",
  detailsAndSetup: "Details & Setup",
  startDay: "Start Day {day}",
  daysUnit: "days",
  minUnit: "min",
  stepsUnit: "steps",
  daysCompletedCount: "{done} / {total} days completed",
  pathsKicker: "Guided Sadhana Library · 19 Structured Tracks",
  pathsTitle: "Sadhana & Upasana Paths",
  pathsDesc:
    "Select a foundational daily practice, a Bhairava anchor, Kali or all Ten Dasha Mahavidya sadhanas, or devotional practices of Lord Shiva, Lord Vishnu, and Lord Hanuman. Every track includes step-by-step voice guidance in your selected language.",

  // Categories
  catAll: "All",
  catFoundation: "Foundation",
  catBhairava: "Bhairava Path",
  catKali: "Kali Upasana",
  catMahavidya: "Dasha Mahavidya",
  catDeities: "Shiva · Vishnu · Hanuman",

  // Sacred Darshan Gallery
  galleryKicker: "Sacred Darshan",
  galleryTitle: "Sanctum Portraits for Meditation",
  galleryDesc:
    "Select any deity portrait to open an unobstructed full-screen darshan view during japa or contemplation.",
  fullDarshan: "Full Darshan",

  // Ten Mahavidyas Showcase
  tenMahavidyasKicker: "Exotic India Art & Todala Tantra Order",
  tenMahavidyasTitle: "The Ten Dasha Mahavidyas",
  tenMahavidyasDesc:
    "When Sati manifested across the ten directions around Lord Shiva at Daksha's yajna, she revealed the ten supreme wisdom forms of the Divine Mother—spanning transformation, stillness, speech, and abundance. Select any Mahavidya below for her realistic sanctum portrait and beginner-safe step-by-step sadhana.",
  tenMahavidyasRef: "Reference: Exotic India Art — The Ten Mahavidyas",

  // Levels
  lvlBeginner: "Beginner",
  lvlDedicated: "Dedicated",
  lvlAdvanced: "Advanced Track",

  // Spotlight
  spotlightKicker: "Spoken Beginner Audio Guide",
  spotlightTitle: "Hear every step guided slowly in your language",
  spotlightDesc:
    "Every ritual includes natural spoken audio instructions covering posture, go-karna mudra Achamana, Ganapathy and Guru invocation, lighting the diya, nama japa pacing, and camphor harathi—so you can close your eyes and follow along effortlessly.",
  spotlightMantraLabel: "Opening Achamana Mantras",
  spotlightMantraText:
    "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
  spotlightListenBtn: "Listen to Sample Instruction",
  spotlightPauseBtn: "Pause Voice Sample",
  spotlightLoadingBtn: "Preparing Audio...",
  spotlightOpenRoom: "Open Full Guided Room",
  spotlightSampleScript:
    "Om Keshavaya Swaha. Om Narayanaya Swaha. Om Madhavaya Swaha. Om Govindaya Namah. Welcome, beginner. Take a quiet seat before your brass oil lamp, honor Maha Ganapathy and your Manasik Guru, and begin your daily sadhana with steady breath and simple devotion to Maa Adya Maha Kali.",

  // Daily Practice Room
  practiceRoomLabel: "Guided Practice Room",
  altarSetupBtn: "Altar Setup",
  prepHeading: "Preparation Before Sitting",
  durationHeading: "Duration Commitment",
  durationHelp:
    "Choose how many days you wish to observe this sadhana cycle. Progress updates automatically for each day.",
  targetJapaToday: "Target Japa for Day {day}:",
  malasWord: "malas",
  malaWord: "mala",
  chantsWord: "chants",
  stepLabel: "Step {order} of {total}",
  markStepDone: "Mark Step Done",
  stepCompleted: "Step Completed",
  playVoiceGuide: "Play Voice Guide",
  pauseGuidance: "Pause Guidance",
  resumeVoice: "Resume Voice",
  preparingVoice: "Preparing Voice...",
  voiceLabel: "Voice",
  paceLabel: "Speed",
  autoAdvanceLabel: "Auto-Advance",
  bellLabel: "Bell",
  droneLabel: "Drone",
  onWord: "On",
  offWord: "Off",
  sacredMantraHeading: "Sacred Mantra",
  postureHeading: "Posture & Mudra",
  beginnerGuidanceHeading: "Beginner Guidance",
  showTranscript: "Show spoken instruction text",
  hideTranscript: "Hide spoken instruction text",
  previousStep: "Previous Step",
  nextStep: "Next Step",
  completeDayBtn: "Complete Day {day}",
  markDayCompleteBtn: "Mark Day {day} Complete",
  dayCompleteUndoBtn: "Day {day} Complete — Undo",
  dayProgressLabel: "Day {day} Progress",
  stepsCountSummary: "{done} of {total} steps",
  reflectionHeading: "Day {day} Reflection",
  viewAllDays: "View All Days",
  reflectionPlaceholder:
    "Write your Sankalpa, quiet observation, or gratitude for today's practice...",
  reflectionSavedLocally: "Saved automatically in this browser for Day {day}.",
  readAllSteps: "Read All Steps",

  // Japa Counter
  japaTitle: "108-Bead Japa Mala Counter",
  japaTarget: "Target: {count} today",
  japaTotal: "Total: {count}",
  reset: "Reset",
  of108: "of 108",
  malasCompleted: "Malas Completed",
  currentBead: "Current Bead",
  countBead: "Count Bead",
  log108Mala: "Log 108 Mala",
  japaNote:
    "A gentle chime sounds at beads 27, 54, and 81, and a temple bell rings upon completing all 108 repetitions.",

  // Progress View
  progressKicker: "Personal Tracker · Stored locally in this browser",
  progressTitle: "Your Sadhana Journey",
  progressDesc:
    "Track daily consistency, malas chanted, and phase progression across your chosen day commitments.",
  exportBackup: "Export Backup",
  resetProgress: "Reset Progress",
  confirmReset: "Confirm Reset",
  cancel: "Cancel",
  totalDaysCompleted: "Total Days Completed",
  bestStreak: "Best Daily Streak",
  totalMalasCompleted: "Total Malas Completed",
  totalMantrasChanted: "Total Mantras Chanted",
  currentStreakText: "Current streak: {days} days",
  continueDayBtn: "Continue Day {day}",
  percentCompleteText: "{percent}% complete",
  dayGridLegend: "Select any day to practice, or review completed milestones.",
  legendDone: "Done",
  legendCurrent: "Current",
  sadhanaDurationHeading: "Sadhana Duration",
  sadhanaDurationDesc:
    "Update your target number of days. Completed logs remain intact.",
  customDaysPlaceholder: "Custom days (1–365)",
  setBtn: "Set",
  phasesHeading: "Phases in This Cycle",
  journalHeading: "Journal Notes",
  journalEmpty:
    "Reflections you save during Daily Practice will appear here chronologically.",

  // Detail Modal
  selectCycleDuration: "Select Your Cycle Duration",
  defaultDaysLabel: "Default: {days} days",
  stepSequenceTitle: "Step-by-Step Ritual Sequence ({count} Steps)",
  coreGuidelinesHeading: "Core Guidelines",
  referencePrefix: "Reference:",
  startVoiceGuidedCta: "Start Voice-Guided Practice",

  // Audio Player Bar
  playerPlay: "Play",
  playerPause: "Pause",
  playerResume: "Resume",
  playerStop: "Stop",
  playerReplay: "Replay",
  playerVolume: "Volume",
  playerSpeed: "Speed",
  playerNext: "Next",
  playerPrev: "Previous",
  playerBrowserVoice: "Browser Voice",
  playerAiVoice: "AI Voice",
  playerReadingQueue: "Section {current} of {total}",
  playerListenAria: "Read aloud",
  playerStopAria: "Stop reading aloud",

  // Voice Settings Panel
  voiceStyleTitle: "AI Narration Voice",
  voiceKore: "Calm Guide (Kore)",
  voiceCharon: "Deep Teacher (Charon)",
  voiceZephyr: "Gentle Voice (Zephyr)",
  playbackSpeedTitle: "Default Speaking Speed",
  autoContinueTitle: "Auto-Continue Paragraphs",
  autoContinueDesc:
    "Automatically move to the next section when narrating the full page or ritual.",
  templeBellTitle: "Temple Bell Chime",
  templeBellDesc: "Play a soft brass bell transition between ritual steps.",
  savedLanguageNote:
    "Your selected language and narration preferences are remembered automatically.",

  // Footer
  footerDisclaimer:
    "Beginner educational guide inspired by the public Nitya Sadhana framework and Kali/Bhairava tracks published by the KaliPutra Mission. Always follow any specific instructions (vithi) received directly from your Guru. Progress is saved locally in your browser.",
  footerRef: "Reference: kaliputra.com/sadhana",
};

export type UiTranslationKey = keyof typeof EN_UI_DICTIONARY;
