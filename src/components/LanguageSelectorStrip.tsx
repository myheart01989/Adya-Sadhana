import { Globe, Loader2, Check } from "lucide-react";
import { LANGUAGES } from "../i18n/languages";
import { useLanguage } from "../context/LanguageContext";

interface LanguageSelectorStripProps {
  onOpenSettings?: () => void;
}

/**
 * Clean, scannable 9-language strip rendered on the homepage so seekers
 * can switch the entire site and AI voice narration in one tap.
 */
export function LanguageSelectorStrip({ onOpenSettings }: LanguageSelectorStripProps) {
  const { language, setLanguage, isTranslating, t } = useLanguage();

  return (
    <div className="bg-sanctum border-b border-sanctum-border">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-sandalwood shrink-0">
          {isTranslating ? (
            <Loader2 className="w-3.5 h-3.5 text-brass animate-spin" />
          ) : (
            <Globe className="w-3.5 h-3.5 text-brass" />
          )}
          <span className="font-medium text-ivory whitespace-nowrap">
            {isTranslating ? t("translatingLabel") : t("chooseLanguage")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t("chooseLanguage")}>
          {LANGUAGES.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-brass text-sanctum font-semibold"
                    : "bg-sanctum-elevated border border-sanctum-border text-sandalwood hover:text-ivory hover:border-brass/50"
                }`}
                aria-pressed={active}
              >
                {active && <Check className="w-3 h-3 shrink-0" />}
                <span>{opt.nativeName}</span>
                {opt.code !== "en" && (
                  <span className={`hidden xl:inline text-[10px] ${active ? "text-sanctum/75" : "text-ash"}`}>
                    {opt.name}
                  </span>
                )}
              </button>
            );
          })}

          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              className="ml-1 px-2.5 py-1.5 text-xs text-brass hover:underline cursor-pointer whitespace-nowrap"
            >
              {t("voiceLabel")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
