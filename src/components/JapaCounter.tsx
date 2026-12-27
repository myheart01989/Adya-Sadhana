import { RotateCcw, Plus } from "lucide-react";
import { playBeadClick, playTempleBell } from "../utils/audioSynth";
import { useLanguage } from "../context/LanguageContext";
import { SpeakButton } from "./SpeakControls";

interface JapaCounterProps {
  beads: number;
  completedMalas: number;
  recommendedMalas: number;
  mantraLabel: string;
  onChange: (nextBeads: number, nextMalas: number) => void;
}

const TOTAL_BEADS = 108;
const RING_RADIUS = 56;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function JapaCounter({
  beads,
  completedMalas,
  recommendedMalas,
  mantraLabel,
  onChange,
}: JapaCounterProps) {
  const { t } = useLanguage();
  const progress = Math.min(1, beads / TOTAL_BEADS);
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);
  const totalCount = completedMalas * TOTAL_BEADS + beads;

  const targetText =
    recommendedMalas === 1
      ? `1 ${t("malaWord")}`
      : `${recommendedMalas} ${t("malasWord")}`;

  const handleCountBead = () => {
    const next = beads + 1;
    if (next >= TOTAL_BEADS) {
      playTempleBell("resonant");
      onChange(0, completedMalas + 1);
    } else {
      const isQuarter = next === 27 || next === 54 || next === 81;
      playBeadClick(isQuarter);
      onChange(next, completedMalas);
    }
  };

  const handleAddFullMala = () => {
    playTempleBell("resonant");
    onChange(beads, completedMalas + 1);
  };

  const handleReset = () => {
    onChange(0, 0);
  };

  return (
    <div className="bg-sanctum-elevated border border-sanctum-border rounded-xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <h4 className="font-display text-2xl text-ivory">{t("japaTitle")}</h4>
            <SpeakButton
              id="japa-counter-help"
              label={t("japaTitle")}
              text={`${t("japaTitle")}. ${mantraLabel}. ${t("japaNote")}`}
            />
          </div>
          <p className="text-xs text-sandalwood mt-1">
            {mantraLabel}
            <span className="mx-2 text-ash" aria-hidden="true">·</span>
            {t("japaTarget", { count: targetText })}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-sandalwood font-mono-tabular">
          <span>{t("japaTotal", { count: totalCount.toLocaleString() })}</span>
          {(beads > 0 || completedMalas > 0) && (
            <button
              type="button"
              onClick={handleReset}
              className="ml-2 inline-flex items-center gap-1.5 text-ash hover:text-ivory transition-colors cursor-pointer whitespace-nowrap"
              title={t("reset")}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("reset")}</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-8">
        <button
          type="button"
          onClick={handleCountBead}
          className="group relative w-36 h-36 rounded-full flex items-center justify-center bg-sanctum border border-sanctum-border hover:border-brass/70 active:scale-[0.98] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brass shrink-0"
          aria-label={t("countBead")}
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 132 132"
            aria-hidden="true"
          >
            <circle
              cx="66"
              cy="66"
              r={RING_RADIUS}
              fill="none"
              stroke="#2e2622"
              strokeWidth="4"
            />
            <circle
              cx="66"
              cy="66"
              r={RING_RADIUS}
              fill="none"
              stroke="#c89b4b"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="transition-all duration-150"
            />
          </svg>
          <div className="relative text-center select-none">
            <div className="font-mono-tabular text-3xl font-medium text-ivory leading-none">
              {beads}
            </div>
            <div className="font-mono-tabular text-[11px] text-ash mt-1">
              {t("of108")}
            </div>
          </div>
        </button>

        <div className="flex-1 w-full space-y-4">
          <div className="grid grid-cols-2 gap-4 pb-4 border-b border-sanctum-border">
            <div>
              <div className="text-xs text-ash">{t("malasCompleted")}</div>
              <div className="font-mono-tabular text-2xl text-ivory mt-1">
                {completedMalas}
                <span className="text-sm text-ash"> / {recommendedMalas}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-ash">{t("currentBead")}</div>
              <div className="font-mono-tabular text-2xl text-brass mt-1">
                {beads}
                <span className="text-sm text-ash"> / 108</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCountBead}
              className="px-5 py-2.5 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t("countBead")}
            </button>
            <button
              type="button"
              onClick={handleAddFullMala}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-sanctum-border-strong hover:border-brass/60 text-ivory text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 text-brass" />
              <span>{t("log108Mala")}</span>
            </button>
          </div>

          <p className="text-xs text-ash leading-relaxed">{t("japaNote")}</p>
        </div>
      </div>
    </div>
  );
}
