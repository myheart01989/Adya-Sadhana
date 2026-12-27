import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Check,
  Volume2,
  Loader2,
  Bell,
  Music,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe,
  Maximize2,
} from "lucide-react";
import { DarshanImageTarget, DarshanLightbox } from "./DarshanLightbox";
import {
  DayLogEntry,
  SadhanaTrack,
  TrackProgress,
  VoiceSettings,
} from "../types/sadhana";
import { SADHANA_TRACKS, getPhaseForDay } from "../data/sadhanaData";
import { SacredImage } from "./SacredImage";
import { JapaCounter } from "./JapaCounter";
import { HighlightableText, SpeakButton } from "./SpeakControls";
import { useLanguage } from "../context/LanguageContext";
import { useNarration } from "../context/NarrationContext";
import {
  playTempleBell,
  startAmbientDrone,
  stopAmbientDrone,
} from "../utils/audioSynth";

interface DailyPracticeViewProps {
  track: SadhanaTrack;
  trackProgress: TrackProgress;
  dayLog: DayLogEntry;
  voiceSettings: VoiceSettings;
  onSelectTrack: (sadhanaId: string) => void;
  onSelectDay: (day: number) => void;
  onUpdateTargetDays: (days: number) => void;
  onToggleStepComplete: (stepId: string) => void;
  onUpdateJapa: (beads: number, malas: number) => void;
  onUpdateNote: (note: string) => void;
  onToggleDayComplete: () => void;
  onUpdateVoiceSettings: (patch: Partial<VoiceSettings>) => void;
  onOpenProgress: () => void;
  onOpenSettings: () => void;
}

export function DailyPracticeView({
  track: rawTrack,
  trackProgress,
  dayLog,
  voiceSettings,
  onSelectTrack,
  onSelectDay,
  onUpdateTargetDays,
  onToggleStepComplete,
  onUpdateJapa,
  onUpdateNote,
  onToggleDayComplete,
  onUpdateVoiceSettings,
  onOpenProgress,
  onOpenSettings,
}: DailyPracticeViewProps) {
  const {
    languageOption,
    t,
    getLocalizedTrack,
    ensureTrackTranslated,
    isTrackTranslating,
  } = useLanguage();
  const narration = useNarration();

  const [stepIndex, setStepIndex] = useState(0);
  const [showTranscript, setShowTranscript] = useState(true);
  const [showPrepDrawer, setShowPrepDrawer] = useState(false);
  const [darshanTarget, setDarshanTarget] = useState<DarshanImageTarget | null>(null);

  const track = getLocalizedTrack(rawTrack);
  const translating = isTrackTranslating(rawTrack.id);

  // Translate this track automatically when selected or language changes
  useEffect(() => {
    ensureTrackTranslated(rawTrack);
  }, [rawTrack, ensureTrackTranslated]);

  // Reset to first incomplete step when switching tracks
  useEffect(() => {
    narration.stop();
    const firstIncomplete = rawTrack.steps.findIndex(
      (s) => !dayLog.completedStepIds.includes(s.id)
    );
    setStepIndex(firstIncomplete >= 0 ? firstIncomplete : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawTrack.id]);

  // Keep ambient drone synchronized with settings
  useEffect(() => {
    if (voiceSettings.ambientDrone) {
      startAmbientDrone();
    } else {
      stopAmbientDrone();
    }
  }, [voiceSettings.ambientDrone]);

  const currentStep = track.steps[stepIndex] || track.steps[0];
  const activeDay = trackProgress.activeDay;
  const phase = getPhaseForDay(track, activeDay, trackProgress.targetDays);
  const isCurrentStepDone = dayLog.completedStepIds.includes(currentStep.id);
  const completedStepsCount = track.steps.filter((s) =>
    dayLog.completedStepIds.includes(s.id)
  ).length;
  const stepProgressPct = Math.round(
    (completedStepsCount / Math.max(1, track.steps.length)) * 100
  );

  const stepAudioId = `step:${rawTrack.id}:${currentStep.id}`;
  const isThisStepActive = narration.isItemActive(stepAudioId);
  const isLoadingAudio = isThisStepActive && narration.status === "loading";
  const isPlayingAudio = isThisStepActive && narration.status === "playing";
  const isPausedAudio = isThisStepActive && narration.status === "paused";

  const handleStepChange = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= track.steps.length) return;
    setStepIndex(nextIndex);
    if (narration.prefs.bellBetweenSteps) {
      playTempleBell("soft");
    }
  };

  const handlePlayCurrentStep = () => {
    narration.speakItem({
      id: stepAudioId,
      label: `${currentStep.order}. ${currentStep.title}`,
      text: currentStep.voiceScript,
    });
  };

  const handleReadAllSteps = () => {
    const queueItems = track.steps.map((s) => ({
      id: `step:${rawTrack.id}:${s.id}`,
      label: `${s.order}. ${s.title}`,
      text: `${s.title}. ${s.voiceScript}`,
    }));
    narration.speakQueue(queueItems, stepIndex);
  };

  const handleMarkDayComplete = () => {
    if (!dayLog.completed) {
      playTempleBell("resonant");
    }
    onToggleDayComplete();
  };

  return (
    <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-10">
      {/* Compact Session Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-sanctum-border">
        <div className="space-y-2">
          <div className="text-xs text-sandalwood flex items-center gap-2 flex-wrap">
            <span>{t("practiceRoomLabel")}</span>
            <span className="text-ash" aria-hidden="true">·</span>
            <span>{track.bestTime}</span>
            <span className="text-ash" aria-hidden="true">·</span>
            <span>{track.direction}</span>
            {translating && (
              <span className="inline-flex items-center gap-1.5 text-brass ml-1">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>{t("translatingLabel")}</span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-4xl sm:text-5xl text-ivory tracking-tight leading-tight text-balance">
              {track.title}
            </h1>
            <SpeakButton
              id={`track-header-${rawTrack.id}`}
              label={track.title}
              text={`${track.title}. ${phase.label}. ${phase.guidance}`}
              size="md"
            />
          </div>
          <p className="text-sm text-sandalwood max-w-2xl">
            <HighlightableText
              id={`track-header-${rawTrack.id}`}
              text={`${phase.label} — ${phase.guidance}`}
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language button */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="h-10 px-3.5 rounded-lg bg-sanctum-elevated border border-sanctum-border hover:border-brass/60 text-xs text-ivory inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-brass" />
            <span>{languageOption.nativeName}</span>
          </button>

          {/* Sadhana Selector */}
          <label className="sr-only" htmlFor="practice-track-select">
            Select Sadhana Practice
          </label>
          <select
            id="practice-track-select"
            value={rawTrack.id}
            onChange={(e) => onSelectTrack(e.target.value)}
            className="h-10 px-3 rounded-lg bg-sanctum-elevated border border-sanctum-border text-sm text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-brass cursor-pointer"
          >
            {SADHANA_TRACKS.map((item) => {
              const loc = getLocalizedTrack(item);
              return (
                <option key={item.id} value={item.id} className="bg-sanctum text-ivory">
                  {loc.title}
                </option>
              );
            })}
          </select>

          {/* Day Selector */}
          <div className="inline-flex items-center h-10 rounded-lg bg-sanctum-elevated border border-sanctum-border overflow-hidden">
            <button
              type="button"
              onClick={() => onSelectDay(Math.max(1, activeDay - 1))}
              disabled={activeDay <= 1}
              className="px-2.5 h-full text-sandalwood hover:text-ivory disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="Previous day"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="px-3 text-xs font-mono-tabular text-ivory whitespace-nowrap">
              {activeDay} / {trackProgress.targetDays}
            </div>
            <button
              type="button"
              onClick={() =>
                onSelectDay(Math.min(trackProgress.targetDays, activeDay + 1))
              }
              disabled={activeDay >= trackProgress.targetDays}
              className="px-2.5 h-full text-sandalwood hover:text-ivory disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="Next day"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPrepDrawer((prev) => !prev)}
            className="h-10 px-4 rounded-lg border border-sanctum-border hover:border-sanctum-border-strong text-xs font-medium text-sandalwood hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <span>{t("altarSetupBtn")}</span>
            {showPrepDrawer ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Altar Prep & Duration Strip */}
      {showPrepDrawer && (
        <div className="py-6 border-b border-sanctum-border grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center gap-2.5">
              <h3 className="font-display text-2xl text-ivory">{t("prepHeading")}</h3>
              <SpeakButton
                id={`prep-${rawTrack.id}`}
                label={t("prepHeading")}
                text={track.preparationItems.join(". ")}
              />
            </div>
            <ul className="space-y-2 text-sm text-sandalwood">
              {track.preparationItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-xs text-brass mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-display text-2xl text-ivory">{t("durationHeading")}</h3>
            <p className="text-xs text-ash leading-relaxed">{t("durationHelp")}</p>
            <div className="flex flex-wrap gap-2">
              {rawTrack.dayPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onUpdateTargetDays(preset)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer whitespace-nowrap ${
                    trackProgress.targetDays === preset
                      ? "bg-brass text-sanctum font-medium"
                      : "bg-sanctum-elevated border border-sanctum-border text-sandalwood hover:text-ivory"
                  }`}
                >
                  {preset} {t("daysUnit")}
                </button>
              ))}
            </div>
            <div className="pt-2 text-xs text-ash">
              {t("targetJapaToday", { day: activeDay })}{" "}
              <span className="text-ivory font-mono-tabular">
                {phase.recommendedMalas}{" "}
                {phase.recommendedMalas === 1 ? t("malaWord") : t("malasWord")} (
                {phase.recommendedMalas * 108} {t("chantsWord")})
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Two-Zone Ritual Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 items-start">
        {/* Left / Dominant Interactive Ritual Stage */}
        <div className="lg:col-span-8 space-y-6">
          {/* Large Sacred Darshan Frame */}
          <div
            className="relative rounded-xl overflow-hidden border border-sanctum-border bg-sanctum h-[460px] sm:h-[560px] lg:h-[640px] cursor-zoom-in group"
            onClick={() =>
              setDarshanTarget({
                src: rawTrack.imagePath,
                title: track.title,
                subtitle: track.deityFocus,
              })
            }
          >
            <SacredImage
              src={rawTrack.imagePath}
              alt={track.title}
              fallbackTitle={track.title}
              className="w-full h-full object-cover object-[center_18%] group-hover:scale-[1.015] transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sanctum/92 via-sanctum/18 to-transparent" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDarshanTarget({
                  src: rawTrack.imagePath,
                  title: track.title,
                  subtitle: track.deityFocus,
                });
              }}
              aria-label="Open full-screen darshan"
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sanctum/75 backdrop-blur-sm border border-ivory/20 text-xs text-ivory hover:border-brass transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-brass" />
              <span>Full Darshan</span>
            </button>
            <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs text-brass font-mono-tabular mb-1.5">
                  {t("stepLabel", {
                    order: currentStep.order,
                    total: track.steps.length,
                  })}
                  <span className="mx-2 text-ivory/40" aria-hidden="true">·</span>
                  {currentStep.durationMinutes} {t("minUnit")}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-ivory leading-tight">
                  {currentStep.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onToggleStepComplete(currentStep.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCurrentStepDone
                    ? "bg-brass text-sanctum"
                    : "bg-sanctum/80 backdrop-blur-sm border border-ivory/25 text-ivory hover:border-brass"
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isCurrentStepDone ? t("stepCompleted") : t("markStepDone")}</span>
              </button>
            </div>
          </div>

          {/* Inline Voice Guidance Action Bar */}
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlayCurrentStep}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isLoadingAudio ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isPlayingAudio ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span>
                  {isLoadingAudio
                    ? t("preparingVoice")
                    : isPlayingAudio
                      ? t("pauseGuidance")
                      : isPausedAudio
                        ? t("resumeVoice")
                        : t("playVoiceGuide")}
                </span>
              </button>

              <button
                type="button"
                onClick={handleReadAllSteps}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-brass/50 bg-brass/10 hover:bg-brass/20 text-brass text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t("readAllSteps")}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() =>
                  narration.updatePrefs({
                    autoContinue: !narration.prefs.autoContinue,
                  })
                }
                className={`transition-colors cursor-pointer whitespace-nowrap ${
                  narration.prefs.autoContinue
                    ? "text-brass"
                    : "text-ash hover:text-ivory"
                }`}
              >
                {t("autoAdvanceLabel")}:{" "}
                {narration.prefs.autoContinue ? t("onWord") : t("offWord")}
              </button>

              <button
                type="button"
                onClick={() => {
                  playTempleBell("soft");
                  narration.updatePrefs({
                    bellBetweenSteps: !narration.prefs.bellBetweenSteps,
                  });
                }}
                className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  narration.prefs.bellBetweenSteps
                    ? "text-brass"
                    : "text-ash hover:text-ivory"
                }`}
              >
                <Bell className="w-3.5 h-3.5" />
                <span>
                  {t("bellLabel")}:{" "}
                  {narration.prefs.bellBetweenSteps ? t("onWord") : t("offWord")}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateVoiceSettings({
                    ambientDrone: !voiceSettings.ambientDrone,
                  })
                }
                className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  voiceSettings.ambientDrone
                    ? "text-brass"
                    : "text-ash hover:text-ivory"
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>
                  {t("droneLabel")}:{" "}
                  {voiceSettings.ambientDrone ? t("onWord") : t("offWord")}
                </span>
              </button>
            </div>
          </div>

          {/* Step Instruction Content with Speaker Icons & Sentence Highlighting */}
          <div className="space-y-6 pt-2">
            <div className="flex items-start gap-3">
              <p className="text-base sm:text-lg text-ivory/95 leading-relaxed max-w-[68ch] flex-1">
                <HighlightableText
                  id={`summary:${rawTrack.id}:${currentStep.id}`}
                  text={currentStep.summary}
                />
              </p>
              <SpeakButton
                id={`summary:${rawTrack.id}:${currentStep.id}`}
                label={currentStep.title}
                text={currentStep.summary}
              />
            </div>

            {currentStep.mantra && (
              <div className="py-5 border-y border-sanctum-border space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs text-ash">{t("sacredMantraHeading")}</div>
                  <SpeakButton
                    id={`mantra:${rawTrack.id}:${currentStep.id}`}
                    label={t("sacredMantraHeading")}
                    text={`${currentStep.mantra}. ${currentStep.mantraMeaning || ""}`}
                  />
                </div>
                <p className="font-display text-2xl sm:text-3xl text-brass leading-snug">
                  <HighlightableText
                    id={`mantra:${rawTrack.id}:${currentStep.id}`}
                    text={currentStep.mantra}
                  />
                </p>
                {currentStep.mantraMeaning && (
                  <p className="text-sm text-sandalwood italic">
                    {currentStep.mantraMeaning}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentStep.mudraOrPosture && (
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h4 className="text-xs text-ash">{t("postureHeading")}</h4>
                    <SpeakButton
                      id={`mudra:${rawTrack.id}:${currentStep.id}`}
                      label={t("postureHeading")}
                      text={currentStep.mudraOrPosture}
                    />
                  </div>
                  <p className="text-sm text-ivory/90 leading-relaxed">
                    <HighlightableText
                      id={`mudra:${rawTrack.id}:${currentStep.id}`}
                      text={currentStep.mudraOrPosture}
                    />
                  </p>
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <h4 className="text-xs text-ash">{t("beginnerGuidanceHeading")}</h4>
                  <SpeakButton
                    id={`tip:${rawTrack.id}:${currentStep.id}`}
                    label={t("beginnerGuidanceHeading")}
                    text={currentStep.beginnerTip}
                  />
                </div>
                <p className="text-sm text-ivory/90 leading-relaxed">
                  <HighlightableText
                    id={`tip:${rawTrack.id}:${currentStep.id}`}
                    text={currentStep.beginnerTip}
                  />
                </p>
              </div>
            </div>

            {/* Spoken Script Transcript with Real-Time Sentence Highlight */}
            <div className="pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-sandalwood hover:text-ivory transition-colors cursor-pointer"
                >
                  <span>
                    {showTranscript ? t("hideTranscript") : t("showTranscript")}
                  </span>
                  {showTranscript ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
                <SpeakButton
                  id={stepAudioId}
                  label={currentStep.title}
                  text={currentStep.voiceScript}
                />
              </div>
              {showTranscript && (
                <p className="mt-3 text-sm sm:text-base text-sandalwood leading-relaxed max-w-[70ch]">
                  <HighlightableText
                    id={stepAudioId}
                    text={currentStep.voiceScript}
                  />
                </p>
              )}
            </div>

            {/* Embedded 108-Bead Japa Counter on Japa steps */}
            {currentStep.isJapaStep && (
              <div className="pt-2">
                <JapaCounter
                  beads={dayLog.japaBeads}
                  completedMalas={dayLog.completedMalas}
                  recommendedMalas={phase.recommendedMalas}
                  mantraLabel={currentStep.mantra || "Nama Japa"}
                  onChange={onUpdateJapa}
                />
              </div>
            )}

            {/* Step Navigation Footer */}
            <div className="flex items-center justify-between pt-6 border-t border-sanctum-border">
              <button
                type="button"
                onClick={() => handleStepChange(stepIndex - 1)}
                disabled={stepIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-sanctum-border text-sm text-ivory hover:border-sanctum-border-strong disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t("previousStep")}</span>
              </button>

              <div className="font-mono-tabular text-xs text-ash hidden sm:block">
                {stepIndex + 1} / {track.steps.length}
              </div>

              {stepIndex < track.steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (!isCurrentStepDone) {
                      onToggleStepComplete(currentStep.id);
                    }
                    handleStepChange(stepIndex + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-sanctum-surface hover:bg-sanctum-border border border-sanctum-border-strong text-sm text-ivory transition-colors cursor-pointer"
                >
                  <span>{t("nextStep")}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleMarkDayComplete}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-sm font-medium transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {dayLog.completed
                      ? t("stepCompleted")
                      : t("completeDayBtn", { day: activeDay })}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right / Step Checklist & Daily Reflection Rail */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-ash">
                  {t("dayProgressLabel", { day: activeDay })}
                </div>
                <div className="font-display text-2xl text-ivory mt-0.5">
                  {t("stepsCountSummary", {
                    done: completedStepsCount,
                    total: track.steps.length,
                  })}
                </div>
              </div>
              <span className="font-mono-tabular text-sm text-brass">
                {stepProgressPct}%
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-sanctum-border overflow-hidden">
              <div
                className="h-full bg-brass transition-all duration-300"
                style={{ width: `${stepProgressPct}%` }}
              />
            </div>

            <ol className="divide-y divide-sanctum-border">
              {track.steps.map((step, idx) => {
                const done = dayLog.completedStepIds.includes(step.id);
                const active = idx === stepIndex;
                return (
                  <li key={step.id} className="py-2.5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleStepComplete(step.id)}
                      aria-label={
                        done
                          ? `Mark ${step.title} incomplete`
                          : `Mark ${step.title} complete`
                      }
                      className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                        done
                          ? "bg-brass border-brass text-sanctum"
                          : "border-sanctum-border-strong hover:border-brass text-transparent"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStepChange(idx)}
                      className="flex-1 text-left min-w-0 cursor-pointer group"
                    >
                      <div
                        className={`text-sm truncate transition-colors ${
                          active
                            ? "text-brass font-medium"
                            : done
                              ? "text-sandalwood line-through decoration-ash/50"
                              : "text-ivory/90 group-hover:text-ivory"
                        }`}
                      >
                        {step.order}. {step.title}
                      </div>
                    </button>

                    <SpeakButton
                      id={`step:${rawTrack.id}:${step.id}`}
                      label={`${step.order}. ${step.title}`}
                      text={step.voiceScript}
                    />
                  </li>
                );
              })}
            </ol>

            <button
              type="button"
              onClick={handleMarkDayComplete}
              className={`w-full py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${
                dayLog.completed
                  ? "bg-sanctum-surface border border-brass text-brass hover:bg-sanctum-border"
                  : "bg-vermilion hover:bg-vermilion-hover text-ivory"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {dayLog.completed
                  ? t("dayCompleteUndoBtn", { day: activeDay })
                  : t("markDayCompleteBtn", { day: activeDay })}
              </span>
            </button>
          </div>

          {/* Daily Sankalpa / Reflection Note */}
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-ivory">
                {t("reflectionHeading", { day: activeDay })}
              </h3>
              <button
                type="button"
                onClick={onOpenProgress}
                className="text-xs text-brass hover:underline cursor-pointer"
              >
                {t("viewAllDays")}
              </button>
            </div>
            <textarea
              value={dayLog.note}
              onChange={(e) => onUpdateNote(e.target.value)}
              rows={4}
              placeholder={t("reflectionPlaceholder")}
              className="w-full rounded-lg bg-sanctum border border-sanctum-border px-3.5 py-2.5 text-sm text-ivory placeholder:text-ash/70 focus:outline-none focus-visible:ring-1 focus-visible:ring-brass resize-none"
            />
            <p className="text-[11px] text-ash">
              {t("reflectionSavedLocally", { day: activeDay })}
            </p>
          </div>
        </aside>
      </div>
      <DarshanLightbox
        target={darshanTarget}
        onClose={() => setDarshanTarget(null)}
      />
    </section>
  );
}
