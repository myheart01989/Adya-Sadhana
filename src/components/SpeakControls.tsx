import { Volume2, Pause, Loader2 } from "lucide-react";
import { splitIntoSentences, useNarration } from "../context/NarrationContext";
import { useLanguage } from "../context/LanguageContext";

interface SpeakButtonProps {
  id: string;
  label: string;
  text: string;
  className?: string;
  size?: "sm" | "md";
}

/**
 * Subtle speaker icon placed beside headings, paragraphs, cards, and ritual steps.
 * Clicking narrates the corresponding text in the currently selected language.
 */
export function SpeakButton({
  id,
  label,
  text,
  className = "",
  size = "sm",
}: SpeakButtonProps) {
  const { isItemActive, status, speakItem } = useNarration();
  const { t } = useLanguage();

  const active = isItemActive(id);
  const loading = active && status === "loading";
  const playing = active && status === "playing";

  const dim = size === "md" ? "w-8 h-8" : "w-7 h-7";
  const iconDim = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speakItem({ id, label, text });
      }}
      title={playing ? t("playerPause") : t("playerListenAria")}
      aria-label={playing ? `${t("playerPause")}: ${label}` : `${t("playerListenAria")}: ${label}`}
      className={`inline-flex items-center justify-center rounded-full border transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-brass ${dim} ${
        active
          ? "bg-brass/20 border-brass text-brass"
          : "bg-sanctum-elevated/80 border-sanctum-border text-sandalwood hover:text-brass hover:border-brass/60"
      } ${className}`}
    >
      {loading ? (
        <Loader2 className={`${iconDim} animate-spin`} />
      ) : playing ? (
        <Pause className={iconDim} />
      ) : (
        <Volume2 className={iconDim} />
      )}
    </button>
  );
}

interface HighlightableTextProps {
  id: string;
  text: string;
  className?: string;
}

/**
 * Renders text sentence-by-sentence and highlights the exact sentence
 * currently being spoken by the AI voice narrator.
 */
export function HighlightableText({ id, text, className = "" }: HighlightableTextProps) {
  const { isItemActive, activeSentenceIndex, status } = useNarration();
  const active = isItemActive(id) && (status === "playing" || status === "paused");

  if (!active || activeSentenceIndex < 0) {
    return <span className={className}>{text}</span>;
  }

  const sentences = splitIntoSentences(text);
  return (
    <span className={className}>
      {sentences.map((sentence, idx) => (
        <span
          key={idx}
          className={idx === activeSentenceIndex ? "sentence-active" : undefined}
        >
          {sentence}
          {idx < sentences.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
