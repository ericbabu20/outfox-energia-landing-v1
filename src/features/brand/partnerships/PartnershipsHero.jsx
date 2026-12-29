/**
 * B1. Partnerships Hero — dark teal (#001E28); text left, two overlapping circular image frames right.
 * Pulls the first two partner photos from the shared PARTNERS config (falls back to neutral placeholders).
 */
export function PartnershipsHero({ hero, partners, locale }) {
  const [first, second] = partners;

  const renderCircle = (partner, className) => {
    const img = partner?.images?.hero || partner?.images?.feature;
    const alt = img?.alt?.[locale] || partner?.name || "";
    const placeholder = img?.placeholderLabel?.[locale] || "";

    return (
      <div className={`pt-hero-circle ${className}`}>
        <div className="pt-hero-circle-inner">
          {img?.src ? (
            <img
              src={img.src}
              alt={alt}
              style={{ objectPosition: img.objectPosition }}
              width="360"
              height="360"
              decoding="async"
            />
          ) : (
            <div className="pt-circle-placeholder" role="img" aria-label={alt}>
              <span>{placeholder}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="pt-hero" aria-labelledby="partnerships-hero-title">
      <div className="wrap pt-hero-grid">
        <div className="pt-hero-copy">
          <span className="ab-eyebrow ab-eyebrow-light">{hero.eyebrow}</span>
          <h1 id="partnerships-hero-title">{hero.heading}</h1>
          <p className="pt-hero-sub">{hero.subtitle}</p>
        </div>

        <div className="pt-hero-visual" role="group" aria-label={hero.visualLabel}>
          <span className="pt-hero-ring-accent" aria-hidden="true" />
          {renderCircle(first, "pt-hero-circle-a")}
          {renderCircle(second, "pt-hero-circle-b")}
        </div>
      </div>
    </section>
  );
}
