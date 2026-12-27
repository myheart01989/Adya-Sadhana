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
import {
  EN_UI_DICTIONARY,
  LanguageCode,
  LanguageOption,
  UiTranslationKey,
  getLanguageOption,
} from "../i18n/languages";
import { SadhanaTrack } from "../types/sadhana";
import { SADHANA_TRACKS } from "../data/sadhanaData";

const LANG_STORAGE_KEY = "adya_sadhana_language_v1";
const DICT_CACHE_PREFIX = "adya_sadhana_dict_v1_";
const TRACK_CACHE_PREFIX = "adya_sadhana_track_v1_";

interface LanguageContextValue {
  language: LanguageCode;
  languageOption: LanguageOption;
  isTranslating: boolean;
  translationError: string | null;
  setLanguage: (code: LanguageCode) => void;
  retryTranslation: () => void;
  t: (key: UiTranslationKey, vars?: Record<string, string | number>) => string;
  getLocalizedTrack: (track: SadhanaTrack) => SadhanaTrack;
  ensureTrackTranslated: (track: SadhanaTrack) => Promise<void>;
  isTrackTranslating: (trackId: string) => boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadStoredLanguage(): LanguageCode {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
  const valid: LanguageCode[] = ["te", "hi", "ta", "ml", "kn", "mr", "gu", "bn", "en"];
  return stored && valid.includes(stored) ? stored : "en";
}

function loadCachedDict(lang: LanguageCode): Record<string, string> {
  if (typeof window === "undefined" || lang === "en") return {};
  try {
    const raw = window.localStorage.getItem(DICT_CACHE_PREFIX + lang);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCachedDict(lang: LanguageCode, dict: Record<string, string>) {
  if (typeof window === "undefined" || lang === "en") return;
  try {
    window.localStorage.setItem(DICT_CACHE_PREFIX + lang, JSON.stringify(dict));
  } catch {
    // ignore storage quota errors
  }
}

function loadCachedTrack(lang: LanguageCode, trackId: string): Record<string, string> | null {
  if (typeof window === "undefined" || lang === "en") return null;
  try {
    const raw = window.localStorage.getItem(`${TRACK_CACHE_PREFIX}${lang}_${trackId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveCachedTrack(lang: LanguageCode, trackId: string, map: Record<string, string>) {
  if (typeof window === "undefined" || lang === "en") return;
  try {
    window.localStorage.setItem(
      `${TRACK_CACHE_PREFIX}${lang}_${trackId}`,
      JSON.stringify(map)
    );
  } catch {
    // ignore storage quota errors
  }
}

class TranslationApiError extends Error {
  status: number;
  retryAfterSeconds?: number;
  constructor(message: string, status: number, retryAfterSeconds?: number) {
    super(message);
    this.status = status;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

async function requestTranslation(
  targetLanguage: LanguageCode,
  entries: Record<string, string>
): Promise<Record<string, string>> {
  const response = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ targetLanguage, entries }),
  });

  if (!response.ok) {
    let errMsg = `Translation failed (${response.status})`;
    let retryAfter: number | undefined;
    try {
      const payload = (await response.json()) as {
        error?: string;
        retryAfterSeconds?: number;
      };
      if (payload.error) errMsg = payload.error;
      if (typeof payload.retryAfterSeconds === "number") {
        retryAfter = payload.retryAfterSeconds;
      }
    } catch {
      // ignore json parse failure
    }
    throw new TranslationApiError(errMsg, response.status, retryAfter);
  }

  const data = (await response.json()) as { translations?: Record<string, string> };
  return data.translations || {};
}

function buildTrackEntries(track: SadhanaTrack): Record<string, string> {
  const entries: Record<string, string> = {
    title: track.title,
    subtitle: track.subtitle,
    bestTime: track.bestTime,
    direction: track.direction,
    deityFocus: track.deityFocus,
    sourceReference: track.sourceReference,
    overview: track.overview,
  };
  track.preparationItems.forEach((item, idx) => {
    entries[`prep_${idx}`] = item;
  });
  track.essentialGuidelines.forEach((item, idx) => {
    entries[`guide_${idx}`] = item;
  });
  track.phases.forEach((phase, idx) => {
    entries[`phase_${idx}_label`] = phase.label;
    entries[`phase_${idx}_focus`] = phase.focus;
    entries[`phase_${idx}_guidance`] = phase.guidance;
  });
  track.steps.forEach((step) => {
    entries[`step_${step.id}_title`] = step.title;
    entries[`step_${step.id}_summary`] = step.summary;
    entries[`step_${step.id}_tip`] = step.beginnerTip;
    entries[`step_${step.id}_script`] = step.voiceScript;
    if (step.mantra) entries[`step_${step.id}_mantra`] = step.mantra;
    if (step.mantraMeaning) entries[`step_${step.id}_meaning`] = step.mantraMeaning;
    if (step.mudraOrPosture) entries[`step_${step.id}_mudra`] = step.mudraOrPosture;
  });
  return entries;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => loadStoredLanguage());
  const [dict, setDict] = useState<Record<string, string>>(() =>
    loadCachedDict(loadStoredLanguage())
  );
  const [trackMaps, setTrackMaps] = useState<Record<string, Record<string, string>>>({});
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatingTracks, setTranslatingTracks] = useState<Record<string, boolean>>({});
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);

  const activeLangRef = useRef(language);
  const inflightTracksRef = useRef(new Set<string>());
  // Sequential client-side promise chain so UI dict + tracks never burst simultaneously
  const queueRef = useRef<Promise<unknown>>(Promise.resolve());

  const enqueueClientJob = useCallback(<T,>(fn: () => Promise<T>): Promise<T> => {
    const next = queueRef.current.then(fn, fn);
    queueRef.current = next.catch(() => {});
    return next;
  }, []);

  useEffect(() => {
    activeLangRef.current = language;
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.setAttribute("data-lang", language);
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    }
  }, [language]);

  // Translate entire UI dictionary + all 6 card titles/subtitles in ONE single request
  useEffect(() => {
    if (language === "en") {
      setDict({});
      setTrackMaps({});
      setTranslationError(null);
      setIsTranslating(false);
      return;
    }

    const cached = loadCachedDict(language);
    const allUiKeys = Object.keys(EN_UI_DICTIONARY) as UiTranslationKey[];
    const missingEntries: Record<string, string> = {};
    allUiKeys.forEach((k) => {
      if (!cached[k]) {
        missingEntries[k] = EN_UI_DICTIONARY[k];
      }
    });
    SADHANA_TRACKS.forEach((tr) => {
      const tk = `card_${tr.id}_title`;
      const sk = `card_${tr.id}_subtitle`;
      if (!cached[tk]) missingEntries[tk] = tr.title;
      if (!cached[sk]) missingEntries[sk] = tr.subtitle;
    });

    setDict(cached);
    setTrackMaps({});
    setTranslationError(null);

    if (Object.keys(missingEntries).length === 0) {
      setIsTranslating(false);
      return;
    }

    let cancelled = false;
    setIsTranslating(true);

    enqueueClientJob(async () => {
      if (cancelled || activeLangRef.current !== language) return;
      try {
        const result = await requestTranslation(language, missingEntries);
        if (!cancelled && activeLangRef.current === language) {
          const merged: Record<string, string> = {
            ...cached,
            ...result,
          };
          setDict(merged);
          saveCachedDict(language, merged);
          setTranslationError(null);
        }
      } catch (err: unknown) {
        if (!cancelled && activeLangRef.current === language) {
          const msg =
            err instanceof Error
              ? err.message
              : "Unable to complete translation right now.";
          setTranslationError(msg);
        }
      } finally {
        if (!cancelled && activeLangRef.current === language) {
          setIsTranslating(false);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [enqueueClientJob, language, retryNonce]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
  }, []);

  const retryTranslation = useCallback(() => {
    setTranslationError(null);
    setRetryNonce((n) => n + 1);
  }, []);

  // Translate an entire SadhanaTrack in ONE single queued request per track
  const ensureTrackTranslated = useCallback(
    async (track: SadhanaTrack) => {
      const currentLang = activeLangRef.current;
      if (currentLang === "en") return;

      const cacheToken = `${currentLang}::${track.id}`;
      if (inflightTracksRef.current.has(cacheToken)) return;

      const cached = loadCachedTrack(currentLang, track.id);
      if (cached && Object.keys(cached).length > 5) {
        setTrackMaps((prev) =>
          prev[cacheToken] ? prev : { ...prev, [cacheToken]: cached }
        );
        return;
      }

      inflightTracksRef.current.add(cacheToken);
      setTranslatingTracks((prev) => ({ ...prev, [cacheToken]: true }));

      await enqueueClientJob(async () => {
        if (activeLangRef.current !== currentLang) {
          inflightTracksRef.current.delete(cacheToken);
          return;
        }
        try {
          const entries = buildTrackEntries(track);
          const result = await requestTranslation(currentLang, entries);

          if (Object.keys(result).length > 0) {
            saveCachedTrack(currentLang, track.id, result);
            if (activeLangRef.current === currentLang) {
              setTrackMaps((prev) => ({ ...prev, [cacheToken]: result }));
            }
          }
        } catch (err: unknown) {
          if (activeLangRef.current === currentLang) {
            const msg =
              err instanceof Error
                ? err.message
                : "Unable to complete translation right now.";
            setTranslationError(msg);
          }
        } finally {
          inflightTracksRef.current.delete(cacheToken);
          setTranslatingTracks((prev) => {
            const next = { ...prev };
            delete next[cacheToken];
            return next;
          });
        }
      });
    },
    [enqueueClientJob]
  );

  const getLocalizedTrack = useCallback(
    (track: SadhanaTrack): SadhanaTrack => {
      if (language === "en") return track;
      const cacheToken = `${language}::${track.id}`;
      const map = trackMaps[cacheToken] || loadCachedTrack(language, track.id);
      const cardTitle = dict[`card_${track.id}_title`];
      const cardSubtitle = dict[`card_${track.id}_subtitle`];
      if (!map) {
        if (cardTitle || cardSubtitle) {
          return {
            ...track,
            title: cardTitle || track.title,
            subtitle: cardSubtitle || track.subtitle,
          };
        }
        return track;
      }

      return {
        ...track,
        title: map.title || cardTitle || track.title,
        subtitle: map.subtitle || cardSubtitle || track.subtitle,
        bestTime: map.bestTime || track.bestTime,
        direction: map.direction || track.direction,
        deityFocus: map.deityFocus || track.deityFocus,
        sourceReference: map.sourceReference || track.sourceReference,
        overview: map.overview || track.overview,
        preparationItems: track.preparationItems.map(
          (item, idx) => map[`prep_${idx}`] || item
        ),
        essentialGuidelines: track.essentialGuidelines.map(
          (item, idx) => map[`guide_${idx}`] || item
        ),
        phases: track.phases.map((phase, idx) => ({
          ...phase,
          label: map[`phase_${idx}_label`] || phase.label,
          focus: map[`phase_${idx}_focus`] || phase.focus,
          guidance: map[`phase_${idx}_guidance`] || phase.guidance,
        })),
        steps: track.steps.map((step) => ({
          ...step,
          title: map[`step_${step.id}_title`] || step.title,
          summary: map[`step_${step.id}_summary`] || step.summary,
          beginnerTip: map[`step_${step.id}_tip`] || step.beginnerTip,
          voiceScript: map[`step_${step.id}_script`] || step.voiceScript,
          mantra: step.mantra ? map[`step_${step.id}_mantra`] || step.mantra : undefined,
          mantraMeaning: step.mantraMeaning
            ? map[`step_${step.id}_meaning`] || step.mantraMeaning
            : undefined,
          mudraOrPosture: step.mudraOrPosture
            ? map[`step_${step.id}_mudra`] || step.mudraOrPosture
            : undefined,
        })),
      };
    },
    [dict, language, trackMaps]
  );

  const isTrackTranslating = useCallback(
    (trackId: string) => Boolean(translatingTracks[`${language}::${trackId}`]),
    [language, translatingTracks]
  );

  const t = useCallback(
    (key: UiTranslationKey, vars?: Record<string, string | number>): string => {
      const template =
        language === "en"
          ? EN_UI_DICTIONARY[key]
          : dict[key] || EN_UI_DICTIONARY[key];
      if (!vars) return template;
      return template.replace(/\{(\w+)\}/g, (_, k) =>
        vars[k] !== undefined ? String(vars[k]) : `{${k}}`
      );
    },
    [dict, language]
  );

  const languageOption = useMemo(() => getLanguageOption(language), [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      languageOption,
      isTranslating,
      translationError,
      setLanguage,
      retryTranslation,
      t,
      getLocalizedTrack,
      ensureTrackTranslated,
      isTrackTranslating,
    }),
    [
      language,
      languageOption,
      isTranslating,
      translationError,
      setLanguage,
      retryTranslation,
      t,
      getLocalizedTrack,
      ensureTrackTranslated,
      isTrackTranslating,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
