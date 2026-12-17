/**
 * B2 & B3. Partner spotlight section.
 * Rendered from the shared PARTNERS config array; odd-indexed partners mirror (content left, image right)
 * on desktop while always stacking image-first on mobile.
 */
export function PartnerSpotlight({ partner, locale, mirrored = false }) {
  const sport = partner.sport[locale];
  const factsHeading = partner.factsHeading[locale];
  const facts = partner.facts[locale];
  const aboutHeading = partner.aboutHeading[locale];
  const about = partner.about[locale];
  const quote = partner.quote;
  const featureImg = partner.images.feature;
  const crestImg = partner.images.crest;

  return (
    <section
      className={`ab-section pt-partner-sec${mirrored ? " pt-partner-alt" : ""}`}
      id={partner.anchor}
      aria-labelledby={`partner-title-${partner.id}`}
    >
      <div className="wrap">
        <div className={`pt-partner-grid${mirrored ? " pt-partner-mirrored" : ""}`}>
          <div className="pt-partner-media ab-fade">
            <div className="pt-partner-photo-frame">
              {featureImg.src ? (
                <img
                  src={featureImg.src}
                  alt={featureImg.alt[locale]}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div
                  className="pt-photo-placeholder"
                  role="img"
                  aria-label={featureImg.alt[locale]}
                >
                  <span className="ab-partner-ring" aria-hidden="true" />
                  <span>{featureImg.placeholderLabel[locale]}</span>
                </div>
              )}
            </div>

            <div className="pt-crest-row">
              {crestImg.src ? (
                <img
                  src={crestImg.src}
                  alt={crestImg.alt[locale]}
                  width="96"
                  height="56"
                  loading="lazy"
                  decoding="async"
                  className="pt-crest-img"
                />
              ) : (
                <span
                  className="pt-crest-placeholder"
                  role="img"
                  aria-label={crestImg.alt[locale]}
                >
                  {crestImg.placeholderLabel[locale]}
                </span>
              )}
            </div>
          </div>

          <div className="pt-partner-copy ab-fade">
            <span className="ab-partner-chip">{sport}</span>
            <h2 id={`partner-title-${partner.id}`}>{partner.name}</h2>

            <div className="pt-partner-block">
              <h3>{factsHeading}</h3>
              <ul className="pt-facts">
                {facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>

            <div className="pt-partner-block">
              <h3>{aboutHeading}</h3>
              <p>{about}</p>
            </div>

            {quote ? (
              <figure className="pt-quote">
                <blockquote>
                  <p>{quote[locale]}</p>
                </blockquote>
                <figcaption>— {quote.attribution}</figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
