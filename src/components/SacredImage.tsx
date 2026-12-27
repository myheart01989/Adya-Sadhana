import { useState } from "react";

interface SacredImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

/**
 * Resilient sacred photograph wrapper with graceful CSS/SVG Kali Yantra
 * fallback so no slot can ever appear broken.
 */
export function SacredImage({
  src,
  alt,
  className = "",
  fallbackTitle = "Sacred Form",
  priority = false,
}: SacredImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1e1614] via-[#130f0d] to-[#0c0908] text-brass/80 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-20 h-20 opacity-75 mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="52" strokeOpacity="0.4" />
          <circle cx="60" cy="60" r="42" strokeOpacity="0.65" />
          <polygon points="60,18 96,80 24,80" />
          <polygon points="60,28 87,75 33,75" strokeOpacity="0.7" />
          <polygon points="60,102 24,40 96,40" strokeOpacity="0.55" />
          <circle cx="60" cy="60" r="6" fill="currentColor" fillOpacity="0.35" />
        </svg>
        <span className="font-display text-lg tracking-wide text-ivory/80 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
