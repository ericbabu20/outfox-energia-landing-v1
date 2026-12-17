import { Link } from "react-router";
import { PARTNERS, PARTNERSHIPS_ROUTES } from "../../../lib/i18n/partnerships";

/**
 * Section 7: Partnerships summary on the About Us page.
 * Renders equal partner cards from the shared PARTNERS config array,
 * each linking to its anchor on the Partnerships page, plus a secondary CTA button.
 */
export function AboutPartnerships({ partnerships, locale }) {
  const basePath = PARTNERSHIPS_ROUTES[locale] || PARTNERSHIPS_ROUTES.es;

  return (
    <section className="ab-section ab-partners-sec" id="patrocinios" aria-labelledby="about-partners-title">
      <div className="wrap">
        <div className="ab-partners-head ab-fade">
          <span className="ab-eyebrow">{partnerships.eyebrow}</span>
          <h2 id="about-partners-title">{partnerships.heading}</h2>
          <p>{partnerships.intro}</p>
        </div>

        <div className="ab-partner-cards">
          {PARTNERS.map((partner) => {
            const img = partner.images.card;
            const sport = partner.sport[locale];
            const summary = partner.summary[locale];
            const alt = img.alt[locale];
            const placeholderLabel = img.placeholderLabel[locale];

            return (
              <Link
                key={partner.id}
                to={`${basePath}#${partner.anchor}`}
                className="ab-partner-card ab-fade"
              >
                <div className="ab-partner-card-media">
                  {img.src ? (
                    <img
                      src={img.src}
                      alt={alt}
                      width="640"
                      height="400"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="ab-partner-card-placeholder" role="img" aria-label={alt}>
                      <span className="ab-partner-ring" aria-hidden="true" />
                      <span>{placeholderLabel}</span>
                    </div>
                  )}
                </div>

                <div className="ab-partner-card-body">
                  <span className="ab-partner-chip">{sport}</span>
                  <h3>{partner.name}</h3>
                  <p>{summary}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="ab-partners-actions ab-fade">
          <Link to={basePath} className="ab-secondary-btn">
            {partnerships.ctaLabel}
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
