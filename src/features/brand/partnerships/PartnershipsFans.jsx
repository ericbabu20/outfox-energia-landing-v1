/**
 * More than a logo — fan engagement cards (matchday, fan zone, tickets, Foxy).
 * A card is text only until its `image.src` is set; the photo then appears on top of the card.
 */
export function PartnershipsFans({ fans }) {
  return (
    <section className="ab-section pt-fans-sec" id="aficionados" aria-labelledby="partnerships-fans-title">
      <div className="wrap">
        <header className="pt-fans-head ab-fade">
          <h2 id="partnerships-fans-title">{fans.heading}</h2>
          <p>{fans.intro}</p>
        </header>

        <ul className="pt-fans-grid">
          {fans.items.map((item) => (
            <li key={item.id} className="pt-fans-card ab-fade">
              {item.image.src ? (
                <img src={item.image.src} alt={item.image.alt} width="600" height="450" loading="lazy" decoding="async" />
              ) : null}
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
