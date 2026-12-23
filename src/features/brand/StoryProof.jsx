import { useEffect, useState } from "react";
import { fillTemplate, proofCards, proofCopy } from "../../content/proof";
/**
 * Parts of the "Our story" section on the home page:
 * - StorySlideshow: the team photos, with dots and a pause/play button.
 * - StoryPoints: the proof points with icons (price, Trustpilot, Uswitch).
 * - StoryBadges: the Uswitch, Trustpilot and BSI certification badges scrolling sideways.
 * Words: `story` in copy.js. Numbers and award names: src/content/proof.js.
 * Styles: .gx-slideshow, .gx-points and .gx-marquee in glow.css.
 */

const STORY_SLIDES = ["/media/about/team-1.jpg", "/media/about/team-2.jpg", "/media/about/team-3.jpg", "/media/about/team-4.jpg"];
const SLIDE_MS = 5000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const prefersReducedMotion = () => typeof window !== "undefined" && Boolean(window.matchMedia?.(REDUCED_MOTION).matches);

/**
 * Moves on every 5 seconds. Hovering pauses it; keyboard focus inside it stops it (the button can restart it).
 * Never starts on its own when the visitor has asked for reduced motion.
 */
export function StorySlideshow({ copy }) {
  const total = STORY_SLIDES.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const query = window.matchMedia?.(REDUCED_MOTION);
    if (!query) return undefined;
    const stopIfReduced = (event) => {
      if (event.matches) setPlaying(false);
    };
    query.addEventListener("change", stopIfReduced);
    return () => query.removeEventListener("change", stopIfReduced);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return undefined;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % total), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [playing, hovered, total]);

  return (
    <div
      className="gx-slideshow"
      role="region"
      aria-roledescription={copy.roleDescription}
      aria-label={copy.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}
    >
      {STORY_SLIDES.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={copy.imgAlt}
          aria-hidden={idx === index ? undefined : "true"}
          className={idx === index ? "gx-slide active" : "gx-slide"}
          loading={idx === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
      <div className="gx-slide-controls">
        <button
          type="button"
          className="gx-slide-toggle"
          aria-label={playing ? copy.pause : copy.play}
          onClick={() => setPlaying((current) => !current)}
        >
          {playing ? (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 2.5v11a.75.75 0 0 0 1.13.65l9.1-5.5a.75.75 0 0 0 0-1.3l-9.1-5.5A.75.75 0 0 0 4 2.5Z" fill="currentColor" />
            </svg>
          )}
        </button>
        <div className="gx-slide-dots">
          {STORY_SLIDES.map((src, idx) => (
            <button
              key={src}
              type="button"
              className={idx === index ? "gx-slide-dot active" : "gx-slide-dot"}
              aria-label={fillTemplate(copy.goTo, { n: idx + 1, total })}
              aria-current={idx === index ? "true" : undefined}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const POINT_ICONS = { price: "price", trustpilot: "star", uswitch: "award" };

/** The proof points as a short list with icons. With the price card switched off (proof.js) only two show. */
export function StoryPoints({ locale, copy }) {
  const points = proofCards(locale, copy);
  return (
    <ul className="gx-points">
      {points.map((point) => (
        <li key={point.id} className="gx-point">
          <span className="gx-point-icon">
            <img src={`/assets/why-${POINT_ICONS[point.id]}.jpg`} alt="" loading="lazy" decoding="async" />
          </span>
          <div>
            <strong>{point.title}</strong>
            <p>{point.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The badges in a strip that scrolls sideways on its own. The set is drawn twice so the loop has no gap. */
export function StoryBadges({ locale }) {
  const { trustpilot, uswitch, bsi, iso27001 } = proofCopy(locale).badges;
  const badges = (
    <>
      <li className="gx-badge gx-badge-uswitch">
        <OfficialImage className="gx-badge-logo" src={uswitch.logo} alt={uswitch.logoAlt} fallback={uswitch.brand} />
        <span className="gx-badge-text">
          <span className="gx-badge-headline">{uswitch.headline}</span>
          <span className="gx-badge-sub">{uswitch.sub}</span>
        </span>
      </li>
      <li className="gx-badge gx-badge-trustpilot">
        <span className="gx-badge-brand">
          <OfficialImage className="gx-badge-logo" src={trustpilot.logo} alt={trustpilot.logoAlt} fallback={trustpilot.logoAlt} />
          <OfficialImage className="gx-badge-stars" src={trustpilot.stars} alt={trustpilot.starsAlt} />
        </span>
        <span className="gx-badge-text">
          <span className="gx-badge-headline">{trustpilot.headline}</span>
          <span className="gx-badge-sub">{trustpilot.reviews}</span>
        </span>
      </li>
      <li className="gx-badge gx-badge-bsi">
        <OfficialImage className="gx-badge-mark" src={bsi.logo} alt={bsi.logoAlt} fallback={bsi.brand} />
        <span className="gx-badge-text">
          <span className="gx-badge-headline">{bsi.headline}</span>
          <span className="gx-badge-sub">{bsi.sub}</span>
        </span>
      </li>
      <li className="gx-badge gx-badge-iso">
        <OfficialImage className="gx-badge-mark" src={iso27001.logo} alt={iso27001.logoAlt} fallback={iso27001.brand} />
        <span className="gx-badge-text">
          <span className="gx-badge-headline">{iso27001.headline}</span>
          <span className="gx-badge-sub">{iso27001.sub}</span>
        </span>
      </li>
    </>
  );
  return (
    <div className="gx-marquee">
      <div className="gx-marquee-track">
        <ul className="gx-marquee-set">{badges}</ul>
        <ul className="gx-marquee-set" aria-hidden="true">
          {badges}
        </ul>
      </div>
    </div>
  );
}

/** Official artwork from Marketing. If the file is missing, shows `fallback` as text (or nothing). */
function OfficialImage({ className, src, alt, fallback }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return fallback ? (
      <span className="gx-badge-fallback" aria-hidden="true">
        {fallback}
      </span>
    ) : null;
  }
  return <img className={className} src={src} alt={alt} onError={() => setMissing(true)} />;
}
