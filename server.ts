import "dotenv/config";
import express, { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

// Shared text client for Gemini translation (gemini-3.5-flash-lite for speed & generous rate limits)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Gemini 3.8 TTS voice guidance
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ALLOWED_VOICES = new Set(["Kore", "Charon", "Zephyr", "Fenrir", "Puck"]);

const SUPPORTED_LANGUAGES: Record<
  string,
  { name: string; nativeName: string; bcp47: string; scriptNote: string }
> = {
  en: {
    name: "English",
    nativeName: "English",
    bcp47: "en-IN",
    scriptNote: "English (Latin script)",
  },
  te: {
    name: "Telugu",
    nativeName: "తెలుగు",
    bcp47: "te-IN",
    scriptNote: "pure Telugu script (తెలుగు లిపి) only; natural reverent grammar",
  },
  hi: {
    name: "Hindi",
    nativeName: "हिन्दी",
    bcp47: "hi-IN",
    scriptNote: "pure Devanagari script (हिन्दी देवनागरी) only; natural respectful Hindi",
  },
  ta: {
    name: "Tamil",
    nativeName: "தமிழ்",
    bcp47: "ta-IN",
    scriptNote: "pure Tamil script (தமிழ் எழுத்து) only; natural devotional Tamil",
  },
  ml: {
    name: "Malayalam",
    nativeName: "മലയാളം",
    bcp47: "ml-IN",
    scriptNote: "pure Malayalam script (മലയാളം ലിപി) only; natural respectful Malayalam",
  },
  kn: {
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    bcp47: "kn-IN",
    scriptNote: "pure Kannada script (ಕನ್ನಡ ಲಿಪಿ) only; natural respectful Kannada",
  },
  mr: {
    name: "Marathi",
    nativeName: "मराठी",
    bcp47: "mr-IN",
    scriptNote: "pure Marathi Devanagari script (मराठी देवनागरी) only; natural respectful Marathi",
  },
  gu: {
    name: "Gujarati",
    nativeName: "ગુજરાતી",
    bcp47: "gu-IN",
    scriptNote: "pure Gujarati script (ગુજરાતી લિપિ) only; natural respectful Gujarati",
  },
  bn: {
    name: "Bengali",
    nativeName: "বাংলা",
    bcp47: "bn-IN",
    scriptNote: "pure Bengali script (বাংলা লিপি) only; natural devotional Bengali",
  },
};

// Persistent in-memory + disk translation cache so repeat visits never re-spend quota
const CACHE_FILE = path.resolve(__dirname, ".translation_cache.json");
const translationCache = new Map<string, string>();

function loadDiskCache() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")) as Record<string, string>;
      Object.entries(parsed).forEach(([k, v]) => {
        if (typeof v === "string") translationCache.set(k, v);
      });
    }
  } catch {
    // Ignore unreadable cache file
  }
}

let persistTimer: NodeJS.Timeout | null = null;
function schedulePersistCache() {
  if (persistTimer) return;
  persistTimer = setTimeout(() => {
    persistTimer = null;
    try {
      const obj: Record<string, string> = {};
      translationCache.forEach((v, k) => {
        obj[k] = v;
      });
      fs.writeFileSync(CACHE_FILE, JSON.stringify(obj), "utf8");
    } catch {
      // Ignore read-only filesystem errors
    }
  }, 800);
}

loadDiskCache();

// Lightweight promise queue to serialize translation calls & prevent 429 bursts
let translateChain: Promise<unknown> = Promise.resolve();
let lastTranslateTime = 0;
const MIN_TRANSLATE_GAP_MS = 1200;

function enqueueTranslation<T>(fn: () => Promise<T>): Promise<T> {
  const run = async () => {
    const elapsed = Date.now() - lastTranslateTime;
    if (elapsed < MIN_TRANSLATE_GAP_MS) {
      await new Promise((resolve) => setTimeout(resolve, MIN_TRANSLATE_GAP_MS - elapsed));
    }
    try {
      return await fn();
    } finally {
      lastTranslateTime = Date.now();
    }
  };
  const next = translateChain.then(run, run);
  translateChain = next.catch(() => {});
  return next;
}

function isRateLimitError(err: unknown): { limited: boolean; retrySeconds: number } {
  const msg = err instanceof Error ? err.message : String(err);
  const limited = /\b429\b|rate limit|RESOURCE_EXHAUSTED|quota/i.test(msg);
  const match = msg.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
  const retrySeconds = match ? Math.min(60, Math.ceil(Number(match[1]))) : 20;
  return { limited, retrySeconds };
}

async function callGeminiTranslate(
  langMeta: { name: string; nativeName: string; scriptNote: string },
  payloadItems: Array<{ i: number; text: string }>
): Promise<Array<{ i: number; t: string }>> {
  const systemInstruction = `You are a master spiritual translator for a Hindu sadhana guidance website called "Adya Sadhana" covering Kali Mata, Bhairava, all Ten Dasha Mahavidyas (Kali, Tara, Tripura Sundari/Shodashi, Bhuvaneshwari, Chhinnamasta, Tripura Bhairavi, Dhumavati, Bagalamukhi, Matangi, Kamala), Lord Shiva, Lord Vishnu, and Lord Hanuman sadhanas.
Translate every entry's "text" faithfully into ${langMeta.name} (${langMeta.nativeName}) using ${langMeta.scriptNote}.
CRITICAL RULES:
1. Never mix English words into the translation unless it is a URL like kaliputra.com/sadhana or exoticindiaart.com or a numeric token like "01", "108", "0.75x".
2. Transliterate Sanskrit mantras (e.g. Om Keshavaya Swaha, Om Bhairavaya Namah, Om Kalikayai Namah, Om Tarayai Namah, Om Lalitambikayai Namah, Om Bhuvaneshwaryai Namah, Om Chhinnamastayai Namah, Om Tripura Bhairavyai Namah, Om Dhumavatyai Namah, Om Bagalamukhyai Namah, Om Matangyai Namah, Om Kamalatmikayai Namah, Om Namah Shivaya, Om Namo Bhagavate Vasudevaya, Om Ham Hanumate Namah) and deity names cleanly into ${langMeta.scriptNote} with authentic pronunciation.
3. Preserve all curly-brace placeholders like {day}, {total}, {count}, {percent}, {malas}, {min}, {done}, {days}, {mantras}, {current}, {order} verbatim without translating the variable name inside braces.
4. Keep grammar natural, respectful, warm, and accessible for beginners—never stiff or literal.
5. Return ONLY a JSON object with an "items" array matching every input index "i" and its translated string "t".`;

  const responseFormat = {
    type: "text" as const,
    mime_type: "application/json",
    schema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              i: { type: "integer" },
              t: { type: "string" },
            },
            required: ["i", "t"],
          },
        },
      },
      required: ["items"],
    },
  };

  // Try fast flash-lite first (high RPM & no thinking overhead), fall back to helium once if needed
  const modelsToTry = ["gemini-3.5-flash-lite", "gemini-helium"];
  let lastError: unknown;

  for (const model of modelsToTry) {
    try {
      const interaction = await ai.interactions.create({
        model,
        system_instruction: systemInstruction,
        input: JSON.stringify(payloadItems),
        response_format: responseFormat,
        generation_config: {
          thinking_level: "minimal",
        },
        store: false,
      });

      const rawJson = interaction.output_text?.trim() || '{"items":[]}';
      const parsed = JSON.parse(rawJson) as { items?: Array<{ i: number; t: string }> };
      return Array.isArray(parsed.items) ? parsed.items : [];
    } catch (err) {
      lastError = err;
      const { limited } = isRateLimitError(err);
      if (limited && model !== modelsToTry[modelsToTry.length - 1]) {
        // Brief pause before trying backup model
        await new Promise((r) => setTimeout(r, 800));
        continue;
      }
      if (!limited) {
        throw err;
      }
    }
  }

  throw lastError;
}

interface TtsRequestBody {
  text?: unknown;
  voice?: unknown;
  style?: unknown;
  language?: unknown;
  languageCode?: unknown;
}

interface TranslateRequestBody {
  targetLanguage?: unknown;
  entries?: unknown;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "512kb" }));

  // Health check route
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      status: "ok",
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      supportedLanguages: Object.keys(SUPPORTED_LANGUAGES),
      cachedEntries: translationCache.size,
    });
  });

  // Server-side Gemini Translation route for all 9 languages
  app.post("/api/translate", async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: "Translation API key is not configured on the server.",
        });
        return;
      }

      const body = (req.body || {}) as TranslateRequestBody;
      const langKey =
        typeof body.targetLanguage === "string"
          ? body.targetLanguage.trim().toLowerCase()
          : "";

      const langMeta = SUPPORTED_LANGUAGES[langKey];
      if (!langMeta) {
        res.status(400).json({ error: "Unsupported target language code." });
        return;
      }

      const rawEntries = body.entries;
      if (!rawEntries || typeof rawEntries !== "object" || Array.isArray(rawEntries)) {
        res.status(400).json({ error: "entries object is required." });
        return;
      }

      const inputMap = rawEntries as Record<string, unknown>;
      // Allow up to 320 entries so the entire UI dictionary + all track cards translate in ONE call
      const keys = Object.keys(inputMap).slice(0, 320);

      if (langKey === "en") {
        const result: Record<string, string> = {};
        keys.forEach((k) => {
          if (typeof inputMap[k] === "string") result[k] = inputMap[k] as string;
        });
        res.json({ targetLanguage: "en", translations: result });
        return;
      }

      const translations: Record<string, string> = {};
      const missing: Record<string, string> = {};

      for (const key of keys) {
        const val = inputMap[key];
        if (typeof val !== "string" || !val.trim()) continue;
        const trimmed = val.slice(0, 2200);
        const cacheKey = `${langKey}::${trimmed}`;
        const cached = translationCache.get(cacheKey);
        if (cached) {
          translations[key] = cached;
        } else {
          missing[key] = trimmed;
        }
      }

      const missingKeys = Object.keys(missing);
      if (missingKeys.length === 0) {
        res.json({ targetLanguage: langKey, translations, cached: true });
        return;
      }

      const payloadItems = missingKeys.map((k, idx) => ({
        i: idx,
        text: missing[k],
      }));

      const items = await enqueueTranslation(() =>
        callGeminiTranslate(langMeta, payloadItems)
      );

      for (const row of items) {
        const k = missingKeys[row.i];
        if (k && typeof row.t === "string" && row.t.trim()) {
          const clean = row.t.trim();
          translations[k] = clean;
          translationCache.set(`${langKey}::${missing[k]}`, clean);
        }
      }
      schedulePersistCache();

      for (const k of missingKeys) {
        if (!translations[k]) {
          translations[k] = missing[k];
        }
      }

      res.json({
        targetLanguage: langKey,
        translations,
        cached: false,
      });
    } catch (err: unknown) {
      const { limited, retrySeconds } = isRateLimitError(err);
      const message =
        err instanceof Error ? err.message : "Failed to translate content.";
      console.error("Translation error:", message);

      if (limited) {
        res.status(429).json({
          error: `Translation rate limit reached. Please wait ${retrySeconds} seconds and try again.`,
          retryAfterSeconds: retrySeconds,
        });
        return;
      }

      res.status(502).json({
        error: "Unable to complete translation right now.",
        details: message,
      });
    }
  });

  // Server-side Gemini TTS route supporting all 9 languages natively
  app.post("/api/tts", async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: "Voice synthesis API key is not configured on the server.",
        });
        return;
      }

      const body = (req.body || {}) as TtsRequestBody;
      const rawText = typeof body.text === "string" ? body.text.trim() : "";
      if (!rawText) {
        res.status(400).json({ error: "Text is required for voice guidance." });
        return;
      }

      const text = rawText.slice(0, 2200);
      const requestedVoice = typeof body.voice === "string" ? body.voice : "Kore";
      const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : "Kore";

      const langKey =
        typeof body.language === "string" ? body.language.trim().toLowerCase() : "en";
      const langMeta = SUPPORTED_LANGUAGES[langKey] || SUPPORTED_LANGUAGES.en;
      const bcp47 =
        typeof body.languageCode === "string" && body.languageCode.trim()
          ? body.languageCode.trim()
          : langMeta.bcp47;

      const style =
        typeof body.style === "string" && body.style.trim().length > 0
          ? body.style.trim().slice(0, 240)
          : `Natural, warm, clear, friendly ${langMeta.name} narrator speaking gently with authentic regional pronunciation, natural pauses between sentences, and respectful spiritual clarity.`;

      const interaction = await audioAi.interactions.create({
        model: "gemini-3.8-flash-lite-tts",
        input: [
          {
            type: "text",
            text,
            annotations: [
              {
                type: "speech_metadata",
                style,
              },
            ],
          },
        ],
        response_format: { type: "audio" },
        generation_config: {
          speech_config: [
            {
              language: bcp47,
              voice,
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({
          error: "No audio data was returned by the speech synthesis service.",
        });
        return;
      }

      res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || "audio/wav",
        voice,
        language: langKey,
      });
    } catch (err: unknown) {
      const { limited, retrySeconds } = isRateLimitError(err);
      const message =
        err instanceof Error ? err.message : "Failed to synthesize voice instruction.";
      console.error("TTS generation error:", message);

      if (limited) {
        res.status(429).json({
          error: `Voice service is temporarily busy. Please try again in ${retrySeconds} seconds.`,
          retryAfterSeconds: retrySeconds,
        });
        return;
      }

      res.status(502).json({
        error: "Unable to generate cloud voice audio at the moment.",
        details: message,
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Adya Sadhana server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Fatal server startup error:", err);
  process.exit(1);
});
