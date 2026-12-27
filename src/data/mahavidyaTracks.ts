import { SadhanaTrack } from "../types/sadhana";

export const TARA_IMAGE =
  "/src/assets/images/mahavidya_tara_realistic_1798378941654.jpg";
export const TRIPURA_SUNDARI_IMAGE =
  "/src/assets/images/mahavidya_tripura_sundari_realistic_1798378941858.jpg";
export const BHUVANESHWARI_IMAGE =
  "/src/assets/images/mahavidya_bhuvaneshwari_realistic_1798378944878.jpg";
export const CHHINNAMASTA_IMAGE =
  "/src/assets/images/mahavidya_chhinnamasta_realistic_1798378964651.jpg";
export const TRIPURA_BHAIRAVI_IMAGE =
  "/src/assets/images/mahavidya_bhairavi_realistic_1798378942497.jpg";
export const DHUMAVATI_IMAGE =
  "/src/assets/images/mahavidya_dhumavati_realistic_1798378965039.jpg";
export const BAGALAMUKHI_IMAGE =
  "/src/assets/images/mahavidya_bagalamukhi_realistic_1798378944800.jpg";
export const MATANGI_IMAGE =
  "/src/assets/images/mahavidya_matangi_realistic_1798378964811.jpg";
export const KAMALA_IMAGE =
  "/src/assets/images/mahavidya_kamala_realistic_1798378966271.jpg";

export const EXOTIC_INDIA_MAHAVIDYA_URL =
  "https://www.exoticindiaart.com/article/mahavidyas/";

const REF_LABEL =
  "Exotic India Art · The Ten Mahavidyas Guide & Todala Tantra";

/**
 * Nine individual beginner-safe step-by-step sadhana tracks completing
 * the full Dasha Mahavidya cycle (Kali is already honored in dedicated tracks).
 * Grounded in the traditional order, Daksha Yajna origin, iconography, and
 * Yantra–Mantra–Devata principles summarized in the Exotic India Art guide.
 */
export const MAHAVIDYA_INDIVIDUAL_TRACKS: SadhanaTrack[] = [
  {
    id: "mahavidya-tara",
    slug: "mahavidya-tara",
    title: "2. Maa Tara Sadhana",
    sanskritName: "तारा महाविद्या",
    subtitle:
      "The Compassionate Liberator — crossing the ocean of sorrow through primal sound and steady mercy.",
    category: "Dasha Mahavidya",
    level: "Dedicated",
    imagePath: TARA_IMAGE,
    imageAlt:
      "Sacred sapphire-blue stone idol of Maa Tara adorned with antique gold crown, blue lotus and red hibiscus garlands, lit by brass lamps",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Dawn or dusk (Brahma Muhurta or Sandhya)",
    direction: "Facing North or East",
    deityFocus: "Maa Tara (Second Mahavidya · Neela Saraswati)",
    sourceReference: REF_LABEL,
    overview:
      "Closely linked with Kali as the second Mahavidya, Maa Tara ('She Who Carries Across') is the compassionate saviour guiding seekers across the turbulent ocean of worldly sorrow (samsara). Also revered as Neela Saraswati, she governs sacred sound, protective intuition, and fearless mercy.",
    preparationItems: [
      "Clean dark-blue, white, or wool meditation mat (asan)",
      "Revered image or Tara Yantra facing East or North",
      "Brass ghee or sesame oil lamp (diya) and sandalwood incense",
      "Copper achamana vessel with clean water and spoon",
      "Fresh blue lotus, white jasmine, or red hibiscus flower",
      "108-bead rudraksha or crystal (sphatika) japa mala",
    ],
    essentialGuidelines: [
      "Use safe nama japa (Om Tarayai Namah) as a beginner rather than uninitiated tantric beeja mantras.",
      "Invoke Maa Tara with deep compassion for yourself and everyone struggling through grief or uncertainty.",
      "Keep your speech truthful and gentle throughout the day, honoring Tara as the power of sacred sound.",
      "Always place personal instruction (vithi) from a living Guru above general study guides.",
    ],
    phases: [
      {
        label: "Phase 1 · Steady Refuge",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Calming anxious thought & sound awareness",
        guidance:
          "Focus on slow, clear pronunciation and trust that compassionate grace is guiding you step by step.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Crossing Fear",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Inner silence beneath spoken sound",
        guidance:
          "Notice the soft quiet space after each repetition where inner clarity and reassurance rest.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Compassionate Grace",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Radiating mercy toward others",
        guidance:
          "Carry calm reassurance into your family and daily duties, offering peace to every troubled heart.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "tara-1",
        order: 1,
        title: "Seat & Blue-Light Centering",
        sanskritTitle: "आसन एवं ध्यान",
        durationMinutes: 2,
        summary:
          "Sit upright before Maa Tara and visualize a calm twilight-blue sky clearing mental restlessness.",
        mudraOrPosture: "Sukhasana or Padmasana with upright spine",
        beginnerTip:
          "Soften your shoulders and jaw before beginning; Tara responds to calm sincerity.",
        voiceScript:
          "Welcome to Maa Tara Sadhana, the second of the Ten Mahavidyas. Sit calmly facing North or East before the deep sapphire form of Maa Tara, the compassionate liberator. Take three slow, gentle breaths and imagine a quiet night sky clearing away every wave of anxiety.",
      },
      {
        id: "tara-2",
        order: 2,
        title: "Achamana (Internal Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Sip three small spoonfuls of clean water in go-karna mudra, then rinse your right fingertips.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning:
          "Purifying body, speech, and mind in the sustaining presence of the Divine.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep the water drops small and swallow peacefully.",
        voiceScript:
          "Form go-karna mudra with your right palm. Sip a few drops of water softly: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips with the fourth spoonful saying Om Govindaya Namah.",
      },
      {
        id: "tara-3",
        order: 3,
        title: "Lamp, Incense & Lotus Offering",
        sanskritTitle: "दीप एवं पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light the brass diya and offer a hibiscus, jasmine, or lotus flower while bowing to Ganapathy and Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning:
          "Clearing obstacles and honoring guiding wisdom before invoking the Goddess.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Gaze briefly at the steady lamp flame as a guiding star across dark waters.",
        voiceScript:
          "Light your oil lamp and incense stick gently. Offer a fresh lotus or hibiscus flower at Maa Tara's feet. Fold your palms and whisper: Om Maha Ganapataye Namah, Om Gurubhyo Namah. Ask for safe passage through every confusion into clarity.",
      },
      {
        id: "tara-4",
        order: 4,
        title: "Sankalpa & Yantra Contemplation",
        sanskritTitle: "संकल्प एवं यंत्र स्मरण",
        durationMinutes: 2,
        summary:
          "Hold your daily resolve for compassionate speech and reflect on Tara as the guiding star of liberation.",
        beginnerTip:
          "Picture a calm eight-petalled lotus expanding softly from your heart center.",
        voiceScript:
          "Remember the threefold unity of mantra, yantra, and deity taught in the Mahavidya tradition. Silently affirm your resolve: O Maa Tara, carry my mind calmly across fear, impatience, and sorrow. Grant clear speech, wisdom, and steady compassion.",
      },
      {
        id: "tara-5",
        order: 5,
        title: "Tara Nama Japa (108 Repetitions)",
        sanskritTitle: "तारा नाम जप",
        durationMinutes: 12,
        summary:
          "Chant Om Tarayai Namah smoothly through one full 108-bead mala.",
        mantra: "Om Tarayai Namah",
        mantraMeaning:
          "Humble salutations to Maa Tara, the compassionate liberator and power of sacred sound.",
        mudraOrPosture: "Right hand guiding mala beads near chest level",
        beginnerTip:
          "Pronounce 'Ta-ra-yai' warmly and listen to the soothing hum of every syllable.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your mala softly near your heart. Begin your steady nama japa: Om Tarayai Namah. Let each bead feel like a gentle oar carrying you across calm water toward peace. Complete one hundred and eight unhurried repetitions.",
      },
      {
        id: "tara-6",
        order: 6,
        title: "Harathi & Silent Surrender",
        sanskritTitle: "आरती एवं समर्पण",
        durationMinutes: 4,
        summary:
          "Circle the lamp clockwise three times, sit briefly in silence, and dedicate peace to all beings.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "May peace dwell in body, mind, and all worlds.",
        mudraOrPosture: "Anjali Mudra followed by a soft bow",
        beginnerTip:
          "Pause for one quiet minute after bowing before returning to daily tasks.",
        voiceScript:
          "Circle your brass lamp clockwise three times before Maa Tara with heartfelt gratitude. Sit quietly for one gentle minute, letting the soothing stillness settle deeply. Whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-tripura-sundari",
    slug: "mahavidya-tripura-sundari",
    title: "3. Maa Tripura Sundari Sadhana",
    sanskritName: "त्रिपुरसुन्दरी (षोडशी)",
    subtitle:
      "Beauty of the Three Worlds — cultivating grace, inner harmony, and non-dual Sri Chakra awareness.",
    category: "Dasha Mahavidya",
    level: "Dedicated",
    imagePath: TRIPURA_SUNDARI_IMAGE,
    imageAlt:
      "Sacred idol of Maa Tripura Sundari (Shodashi) glowing in warm rose-gold lamp light with pink lotus garlands, crimson silk, and stone Sri Yantra",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Sunrise, dusk, or Fridays",
    direction: "Facing East or North",
    deityFocus: "Maa Tripura Sundari / Shodashi / Lalita (Third Mahavidya)",
    sourceReference: REF_LABEL,
    overview:
      "Revered as the supreme ruler of Srikula and the third Mahavidya, Tripura Sundari ('Beauty of the Three Worlds')—also known as Shodashi and Lalita—embodies harmonious perfection, blissful awareness, and spiritual grace. Her geometric body is the sacred Sri Chakra (Sri Yantra), uniting intellect, devotion, and inner stillness.",
    preparationItems: [
      "Clean crimson, pink, or cream cotton meditation mat (asan)",
      "Revered image of Maa Lalita Tripura Sundari or Sri Yantra",
      "Brass ghee lamp and rose or sandalwood incense",
      "Clean copper achamana vessel and spoon",
      "Fresh pink lotus, red roses, or white jasmine flowers",
      "108-bead crystal (sphatika) or rudraksha mala",
    ],
    essentialGuidelines: [
      "Cultivate aesthetic cleanliness, gentle speech, and gratitude in your home environment.",
      "As a beginner, practice simple devotional nama japa rather than uninitiated Sri Vidya beeja sequences.",
      "Let beauty and joy remind you of the sacred harmony pervading all three states: waking, dreaming, and deep sleep.",
      "Honor any direct instructions received from your Guru lineage above general reading.",
    ],
    phases: [
      {
        label: "Phase 1 · Cultivating Grace",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Order, beauty & calm heart",
        guidance:
          "Begin by keeping your altar immaculate and moving gently without hurry throughout your ritual.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Sri Chakra Focus",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Centering awareness at the Bindu",
        guidance:
          "Rest your soft inner gaze on the center point of harmony, dissolving extremes of tension and craving.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Abiding Bliss",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Seeing beauty in ordinary life",
        guidance:
          "Recognize Mother Lalita's joyful presence inside kindness, calm breath, and humble service.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "sundari-1",
        order: 1,
        title: "Seat & Rose-Gold Stillness",
        sanskritTitle: "आसन एवं ध्यान",
        durationMinutes: 2,
        summary:
          "Sit gracefully before Maa Tripura Sundari and let a soft smile settle across the face and heart.",
        mudraOrPosture: "Sukhasana or Padmasana with poised spine",
        beginnerTip:
          "A gentle natural smile relaxes the nervous system immediately and mirrors Shodashi's grace.",
        voiceScript:
          "Welcome to Maa Tripura Sundari Sadhana, the third Mahavidya. Sit cleanly before the radiant image of Lalita Maha Tripura Sundari or your Sri Yantra. Lengthen your spine softly, take three smooth breaths, and imagine warm rose-gold dawn light resting inside your heart.",
      },
      {
        id: "sundari-2",
        order: 2,
        title: "Achamana (Three-Fold Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Purify body, speech, and thought with three small sips of water in go-karna mudra.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning:
          "Harmonizing body, speech, and mind in serene devotion.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Perform each sip with unhurried elegance.",
        voiceScript:
          "Cup your right palm gently in go-karna mudra. Sip clean water slowly: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips gently with Om Govindaya Namah.",
      },
      {
        id: "sundari-3",
        order: 3,
        title: "Deepa, Fragrance & Pink Lotus Offering",
        sanskritTitle: "दीप एवं पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light the ghee lamp and rose incense, then gently offer flowers honoring Ganapathy and Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning:
          "Invoking obstacle-free grace and luminous guidance.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Even a single fresh rose petal offered with pure love completes this step.",
        voiceScript:
          "Light your brass ghee lamp and gentle rose or sandalwood incense. Offer pink lotus, rose, or jasmine flowers before the altar. Join your palms warmly and chant: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "sundari-4",
        order: 4,
        title: "Sankalpa & Sri Chakra Reflection",
        sanskritTitle: "श्रीचक्र एवं संकल्प",
        durationMinutes: 2,
        summary:
          "Contemplate the center point (Bindu) of the Sri Yantra as unified beauty and inner peace.",
        beginnerTip:
          "No complex geometry study is needed—simply rest your gaze on the very center dot with quiet joy.",
        voiceScript:
          "If you keep a Sri Yantra, rest your gaze softly upon its center point, the sacred Bindu. Silently resolve: O Maa Tripura Sundari, harmonize my thoughts, speech, and actions today so my life expresses kindness, beauty, and steady awareness.",
      },
      {
        id: "sundari-5",
        order: 5,
        title: "Lalita Nama Japa (108 Repetitions)",
        sanskritTitle: "ललिता नाम जप",
        durationMinutes: 12,
        summary:
          "Chant Om Lalitambikayai Namah smoothly through one 108-bead mala.",
        mantra: "Om Lalitambikayai Namah",
        mantraMeaning:
          "Salutations to Mother Lalita, supreme grace and beauty of all three worlds.",
        mudraOrPosture: "Right hand guiding beads gently near the chest",
        beginnerTip:
          "Let the chant flow smoothly like silk; savor its gentle melodic cadence.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your mala softly near your heart center. Begin your serene japa: Om Lalitambikayai Namah. Feel inner tension dissolving into radiant harmony with every bead. Complete one hundred and eight graceful repetitions.",
      },
      {
        id: "sundari-6",
        order: 6,
        title: "Harathi, Gratitude & Closing",
        sanskritTitle: "आरती एवं समर्पण",
        durationMinutes: 4,
        summary:
          "Offer simple fruit or milk sweet, circle the lamp three times, and close in quiet bliss.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "Peace across waking, dreaming, and deep stillness.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Share a bit of the offered sweet with loved ones as gracious prasadam.",
        voiceScript:
          "Circle your brass lamp clockwise three times before Maa Tripura Sundari. Bow softly, rest in stillness for one minute, and whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-bhuvaneshwari",
    slug: "mahavidya-bhuvaneshwari",
    title: "4. Maa Bhuvaneshwari Sadhana",
    sanskritName: "भुवनेश्वरी महाविद्या",
    subtitle:
      "Queen of the Universe — expanding the heart into boundless sacred space and nurturing stability.",
    category: "Dasha Mahavidya",
    level: "Beginner",
    imagePath: BHUVANESHWARI_IMAGE,
    imageAlt:
      "Sacred idol of Maa Bhuvaneshwari seated on a carved stone lotus throne with golden crown, red lotus and marigold garlands, and warm oil lamps",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Early morning (sunrise) or dusk",
    direction: "Facing East or North",
    deityFocus: "Maa Bhuvaneshwari (Fourth Mahavidya)",
    sourceReference: REF_LABEL,
    overview:
      "The fourth Mahavidya, Maa Bhuvaneshwari ('Queen of All Worlds'), is the vast cosmic space (akasha) within which every star, home, and living being unfolds. Calm, radiant, and deeply nurturing, her sadhana helps beginners release tight worry and rest in spacious, grounded trust.",
    preparationItems: [
      "Clean red, orange, or natural wool meditation mat (asan)",
      "Revered image of Maa Bhuvaneshwari seated on lotus",
      "Brass ghee lamp and sandalwood incense",
      "Copper water vessel and spoon for Achamana",
      "Fresh red lotus, marigold, or jasmine flowers",
      "108-bead rudraksha or sandalwood mala",
    ],
    essentialGuidelines: [
      "Whenever the mind feels crowded or anxious, visualize open sky—that vastness itself is Maa Bhuvaneshwari.",
      "Maintain warm gratitude for your home, earth, and daily shelter as her living blessing.",
      "Use safe nama japa as a beginner without attempting uninitiated tantric rites.",
    ],
    phases: [
      {
        label: "Phase 1 · Creating Inner Space",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Relaxing tight thoughts & breath",
        guidance:
          "Use long gentle exhales to sense spaciousness opening around every thought.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Sovereign Stability",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Grounded nurturing presence",
        guidance:
          "Feel supported like a child resting safely in a vast, warm motherly home.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Open Awareness",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Equanimity across outer changes",
        guidance:
          "Let daily joys and setbacks pass smoothly like clouds through open golden sky.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "bhuvan-1",
        order: 1,
        title: "Seat & Spacious Breath",
        sanskritTitle: "आसन एवं आकाश ध्यान",
        durationMinutes: 2,
        summary:
          "Sit upright and breathe into the open space around your chest and shoulders.",
        mudraOrPosture: "Sukhasana with hands resting open on knees",
        beginnerTip:
          "Imagine the walls of the room gently expanding into a calm sunlit sky.",
        voiceScript:
          "Welcome to Maa Bhuvaneshwari Sadhana, the fourth Mahavidya and Queen of the Universe. Sit comfortably facing East or North. Take three slow, expansive breaths and feel the wide, calm space holding you safely right now.",
      },
      {
        id: "bhuvan-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Sip three small spoonfuls of water gently, then rinse your right fingertips.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep the gesture calm and unhurried.",
        voiceScript:
          "Form go-karna mudra with your right palm. Sip clean water gently: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips saying Om Govindaya Namah.",
      },
      {
        id: "bhuvan-3",
        order: 3,
        title: "Deepa & Earth Gratitude Offering",
        sanskritTitle: "दीप एवं पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light the ghee lamp and incense; offer flowers while honoring Ganapathy, Guru, and Mother Earth.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning: "Offering gratitude for steady support and guidance.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Touch the floor briefly in quiet gratitude for the earth supporting your seat.",
        voiceScript:
          "Light your brass ghee lamp and incense stick. Offer fresh marigold or lotus flowers before Maa Bhuvaneshwari. Fold your palms warmly: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "bhuvan-4",
        order: 4,
        title: "Sankalpa of Open Trust",
        sanskritTitle: "संकल्पम्",
        durationMinutes: 2,
        summary:
          "Set your daily intention to act calmly, generously, and without cramped fear.",
        beginnerTip:
          "Name one worry you can gently hand back to the vastness of the Divine Mother.",
        voiceScript:
          "Hold your palms softly together. Pray silently: O Maa Bhuvaneshwari, expand my heart beyond small fears and irritation. Help me cherish my home, respect all beings, and walk through today with generous steadiness.",
      },
      {
        id: "bhuvan-5",
        order: 5,
        title: "Bhuvaneshwari Nama Japa (108)",
        sanskritTitle: "भुवनेश्वरी जप",
        durationMinutes: 12,
        summary:
          "Chant Om Bhuvaneshwaryai Namah steadily for 108 beads on your mala.",
        mantra: "Om Bhuvaneshwaryai Namah",
        mantraMeaning:
          "Salutations to Maa Bhuvaneshwari, nurturing Queen of the cosmic matrix.",
        mudraOrPosture: "Right hand guiding mala near chest level",
        beginnerTip:
          "Let the sound echo lightly inside the open silence of your chest.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your mala calmly at heart height. Chant steadily and warmly: Om Bhuvaneshwaryai Namah. With each bead, feel a widening sense of safety, patience, and spacious calm. Complete one hundred and eight repetitions.",
      },
      {
        id: "bhuvan-6",
        order: 6,
        title: "Harathi & Samarpana",
        sanskritTitle: "आरती एवं समर्पण",
        durationMinutes: 4,
        summary:
          "Wave the lamp three times clockwise and bow in grateful silence.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "May peace fill sky, earth, and heart.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Pause for thirty seconds feeling the whole room resting in calm light.",
        voiceScript:
          "Wave the lamp three times clockwise before Maa Bhuvaneshwari. Rest silently for one calm minute, then bow softly and whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-chhinnamasta",
    slug: "mahavidya-chhinnamasta",
    title: "5. Maa Chhinnamasta Contemplation",
    sanskritName: "छिन्नमस्ता महाविद्या",
    subtitle:
      "Radical self-transcendence — contemplating ego-dissolution and vital pranic renewal safely.",
    category: "Dasha Mahavidya",
    level: "Advanced Track",
    imagePath: CHHINNAMASTA_IMAGE,
    imageAlt:
      "Reverent golden-vermilion idol of Maa Chhinnamasta with brass solar sunburst halo standing on a carved lotus pedestal illuminated by brass oil diyas",
    defaultDays: 10,
    dayPresets: [10, 21],
    dailyMinutes: 20,
    bestTime: "Early morning sunrise",
    direction: "Facing East or North",
    deityFocus: "Maa Chhinnamasta (Fifth Mahavidya · Prachanda Chandika)",
    sourceReference: REF_LABEL,
    overview:
      "In the Exotic India Art and classical Shakta traditions, Chhinnamasta's startling iconography is never about physical harm—it is a profound yogic metaphor for cutting through the false head of ego so life-force (prana) circulates freely for the nourishment of all. Because classical Chhinnamasta tantra requires strict Guru initiation, this beginner-safe track offers calm philosophical contemplation, breath balance, and respectful nama smarana.",
    preparationItems: [
      "Clean red or natural cotton meditation mat (asan)",
      "Reverent image of Maa Chhinnamasta or radiant lotus flame symbol",
      "Brass ghee lamp (diya) and gentle dhoop incense",
      "Clean water vessel and spoon for Achamana",
      "Fresh red hibiscus or marigold flower",
      "108-bead rudraksha japa mala",
    ],
    essentialGuidelines: [
      "Do NOT attempt fierce tantric beeja mantras or intense breath-retention practices without direct initiation from a qualified living Guru.",
      "Focus entirely on humility, letting go of pride, and offering selfless care to family and community.",
      "Practice calmly in a quiet, bright morning hour rather than late at night.",
    ],
    phases: [
      {
        label: "Phase 1 · Observing the Ego",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Noticing pride & stubborn habits",
        guidance:
          "Watch quietly how often the mind clings to being right. Softly exhale that tension.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Selfless Vitality",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Steady balanced breath (prana)",
        guidance:
          "Feel each breath nourishing your whole body equally, with no tightness in throat or chest.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 3 · Humble Surrender",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Living beyond self-importance",
        guidance:
          "Serve someone quietly today without expecting credit or praise.",
        recommendedMalas: 2,
      },
    ],
    steps: [
      {
        id: "chhinna-1",
        order: 1,
        title: "Grounded Morning Seat",
        sanskritTitle: "आसन एवं प्राण संतुलन",
        durationMinutes: 2,
        summary:
          "Sit upright in bright calm morning light and balance three natural inhalations and exhalations.",
        mudraOrPosture: "Sukhasana with steady grounded legs",
        beginnerTip:
          "Keep your eyes softly open on the lamp flame if strong inner thoughts arise.",
        voiceScript:
          "Welcome to your gentle devotional contemplation of Maa Chhinnamasta, the fifth Mahavidya. Sit comfortably facing East or North in clean morning stillness. Take three even, balanced breaths—inhaling calmly and exhaling completely—honoring the sacred life-force flowing through you.",
      },
      {
        id: "chhinna-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Perform three-fold Achamana with clean water to cool and steady the mind.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning: "Clearing body and mind in respectful humility.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep the water room-temperature and sips minimal.",
        voiceScript:
          "Cup your right palm gently. Sip clean water slowly: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips gently saying Om Govindaya Namah.",
      },
      {
        id: "chhinna-3",
        order: 3,
        title: "Lamp Offering & Guru Protection",
        sanskritTitle: "दीप एवं गुरु वन्दना",
        durationMinutes: 3,
        summary:
          "Light the ghee lamp and pray humbly to Ganapathy and your Guru lineage for balanced wisdom.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning: "Seeking steady, grounded guidance and inner protection.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Never skip honoring Ganapathy and Guru when contemplating fierce Mahavidya forms.",
        voiceScript:
          "Light your brass ghee lamp and offer a fresh red flower at the altar. Fold your palms and chant slowly: Om Maha Ganapataye Namah, Om Gurubhyo Namah. Ask that your contemplation remain grounded, gentle, and rooted in humility.",
      },
      {
        id: "chhinna-4",
        order: 4,
        title: "Contemplating Ego-Transcendence",
        sanskritTitle: "अहंकार त्याग चिन्तन",
        durationMinutes: 3,
        summary:
          "Reflect quietly on the yogic symbolism of severing rigid pride so life flows generously.",
        beginnerTip:
          "Recall one small attachment or stubborn resentment you are ready to release softly today.",
        voiceScript:
          "Understand the sacred symbolism taught in the Shakta scriptures: Chhinnamasta represents radiant self-transcendence—the courage to cut away rigid ego, selfishness, and illusion so pure life-force nourishes everyone around you. Breathe calmly and silently let go of one small stubbornness inside your heart.",
      },
      {
        id: "chhinna-5",
        order: 5,
        title: "Safe Devotional Nama Japa (108)",
        sanskritTitle: "प्रचण्ड चण्डिका नाम स्मरण",
        durationMinutes: 7,
        summary:
          "Chant the gentle salutation Om Chhinnamastayai Namah calmly on your rudraksha mala.",
        mantra: "Om Chhinnamastayai Namah",
        mantraMeaning:
          "Humble salutations to the luminous Goddess who cuts away ego and illusion.",
        mudraOrPosture: "Right hand guiding mala calmly near chest level",
        beginnerTip:
          "Keep this pure nama salutation unhurried and respectful—no strain or force.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your rudraksha mala calmly near your chest. Repeat softly without strain: Om Chhinnamastayai Namah. With every bead, release small pride and invite clear, generous vitality. Complete one hundred and eight peaceful repetitions.",
      },
      {
        id: "chhinna-6",
        order: 6,
        title: "Harathi & Peace Closing",
        sanskritTitle: "आरती एवं शांति पाठ",
        durationMinutes: 3,
        summary:
          "Circle the lamp clockwise three times and close with a calm prayer for selfless service.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "Peace and clarity in body, breath, and world.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Drink a small glass of plain water afterward to ground yourself calmly.",
        voiceScript:
          "Wave the lamp three times clockwise in calm gratitude. Bow softly and pray: May my strength serve others without pride. Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-bhairavi",
    slug: "mahavidya-bhairavi",
    title: "6. Maa Tripura Bhairavi Sadhana",
    sanskritName: "त्रिपुरभैरवी महाविद्या",
    subtitle:
      "The fierce solar flame of tapas — igniting steady discipline, courage, and freedom from negative inertia.",
    category: "Dasha Mahavidya",
    level: "Dedicated",
    imagePath: TRIPURA_BHAIRAVI_IMAGE,
    imageAlt:
      "Sacred idol of Maa Tripura Bhairavi wearing crimson hibiscus garlands and rudraksha malas illuminated by intense warm amber oil lamps",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Sunrise or dusk (Sandhya)",
    direction: "Facing South or North",
    deityFocus: "Maa Tripura Bhairavi (Sixth Mahavidya)",
    sourceReference: REF_LABEL,
    overview:
      "Radiant as a thousand rising suns, Tripura Bhairavi is the sixth Mahavidya governing disciplined spiritual fire (tapas), luminous courage, and the burning away of lethargy and old negative patterns. She pairs fierce protective vigor with tender maternal loyalty toward disciplined seekers.",
    preparationItems: [
      "Clean red or wool meditation mat (asan)",
      "Revered image of Maa Tripura Bhairavi",
      "Brass oil lamp (diya) and fragrant sandalwood incense",
      "Copper water vessel and spoon for Achamana",
      "Fresh red hibiscus or red rose garland/flowers",
      "108-bead rudraksha japa mala",
    ],
    essentialGuidelines: [
      "Channel spiritual intensity into consistent daily habits—punctuality, truthful speech, and steady kindness.",
      "Do not practice uninitiated fierce beeja mantras; stick to pure nama japa unless guided by your Guru.",
      "Keep your posture tall and alert throughout chanting.",
    ],
    phases: [
      {
        label: "Phase 1 · Igniting Discipline",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Overcoming laziness & delay",
        guidance:
          "Sit at the exact same morning or dusk hour every day to awaken Bhairavi's steady inner fire.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Inner Courage",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Dissolving hesitation & doubt",
        guidance:
          "Visualize a warm crimson sunrise clearing stale heaviness from mind and speech.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Radiant Tapas",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Fearless calm action",
        guidance:
          "Meet difficult responsibilities warmly and decisively without anger or avoidance.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "tbhairavi-1",
        order: 1,
        title: "Alert Seat & Sunrise Breath",
        sanskritTitle: "आसन एवं ध्यान",
        durationMinutes: 2,
        summary:
          "Sit tall before Maa Tripura Bhairavi and awaken steady warmth through three crisp, calm breaths.",
        mudraOrPosture: "Padmasana, Vajrasana, or upright Sukhasana",
        beginnerTip:
          "Straighten the crown of the head upward to naturally dissolve drowsiness.",
        voiceScript:
          "Welcome to Maa Tripura Bhairavi Sadhana, the sixth Mahavidya resembling a thousand rising suns. Sit cleanly and upright before her radiant crimson form. Take three steady, energizing breaths, awakening bright focus and quiet courage.",
      },
      {
        id: "tbhairavi-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Purify body, speech, and mind with three small spoonfuls of clean water.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning: "Aligning body and mind before sacred discipline.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep each sip focused and quiet.",
        voiceScript:
          "Hold your right palm in go-karna mudra. Sip gently: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips with Om Govindaya Namah.",
      },
      {
        id: "tbhairavi-3",
        order: 3,
        title: "Lamp, Rudraksha & Red Flower Offering",
        sanskritTitle: "दीप एवं पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light the brass lamp, offer red hibiscus flowers, and invoke Ganapathy and your Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning: "Honoring protection and guidance on the path of tapas.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Keep your rudraksha mala resting cleanly on a red cloth until japa begins.",
        voiceScript:
          "Light your brass oil lamp and incense stick with devotion. Place a fresh red flower at the feet of Maa Tripura Bhairavi. Join your palms warmly: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "tbhairavi-4",
        order: 4,
        title: "Sankalpa of Steady Tapas",
        sanskritTitle: "संकल्पम्",
        durationMinutes: 2,
        summary:
          "Dedicate today's sitting to burning away one unhelpful habit and choosing courageous clarity.",
        beginnerTip:
          "Pick one concrete positive habit to honor cleanly after leaving the mat.",
        voiceScript:
          "Fold your palms at your heart center. Resolve quietly: O Maa Tripura Bhairavi, kindle clear spiritual fire within me. Burn away laziness, fear, and stale patterns, and grant steady discipline rooted in love.",
      },
      {
        id: "tbhairavi-5",
        order: 5,
        title: "Tripura Bhairavi Nama Japa (108)",
        sanskritTitle: "भैरवी नाम जप",
        durationMinutes: 12,
        summary:
          "Chant Om Tripura Bhairavyai Namah steadily for 108 beads on a rudraksha mala.",
        mantra: "Om Tripura Bhairavyai Namah",
        mantraMeaning:
          "Salutations to Maa Tripura Bhairavi, radiant power of tapas and inner courage.",
        mudraOrPosture: "Right hand guiding rudraksha beads firmly yet gently",
        beginnerTip:
          "Keep your rhythm crisp, steady, and grounded inside the chest center.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your rudraksha mala steadily near your heart. Begin chanting clearly: Om Tripura Bhairavyai Namah. Feel warm solar courage dissolving hesitation and restlessness bead by bead. Complete one hundred and eight focused repetitions.",
      },
      {
        id: "tbhairavi-6",
        order: 6,
        title: "Harathi & Samarpana",
        sanskritTitle: "आरती एवं समर्पण",
        durationMinutes: 4,
        summary:
          "Circle the lamp three times clockwise and surrender all effort back to Maa.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "May fierce strength always rest in peace.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Notice calm heat balanced by cool silence before stepping into your day.",
        voiceScript:
          "Circle the glowing lamp three times clockwise before Maa Tripura Bhairavi. Rest quietly for a minute, letting strength soften into serenity. Whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-dhumavati",
    slug: "mahavidya-dhumavati",
    title: "7. Maa Dhumavati Contemplation",
    sanskritName: "धूमावती महाविद्या",
    subtitle:
      "Wisdom in silence and detachment — discovering unshakable peace beyond worldly craving.",
    category: "Dasha Mahavidya",
    level: "Advanced Track",
    imagePath: DHUMAVATI_IMAGE,
    imageAlt:
      "Sacred dignified elder idol of Maa Dhumavati draped in simple ash-white cotton-silk with white jasmine garland and soft flickering oil lamps",
    defaultDays: 10,
    dayPresets: [10, 21],
    dailyMinutes: 20,
    bestTime: "Quiet dusk (Sandhya) or Saturdays",
    direction: "Facing North or West",
    deityFocus: "Maa Dhumavati (Seventh Mahavidya)",
    sourceReference: REF_LABEL,
    overview:
      "Unique among the Ten Mahavidyas, Maa Dhumavati appears as an austere, dignified elder widow draped in smoke-grey light. Far from misfortune, the Exotic India Art guide highlights her profound lesson: when illusion, superficial desire, and noise dissolve into ash and silence, a seeker discovers fearless detachment, deep compassion in hardship, and quiet spiritual freedom.",
    preparationItems: [
      "Clean simple white, grey, or natural cotton meditation mat",
      "Revered image of Maa Dhumavati",
      "Single brass oil lamp (diya) and gentle dhoop incense",
      "Clean copper water vessel and spoon for Achamana",
      "Simple white jasmine or tulsi garland/flowers",
      "108-bead rudraksha japa mala",
    ],
    essentialGuidelines: [
      "Keep worship minimalist, dignified, and deeply respectful—never approach Dhumavati with fear or superstition.",
      "Do not attempt tantric rites or uninitiated beeja mantras without direct Guru guidance.",
      "Honor elders, the lonely, and anyone experiencing hardship as living seva to Maa Dhumavati.",
    ],
    phases: [
      {
        label: "Phase 1 · Welcoming Quiet",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Letting go of noisy distractions",
        guidance:
          "Sit comfortably without rushing to fill silence. Appreciate simple unadorned stillness.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Wise Detachment",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Distinguishing essential from fleeting",
        guidance:
          "Contemplate how a winnowing fan separates grain from chaff—release what no longer nourishes peace.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 3 · Fearless Acceptance",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Serenity amid life's seasons",
        guidance:
          "Honor loss, change, and aging with steady grace and quiet compassion.",
        recommendedMalas: 2,
      },
    ],
    steps: [
      {
        id: "dhumavati-1",
        order: 1,
        title: "Simple Seat & Quiet Listening",
        sanskritTitle: "आसन एवं मौन",
        durationMinutes: 2,
        summary:
          "Sit calmly in quiet unadorned simplicity and listen softly to the stillness around you.",
        mudraOrPosture: "Sukhasana with relaxed open hands",
        beginnerTip:
          "Silence every notification and let the room remain gently dim and calm.",
        voiceScript:
          "Welcome to your quiet contemplation of Maa Dhumavati, the seventh Mahavidya. Sit simply and peacefully before her dignified form, breathing out worldly noise and hurry. Remember that profound wisdom hides not only in celebration, but inside quiet solitude and letting go.",
      },
      {
        id: "dhumavati-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Sip three small spoonfuls of water mindfully, cleansing restlessness from speech and thought.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning: "Clearing inner noise into quiet humility.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Move slowly and deliberately without haste.",
        voiceScript:
          "Cup your right palm gently. Sip clean water slowly: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips gently with Om Govindaya Namah.",
      },
      {
        id: "dhumavati-3",
        order: 3,
        title: "Single Lamp & White Flower Offering",
        sanskritTitle: "दीप एवं श्वेत पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light a single calm lamp and offer a simple white flower while bowing to Ganapathy and Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning: "Seeking quiet protection and clear discernment.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Notice the serene beauty of one honest flame rising through gentle incense smoke.",
        voiceScript:
          "Light one clean brass lamp and gentle dhoop incense. Offer a simple white flower softly before the altar. Fold your palms and whisper: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "dhumavati-4",
        order: 4,
        title: "Reflection on Chaff & Essence",
        sanskritTitle: "वैराग्य चिन्तन",
        durationMinutes: 3,
        summary:
          "Reflect silently on Maa's winnowing fan—releasing superficial cravings to cherish real peace.",
        beginnerTip:
          "Ask gently: 'What small complaint or illusion can I set down right now?'",
        voiceScript:
          "In sacred iconography, Maa Dhumavati carries a winnowing fan, separating lasting wisdom from fleeting illusion. Take three calm breaths and gently release one needless expectation, comparison, or old grievance. Rest inside the quiet honesty of this present moment.",
      },
      {
        id: "dhumavati-5",
        order: 5,
        title: "Dhumavati Nama Japa (108)",
        sanskritTitle: "धूमावती नाम जप",
        durationMinutes: 7,
        summary:
          "Chant Om Dhumavatyai Namah softly and respectfully for one 108-bead mala.",
        mantra: "Om Dhumavatyai Namah",
        mantraMeaning:
          "Humble salutations to Maa Dhumavati, teacher of quiet detachment and inner strength.",
        mudraOrPosture: "Right hand guiding rudraksha beads calmly",
        beginnerTip:
          "Whisper softly so your voice blends gently with the silence of the room.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your rudraksha mala calmly near your chest. Whisper steadily: Om Dhumavatyai Namah. Allow every thought to rise and dissolve peacefully like incense smoke into open sky. Complete one hundred and eight quiet repetitions.",
      },
      {
        id: "dhumavati-6",
        order: 6,
        title: "Closing Silence & Gratitude",
        sanskritTitle: "मौन एवं शांति पाठ",
        durationMinutes: 3,
        summary:
          "Wave the lamp softly, sit in brief silence, and pray for comfort for all lonely or grieving hearts.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "May deep peace comfort every soul.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Offer one kind word or call to an elder family member after practice.",
        voiceScript:
          "Circle the lamp three times slowly in serene respect. Pray silently for everyone enduring grief or solitude. Whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-bagalamukhi",
    slug: "mahavidya-bagalamukhi",
    title: "8. Maa Bagalamukhi Sadhana",
    sanskritName: "बगलामुखी महाविद्या",
    subtitle:
      "Golden stillness (Stambhana) — halting anxious chatter, falsehood, and inner obstacles.",
    category: "Dasha Mahavidya",
    level: "Dedicated",
    imagePath: BAGALAMUKHI_IMAGE,
    imageAlt:
      "Sacred golden-radiant idol of Maa Bagalamukhi dressed in glowing turmeric-yellow silk with marigold garlands and golden ghee oil lamps",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Early morning or Thursdays",
    direction: "Facing East or North",
    deityFocus: "Maa Bagalamukhi (Eighth Mahavidya · Pitambara Devi)",
    sourceReference: REF_LABEL,
    overview:
      "Radiant in turmeric-yellow silk (Pitambara), Maa Bagalamukhi is the eighth Mahavidya embodying Stambhana—the golden power of absolute stillness. Symbolically shown halting the tongue of ignorance, her beginner devotional path teaches seekers to still harsh speech, anxious overthinking, and self-defeating doubt so truth and calm victory naturally arise.",
    preparationItems: [
      "Clean yellow cotton or wool meditation mat (asan)",
      "Revered image of Maa Bagalamukhi (Pitambara Devi)",
      "Brass ghee lamp (diya) and saffron/sandalwood incense",
      "Clean copper achamana vessel and spoon",
      "Fresh yellow marigold or chameli flowers",
      "108-bead haldi (turmeric) or wooden/rudraksha mala",
    ],
    essentialGuidelines: [
      "Never direct prayer toward harming others; pray strictly for truth, self-mastery, and stillness of inner negativity.",
      "Observe restraint in speech (mauna) and truthfulness during your sadhana days.",
      "As a beginner, rely on pure nama japa rather than uninitiated tantric beeja mantras.",
    ],
    phases: [
      {
        label: "Phase 1 · Stilling Speech",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Mindful gentle words",
        guidance:
          "Pause for one calm breath before replying in tense conversations—this is Bagalamukhi's living grace.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Halting Doubt",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Golden steadiness of thought",
        guidance:
          "When repetitive anxious thoughts spin, gently invoke golden silence at the center of the chest.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Clarity & Truth",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Unshakable poise",
        guidance:
          "Rest firmly in honest, clear judgment untouched by rumor or agitation.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "bagala-1",
        order: 1,
        title: "Yellow Seat & Golden Stillness",
        sanskritTitle: "आसन एवं पीताम्बरा ध्यान",
        durationMinutes: 2,
        summary:
          "Sit firmly upright before Maa Bagalamukhi and visualize warm golden stillness calming scattered thoughts.",
        mudraOrPosture: "Sukhasana or Siddhasana with spine steady",
        beginnerTip:
          "Wearing clean yellow or cream clothing reinforces calm focus during this track.",
        voiceScript:
          "Welcome to Maa Bagalamukhi Sadhana, the eighth Mahavidya, Pitambara Devi. Sit steadily facing East or North on your clean mat. Take three slow breaths and imagine serene golden light stilling every restless ripple inside your mind.",
      },
      {
        id: "bagala-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Sip three small spoonfuls of water calmly, purifying body and speech.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning: "Purifying speech and mind into calm truth.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep the gesture unhurried and crisp.",
        voiceScript:
          "Cup your right palm in go-karna mudra. Sip clean water gently: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips with Om Govindaya Namah.",
      },
      {
        id: "bagala-3",
        order: 3,
        title: "Ghee Lamp & Marigold Offering",
        sanskritTitle: "दीप एवं पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light the brass ghee lamp, offer yellow marigolds, and bow to Ganapathy and Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning: "Clearing inner friction and honoring guiding wisdom.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Watch how a calm steady flame stops flickering when drafts cease—seek that same stillness.",
        voiceScript:
          "Light your brass ghee lamp and sandalwood incense. Offer bright yellow marigold flowers before Maa Bagalamukhi. Join your palms warmly: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "bagala-4",
        order: 4,
        title: "Sankalpa for Truth & Restraint",
        sanskritTitle: "संकल्पम्",
        durationMinutes: 2,
        summary:
          "Resolve to halt harsh gossip, anxious spirals, and confusion—asking only for truth and poise.",
        beginnerTip:
          "Keep your prayer completely noble: never wish harm, only clarity and calm protection.",
        voiceScript:
          "Fold your palms softly. Resolve silently: O Maa Bagalamukhi, still the restlessness within my own mind and speech. Protect truth, dissolve needless conflict, and guide my actions with calm, dignified wisdom.",
      },
      {
        id: "bagala-5",
        order: 5,
        title: "Bagalamukhi Nama Japa (108)",
        sanskritTitle: "बगलामुखी नाम जप",
        durationMinutes: 12,
        summary:
          "Chant Om Bagalamukhyai Namah smoothly through one full 108-bead mala.",
        mantra: "Om Bagalamukhyai Namah",
        mantraMeaning:
          "Salutations to Maa Bagalamukhi, golden stillness that halts negativity and illusion.",
        mudraOrPosture: "Right hand guiding mala steadily at chest level",
        beginnerTip:
          "Pause for one quiet beat after each repetition to savor golden stillness.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your mala steadily near your heart. Chant calmly and clearly: Om Bagalamukhyai Namah. Pause briefly between repetitions, resting inside poised golden silence. Complete one hundred and eight focused beads.",
      },
      {
        id: "bagala-6",
        order: 6,
        title: "Harathi & Stillness Closing",
        sanskritTitle: "आरती एवं शांति पाठ",
        durationMinutes: 4,
        summary:
          "Circle the lamp clockwise three times, sit quietly for a minute, and offer peace.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "May calm truth and stillness prevail.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Maintain five quiet minutes of mindful silence after finishing your ritual.",
        voiceScript:
          "Wave the ghee lamp three times clockwise before Maa Bagalamukhi. Rest motionless in quiet stillness for one minute, then bow softly and whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-matangi",
    slug: "mahavidya-matangi",
    title: "9. Maa Matangi Sadhana",
    sanskritName: "मातंगी महाविद्या",
    subtitle:
      "Tantric Saraswati — awakening expressive speech, music, creative insight, and fearless learning.",
    category: "Dasha Mahavidya",
    level: "Beginner",
    imagePath: MATANGI_IMAGE,
    imageAlt:
      "Sacred emerald-green idol of Maa Matangi holding a classical wooden veena with crimson hibiscus and jasmine garlands lit by brass oil lamps",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Early morning or Wednesdays & Fridays",
    direction: "Facing East or North",
    deityFocus: "Maa Matangi (Ninth Mahavidya · Tantric Saraswati)",
    sourceReference: REF_LABEL,
    overview:
      "Emerald-green and holding the classical veena, Maa Matangi is the ninth Mahavidya—revered as the Tantric Saraswati of inner thought, expressive speech (Vak), sacred music, arts, and unconventional wisdom. Her path honors creativity freed from rigid perfectionism and welcomes every sincere student, artist, and communicator.",
    preparationItems: [
      "Clean green, crimson, or natural cotton meditation mat",
      "Revered image of Maa Matangi holding the veena",
      "Brass ghee lamp (diya) and floral incense",
      "Copper water vessel and spoon for Achamana",
      "Fresh red hibiscus, rose, or jasmine flowers",
      "108-bead rudraksha or crystal (sphatika) mala",
    ],
    essentialGuidelines: [
      "Offer your creative work, writing, study, or music humbly as daily worship to Maa Matangi.",
      "Speak kindly and honestly; sacred speech grows through attentive listening.",
      "Practice simple nama japa cleanly before attempting advanced traditional hymns.",
    ],
    phases: [
      {
        label: "Phase 1 · Listening Deeply",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Receptivity & curiosity",
        guidance:
          "Listen closely to the subtle hum of your voice and breath, letting stiffness fade away.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Clear Expression",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Truthful creative flow",
        guidance:
          "Journal, study, or practice your art for ten minutes after sitting without harsh self-criticism.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Inspired Wisdom",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Harmony in speech & craft",
        guidance:
          "See beauty, music, and authentic intelligence blooming naturally through everyday life.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "matangi-1",
        order: 1,
        title: "Seat & Emerald Listening",
        sanskritTitle: "आसन एवं ध्यान",
        durationMinutes: 2,
        summary:
          "Sit upright before Maa Matangi and listen softly to the gentle rhythm of your breath.",
        mudraOrPosture: "Sukhasana with relaxed throat and jaw",
        beginnerTip:
          "Soften the tongue and jaw to invite easy, melodic resonance during chanting.",
        voiceScript:
          "Welcome to Maa Matangi Sadhana, the ninth Mahavidya and Goddess of music, speech, and sacred arts. Sit comfortably facing East or North before her emerald form holding the veena. Take three gentle breaths and let fresh curiosity open your heart.",
      },
      {
        id: "matangi-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Sip three small spoonfuls of clean water gently, honoring clear truthful speech.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning: "Clearing speech and intellect in calm devotion.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep the water sip soft to soothe the throat.",
        voiceScript:
          "Form go-karna mudra with your right palm. Sip gently: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips with Om Govindaya Namah.",
      },
      {
        id: "matangi-3",
        order: 3,
        title: "Deepa, Incense & Red Flower Offering",
        sanskritTitle: "दीप एवं पुष्प अर्पण",
        durationMinutes: 3,
        summary:
          "Light the lamp, offer crimson hibiscus or jasmine, and bow to Ganapathy and your Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning: "Honoring every teacher who awakened knowledge in you.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Remember briefly a teacher, parent, or mentor whose words once lifted you.",
        voiceScript:
          "Light your brass lamp and fragrant incense stick. Offer red hibiscus or fresh jasmine flowers at Maa Matangi's feet. Join your palms warmly: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "matangi-4",
        order: 4,
        title: "Sankalpa for Inspired Speech",
        sanskritTitle: "संकल्पम्",
        durationMinutes: 2,
        summary:
          "Dedicate your learning, art, and daily conversations to truth, harmony, and encouragement.",
        beginnerTip:
          "Ask simply for clear understanding and one kind word that uplifts someone today.",
        voiceScript:
          "Hold your palms together softly. Silently pray: O Maa Matangi, tune my mind like a sacred veena. Let my study be sincere, my creativity fearless, and my speech truthful, clear, and kind.",
      },
      {
        id: "matangi-5",
        order: 5,
        title: "Matangi Nama Japa (108)",
        sanskritTitle: "मातंगी नाम जप",
        durationMinutes: 12,
        summary:
          "Chant Om Matangyai Namah smoothly for one 108-bead mala.",
        mantra: "Om Matangyai Namah",
        mantraMeaning:
          "Salutations to Maa Matangi, source of sacred music, insight, and eloquent wisdom.",
        mudraOrPosture: "Right hand guiding mala gently near heart level",
        beginnerTip:
          "Enjoy the musical warmth of each syllable; avoid stiff or hurried chanting.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your mala softly near your heart. Begin your serene japa: Om Matangyai Namah. Let each sound vibrate gently like a clear veena string, clearing dullness and awakening insight. Complete one hundred and eight unhurried repetitions.",
      },
      {
        id: "matangi-6",
        order: 6,
        title: "Harathi & Creative Gratitude",
        sanskritTitle: "आरती एवं समर्पण",
        durationMinutes: 4,
        summary:
          "Circle the lamp clockwise three times and bow gently in grateful awareness.",
        mantra: "Om Shanti Shanti Shantih",
        mantraMeaning: "May harmony dwell in voice, mind, and art.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Write down one creative idea or insight in your reflection journal right after closing.",
        voiceScript:
          "Circle the glowing lamp three times clockwise before Maa Matangi. Sit peacefully for one calm minute, then bow softly and whisper: Om Shanti, Shanti, Shantih.",
      },
    ],
  },
  {
    id: "mahavidya-kamala",
    slug: "mahavidya-kamala",
    title: "10. Maa Kamala Sadhana",
    sanskritName: "कमलात्मिका महाविद्या",
    subtitle:
      "Tantric Lakshmi — blossoming abundance, grateful contentment, and purity on the sacred lotus.",
    category: "Dasha Mahavidya",
    level: "Beginner",
    imagePath: KAMALA_IMAGE,
    imageAlt:
      "Sacred golden idol of Maa Kamala seated on a pink lotus throne flanked by two carved stone elephants raising golden pots lit by brass oil diyas",
    defaultDays: 21,
    dayPresets: [10, 21, 41],
    dailyMinutes: 25,
    bestTime: "Early morning (sunrise) or Fridays",
    direction: "Facing East or North",
    deityFocus: "Maa Kamala / Kamalatmika (Tenth Mahavidya)",
    sourceReference: REF_LABEL,
    overview:
      "The tenth and crowning Mahavidya, Maa Kamala (Kamalatmika), is revered as the Tantric form of Goddess Lakshmi. Seated in luminous gold upon a blooming lotus bathed by celestial elephants, she completes the Mahavidya journey—revealing that true wealth is inner purity, generous gratitude, peaceful family harmony, and blossoming spiritual consciousness.",
    preparationItems: [
      "Clean pink, red, or cream cotton meditation mat (asan)",
      "Revered image of Maa Kamala / Gajalakshmi on lotus",
      "Brass ghee lamp (diya) and rose or sandalwood incense",
      "Copper water vessel and spoon for Achamana",
      "Fresh pink lotus, rose, or white jasmine flowers",
      "Simple sweet offering (mishri, fruit, or kheer) and 108-bead mala",
    ],
    essentialGuidelines: [
      "Keep your altar and home clean, bright, and welcoming; gratitude invites abundance naturally.",
      "Honor both material responsibility and generous sharing with those in need.",
      "Use clean devotional nama japa as a beginner without strain or hurried greed.",
    ],
    phases: [
      {
        label: "Phase 1 · Gratitude First",
        startRatio: 0,
        endRatio: 0.34,
        focus: "Recognizing existing blessings",
        guidance:
          "Name three simple blessings already present in your home before beginning each sitting.",
        recommendedMalas: 1,
      },
      {
        label: "Phase 2 · Pure Prosperity",
        startRatio: 0.34,
        endRatio: 0.68,
        focus: "Blooming like an unstained lotus",
        guidance:
          "Act ethically and generously in work and finances, remaining unstained by anxiety or envy.",
        recommendedMalas: 2,
      },
      {
        label: "Phase 3 · Fullness of Being",
        startRatio: 0.68,
        endRatio: 1,
        focus: "Sharing abundance peacefully",
        guidance:
          "Complete the Dasha Mahavidya cycle feeling rich in peace, patience, and goodwill toward all.",
        recommendedMalas: 3,
      },
    ],
    steps: [
      {
        id: "kamala-1",
        order: 1,
        title: "Seat & Golden Lotus Centering",
        sanskritTitle: "आसन एवं पद्म ध्यान",
        durationMinutes: 2,
        summary:
          "Sit serenely before Maa Kamala and visualize a clean pink lotus opening warmly in your heart.",
        mudraOrPosture: "Sukhasana or Padmasana with calm smile",
        beginnerTip:
          "Recall three things you are genuinely grateful for before beginning your first breath.",
        voiceScript:
          "Welcome to Maa Kamala Sadhana, the tenth and crowning Mahavidya. Sit gracefully facing East or North before the luminous golden form of Kamalatmika seated upon the lotus. Take three warm, grateful breaths and picture a pure pink lotus unfolding inside your heart.",
      },
      {
        id: "kamala-2",
        order: 2,
        title: "Achamana (Purification)",
        sanskritTitle: "आचमनम्",
        durationMinutes: 2,
        summary:
          "Sip three small spoonfuls of clean water gently to welcome serene purity.",
        mantra:
          "Om Keshavaya Swaha · Om Narayanaya Swaha · Om Madhavaya Swaha · Om Govindaya Namah",
        mantraMeaning: "Purifying body, home, and intention.",
        mudraOrPosture: "Go-Karna Mudra",
        beginnerTip: "Keep the water gesture graceful and unhurried.",
        voiceScript:
          "Cup your right palm gently in go-karna mudra. Sip clean water calmly: Om Keshavaya Swaha. Second spoonful: Om Narayanaya Swaha. Third spoonful: Om Madhavaya Swaha. Rinse your right fingertips with Om Govindaya Namah.",
      },
      {
        id: "kamala-3",
        order: 3,
        title: "Ghee Lamp & Lotus Offering",
        sanskritTitle: "दीप एवं कमल अर्पण",
        durationMinutes: 3,
        summary:
          "Light the ghee lamp and rose incense, offering a lotus or fresh flowers while bowing to Ganapathy and Guru.",
        mantra: "Om Maha Ganapataye Namah · Om Gurubhyo Namah",
        mantraMeaning:
          "Inviting auspicious grace and steady blessings across home and work.",
        mudraOrPosture: "Anjali Mudra at heart center",
        beginnerTip:
          "Remember that purity of intention matters far more than costly offerings.",
        voiceScript:
          "Light your brass ghee lamp and gentle incense stick. Offer fresh lotus, rose, or marigold flowers softly at Maa Kamala's feet. Join your palms in warm reverence: Om Maha Ganapataye Namah, Om Gurubhyo Namah.",
      },
      {
        id: "kamala-4",
        order: 4,
        title: "Sankalpa of Grateful Abundance",
        sanskritTitle: "संकल्पम्",
        durationMinutes: 2,
        summary:
          "Set your intention for honest livelihood, peaceful contentment, and generous sharing.",
        beginnerTip:
          "Include a quiet wish for the well-being and sufficiency of every family around you.",
        voiceScript:
          "Fold your palms softly at your heart center. Pray gently: O Maa Kamala, bless our home with purity, steady livelihood, grateful contentment, and the wisdom to share generously with others. Let inner peace bloom like a lotus untouched by worry.",
      },
      {
        id: "kamala-5",
        order: 5,
        title: "Kamalatmika Nama Japa (108)",
        sanskritTitle: "कमला नाम जप",
        durationMinutes: 12,
        summary:
          "Chant Om Kamalatmikayai Namah calmly through one full 108-bead mala.",
        mantra: "Om Kamalatmikayai Namah",
        mantraMeaning:
          "Salutations to Maa Kamala, blossoming grace of purity, prosperity, and peace.",
        mudraOrPosture: "Right hand guiding beads gently near chest level",
        beginnerTip:
          "Chant with warm gratitude rather than urgency—sufficiency flows from a calm heart.",
        isJapaStep: true,
        defaultMalas: 1,
        voiceScript:
          "Hold your mala softly near your heart. Begin your serene japa: Om Kamalatmikayai Namah. With every bead, breathe in grateful abundance and breathe out worry. Complete one hundred and eight luminous repetitions.",
      },
      {
        id: "kamala-6",
        order: 6,
        title: "Naivedyam, Harathi & Fullness Closing",
        sanskritTitle: "नैवेद्य, आरती एवं समर्पण",
        durationMinutes: 4,
        summary:
          "Offer simple fruit or sweet, circle the lamp three times clockwise, and bow in gratitude.",
        mantra: "Sarve Bhavantu Sukhinah · Om Shanti Shanti Shantih",
        mantraMeaning: "May all beings flourish in happiness and peace.",
        mudraOrPosture: "Anjali Mudra bowing softly",
        beginnerTip:
          "Share the blessed fruit or sweet warmly with family or neighbors as prasadam.",
        voiceScript:
          "Offer your simple fruit or sweet before the altar and gently circle the ghee lamp three times clockwise. Fold your palms and whisper: Sarve Bhavantu Sukhinah. Om Shanti, Shanti, Shantih. Carry this blossoming grace gently into your day.",
      },
    ],
  },
];
