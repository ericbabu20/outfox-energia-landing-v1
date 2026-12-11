import { useState } from "react";

/**
 * Reusable image slot for /sobre-nosotros (and future pages).
 * Tries to load the real photo from `src` (lazy-loaded, preserving aspect ratio).
 * If the file hasn't been dropped into /public/images/about/ yet, shows a clean glass-card placeholder
 * with a subtle purple gradient, camera icon, file name and recommended pixel size.
 */
export function ImagePlaceholder({ src, alt, file, size, aspect = "4 / 3", className = "" }) {
  const [missing, setMissing] = useState(false);

  return (
    <figure className={`ab-imgbox ${className}`.trim()} style={{ aspectRatio: aspect }}>
      {!missing ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="ab-img"
          onError={() => setMissing(true)}
        />
      ) : (
        <div className="ab-placeholder" role="img" aria-label={alt}>
          <span className="ab-cam" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </span>
          <span className="ab-slot-file mono">{file}</span>
          <span className="ab-slot-size">{size}</span>
        </div>
      )}
    </figure>
  );
}
