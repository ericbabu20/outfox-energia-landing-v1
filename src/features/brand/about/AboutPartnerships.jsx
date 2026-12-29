import { useRef, useState } from "react";
import { Link } from "react-router";
import { PARTNERS, PARTNERSHIPS_ROUTES } from "../../../lib/i18n/partnerships";
import { PartnerCard } from "./PartnerCard";
import { usePartnerSlideshow } from "./usePartnerSlideshow";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SLIDE_LISTS = PARTNERS.map(({ images }) => images.slides ?? (images.card.src ? [images.card] : []));

/**
 * Section 7: Partnerships summary on the About Us page.
 * Dark band with one photo card per partner (from the shared PARTNERS config), each linking to its anchor on the
 * Partnerships page. One controller (usePartnerSlideshow) makes the cards take turns changing photo.
 */
export function AboutPartnerships({ partnerships, locale }) {
  const basePath = PARTNERSHIPS_ROUTES[locale] || PARTNERSHIPS_ROUTES.es;
  const sectionRef = useRef(null);
  const show = usePartnerSlideshow(SLIDE_LISTS, sectionRef);
  const labels = partnerships.photos;
  // Only photos the visitor picks are announced, never the automatic changes.
  const [announcement, setAnnouncement] = useState("");

  return (
    <section ref={sectionRef} className="ab-section ab-partners-sec" id="patrocinios" aria-labelledby="about-partners-title">
      <div className="wrap">
        <div className="ab-partners-head ab-fade">
          <h2 id="about-partners-title">{partnerships.heading}</h2>
          <div className="ab-partners-intro">
            <p>{partnerships.intro}</p>
            <Link to={basePath} className="ab-partners-link">
              {partnerships.ctaLabel}
              <Arrow />
            </Link>
          </div>
        </div>

        <ul className="ab-poster-grid">
          {PARTNERS.map((partner, i) => (
            <li key={partner.id} className="ab-fade">
              <PartnerCard
                partner={partner}
                position={i}
                slides={SLIDE_LISTS[i]}
                locale={locale}
                to={`${basePath}#${partner.anchor}`}
                labels={labels}
                show={show}
                onAnnounce={setAnnouncement}
                arrow={<Arrow />}
              />
            </li>
          ))}
        </ul>

        {show.autoplay ? (
          <div className="ab-poster-controls">
            <button type="button" aria-label={show.playing ? labels.pause : labels.play} onClick={show.toggle}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={show.playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
              </svg>
            </button>
          </div>
        ) : null}
        <p className="ab-poster-live" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
