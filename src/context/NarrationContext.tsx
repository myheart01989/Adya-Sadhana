import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from "react";
import { useLanguage } from "./LanguageContext";
import { playTempleBell } from "../utils/audioSynth";

export interface NarrationItem {
  id: string;
  label: string;
  text: string;
}

export type NarrationStatus = "idle" | "loading" | "playing" | "paused";
export type NarrationSource = "cloud" | "browser" | null;
export type NarrationVoiceId = "Kore" | "Charon" | "Zephyr";

interface NarrationPrefs {
  voiceId: NarrationVoiceId;
  speed: number; // 0.75 | 1 | 1.25 | 1.5
  volume: number; // 0..1
  muted: boolean;
  autoContinue: boolean;
  bellBetweenSteps: boolean;
}

const PREFS_KEY = "adya_sadhana_narration_prefs_v1";

const DEFAULT_PREFS: NarrationPrefs = {
  voiceId: "Kore",
  speed: 1,
  volume: 0.9,
  muted: false,
  autoContinue: true,
  bellBetweenSteps: true,
};

function loadPrefs(): NarrationPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

/** Split text cleanly across Latin & Indic sentence delimiters */
export function splitIntoSentences(text: string): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  const parts = cleaned.match(/[^.!?।॥\n]+[.!?।॥]+|[^.!?।॥\n]+/g);
  if (!parts) return [cleaned];
  return parts.map((s) => s.trim()).filter(Boolean);
}

function simpleHash(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || "audio/wav" });
  return URL.createObjectURL(blob);
}

const wavUrlCache = new Map<string, string>();

interface NarrationContextValue {
  status: NarrationStatus;
  source: NarrationSource;
  queue: NarrationItem[];
  queueIndex: number;
  activeItem: NarrationItem | null;
  activeSentenceIndex: number;
  activeSentenceText: string;
  currentTime: number;
  duration: number;
  prefs: NarrationPrefs;
  speakItem: (item: NarrationItem) => void;
  speakQueue: (items: NarrationItem[], startIndex?: number) => void;
  pause: () => void;
  resume: () => void;
  togglePlayPause: () => void;
  stop: () => void;
  replay: () => void;
  next: () => void;
  prev: () => void;
  seek: (ratio: number) => void;
  updatePrefs: (patch: Partial<NarrationPrefs>) => void;
  isItemActive: (id: string) => boolean;
}

const NarrationContext = createContext<NarrationContextValue | null>(null);

export function NarrationProvider({ children }: { children: ReactNode }) {
  const { language, languageOption } = useLanguage();

  const [prefs, setPrefs] = useState<NarrationPrefs>(() => loadPrefs());
  const [status, setStatus] = useState<NarrationStatus>("idle");
  const [source, setSource] = useState<NarrationSource>(null);
  const [queue, setQueue] = useState<NarrationItem[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(-1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const queueRef = useRef<NarrationItem[]>([]);
  const indexRef = useRef(0);
  const prefsRef = useRef(prefs);
  const langRef = useRef(languageOption);
  const browserSentenceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    prefsRef.current = prefs;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    }
    if (audioRef.current) {
      audioRef.current.playbackRate = prefs.speed;
      audioRef.current.volume = prefs.muted ? 0 : prefs.volume;
    }
  }, [prefs]);

  useEffect(() => {
    langRef.current = languageOption;
  }, [languageOption]);

  const cleanupPlayback = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (browserSentenceTimerRef.current !== null) {
      window.clearTimeout(browserSentenceTimerRef.current);
      browserSentenceTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.onloadedmetadata = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const stop = useCallback(() => {
    cleanupPlayback();
    setStatus("idle");
    setSource(null);
    setQueue([]);
    queueRef.current = [];
    setQueueIndex(0);
    indexRef.current = 0;
    setActiveSentenceIndex(-1);
    setCurrentTime(0);
    setDuration(0);
  }, [cleanupPlayback]);

  // Stop narration when switching language so stale audio never mismatches text
  useEffect(() => {
    stop();
  }, [language, stop]);

  const mapTimeToSentenceIndex = (text: string, tNow: number, tTotal: number) => {
    const sentences = splitIntoSentences(text);
    if (sentences.length <= 1 || tTotal <= 0) return 0;
    const lengths = sentences.map((s) => Math.max(4, s.length));
    const sum = lengths.reduce((a, b) => a + b, 0);
    const ratio = Math.max(0, Math.min(0.9999, tNow / tTotal));
    let target = ratio * sum;
    for (let i = 0; i < lengths.length; i++) {
      target -= lengths[i];
      if (target <= 0) return i;
    }
    return sentences.length - 1;
  };

  const playBrowserQueueForItem = useCallback(
    (item: NarrationItem, onComplete: () => void) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setStatus("idle");
        setSource(null);
        return;
      }

      const sentences = splitIntoSentences(item.text);
      if (sentences.length === 0) {
        onComplete();
        return;
      }

      const langMeta = langRef.current;
      const voices = window.speechSynthesis.getVoices();
      const langPrefix = langMeta.code.toLowerCase();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === langMeta.bcp47.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ||
        (langPrefix === "en" ? voices.find((v) => /^en/i.test(v.lang)) : undefined);

      setSource("browser");
      setStatus("playing");
      setDuration(0);
      setCurrentTime(0);

      let sIdx = 0;
      const speakNextSentence = () => {
        if (sIdx >= sentences.length) {
          onComplete();
          return;
        }
        setActiveSentenceIndex(sIdx);
        const utter = new SpeechSynthesisUtterance(sentences[sIdx]);
        utter.lang = langMeta.bcp47;
        utter.rate = Math.max(0.7, Math.min(1.6, prefsRef.current.speed));
        utter.pitch = prefsRef.current.voiceId === "Charon" ? 0.9 : 1.0;
        utter.volume = prefsRef.current.muted ? 0 : prefsRef.current.volume;
        if (matchedVoice) utter.voice = matchedVoice;

        utter.onend = () => {
          sIdx += 1;
          browserSentenceTimerRef.current = window.setTimeout(speakNextSentence, 180);
        };
        utter.onerror = () => {
          setStatus("idle");
          setActiveSentenceIndex(-1);
        };

        window.speechSynthesis.speak(utter);
      };

      window.speechSynthesis.cancel();
      speakNextSentence();
    },
    []
  );

  const playIndexRef = useRef<(idx: number) => void>(() => {});

  const handleAdvanceAfterItem = useCallback(() => {
    const q = queueRef.current;
    const nextIdx = indexRef.current + 1;
    if (prefsRef.current.autoContinue && nextIdx < q.length) {
      if (prefsRef.current.bellBetweenSteps && q.length > 1) {
        playTempleBell("soft");
      }
      browserSentenceTimerRef.current = window.setTimeout(() => {
        playIndexRef.current(nextIdx);
      }, 450);
    } else {
      setStatus("idle");
      setActiveSentenceIndex(-1);
      setCurrentTime(0);
    }
  }, []);

  const playIndex = useCallback(
    async (idx: number) => {
      const q = queueRef.current;
      if (idx < 0 || idx >= q.length) {
        stop();
        return;
      }

      cleanupPlayback();
      const item = q[idx];
      indexRef.current = idx;
      setQueueIndex(idx);
      setActiveSentenceIndex(0);
      setCurrentTime(0);
      setDuration(0);

      const langMeta = langRef.current;
      const cacheKey = `${langMeta.code}::${prefsRef.current.voiceId}::${simpleHash(item.text)}`;
      const cachedUrl = wavUrlCache.get(cacheKey);

      const startHtmlAudio = (objectUrl: string) => {
        const audio = new Audio(objectUrl);
        audio.playbackRate = prefsRef.current.speed;
        audio.volume = prefsRef.current.muted ? 0 : prefsRef.current.volume;
        audioRef.current = audio;

        audio.onloadedmetadata = () => {
          setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
        };
        audio.ontimeupdate = () => {
          const ct = audio.currentTime || 0;
          const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
          setCurrentTime(ct);
          setActiveSentenceIndex(mapTimeToSentenceIndex(item.text, ct, dur));
        };
        audio.onended = () => {
          handleAdvanceAfterItem();
        };

        setSource("cloud");
        audio
          .play()
          .then(() => setStatus("playing"))
          .catch(() => setStatus("paused"));
      };

      if (cachedUrl) {
        startHtmlAudio(cachedUrl);
        return;
      }

      setStatus("loading");
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: item.text,
            voice: prefsRef.current.voiceId,
            language: langMeta.code,
            languageCode: langMeta.bcp47,
            style:
              prefsRef.current.voiceId === "Charon"
                ? `Calm, deep, warm ${langMeta.name} spiritual teacher speaking clearly with authentic native pronunciation and natural pauses.`
                : `Friendly, calm, natural ${langMeta.name} narrator reading with clear native pronunciation, warmth, and natural sentence pauses.`,
          }),
          signal: controller.signal,
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = (await response.json()) as {
          audioBase64?: string;
          mimeType?: string;
        };
        if (!data.audioBase64) throw new Error("Empty audio");
        if (controller.signal.aborted) return;

        const objectUrl = base64ToBlobUrl(
          data.audioBase64,
          data.mimeType || "audio/wav"
        );
        wavUrlCache.set(cacheKey, objectUrl);
        startHtmlAudio(objectUrl);
      } catch {
        if (controller.signal.aborted) return;
        playBrowserQueueForItem(item, handleAdvanceAfterItem);
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [cleanupPlayback, handleAdvanceAfterItem, playBrowserQueueForItem, stop]
  );

  useEffect(() => {
    playIndexRef.current = playIndex;
  }, [playIndex]);

  const speakQueue = useCallback(
    (items: NarrationItem[], startIndex = 0) => {
      const valid = items.filter((item) => item.text && item.text.trim().length > 0);
      if (valid.length === 0) return;
      queueRef.current = valid;
      setQueue(valid);
      playIndex(Math.max(0, Math.min(valid.length - 1, startIndex)));
    },
    [playIndex]
  );

  const speakItem = useCallback(
    (item: NarrationItem) => {
      if (!item.text?.trim()) return;
      // Toggle pause/resume if clicking the exact active item
      const current = queueRef.current[indexRef.current];
      if (current && current.id === item.id && status === "playing") {
        if (source === "cloud" && audioRef.current) {
          audioRef.current.pause();
          setStatus("paused");
          return;
        }
        if (source === "browser" && typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.pause();
          setStatus("paused");
          return;
        }
      }
      if (current && current.id === item.id && status === "paused") {
        if (source === "cloud" && audioRef.current) {
          audioRef.current.play().then(() => setStatus("playing")).catch(() => {});
          return;
        }
        if (source === "browser" && typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.resume();
          setStatus("playing");
          return;
        }
      }
      speakQueue([item], 0);
    },
    [source, speakQueue, status]
  );

  const pause = useCallback(() => {
    if (status !== "playing") return;
    if (source === "cloud" && audioRef.current) {
      audioRef.current.pause();
      setStatus("paused");
    } else if (source === "browser" && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.pause();
      setStatus("paused");
    }
  }, [source, status]);

  const resume = useCallback(() => {
    if (status !== "paused") return;
    if (source === "cloud" && audioRef.current) {
      audioRef.current.play().then(() => setStatus("playing")).catch(() => {});
    } else if (source === "browser" && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.resume();
      setStatus("playing");
    }
  }, [source, status]);

  const togglePlayPause = useCallback(() => {
    if (status === "playing") pause();
    else if (status === "paused") resume();
    else if (queueRef.current.length > 0) playIndex(indexRef.current);
  }, [pause, playIndex, resume, status]);

  const replay = useCallback(() => {
    if (queueRef.current.length === 0) return;
    if (source === "cloud" && audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      setActiveSentenceIndex(0);
      audioRef.current.play().then(() => setStatus("playing")).catch(() => {});
    } else {
      playIndex(indexRef.current);
    }
  }, [playIndex, source]);

  const next = useCallback(() => {
    if (indexRef.current < queueRef.current.length - 1) {
      playIndex(indexRef.current + 1);
    }
  }, [playIndex]);

  const prev = useCallback(() => {
    if (indexRef.current > 0) {
      playIndex(indexRef.current - 1);
    }
  }, [playIndex]);

  const seek = useCallback(
    (ratio: number) => {
      if (source === "cloud" && audioRef.current && duration > 0) {
        const clamped = Math.max(0, Math.min(1, ratio));
        audioRef.current.currentTime = clamped * duration;
        setCurrentTime(clamped * duration);
      }
    },
    [duration, source]
  );

  const updatePrefs = useCallback((patch: Partial<NarrationPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const activeItem = queue[queueIndex] || null;
  const activeSentenceText = useMemo(() => {
    if (!activeItem || activeSentenceIndex < 0) return "";
    const sentences = splitIntoSentences(activeItem.text);
    return sentences[activeSentenceIndex] || sentences[0] || "";
  }, [activeItem, activeSentenceIndex]);

  const isItemActive = useCallback(
    (id: string) =>
      Boolean(
        activeItem &&
          activeItem.id === id &&
          (status === "playing" || status === "paused" || status === "loading")
      ),
    [activeItem, status]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanupPlayback();
    };
  }, [cleanupPlayback]);

  const value = useMemo<NarrationContextValue>(
    () => ({
      status,
      source,
      queue,
      queueIndex,
      activeItem,
      activeSentenceIndex,
      activeSentenceText,
      currentTime,
      duration,
      prefs,
      speakItem,
      speakQueue,
      pause,
      resume,
      togglePlayPause,
      stop,
      replay,
      next,
      prev,
      seek,
      updatePrefs,
      isItemActive,
    }),
    [
      status,
      source,
      queue,
      queueIndex,
      activeItem,
      activeSentenceIndex,
      activeSentenceText,
      currentTime,
      duration,
      prefs,
      speakItem,
      speakQueue,
      pause,
      resume,
      togglePlayPause,
      stop,
      replay,
      next,
      prev,
      seek,
      updatePrefs,
      isItemActive,
    ]
  );

  return (
    <NarrationContext.Provider value={value}>{children}</NarrationContext.Provider>
  );
}

export function useNarration(): NarrationContextValue {
  const ctx = useContext(NarrationContext);
  if (!ctx) {
    throw new Error("useNarration must be used within a NarrationProvider");
  }
  return ctx;
}
