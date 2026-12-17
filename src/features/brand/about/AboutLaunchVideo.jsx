import { useRef, useState } from "react";

/**
 * Section 2 (V2 ONLY): Launch video section.
 * Built as a real <video> component that accepts src, poster and captionsSrc (.vtt) props:
 * - Click-to-play only (no autoplay with sound)
 * - Captions enabled by default when captionsSrc is provided
 * - Visible play/pause control
 * When `src` is not yet supplied, renders the dark teal (#001E28) placeholder with Outfox circle motif,
 * disabled play icon, and "Vídeo próximamente / Video coming soon" label.
 */
export function AboutLaunchVideo({
  copy,
  src = null, // TODO: drop in final launch MP4 URL when approved
  poster = null, // TODO: drop in final video poster image when approved
  captionsSrc = null, // TODO: drop in .vtt captions file when approved
  captionsLang = "es",
}) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el || !src) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="ab-section ab-video-sec" id="video-lanzamiento" aria-labelledby="about-video-title">
      <div className="wrap">
        <div className="ab-video-head ab-fade">
          <span className="ab-eyebrow">{copy.eyebrow}</span>
          <h2 id="about-video-title">{copy.heading}</h2>
        </div>

        <div className="ab-video-frame ab-fade">
          {src ? (
            <>
              <video
                ref={videoRef}
                className="ab-video-el"
                src={src}
                poster={poster || undefined}
                playsInline
                preload="metadata"
                controls
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
              >
                {captionsSrc ? (
                  <track
                    kind="captions"
                    src={captionsSrc}
                    srcLang={captionsLang}
                    label={copy.captionsLabel}
                    default
                  />
                ) : null}
              </video>
              <button
                type="button"
                className="ab-video-ctrl"
                onClick={togglePlayback}
                aria-label={playing ? copy.pauseLabel : copy.playLabel}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                )}
                <span>{playing ? copy.pauseLabel : copy.playLabel}</span>
              </button>
            </>
          ) : (
            <div className="ab-video-placeholder" role="region" aria-label={copy.placeholderAria}>
              <svg
                className="ab-video-motif"
                viewBox="0 0 400 400"
                width="400"
                height="400"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="200" cy="200" r="146" stroke="currentColor" strokeWidth="2" />
                <circle cx="200" cy="200" r="98" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
              </svg>
              <button
                type="button"
                className="ab-video-play-disabled"
                disabled
                aria-label={copy.comingSoon}
              >
                <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </button>
              <span className="ab-video-label">{copy.comingSoon}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
