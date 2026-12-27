import { useEffect } from "react";
import { X, Check, Globe, Volume2, Loader2 } from "lucide-react";
import { LANGUAGES } from "../i18n/languages";
import { useLanguage } from "../context/LanguageContext";
import { NarrationVoiceId, useNarration } from "../context/NarrationContext";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { language, setLanguage, isTranslating, t } = useLanguage();
  const { prefs, updatePrefs } = useNarration();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const voices: Array<{ id: NarrationVoiceId; label: string }> = [
    { id: "Kore", label: t("voiceKore") },
    { id: "Charon", label: t("voiceCharon") },
    { id: "Zephyr", label: t("voiceZephyr") },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t("settingsTitle")}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-sanctum-elevated border border-sanctum-border text-ivory p-6 sm:p-8 space-y-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-sanctum-border">
          <div>
            <h2 className="font-display text-3xl text-ivory">{t("settingsTitle")}</h2>
            <p className="text-xs text-sandalwood mt-1.5 leading-relaxed">
              {t("settingsSubtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="w-9 h-9 rounded-full bg-sanctum border border-sanctum-border flex items-center justify-center text-sandalwood hover:text-ivory hover:border-brass transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 9 Language Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-medium text-ivory inline-flex items-center gap-2">
              <Globe className="w-4 h-4 text-brass" />
              <span>{t("chooseLanguage")}</span>
            </h3>
            {isTranslating && (
              <span className="inline-flex items-center gap-1.5 text-xs text-brass">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{t("translatingLabel")}</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {LANGUAGES.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-brass/15 border-brass text-ivory"
                      : "bg-sanctum border-sanctum-border text-sandalwood hover:border-sanctum-border-strong hover:text-ivory"
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium leading-tight">{opt.nativeName}</div>
                    <div className="text-[11px] text-ash mt-0.5">{opt.name}</div>
                  </div>
                  {active && <Check className="w-4 h-4 text-brass shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Voice Controls */}
        <div className="space-y-5 pt-5 border-t border-sanctum-border">
          <div className="space-y-2.5">
            <h3 className="text-sm font-medium text-ivory inline-flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-brass" />
              <span>{t("voiceStyleTitle")}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {voices.map((v) => {
                const active = prefs.voiceId === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => updatePrefs({ voiceId: v.id })}
                    className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-brass text-sanctum border-brass"
                        : "bg-sanctum border-sanctum-border text-sandalwood hover:text-ivory"
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="text-xs text-sandalwood">{t("playbackSpeedTitle")}</div>
              <div className="inline-flex items-center gap-1 rounded-lg bg-sanctum border border-sanctum-border p-1">
                {SPEED_OPTIONS.map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => updatePrefs({ speed: spd })}
                    className={`px-3 py-1.5 rounded text-xs font-mono-tabular transition-colors cursor-pointer ${
                      prefs.speed === spd
                        ? "bg-brass text-sanctum font-medium"
                        : "text-sandalwood hover:text-ivory"
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-sandalwood">
                {t("playerVolume")}: <span className="font-mono-tabular text-ivory">{Math.round((prefs.muted ? 0 : prefs.volume) * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={prefs.muted ? 0 : prefs.volume}
                onChange={(e) =>
                  updatePrefs({ volume: Number(e.target.value), muted: false })
                }
                className="w-full accent-[#c89b4b] cursor-pointer mt-2"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <div className="text-sm text-ivory">{t("autoContinueTitle")}</div>
                <div className="text-xs text-ash">{t("autoContinueDesc")}</div>
              </div>
              <input
                type="checkbox"
                checked={prefs.autoContinue}
                onChange={(e) => updatePrefs({ autoContinue: e.target.checked })}
                className="mt-1 w-4 h-4 accent-[#c89b4b] cursor-pointer"
              />
            </label>

            <label className="flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <div className="text-sm text-ivory">{t("templeBellTitle")}</div>
                <div className="text-xs text-ash">{t("templeBellDesc")}</div>
              </div>
              <input
                type="checkbox"
                checked={prefs.bellBetweenSteps}
                onChange={(e) => updatePrefs({ bellBetweenSteps: e.target.checked })}
                className="mt-1 w-4 h-4 accent-[#c89b4b] cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-sanctum-border flex items-center justify-between gap-4">
          <p className="text-[11px] text-ash">{t("savedLanguageNote")}</p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {t("close")}
          </button>
        </div>
      </div>
    </div>
  );
}
