/**
 * Section 6: Energy without the small print.
 * Three-card row (Two clear tariffs / No cuts, no paperwork / Always know what you pay)
 * with image slots for 3D icons (uses existing promise-1/2/3.png until replacements are supplied).
 */
export function AboutSimpleEnergy({ simpleEnergy }) {
  return (
    <section className="ab-section ab-simple-sec" id="energia-facil" aria-labelledby="about-simple-title">
      <div className="wrap">
        <div className="ab-simple-head ab-fade">
          <span className="ab-eyebrow">{simpleEnergy.eyebrow}</span>
          <h2 id="about-simple-title">{simpleEnergy.heading}</h2>
          <p>{simpleEnergy.text}</p>
        </div>

        <div className="ab-simple-grid">
          {simpleEnergy.cards.map((card) => (
            <article key={card.id} className="ab-simple-card ab-fade">
              <div className="ab-simple-banner">
                <img
                  src={card.iconSrc}
                  alt={card.iconAlt}
                  width="112"
                  height="112"
                  loading="lazy"
                  decoding="async"
                  className="ab-simple-icon"
                />
              </div>
              <div className="ab-simple-content">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
