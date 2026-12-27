import { useEffect, useState } from "react";
import { X, ArrowRight, Volume2, Loader2, Maximize2 } from "lucide-react";
import { SadhanaTrack } from "../types/sadhana";
import { SacredImage } from "./SacredImage";
import { DarshanLightbox } from "./DarshanLightbox";
import { useLanguage } from "../context/LanguageContext";
import { useNarration } from "../context/NarrationContext";
import { HighlightableText, SpeakButton } from "./SpeakControls";

interface SadhanaDetailModalProps {
  track: SadhanaTrack | null;
  selectedDays: number;
  onSelectDays: (days: number) => void;
  onClose: () => void;
  onStart: (sadhanaId: string) => void;
}

export function SadhanaDetailModal({
  track,
  selectedDays,
  onSelectDays,
  onClose,
  onStart,
}: SadhanaDetailModalProps) {
  const { t, getLocalizedTrack, ensureTrackTranslated, isTrackTranslating } =
    useLanguage();
  const { speakQueue } = useNarration();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!track) return;
    ensureTrackTranslated(track);
  }, [track, ensureTrackTranslated]);

  useEffect(() => {
    if (!track) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [track, onClose]);

  if (!track) return null;

  const localized = getLocalizedTrack(track);
  const translating = isTrackTranslating(track.id);

  const categoryLabel =
    track.category === "Foundation"
      ? t("catFoundation")
      : track.category === "Bhairava Path"
        ? t("catBhairava")
        : track.category === "Dasha Mahavidya"
          ? t("catMahavidya")
          : track.category === "Shiva, Vishnu & Hanuman"
            ? t("catDeities")
            : t("catKali");

  const levelLabel =
    track.level === "Beginner"
      ? t("lvlBeginner")
      : track.level === "Dedicated"
        ? t("lvlDedicated")
        : t("lvlAdvanced");

  const handleReadEntireModal = () => {
    speakQueue([
      {
        id: `modal-${track.id}-overview`,
        label: localized.title,
        text: `${localized.title}. ${localized.overview}`,
      },
      {
        id: `modal-${track.id}-prep`,
        label: t("prepHeading"),
        text: `${t("prepHeading")}. ${localized.preparationItems.join(". ")}`,
      },
      {
        id: `modal-${track.id}-guide`,
        label: t("coreGuidelinesHeading"),
        text: `${t("coreGuidelinesHeading")}. ${localized.essentialGuidelines.join(". ")}`,
      },
      ...localized.steps.map((s) => ({
        id: `modal-${track.id}-step-${s.id}`,
        label: `${s.order}. ${s.title}`,
        text: `${s.title}. ${s.summary}`,
      })),
    ]);
  };

  return (
    <>
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={localized.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl bg-sanctum-elevated border border-sanctum-border text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative h-[420px] sm:h-[520px] bg-sanctum overflow-hidden cursor-zoom-in group"
          onClick={() => setLightboxOpen(true)}
        >
          <SacredImage
            src={track.imagePath}
            alt={localized.title}
            fallbackTitle={localized.title}
            className="w-full h-full object-cover object-[center_18%] group-hover:scale-[1.02] transition-transform duration-500"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sanctum-elevated via-sanctum/20 to-transparent" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              aria-label="Enlarge deity image"
              className="w-10 h-10 rounded-full bg-sanctum/80 border border-ivory/20 flex items-center justify-center text-ivory hover:border-brass transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label={t("close")}
              className="w-10 h-10 rounded-full bg-sanctum/80 border border-ivory/20 flex items-center justify-center text-ivory hover:border-brass transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute bottom-5 left-6 right-6">
            <div className="text-xs text-brass mb-1 flex items-center gap-2 flex-wrap">
              <span>{categoryLabel}</span>
              <span className="text-ivory/40" aria-hidden="true">·</span>
              <span>{levelLabel}</span>
              <span className="text-ivory/40" aria-hidden="true">·</span>
              <span>
                {track.dailyMinutes} {t("minUnit")}
              </span>
              {translating && (
                <span className="inline-flex items-center gap-1 text-brass ml-2">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>{t("translatingLabel")}</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-3xl sm:text-4xl text-ivory">
                {localized.title}
              </h2>
              <SpeakButton
                id={`modal-${track.id}-overview`}
                label={localized.title}
                text={`${localized.title}. ${localized.overview}`}
                size="md"
              />
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleReadEntireModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-brass/50 bg-brass/10 hover:bg-brass/20 text-xs font-medium text-brass transition-colors cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{t("readEntirePage")}</span>
            </button>
          </div>

          <p className="text-sm sm:text-base text-sandalwood leading-relaxed">
            <HighlightableText
              id={`modal-${track.id}-overview`}
              text={localized.overview}
            />
          </p>

          {/* Choose Duration */}
          <div className="py-5 border-y border-sanctum-border space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-xl text-ivory">
                {t("selectCycleDuration")}
              </h3>
              <span className="text-xs font-mono-tabular text-ash">
                {t("defaultDaysLabel", { days: track.defaultDays })}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {track.dayPresets.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onSelectDays(d)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer ${
                    selectedDays === d
                      ? "bg-brass text-sanctum font-medium"
                      : "bg-sanctum border border-sanctum-border text-sandalwood hover:text-ivory"
                  }`}
                >
                  {d} {t("daysUnit")}
                </button>
              ))}
            </div>
          </div>

          {/* Step Sequence Preview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <h3 className="font-display text-2xl text-ivory">
                {t("stepSequenceTitle", { count: localized.steps.length })}
              </h3>
              <SpeakButton
                id={`modal-${track.id}-steps`}
                label={t("stepSequenceTitle", { count: localized.steps.length })}
                text={localized.steps
                  .map((s) => `${s.order}. ${s.title}. ${s.summary}`)
                  .join(" ")}
              />
            </div>
            <ol className="divide-y divide-sanctum-border">
              {localized.steps.map((step) => (
                <li
                  key={step.id}
                  className="py-3 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-2.5 flex-1">
                    <SpeakButton
                      id={`modal-${track.id}-step-${step.id}`}
                      label={`${step.order}. ${step.title}`}
                      text={`${step.title}. ${step.summary}`}
                      className="mt-0.5"
                    />
                    <div>
                      <div className="text-sm text-ivory font-medium">
                        {step.order}. {step.title}
                      </div>
                      <p className="text-xs text-sandalwood mt-0.5 leading-relaxed">
                        <HighlightableText
                          id={`modal-${track.id}-step-${step.id}`}
                          text={step.summary}
                        />
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs text-ash shrink-0 mt-0.5">
                    {step.durationMinutes} {t("minUnit")}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Preparation & Guidelines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <h4 className="font-display text-xl text-ivory">
                  {t("prepHeading")}
                </h4>
                <SpeakButton
                  id={`modal-${track.id}-prep`}
                  label={t("prepHeading")}
                  text={localized.preparationItems.join(". ")}
                />
              </div>
              <ul className="space-y-1.5 text-xs text-sandalwood leading-relaxed">
                {localized.preparationItems.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <h4 className="font-display text-xl text-ivory">
                  {t("coreGuidelinesHeading")}
                </h4>
                <SpeakButton
                  id={`modal-${track.id}-guide`}
                  label={t("coreGuidelinesHeading")}
                  text={localized.essentialGuidelines.join(". ")}
                />
              </div>
              <ul className="space-y-1.5 text-xs text-sandalwood leading-relaxed">
                {localized.essentialGuidelines.map((g, i) => (
                  <li key={i}>• {g}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-sanctum-border flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-ash">
              {t("referencePrefix")} {localized.sourceReference}
            </div>
            <button
              type="button"
              onClick={() => onStart(track.id)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t("startVoiceGuidedCta")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
    <DarshanLightbox
      target={
        lightboxOpen
          ? {
              src: track.imagePath,
              title: localized.title,
              subtitle: localized.deityFocus,
            }
          : null
      }
      onClose={() => setLightboxOpen(false)}
    />
    </>
  );
}
