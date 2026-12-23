const TEAM_PHOTOS = [
  "/media/about/team-1.jpg",
  "/media/about/team-2.jpg",
  "/media/about/team-3.jpg",
  "/media/about/team-4.jpg",
  "/media/about/team-5.jpg",
];

/**
 * Section 1: Hero heading, intro paragraph and continuous left-to-right team photo marquee.
 */
export function AboutHero({ hero }) {
  return (
    <section className="ab-hero" aria-labelledby="about-hero-title">
      <div className="wrap">
        <div className="ab-hero-head ab-fade">
          <h1 id="about-hero-title">{hero.headline}</h1>
          <p className="ab-hero-text">{hero.text}</p>
        </div>

        <div className="ab-fade">
          <div
            className="ab-marquee"
            role="region"
            aria-label={hero.marqueeLabel}
            tabIndex={0}
          >
            <div className="ab-marquee-track">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="ab-marquee-set"
                  aria-hidden={dup === 1 ? "true" : undefined}
                >
                  {TEAM_PHOTOS.map((src, idx) => (
                    <figure key={`${dup}-${src}`} className="ab-marquee-item">
                      <img
                        src={src}
                        alt={dup === 0 ? hero.teamAlts[idx] : ""}
                        width="600"
                        height="400"
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
