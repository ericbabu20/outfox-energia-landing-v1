import { useEffect, useRef, useState } from "react";
import { partnershipsCopy } from "../../../lib/i18n/partnerships";
import { useMediaQuery } from "../hooks";

/** Row speed: seconds for one photo to travel its own width. Lower is faster. */
const SECONDS_PER_PHOTO = 4;

/**
 * Full-width row of square photos under a partner spotlight. It glides sideways in an endless loop, with a pause
 * button. On phones and with reduced motion it stays still and the visitor swipes or scrolls it instead.
 */
export function PartnerGallery({ photos, name, locale }) {
  const labels = partnershipsCopy[locale].gallery;
  const phone = useMediaQuery("(max-width: 767.98px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const moves = !phone && !reducedMotion;
  const [paused, setPaused] = useState(false);
  const [near, setNear] = useState(false);
  const ref = useRef(null);

  // Load the whole row shortly before it is reached: "lazy" alone would let photos slide in blank from the side.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // The moving row holds the photos twice so the loop has no visible seam; the copy is hidden from screen readers.
  const sets = moves ? [false, true] : [false];

  return (
    <div ref={ref} className="pt-gallery ab-fade">
      <div
        className={`pt-gallery-view${moves ? " is-moving" : ""}`}
        role="region"
        aria-label={labels.label.replace("{name}", name)}
        tabIndex={moves ? undefined : 0}
      >
        <div
          className="pt-gallery-track"
          style={{
            animationDuration: `${photos.length * SECONDS_PER_PHOTO}s`,
            animationPlayState: paused ? "paused" : undefined,
          }}
        >
          {sets.map((copy) => (
            <ul key={String(copy)} className="pt-gallery-set" aria-hidden={copy || undefined}>
              {photos.map((photo) => (
                <li key={photo.src}>
                  <img
                    src={near ? photo.src : undefined}
                    alt={copy ? "" : photo.alt[locale]}
                    width="680"
                    height="680"
                    decoding="async"
                    draggable="false"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {moves ? (
        <div className="wrap pt-gallery-controls">
          <button type="button" aria-label={paused ? labels.play : labels.pause} onClick={() => setPaused(!paused)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M8 5v14l11-7z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"} />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  );
}
