import { useEffect } from "react";
import { X } from "lucide-react";
import { SacredImage } from "./SacredImage";

export interface DarshanImageTarget {
  src: string;
  title: string;
  subtitle?: string;
}

interface DarshanLightboxProps {
  target: DarshanImageTarget | null;
  onClose: () => void;
}

/**
 * Full-screen quiet sanctuary viewer so users can enlarge any deity
 * photograph for clear, unobstructed meditation and darshan.
 */
export function DarshanLightbox({ target, onClose }: DarshanLightboxProps) {
  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={target.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close full image"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-sanctum-elevated/90 border border-ivory/25 flex items-center justify-center text-ivory hover:border-brass transition-colors cursor-pointer z-10"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative w-full max-w-5xl max-h-[84vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <SacredImage
          src={target.src}
          alt={target.title}
          fallbackTitle={target.title}
          className="max-w-full max-h-[82vh] w-auto h-auto rounded-lg object-contain shadow-2xl border border-sanctum-border"
          priority
        />
      </div>

      <div className="mt-4 text-center space-y-0.5">
        <h3 className="font-display text-2xl sm:text-3xl text-ivory">
          {target.title}
        </h3>
        {target.subtitle && (
          <p className="text-xs text-sandalwood">{target.subtitle}</p>
        )}
      </div>
    </div>
  );
}
