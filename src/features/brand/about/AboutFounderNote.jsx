/**
 * Section 3: Founder's note.
 * Two columns: portrait left inside a thin purple (#7100F1) ring (neutral grey placeholder until supplied),
 * quote-style note right, founder name, title and signature image slot.
 */
export function AboutFounderNote({
  founder,
  portraitSrc = null, // TODO: supply approved founder portrait
  signatureSrc = null, // TODO: supply approved founder signature asset
}) {
  return (
    <section className="ab-section ab-founder-sec" id="fundador" aria-labelledby="about-founder-title">
      <div className="wrap">
        <div className="ab-founder-grid ab-fade">
          <div className="ab-founder-media">
            <div className="ab-founder-ring">
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={founder.portraitAlt}
                  width="360"
                  height="360"
                  loading="lazy"
                  decoding="async"
                  className="ab-founder-img"
                />
              ) : (
                <div className="ab-founder-placeholder" role="img" aria-label={founder.portraitAlt}>
                  <svg viewBox="0 0 64 64" width="56" height="56" fill="none" aria-hidden="true">
                    <circle cx="32" cy="23" r="11" stroke="currentColor" strokeWidth="2" />
                    <path d="M14 52c2.5-10 10-15 18-15s15.5 5 18 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <span>{founder.portraitPlaceholder}</span>
                </div>
              )}
            </div>
          </div>

          <div className="ab-founder-copy">
            <span className="ab-eyebrow">{founder.eyebrow}</span>
            <h2 id="about-founder-title">{founder.heading}</h2>
            <blockquote className="ab-founder-quote">
              <p>“{founder.quote}”</p>
            </blockquote>
            <div className="ab-founder-signoff">
              <div className="ab-founder-meta">
                <strong className="ab-founder-name">{founder.name}</strong>
                <span className="ab-founder-role">{founder.role}</span>
              </div>
              <div className="ab-founder-sig-slot">
                {signatureSrc ? (
                  <img
                    src={signatureSrc}
                    alt={founder.signatureAlt}
                    width="180"
                    height="56"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="ab-sig-placeholder" aria-label={founder.signatureAlt}>
                    {founder.signaturePlaceholder}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
