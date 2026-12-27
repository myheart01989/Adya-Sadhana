import { useEffect, useState } from "react";
import { Check, Download, RotateCcw, ArrowRight, Volume2 } from "lucide-react";
import { AppProgressState, SadhanaTrack } from "../types/sadhana";
import { SADHANA_TRACKS, getPhaseForDay } from "../data/sadhanaData";
import { computeGlobalStats, computeTrackStats } from "../utils/storage";
import { useLanguage } from "../context/LanguageContext";
import { useNarration } from "../context/NarrationContext";
import { SpeakButton } from "./SpeakControls";

interface ProgressViewProps {
  state: AppProgressState;
  onSelectTrackAndDay: (sadhanaId: string, day: number) => void;
  onUpdateTargetDays: (sadhanaId: string, days: number) => void;
  onToggleDayComplete: (sadhanaId: string, day: number) => void;
  onResetAll: () => void;
}

export function ProgressView({
  state,
  onSelectTrackAndDay,
  onUpdateTargetDays,
  onToggleDayComplete,
  onResetAll,
}: ProgressViewProps) {
  const { t, getLocalizedTrack, ensureTrackTranslated } = useLanguage();
  const { speakQueue } = useNarration();

  const [selectedId, setSelectedId] = useState(state.activeSadhanaId);
  const [customDays, setCustomDays] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const rawTrack: SadhanaTrack =
    SADHANA_TRACKS.find((tItem) => tItem.id === selectedId) || SADHANA_TRACKS[0];
  const track = getLocalizedTrack(rawTrack);

  useEffect(() => {
    ensureTrackTranslated(rawTrack);
  }, [rawTrack, ensureTrackTranslated]);

  const tp = state.tracks[rawTrack.id];
  const stats = computeTrackStats(tp);
  const globalStats = computeGlobalStats(state);

  const dayNumbers = Array.from({ length: tp.targetDays }, (_, i) => i + 1);
  const activeNotes = dayNumbers
    .filter((d) => tp.days[d]?.note?.trim())
    .map((d) => ({ day: d, log: tp.days[d] }))
    .reverse();

  const handleApplyCustomDays = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(customDays, 10);
    if (Number.isFinite(num) && num >= 1 && num <= 365) {
      onUpdateTargetDays(rawTrack.id, num);
      setCustomDays("");
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `adya-sadhana-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReadProgressSummary = () => {
    speakQueue([
      {
        id: "progress-overview",
        label: t("progressTitle"),
        text: `${t("progressTitle")}. ${t("progressDesc")}`,
      },
      {
        id: "progress-stats",
        label: track.title,
        text: `${track.title}. ${t("daysCompletedCount", { done: stats.completedDays, total: tp.targetDays })}. ${t("currentStreakText", { days: stats.currentStreak })}. ${t("percentCompleteText", { percent: stats.percentComplete })}.`,
      },
      ...track.phases.map((p, idx) => ({
        id: `progress-phase-${idx}`,
        label: p.label,
        text: `${p.label}. ${p.guidance}`,
      })),
    ]);
  };

  return (
    <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 space-y-12">
      {/* Header & Utility Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sanctum-border">
        <div className="space-y-2">
          <div className="text-xs text-sandalwood">{t("progressKicker")}</div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-4xl sm:text-5xl text-ivory leading-tight">
              {t("progressTitle")}
            </h1>
            <SpeakButton
              id="progress-overview"
              label={t("progressTitle")}
              text={`${t("progressTitle")}. ${t("progressDesc")}`}
              size="md"
            />
          </div>
          <p className="text-sm text-sandalwood max-w-xl">{t("progressDesc")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReadProgressSummary}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-brass/50 bg-brass/10 hover:bg-brass/20 text-xs font-medium text-brass transition-colors cursor-pointer whitespace-nowrap"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{t("readEntirePage")}</span>
          </button>

          <button
            type="button"
            onClick={handleExportBackup}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sanctum-border hover:border-sanctum-border-strong text-xs font-medium text-ivory transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-brass" />
            <span>{t("exportBackup")}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sanctum-border hover:border-vermilion/60 text-xs font-medium text-sandalwood hover:text-ivory transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("resetProgress")}</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 rounded-lg bg-vermilion text-ivory text-xs font-medium cursor-pointer whitespace-nowrap"
              >
                {t("confirmReset")}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs text-sandalwood hover:text-ivory cursor-pointer whitespace-nowrap"
              >
                {t("cancel")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Global Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-6 border-b border-sanctum-border">
        <div>
          <div className="text-xs text-ash">{t("totalDaysCompleted")}</div>
          <div className="font-mono-tabular text-3xl text-ivory mt-1">
            {globalStats.totalCompletedDays}
          </div>
        </div>
        <div>
          <div className="text-xs text-ash">{t("bestStreak")}</div>
          <div className="font-mono-tabular text-3xl text-brass mt-1">
            {globalStats.bestStreak}{" "}
            <span className="text-base text-ash">{t("daysUnit")}</span>
          </div>
        </div>
        <div>
          <div className="text-xs text-ash">{t("totalMalasCompleted")}</div>
          <div className="font-mono-tabular text-3xl text-ivory mt-1">
            {globalStats.totalMalas}
          </div>
        </div>
        <div>
          <div className="text-xs text-ash">{t("totalMantrasChanted")}</div>
          <div className="font-mono-tabular text-3xl text-ivory mt-1">
            {globalStats.totalMantras.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Track Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {SADHANA_TRACKS.map((rawItem) => {
          const item = getLocalizedTrack(rawItem);
          const itemStats = computeTrackStats(state.tracks[rawItem.id]);
          const active = rawItem.id === rawTrack.id;
          return (
            <button
              key={rawItem.id}
              type="button"
              onClick={() => setSelectedId(rawItem.id)}
              className={`px-4 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-ivory text-sanctum"
                  : "bg-sanctum-elevated border border-sanctum-border text-sandalwood hover:text-ivory"
              }`}
            >
              <span>{item.title}</span>
              <span
                className={`ml-2 font-mono-tabular ${
                  active ? "text-sanctum/70" : "text-ash"
                }`}
              >
                {itemStats.completedDays}/{state.tracks[rawItem.id].targetDays}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Track Progress & Duration Config */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-3xl text-ivory">{track.title}</h2>
                <SpeakButton
                  id="progress-stats"
                  label={track.title}
                  text={`${track.title}. ${t("daysCompletedCount", { done: stats.completedDays, total: tp.targetDays })}. ${t("currentStreakText", { days: stats.currentStreak })}. ${t("percentCompleteText", { percent: stats.percentComplete })}.`}
                />
              </div>
              <p className="text-sm text-sandalwood mt-1">
                {t("daysCompletedCount", {
                  done: stats.completedDays,
                  total: tp.targetDays,
                })}
                <span className="mx-2 text-ash" aria-hidden="true">·</span>
                {t("currentStreakText", { days: stats.currentStreak })}
                <span className="mx-2 text-ash" aria-hidden="true">·</span>
                {t("percentCompleteText", { percent: stats.percentComplete })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTrackAndDay(rawTrack.id, tp.activeDay)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t("continueDayBtn", { day: tp.activeDay })}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full h-2 rounded-full bg-sanctum-border overflow-hidden">
            <div
              className="h-full bg-brass transition-all duration-300"
              style={{ width: `${stats.percentComplete}%` }}
            />
          </div>

          {/* Day Grid */}
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-sandalwood">
              <span>{t("dayGridLegend")}</span>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brass" /> {t("legendDone")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm border border-vermilion" />{" "}
                  {t("legendCurrent")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {dayNumbers.map((d) => {
                const entry = tp.days[d];
                const isDone = Boolean(entry?.completed);
                const isCurrent = d === tp.activeDay;
                return (
                  <div
                    key={d}
                    className={`relative rounded-lg border p-2 text-center transition-colors ${
                      isDone
                        ? "bg-brass/15 border-brass/70 text-ivory"
                        : isCurrent
                          ? "bg-sanctum-surface border-vermilion text-ivory"
                          : "bg-sanctum border-sanctum-border text-sandalwood hover:border-sanctum-border-strong"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectTrackAndDay(rawTrack.id, d)}
                      className="w-full cursor-pointer"
                    >
                      <div className="font-mono-tabular text-xs font-medium">
                        {d}
                      </div>
                      <div className="mt-1 h-4 flex items-center justify-center">
                        {isDone ? (
                          <Check className="w-3.5 h-3.5 text-brass" />
                        ) : entry?.completedMalas ? (
                          <span className="font-mono-tabular text-[10px] text-brass/80">
                            {entry.completedMalas}m
                          </span>
                        ) : (
                          <span className="text-[10px] text-ash/60">—</span>
                        )}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleDayComplete(rawTrack.id, d);
                      }}
                      className="sr-only"
                      aria-label={`Toggle completion for Day ${d}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Adjust Duration & Phases + Reflections */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6 space-y-4">
            <h3 className="font-display text-2xl text-ivory">
              {t("sadhanaDurationHeading")}
            </h3>
            <p className="text-xs text-sandalwood leading-relaxed">
              {t("sadhanaDurationDesc")}
            </p>
            <div className="flex flex-wrap gap-2">
              {rawTrack.dayPresets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onUpdateTargetDays(rawTrack.id, p)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer ${
                    tp.targetDays === p
                      ? "bg-brass text-sanctum font-medium"
                      : "bg-sanctum border border-sanctum-border text-sandalwood hover:text-ivory"
                  }`}
                >
                  {p}d
                </button>
              ))}
            </div>
            <form onSubmit={handleApplyCustomDays} className="flex gap-2 pt-1">
              <input
                type="number"
                min={1}
                max={365}
                value={customDays}
                onChange={(e) => setCustomDays(e.target.value)}
                placeholder={t("customDaysPlaceholder")}
                className="flex-1 h-9 px-3 rounded-lg bg-sanctum border border-sanctum-border text-xs text-ivory placeholder:text-ash/70 focus:outline-none focus-visible:ring-1 focus-visible:ring-brass"
              />
              <button
                type="submit"
                className="px-3.5 h-9 rounded-lg bg-sanctum-surface border border-sanctum-border-strong text-xs text-ivory hover:border-brass transition-colors cursor-pointer"
              >
                {t("setBtn")}
              </button>
            </form>
          </div>

          {/* Phases Overview */}
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6 space-y-4">
            <h3 className="font-display text-2xl text-ivory">
              {t("phasesHeading")}
            </h3>
            <div className="space-y-4 divide-y divide-sanctum-border">
              {track.phases.map((p, idx) => {
                const startDay = Math.max(
                  1,
                  Math.floor(p.startRatio * tp.targetDays) + 1
                );
                const endDay = Math.min(
                  tp.targetDays,
                  Math.ceil(p.endRatio * tp.targetDays)
                );
                const isActivePhase =
                  getPhaseForDay(track, tp.activeDay, tp.targetDays).label ===
                  p.label;
                return (
                  <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-sm font-medium ${
                          isActivePhase ? "text-brass" : "text-ivory"
                        }`}
                      >
                        {p.label}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono-tabular text-[11px] text-ash">
                          {startDay}–{endDay}
                        </span>
                        <SpeakButton
                          id={`progress-phase-${idx}`}
                          label={p.label}
                          text={`${p.label}. ${p.guidance}`}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-sandalwood mt-1 leading-relaxed">
                      {p.guidance}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Reflection Notes */}
          <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6 space-y-3">
            <h3 className="font-display text-2xl text-ivory">
              {t("journalHeading")}
            </h3>
            {activeNotes.length === 0 ? (
              <p className="text-xs text-ash leading-relaxed">
                {t("journalEmpty")}
              </p>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {activeNotes.map(({ day, log }) => (
                  <div
                    key={day}
                    className="pb-3 border-b border-sanctum-border last:border-b-0 last:pb-0"
                  >
                    <div className="text-[11px] font-mono-tabular text-brass mb-1 flex items-center justify-between gap-2">
                      <span>
                        Day {day}
                        {log.completedMalas > 0 &&
                          ` · ${log.completedMalas} ${t("malasWord")}`}
                      </span>
                      <SpeakButton
                        id={`journal-day-${day}`}
                        label={`Day ${day}`}
                        text={log.note}
                      />
                    </div>
                    <p className="text-xs text-sandalwood leading-relaxed whitespace-pre-wrap">
                      {log.note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
