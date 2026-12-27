import { useEffect, useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  Volume2,
  Pause,
  Loader2,
  Check,
  Menu,
  X,
  Globe,
  Maximize2,
} from "lucide-react";
import {
  AppProgressState,
  SadhanaCategory,
  SadhanaTrack,
  VoiceSettings,
} from "./types/sadhana";
import {
  ALTAR_IMAGE,
  BATUKA_BHAIRAVA_IMAGE,
  BHADRA_KALI_IMAGE,
  DAKSHINA_KALI_IMAGE,
  DASHA_MAHAVIDYA_IMAGE,
  EXOTIC_INDIA_MAHAVIDYA_URL,
  HERO_IMAGE,
  KALIPUTRA_URL,
  LORD_HANUMAN_IMAGE,
  LORD_SHIVA_IMAGE,
  LORD_VISHNU_IMAGE,
  MAHAVIDYA_INDIVIDUAL_TRACKS,
  SADHANA_TRACKS,
  SWARNAKARSHANA_IMAGE,
  getSadhanaById,
} from "./data/sadhanaData";
import {
  computeGlobalStats,
  computeTrackStats,
  createDefaultState,
  getDayLog,
  loadProgressState,
  saveProgressState,
} from "./utils/storage";
import { SacredImage } from "./components/SacredImage";
import { DailyPracticeView } from "./components/DailyPracticeView";
import { ProgressView } from "./components/ProgressView";
import { SadhanaDetailModal } from "./components/SadhanaDetailModal";
import { LanguageSelectorStrip } from "./components/LanguageSelectorStrip";
import { SettingsModal } from "./components/SettingsModal";
import { GlobalAudioPlayer } from "./components/GlobalAudioPlayer";
import { HighlightableText, SpeakButton } from "./components/SpeakControls";
import { DarshanImageTarget, DarshanLightbox } from "./components/DarshanLightbox";
import { useLanguage } from "./context/LanguageContext";
import { useNarration } from "./context/NarrationContext";
import { stopAmbientDrone } from "./utils/audioSynth";

type ActiveTab = "overview" | "paths" | "practice" | "progress";

const CATEGORIES: SadhanaCategory[] = [
  "All",
  "Foundation",
  "Bhairava Path",
  "Kali Upasana",
  "Dasha Mahavidya",
  "Shiva, Vishnu & Hanuman",
];

const FEATURED_TRACK_IDS = [
  "nitya-sadhana",
  "dasha-mahavidya",
  "lord-shiva",
  "lord-vishnu",
  "lord-hanuman",
  "dakshina-kali",
];

export default function App() {
  const {
    language,
    languageOption,
    t,
    getLocalizedTrack,
    ensureTrackTranslated,
    translationError,
    retryTranslation,
  } = useLanguage();
  const narration = useNarration();

  const [state, setState] = useState<AppProgressState>(() => loadProgressState());
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [categoryFilter, setCategoryFilter] = useState<SadhanaCategory>("All");
  const [detailTrack, setDetailTrack] = useState<SadhanaTrack | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [darshanTarget, setDarshanTarget] = useState<DarshanImageTarget | null>(null);

  // Persist progress cleanly in localStorage
  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  // Translate only the active track on demand to stay well within free-tier rate limits
  useEffect(() => {
    if (language === "en") return;
    const primaryTrack = getSadhanaById(state.activeSadhanaId);
    ensureTrackTranslated(primaryTrack);
  }, [ensureTrackTranslated, language, state.activeSadhanaId]);

  // Ensure drone stops if user leaves Practice view
  useEffect(() => {
    if (activeTab !== "practice") {
      stopAmbientDrone();
    }
  }, [activeTab]);

  const activeRawTrack = getSadhanaById(state.activeSadhanaId);
  const activeTrackProgress = state.tracks[activeRawTrack.id];
  const activeDayLog = getDayLog(activeTrackProgress, activeTrackProgress.activeDay);
  const globalStats = computeGlobalStats(state);

  const filteredTracks =
    categoryFilter === "All"
      ? SADHANA_TRACKS
      : SADHANA_TRACKS.filter((tr) => tr.category === categoryFilter);

  const categoryLabel = (cat: SadhanaCategory) =>
    cat === "All"
      ? t("catAll")
      : cat === "Foundation"
        ? t("catFoundation")
        : cat === "Bhairava Path"
          ? t("catBhairava")
          : cat === "Dasha Mahavidya"
            ? t("catMahavidya")
            : cat === "Shiva, Vishnu & Hanuman"
              ? t("catDeities")
              : t("catKali");

  const levelLabel = (lvl: SadhanaTrack["level"]) =>
    lvl === "Beginner"
      ? t("lvlBeginner")
      : lvl === "Dedicated"
        ? t("lvlDedicated")
        : t("lvlAdvanced");

  const handleNavigate = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectTrack = (sadhanaId: string, day?: number) => {
    setState((prev) => {
      const target = prev.tracks[sadhanaId];
      if (!target) return prev;
      const nextDay =
        typeof day === "number"
          ? Math.max(1, Math.min(target.targetDays, day))
          : target.activeDay;
      return {
        ...prev,
        activeSadhanaId: sadhanaId,
        tracks: {
          ...prev.tracks,
          [sadhanaId]: {
            ...target,
            activeDay: nextDay,
          },
        },
      };
    });
  };

  const handleStartPractice = (sadhanaId: string, day?: number) => {
    handleSelectTrack(sadhanaId, day);
    setDetailTrack(null);
    handleNavigate("practice");
  };

  const handleSelectDay = (day: number) => {
    setState((prev) => {
      const tp = prev.tracks[prev.activeSadhanaId];
      const clamped = Math.max(1, Math.min(tp.targetDays, day));
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [tp.sadhanaId]: { ...tp, activeDay: clamped },
        },
      };
    });
  };

  const handleUpdateTargetDays = (sadhanaId: string, days: number) => {
    setState((prev) => {
      const tp = prev.tracks[sadhanaId];
      if (!tp) return prev;
      const clampedDays = Math.max(1, Math.min(365, days));
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [sadhanaId]: {
            ...tp,
            targetDays: clampedDays,
            activeDay: Math.min(tp.activeDay, clampedDays),
          },
        },
      };
    });
  };

  const handleToggleStepComplete = (stepId: string) => {
    setState((prev) => {
      const tp = prev.tracks[prev.activeSadhanaId];
      const day = tp.activeDay;
      const existing = getDayLog(tp, day);
      const exists = existing.completedStepIds.includes(stepId);
      const nextSteps = exists
        ? existing.completedStepIds.filter((id) => id !== stepId)
        : [...existing.completedStepIds, stepId];
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [tp.sadhanaId]: {
            ...tp,
            days: {
              ...tp.days,
              [day]: {
                ...existing,
                completedStepIds: nextSteps,
              },
            },
          },
        },
      };
    });
  };

  const handleUpdateJapa = (beads: number, malas: number) => {
    setState((prev) => {
      const tp = prev.tracks[prev.activeSadhanaId];
      const day = tp.activeDay;
      const existing = getDayLog(tp, day);
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [tp.sadhanaId]: {
            ...tp,
            days: {
              ...tp.days,
              [day]: {
                ...existing,
                japaBeads: beads,
                completedMalas: malas,
              },
            },
          },
        },
      };
    });
  };

  const handleUpdateNote = (note: string) => {
    setState((prev) => {
      const tp = prev.tracks[prev.activeSadhanaId];
      const day = tp.activeDay;
      const existing = getDayLog(tp, day);
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [tp.sadhanaId]: {
            ...tp,
            days: {
              ...tp.days,
              [day]: {
                ...existing,
                note,
              },
            },
          },
        },
      };
    });
  };

  const handleToggleDayComplete = (sadhanaId?: string, specificDay?: number) => {
    setState((prev) => {
      const id = sadhanaId || prev.activeSadhanaId;
      const tp = prev.tracks[id];
      const day = specificDay || tp.activeDay;
      const existing = getDayLog(tp, day);
      const nextCompleted = !existing.completed;
      const trackMeta = getSadhanaById(id);
      const nextStepIds = nextCompleted
        ? trackMeta.steps.map((s) => s.id)
        : existing.completedStepIds;
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [id]: {
            ...tp,
            days: {
              ...tp.days,
              [day]: {
                ...existing,
                completed: nextCompleted,
                completedAt: nextCompleted ? new Date().toISOString() : undefined,
                completedStepIds: nextStepIds,
              },
            },
          },
        },
      };
    });
  };

  const handleUpdateVoiceSettings = (patch: Partial<VoiceSettings>) => {
    setState((prev) => ({
      ...prev,
      voiceSettings: {
        ...prev.voiceSettings,
        ...patch,
      },
    }));
  };

  const handleResetAll = () => {
    setState(createDefaultState());
  };

  const handleReadEntireOverview = () => {
    narration.speakQueue([
      {
        id: "hero-title-desc",
        label: t("heroTitle"),
        text: `${t("heroTitle")}. ${t("heroDescription")}`,
      },
      {
        id: "stages-heading",
        label: t("stagesTitle"),
        text: `${t("stagesTitle")}. ${t("stagesDesc")}`,
      },
      {
        id: "stage-1",
        label: t("stage1Title"),
        text: `${t("stage1Title")}. ${t("stage1Body")}`,
      },
      {
        id: "stage-2",
        label: t("stage2Title"),
        text: `${t("stage2Title")}. ${t("stage2Body")}`,
      },
      {
        id: "stage-3",
        label: t("stage3Title"),
        text: `${t("stage3Title")}. ${t("stage3Body")}`,
      },
      ...SADHANA_TRACKS.slice(0, 3).map((raw) => {
        const loc = getLocalizedTrack(raw);
        return {
          id: `featured-track-${raw.id}`,
          label: loc.title,
          text: `${loc.title}. ${loc.subtitle}`,
        };
      }),
      {
        id: "spotlight-sample",
        label: t("spotlightTitle"),
        text: `${t("spotlightTitle")}. ${t("spotlightDesc")}. ${t("spotlightSampleScript")}`,
      },
    ]);
  };

  const handleReadEntirePathsPage = () => {
    narration.speakQueue([
      {
        id: "paths-header",
        label: t("pathsTitle"),
        text: `${t("pathsTitle")}. ${t("pathsDesc")}`,
      },
      ...filteredTracks.map((raw) => {
        const loc = getLocalizedTrack(raw);
        return {
          id: `path-card-${raw.id}`,
          label: loc.title,
          text: `${loc.title}. ${loc.overview}`,
        };
      }),
    ]);
  };

  const sampleActive = narration.isItemActive("spotlight-sample");
  const samplePlaying = sampleActive && narration.status === "playing";
  const sampleLoading = sampleActive && narration.status === "loading";

  const hasActivePlayer = Boolean(narration.activeItem || narration.status !== "idle");

  return (
    <div
      className={`min-h-screen flex flex-col bg-sanctum text-ivory ${
        hasActivePlayer ? "pb-32" : ""
      }`}
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-sanctum/92 backdrop-blur-md border-b border-sanctum-border">
        <div className="max-w-[1240px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate("overview")}
            className="font-display text-2xl font-semibold tracking-tight text-ivory whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t("brandName")}
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm text-sandalwood"
            aria-label="Primary"
          >
            {(
              [
                ["overview", t("navOverview")],
                ["paths", t("navPaths")],
                ["practice", t("navPractice")],
                ["progress", t("navProgress")],
              ] as Array<[ActiveTab, string]>
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleNavigate(tab)}
                className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab
                    ? "text-ivory border-brass"
                    : "border-transparent hover:text-ivory"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate("practice")}
              className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t("ctaStartSession")}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden h-10 w-10 rounded-lg border border-sanctum-border flex items-center justify-center text-ivory cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-sanctum-elevated border-b border-sanctum-border px-5 py-4 space-y-2">
            {(
              [
                ["overview", t("navOverview")],
                ["paths", t("navPaths")],
                ["practice", t("navPractice")],
                ["progress", t("navProgress")],
              ] as Array<[ActiveTab, string]>
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleNavigate(tab)}
                className={`block w-full text-left py-2.5 px-2 text-sm border-b border-sanctum-border/60 ${
                  activeTab === tab ? "text-brass font-medium" : "text-ivory"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSettingsOpen(true);
              }}
              className="flex items-center gap-2 w-full text-left py-2.5 px-2 text-sm text-brass"
            >
              <Globe className="w-4 h-4" />
              <span>{t("settingsTitle")} ({languageOption.nativeName})</span>
            </button>
          </div>
        )}
      </header>

      {/* Translation error banner (only shown if translation fails) */}
      {translationError && (
        <div className="bg-vermilion/15 border-b border-vermilion/40 px-5 py-2.5 flex flex-wrap items-center justify-center gap-3 text-xs text-ivory">
          <span>{translationError}</span>
          <button
            type="button"
            onClick={retryTranslation}
            className="px-3 py-1 rounded bg-brass text-sanctum font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      <main className="flex-1">
        {activeTab === "overview" && (
          <>
            {/* Prominent 9-Language Selector Strip right on homepage */}
            <LanguageSelectorStrip onOpenSettings={() => setSettingsOpen(true)} />

            {/* Editorial Sanctum Hero */}
            <section className="relative overflow-hidden border-b border-sanctum-border">
              <div className="relative min-h-[660px] sm:min-h-[760px] lg:min-h-[820px] flex items-end">
                <SacredImage
                  src={HERO_IMAGE}
                  alt={t("heroTitle")}
                  fallbackTitle={t("brandName")}
                  className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sanctum via-sanctum/38 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-sanctum/78 via-sanctum/28 to-transparent" />

                <button
                  type="button"
                  onClick={() =>
                    setDarshanTarget({
                      src: HERO_IMAGE,
                      title: t("brandName"),
                      subtitle: t("heroKicker"),
                    })
                  }
                  aria-label={t("fullDarshan")}
                  className="absolute top-5 right-5 z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-sanctum/70 hover:bg-sanctum/90 border border-white/15 hover:border-brass/60 text-ivory text-xs font-medium backdrop-blur-sm transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-brass" />
                  <span>{t("fullDarshan")}</span>
                </button>

                <div className="relative max-w-[1240px] w-full mx-auto px-5 sm:px-8 py-14 sm:py-18">
                  <div className="max-w-2xl space-y-5">
                    <p className="text-xs sm:text-sm text-sandalwood">
                      {t("heroKicker")}
                    </p>
                    <div className="flex items-start gap-3">
                      <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.1rem] font-medium text-ivory leading-[1.08] tracking-tight text-balance flex-1">
                        <HighlightableText
                          id="hero-title-desc"
                          text={t("heroTitle")}
                        />
                      </h1>
                      <SpeakButton
                        id="hero-title-desc"
                        label={t("heroTitle")}
                        text={`${t("heroTitle")}. ${t("heroDescription")}`}
                        size="md"
                        className="mt-2"
                      />
                    </div>
                    <p className="text-base sm:text-lg text-sandalwood leading-relaxed max-w-[56ch]">
                      <HighlightableText
                        id="hero-title-desc"
                        text={t("heroDescription")}
                      />
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => handleStartPractice("nitya-sadhana")}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{t("heroPrimaryCta")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleReadEntireOverview}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-brass/60 bg-sanctum/75 backdrop-blur-sm hover:bg-brass/20 text-brass text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>{t("readEntirePage")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate("paths")}
                        className="text-sm text-ivory/90 hover:text-brass border-b border-ivory/35 hover:border-brass pb-1 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t("heroSecondaryCta")}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Full-Width Metrics Ribbon */}
              <div className="bg-sanctum-elevated border-t border-sanctum-border">
                <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
                  <div>
                    <div className="font-mono-tabular text-ivory font-medium">
                      {t("metricPaths", { count: SADHANA_TRACKS.length })}
                    </div>
                    <div className="text-xs text-ash mt-0.5">{t("metricPathsSub")}</div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-ivory font-medium">
                      {t("metricDays")}
                    </div>
                    <div className="text-xs text-ash mt-0.5">{t("metricDaysSub")}</div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-ivory font-medium">
                      {t("metricVoice")}
                    </div>
                    <div className="text-xs text-ash mt-0.5">{t("metricVoiceSub")}</div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-brass font-medium">
                      {t("metricLogged", { count: globalStats.totalCompletedDays })}
                    </div>
                    <div className="text-xs text-ash mt-0.5">
                      {t("metricLoggedSub", {
                        mantras: globalStats.totalMantras.toLocaleString(),
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* The Three Foundational Stages */}
            <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 border-b border-sanctum-border">
              <div className="max-w-2xl mb-14 space-y-3">
                <p className="text-xs text-sandalwood">{t("stagesKicker")}</p>
                <div className="flex items-start gap-3">
                  <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-tight text-balance flex-1">
                    {t("stagesTitle")}
                  </h2>
                  <SpeakButton
                    id="stages-heading"
                    label={t("stagesTitle")}
                    text={`${t("stagesTitle")}. ${t("stagesDesc")}`}
                    size="md"
                    className="mt-1"
                  />
                </div>
                <p className="text-sm sm:text-base text-sandalwood leading-relaxed">
                  <HighlightableText id="stages-heading" text={t("stagesDesc")} />
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[
                  {
                    id: "stage-1",
                    tag: t("stage1Tag"),
                    title: t("stage1Title"),
                    body: t("stage1Body"),
                    cta: t("stage1Cta"),
                    target: "nitya-sadhana",
                  },
                  {
                    id: "stage-2",
                    tag: t("stage2Tag"),
                    title: t("stage2Title"),
                    body: t("stage2Body"),
                    cta: t("stage2Cta"),
                    target: "batuka-bhairava",
                  },
                  {
                    id: "stage-3",
                    tag: t("stage3Tag"),
                    title: t("stage3Title"),
                    body: t("stage3Body"),
                    cta: t("stage3Cta"),
                    target: "adya-maha-kali",
                  },
                ].map((stage) => (
                  <article
                    key={stage.id}
                    className="space-y-3 pt-6 border-t border-sanctum-border-strong"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-mono-tabular text-xs text-brass">
                        {stage.tag}
                      </div>
                      <SpeakButton
                        id={stage.id}
                        label={stage.title}
                        text={`${stage.title}. ${stage.body}`}
                      />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-ivory">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-sandalwood leading-relaxed">
                      <HighlightableText id={stage.id} text={stage.body} />
                    </p>
                    <button
                      type="button"
                      onClick={() => handleStartPractice(stage.target)}
                      className="inline-flex items-center gap-1.5 text-xs text-brass hover:underline pt-2 cursor-pointer"
                    >
                      <span>{stage.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </section>

            {/* Featured Sadhana Paths Grid */}
            <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 border-b border-sanctum-border">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                <div className="space-y-2">
                  <p className="text-xs text-sandalwood">{t("featuredKicker")}</p>
                  <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-tight">
                    {t("featuredTitle")}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate("paths")}
                  className="inline-flex items-center gap-1.5 text-sm text-brass hover:underline cursor-pointer whitespace-nowrap"
                >
                  <span>{t("filterAllPaths", { count: SADHANA_TRACKS.length })}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {FEATURED_TRACK_IDS.map((id) => getSadhanaById(id)).map((rawTrack) => {
                  const track = getLocalizedTrack(rawTrack);
                  const tp = state.tracks[rawTrack.id];
                  const tStats = computeTrackStats(tp);
                  return (
                    <article key={rawTrack.id} className="group flex flex-col">
                      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-sanctum-elevated border border-sanctum-border mb-5">
                        <button
                          type="button"
                          onClick={() => setDetailTrack(rawTrack)}
                          className="absolute inset-0 w-full h-full cursor-pointer text-left"
                        >
                          <SacredImage
                            src={rawTrack.imagePath}
                            alt={track.title}
                            fallbackTitle={track.title}
                            className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ${
                              rawTrack.imagePath === HERO_IMAGE
                                ? "object-center"
                                : "object-[center_18%]"
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDarshanTarget({
                              src: rawTrack.imagePath,
                              title: track.title,
                              subtitle: track.subtitle,
                            })
                          }
                          aria-label={`Enlarge ${track.title}`}
                          className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-sanctum/70 hover:bg-sanctum/90 border border-white/15 hover:border-brass/60 text-ivory backdrop-blur-sm transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-4 h-4 text-brass" />
                        </button>
                      </div>

                      <div className="text-xs text-ash mb-1.5">
                        {categoryLabel(rawTrack.category)}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {levelLabel(rawTrack.level)}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {tp.targetDays} {t("daysUnit")}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {rawTrack.dailyMinutes} {t("minUnit")}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-2xl sm:text-[1.7rem] text-ivory leading-snug">
                          {track.title}
                        </h3>
                        <SpeakButton
                          id={`featured-track-${rawTrack.id}`}
                          label={track.title}
                          text={`${track.title}. ${track.subtitle}`}
                          className="mt-1"
                        />
                      </div>
                      <p className="text-sm text-sandalwood mt-2 leading-relaxed flex-1">
                        <HighlightableText
                          id={`featured-track-${rawTrack.id}`}
                          text={track.subtitle}
                        />
                      </p>

                      {tStats.completedDays > 0 && (
                        <div className="mt-4 space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono-tabular text-sandalwood">
                            <span>
                              {tStats.completedDays} / {tp.targetDays} {t("daysUnit")}
                            </span>
                            <span className="text-brass">{tStats.percentComplete}%</span>
                          </div>
                          <div className="w-full h-1 rounded-full bg-sanctum-border overflow-hidden">
                            <div
                              className="h-full bg-brass"
                              style={{ width: `${tStats.percentComplete}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-5 pt-5 mt-auto">
                        <button
                          type="button"
                          onClick={() => handleStartPractice(rawTrack.id)}
                          className="text-sm font-medium text-ivory hover:text-brass inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>{t("startPractice")}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDetailTrack(rawTrack)}
                          className="text-xs text-sandalwood hover:text-ivory transition-colors cursor-pointer"
                        >
                          {t("viewSteps")}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Sacred Darshan Portrait Gallery */}
            <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 border-b border-sanctum-border">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div className="space-y-2">
                  <p className="text-xs text-sandalwood">{t("galleryKicker")}</p>
                  <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-tight">
                    {t("galleryTitle")}
                  </h2>
                </div>
                <p className="text-xs text-ash max-w-xs leading-relaxed">
                  {t("galleryDesc")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    src: DAKSHINA_KALI_IMAGE,
                    fallbackTitle: "Maa Dakshina Kali",
                    fallbackSub: "Kali Upasana",
                  },
                  {
                    src: BATUKA_BHAIRAVA_IMAGE,
                    fallbackTitle: "Sri Batuka Bhairava",
                    fallbackSub: "Bhairava Path",
                  },
                  {
                    src: SWARNAKARSHANA_IMAGE,
                    fallbackTitle: "Sri Swarnakarshana Bhairava",
                    fallbackSub: "Bhairava Path",
                  },
                  {
                    src: BHADRA_KALI_IMAGE,
                    fallbackTitle: "Maa Bhadra Kali",
                    fallbackSub: "Kali Upasana",
                  },
                  {
                    src: DASHA_MAHAVIDYA_IMAGE,
                    fallbackTitle: "Dasha Mahavidya",
                    fallbackSub: "Dasha Mahavidya",
                  },
                  {
                    src: LORD_VISHNU_IMAGE,
                    fallbackTitle: "Lord Vishnu",
                    fallbackSub: "Shiva, Vishnu & Hanuman",
                  },
                  {
                    src: LORD_SHIVA_IMAGE,
                    fallbackTitle: "Lord Shiva",
                    fallbackSub: "Shiva, Vishnu & Hanuman",
                  },
                  {
                    src: LORD_HANUMAN_IMAGE,
                    fallbackTitle: "Lord Hanuman",
                    fallbackSub: "Shiva, Vishnu & Hanuman",
                  },
                ].map((portrait) => {
                  const matchedTrack = SADHANA_TRACKS.find(
                    (tr) => tr.imagePath === portrait.src,
                  );
                  const localized = matchedTrack
                    ? getLocalizedTrack(matchedTrack)
                    : null;
                  const title = localized?.title || portrait.fallbackTitle;
                  const subtitle = matchedTrack
                    ? categoryLabel(matchedTrack.category)
                    : portrait.fallbackSub;

                  return (
                    <button
                      key={portrait.src}
                      type="button"
                      onClick={() =>
                        setDarshanTarget({
                          src: portrait.src,
                          title,
                          subtitle: localized?.subtitle || subtitle,
                        })
                      }
                      className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-sanctum-elevated border border-sanctum-border hover:border-brass/60 transition-colors cursor-pointer text-left"
                    >
                      <SacredImage
                        src={portrait.src}
                        alt={title}
                        fallbackTitle={title}
                        className="w-full h-full object-cover object-[center_18%] group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sanctum/85 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3 p-2 rounded-lg bg-sanctum/65 border border-white/15 text-brass opacity-80 group-hover:opacity-100 backdrop-blur-sm transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <div className="text-[11px] text-brass/90 mb-0.5">
                          {subtitle}
                        </div>
                        <div className="font-display text-2xl text-ivory leading-tight">
                          {title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* The Ten Dasha Mahavidyas (Exotic India Art & Todala Tantra Order) */}
            <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 border-b border-sanctum-border">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="space-y-3 max-w-2xl">
                  <p className="text-xs text-sandalwood">
                    {t("tenMahavidyasKicker")}
                  </p>
                  <div className="flex items-start gap-3">
                    <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-tight flex-1">
                      {t("tenMahavidyasTitle")}
                    </h2>
                    <SpeakButton
                      id="ten-mahavidyas-heading"
                      label={t("tenMahavidyasTitle")}
                      text={`${t("tenMahavidyasTitle")}. ${t("tenMahavidyasDesc")}`}
                      size="md"
                      className="mt-1"
                    />
                  </div>
                  <p className="text-sm text-sandalwood leading-relaxed">
                    <HighlightableText
                      id="ten-mahavidyas-heading"
                      text={t("tenMahavidyasDesc")}
                    />
                  </p>
                </div>

                <a
                  href={EXOTIC_INDIA_MAHAVIDYA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-brass hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{t("tenMahavidyasRef")}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {[getSadhanaById("dakshina-kali"), ...MAHAVIDYA_INDIVIDUAL_TRACKS].map(
                  (rawTrack, idx) => {
                    const track = getLocalizedTrack(rawTrack);
                    const displayTitle =
                      idx === 0 ? `1. ${track.title}` : track.title;
                    return (
                      <article
                        key={rawTrack.id}
                        className="group flex flex-col"
                      >
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-sanctum-elevated border border-sanctum-border mb-3.5">
                          <button
                            type="button"
                            onClick={() => setDetailTrack(rawTrack)}
                            className="absolute inset-0 w-full h-full cursor-pointer text-left"
                          >
                            <SacredImage
                              src={rawTrack.imagePath}
                              alt={displayTitle}
                              fallbackTitle={displayTitle}
                              className="w-full h-full object-cover object-[center_18%] group-hover:scale-[1.03] transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDarshanTarget({
                                src: rawTrack.imagePath,
                                title: displayTitle,
                                subtitle: track.subtitle,
                              })
                            }
                            aria-label={`Enlarge ${displayTitle}`}
                            className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-lg bg-sanctum/70 hover:bg-sanctum/90 border border-white/15 hover:border-brass/60 text-ivory backdrop-blur-sm transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5 text-brass" />
                          </button>
                        </div>

                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-xl text-ivory leading-snug">
                            {displayTitle}
                          </h3>
                          <SpeakButton
                            id={`mv-card-${rawTrack.id}`}
                            label={displayTitle}
                            text={`${displayTitle}. ${track.subtitle}`}
                            className="mt-0.5 shrink-0"
                          />
                        </div>
                        <p className="text-xs text-sandalwood mt-1.5 leading-relaxed line-clamp-3 flex-1">
                          <HighlightableText
                            id={`mv-card-${rawTrack.id}`}
                            text={track.subtitle}
                          />
                        </p>

                        <div className="flex items-center justify-between gap-2 pt-3.5 mt-auto border-t border-sanctum-border/60">
                          <button
                            type="button"
                            onClick={() => handleStartPractice(rawTrack.id)}
                            className="text-xs font-medium text-ivory hover:text-brass inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <span>{t("startPractice")}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailTrack(rawTrack)}
                            className="text-[11px] text-sandalwood hover:text-ivory transition-colors cursor-pointer"
                          >
                            {t("viewSteps")}
                          </button>
                        </div>
                      </article>
                    );
                  },
                )}
              </div>
            </section>

            {/* Voice Instruction & Home Altar Spotlight */}
            <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="relative lg:col-span-6 rounded-xl overflow-hidden border border-sanctum-border bg-sanctum-elevated min-h-[440px] lg:min-h-[540px] group">
                  <button
                    type="button"
                    onClick={() =>
                      setDarshanTarget({
                        src: ALTAR_IMAGE,
                        title: t("spotlightTitle"),
                        subtitle: t("spotlightKicker"),
                      })
                    }
                    className="absolute inset-0 w-full h-full cursor-pointer"
                    aria-label="Open altar image full screen"
                  >
                    <SacredImage
                      src={ALTAR_IMAGE}
                      alt={t("spotlightTitle")}
                      fallbackTitle={t("brandName")}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDarshanTarget({
                        src: ALTAR_IMAGE,
                        title: t("spotlightTitle"),
                        subtitle: t("spotlightKicker"),
                      })
                    }
                    aria-label="Enlarge altar image"
                    className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-sanctum/70 hover:bg-sanctum/90 border border-white/15 hover:border-brass/60 text-ivory backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4 text-brass" />
                  </button>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                  <p className="text-xs text-sandalwood">{t("spotlightKicker")}</p>
                  <div className="flex items-start gap-3">
                    <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-tight text-balance flex-1">
                      {t("spotlightTitle")}
                    </h2>
                    <SpeakButton
                      id="spotlight-sample"
                      label={t("spotlightTitle")}
                      text={`${t("spotlightTitle")}. ${t("spotlightDesc")}. ${t("spotlightSampleScript")}`}
                      size="md"
                      className="mt-1"
                    />
                  </div>
                  <p className="text-sm sm:text-base text-sandalwood leading-relaxed">
                    <HighlightableText
                      id="spotlight-sample"
                      text={t("spotlightDesc")}
                    />
                  </p>

                  <div className="py-5 border-y border-sanctum-border space-y-2">
                    <div className="text-xs text-ash">{t("spotlightMantraLabel")}</div>
                    <p className="font-display text-2xl text-brass leading-snug">
                      {t("spotlightMantraText")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        narration.speakItem({
                          id: "spotlight-sample",
                          label: t("spotlightTitle"),
                          text: t("spotlightSampleScript"),
                        })
                      }
                      className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-sanctum-elevated border border-sanctum-border-strong hover:border-brass text-ivory text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {sampleLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-brass" />
                      ) : samplePlaying ? (
                        <Pause className="w-4 h-4 text-brass" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-brass" />
                      )}
                      <span>
                        {sampleLoading
                          ? t("spotlightLoadingBtn")
                          : samplePlaying
                            ? t("spotlightPauseBtn")
                            : t("spotlightListenBtn")}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStartPractice("nitya-sadhana")}
                      className="text-sm text-brass hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{t("spotlightOpenRoom")}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === "paths" && (
          <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sanctum-border">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs text-sandalwood">{t("pathsKicker")}</p>
                <div className="flex items-center gap-3">
                  <h1 className="font-display text-4xl sm:text-5xl text-ivory leading-tight">
                    {t("pathsTitle")}
                  </h1>
                  <SpeakButton
                    id="paths-header"
                    label={t("pathsTitle")}
                    text={`${t("pathsTitle")}. ${t("pathsDesc")}`}
                    size="md"
                  />
                </div>
                <p className="text-sm text-sandalwood leading-relaxed">
                  <HighlightableText id="paths-header" text={t("pathsDesc")} />
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <button
                  type="button"
                  onClick={handleReadEntirePathsPage}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-brass/50 bg-brass/10 hover:bg-brass/20 text-xs font-medium text-brass transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{t("readEntirePage")}</span>
                </button>

                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-sanctum-elevated border border-sanctum-border"
                  role="tablist"
                  aria-label="Filter sadhana types"
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={categoryFilter === cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        categoryFilter === cat
                          ? "bg-ivory text-sanctum"
                          : "text-sandalwood hover:text-ivory"
                      }`}
                    >
                      {categoryLabel(cat)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredTracks.map((rawTrack) => {
                const track = getLocalizedTrack(rawTrack);
                const tp = state.tracks[rawTrack.id];
                const tStats = computeTrackStats(tp);
                return (
                  <article
                    key={rawTrack.id}
                    className="group flex flex-col pb-8 border-b border-sanctum-border"
                  >
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-sanctum-elevated border border-sanctum-border mb-5">
                      <button
                        type="button"
                        onClick={() => setDetailTrack(rawTrack)}
                        className="absolute inset-0 w-full h-full cursor-pointer text-left"
                      >
                        <SacredImage
                          src={rawTrack.imagePath}
                          alt={track.title}
                          fallbackTitle={track.title}
                          className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ${
                            rawTrack.imagePath === HERO_IMAGE
                              ? "object-center"
                              : "object-[center_18%]"
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDarshanTarget({
                            src: rawTrack.imagePath,
                            title: track.title,
                            subtitle: track.subtitle,
                          })
                        }
                        aria-label={`Enlarge ${track.title}`}
                        className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-sanctum/70 hover:bg-sanctum/90 border border-white/15 hover:border-brass/60 text-ivory backdrop-blur-sm transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4 text-brass" />
                      </button>
                    </div>

                    <div className="text-xs text-ash mb-1.5">
                      {categoryLabel(rawTrack.category)}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {levelLabel(rawTrack.level)}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {tp.targetDays} {t("daysUnit")}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {rawTrack.steps.length} {t("stepsUnit")}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-2xl sm:text-[1.75rem] text-ivory leading-snug">
                        {track.title}
                      </h2>
                      <SpeakButton
                        id={`path-card-${rawTrack.id}`}
                        label={track.title}
                        text={`${track.title}. ${track.overview}`}
                        className="mt-1"
                      />
                    </div>
                    <p className="text-sm text-sandalwood mt-2.5 leading-relaxed flex-1">
                      <HighlightableText
                        id={`path-card-${rawTrack.id}`}
                        text={track.overview}
                      />
                    </p>

                    <div className="mt-5 space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono-tabular text-sandalwood">
                        <span className="inline-flex items-center gap-1.5">
                          {tStats.completedDays > 0 && (
                            <Check className="w-3.5 h-3.5 text-brass" />
                          )}
                          {t("daysCompletedCount", {
                            done: tStats.completedDays,
                            total: tp.targetDays,
                          })}
                        </span>
                        <span className="text-brass">{tStats.percentComplete}%</span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sanctum-border overflow-hidden">
                        <div
                          className="h-full bg-brass transition-all duration-300"
                          style={{ width: `${tStats.percentComplete}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-5 pt-5">
                      <button
                        type="button"
                        onClick={() => handleStartPractice(rawTrack.id)}
                        className="px-4 py-2 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t("startDay", { day: tp.activeDay })}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailTrack(rawTrack)}
                        className="text-xs text-sandalwood hover:text-ivory transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t("detailsAndSetup")}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === "practice" && (
          <DailyPracticeView
            track={activeRawTrack}
            trackProgress={activeTrackProgress}
            dayLog={activeDayLog}
            voiceSettings={state.voiceSettings}
            onSelectTrack={(id) => handleSelectTrack(id)}
            onSelectDay={handleSelectDay}
            onUpdateTargetDays={(days) =>
              handleUpdateTargetDays(activeRawTrack.id, days)
            }
            onToggleStepComplete={handleToggleStepComplete}
            onUpdateJapa={handleUpdateJapa}
            onUpdateNote={handleUpdateNote}
            onToggleDayComplete={() => handleToggleDayComplete()}
            onUpdateVoiceSettings={handleUpdateVoiceSettings}
            onOpenProgress={() => handleNavigate("progress")}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {activeTab === "progress" && (
          <ProgressView
            state={state}
            onSelectTrackAndDay={(id, day) => handleStartPractice(id, day)}
            onUpdateTargetDays={handleUpdateTargetDays}
            onToggleDayComplete={(id, day) => handleToggleDayComplete(id, day)}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      {/* Quiet, Reverent Editorial Footer with Language & Voice Settings trigger */}
      <footer className="border-t border-sanctum-border bg-sanctum mt-16">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-ash">
          <div className="space-y-1.5 max-w-xl">
            <div className="font-display text-lg text-ivory">{t("brandName")}</div>
            <p className="leading-relaxed">{t("footerDisclaimer")}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 text-brass hover:underline cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>
                {t("changeLanguage")}: {languageOption.nativeName}
              </span>
            </button>

            <a
              href={KALIPUTRA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sandalwood hover:text-brass transition-colors whitespace-nowrap"
            >
              <span>{t("footerRef")}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Track Preparation & Detail Modal */}
      <SadhanaDetailModal
        track={detailTrack}
        selectedDays={
          detailTrack
            ? state.tracks[detailTrack.id]?.targetDays || detailTrack.defaultDays
            : 21
        }
        onSelectDays={(days) => {
          if (detailTrack) {
            handleUpdateTargetDays(detailTrack.id, days);
          }
        }}
        onClose={() => setDetailTrack(null)}
        onStart={(id) => handleStartPractice(id)}
      />

      {/* Language & Voice Narration Settings Modal */}
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* Docked Global AI Audio Player */}
      <GlobalAudioPlayer onOpenSettings={() => setSettingsOpen(true)} />

      {/* Fullscreen Unobstructed Deity Darshan Viewer */}
      <DarshanLightbox
        target={darshanTarget}
        onClose={() => setDarshanTarget(null)}
      />
    </div>
  );
}
