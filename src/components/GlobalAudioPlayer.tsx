import {
  Play,
  Pause,
  Square,
  RotateCcw,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Loader2,
  Globe,
} from "lucide-react";
import { useNarration } from "../context/NarrationContext";
import { useLanguage } from "../context/LanguageContext";

interface GlobalAudioPlayerProps {
  onOpenSettings: () => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function GlobalAudioPlayer({ onOpenSettings }: GlobalAudioPlayerProps) {
  const {
    status,
    source,
    queue,
    queueIndex,
    activeItem,
    activeSentenceText,
    currentTime,
    duration,
    prefs,
    togglePlayPause,
    stop,
    replay,
    next,
    prev,
    seek,
    updatePrefs,
  } = useNarration();
  const { languageOption, t } = useLanguage();

  if (!activeItem && status === "idle") {
    return null;
  }

  const ratio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 bg-sanctum-elevated/96 backdrop-blur-md border-t border-sanctum-border-strong shadow-2xl"
      role="region"
      aria-label="Audio Narration Player"
    >
      {/* Top Progress Scrubber */}
      {source === "cloud" && duration > 0 && (
        <div
          className="w-full h-1 bg-sanctum-border cursor-pointer group"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            seek((e.clientX - rect.left) / rect.width);
          }}
        >
          <div
            className="h-full bg-brass transition-all duration-150"
            style={{ width: `${ratio * 100}%` }}
          />
        </div>
      )}

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-2.5">
        {/* Live Spoken Sentence Bar */}
        <div className="flex items-center justify-between gap-4 min-w-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[11px] text-brass">
              <span className="font-medium truncate">
                {activeItem?.label}
              </span>
              {queue.length > 1 && (
                <span className="font-mono-tabular text-ash shrink-0">
                  · {t("playerReadingQueue", { current: queueIndex + 1, total: queue.length })}
                </span>
              )}
              <span className="text-ash shrink-0 hidden sm:inline">
                · {source === "browser" ? t("playerBrowserVoice") : t("playerAiVoice")}
              </span>
            </div>
            {activeSentenceText && (
              <p className="text-xs text-ivory/90 truncate mt-0.5">
                “{activeSentenceText}”
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-sanctum-border hover:border-brass/60 text-[11px] text-sandalwood hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3 h-3 text-brass" />
            <span>{languageOption.nativeName}</span>
          </button>
        </div>

        {/* Transport & Audio Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {queue.length > 1 && (
              <button
                type="button"
                onClick={prev}
                disabled={queueIndex <= 0}
                aria-label={t("playerPrev")}
                className="w-8 h-8 rounded-lg border border-sanctum-border flex items-center justify-center text-sandalwood hover:text-ivory disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={status === "playing" ? t("playerPause") : status === "paused" ? t("playerResume") : t("playerPlay")}
              className="inline-flex items-center gap-1.5 px-4 h-8 rounded-lg bg-vermilion hover:bg-vermilion-hover text-ivory text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
            >
              {status === "loading" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : status === "playing" ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              <span>
                {status === "loading"
                  ? t("preparingVoice")
                  : status === "playing"
                    ? t("playerPause")
                    : status === "paused"
                      ? t("playerResume")
                      : t("playerPlay")}
              </span>
            </button>

            <button
              type="button"
              onClick={replay}
              title={t("playerReplay")}
              aria-label={t("playerReplay")}
              className="w-8 h-8 rounded-lg border border-sanctum-border flex items-center justify-center text-sandalwood hover:text-ivory cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={stop}
              title={t("playerStop")}
              aria-label={t("playerStop")}
              className="w-8 h-8 rounded-lg border border-sanctum-border flex items-center justify-center text-sandalwood hover:text-ivory cursor-pointer transition-colors"
            >
              <Square className="w-3 h-3" />
            </button>

            {queue.length > 1 && (
              <button
                type="button"
                onClick={next}
                disabled={queueIndex >= queue.length - 1}
                aria-label={t("playerNext")}
                className="w-8 h-8 rounded-lg border border-sanctum-border flex items-center justify-center text-sandalwood hover:text-ivory disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            )}

            {source === "cloud" && duration > 0 && (
              <span className="font-mono-tabular text-[11px] text-ash ml-1 hidden sm:inline">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* Speed Selector */}
            <div className="inline-flex items-center gap-1 rounded-lg bg-sanctum border border-sanctum-border p-0.5">
              {SPEED_OPTIONS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => updatePrefs({ speed: spd })}
                  className={`px-2 py-1 rounded text-[11px] font-mono-tabular transition-colors cursor-pointer whitespace-nowrap ${
                    prefs.speed === spd
                      ? "bg-brass text-sanctum font-medium"
                      : "text-sandalwood hover:text-ivory"
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            {/* Volume Control */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => updatePrefs({ muted: !prefs.muted })}
                aria-label={prefs.muted ? "Unmute" : "Mute"}
                className="text-sandalwood hover:text-ivory cursor-pointer transition-colors"
              >
                {prefs.muted || prefs.volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={prefs.muted ? 0 : prefs.volume}
                onChange={(e) =>
                  updatePrefs({ volume: Number(e.target.value), muted: false })
                }
                aria-label={t("playerVolume")}
                className="w-20 accent-[#c89b4b] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
