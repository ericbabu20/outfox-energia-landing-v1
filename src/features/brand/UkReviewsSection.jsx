import { useRef, useState } from "react";
import { useMediaQuery } from "./hooks";
import { useGentleDrift } from "./useGentleDrift";

const REVIEWS = {
  en: {
    heading: "What our UK customers think of us",
    subtitle:
      "Rated 4.8 out of 5 on Trustpilot from more than 58,000 reviews. Now we’re coming to Spain to do even better.",
    prevLabel: "Previous reviews",
    nextLabel: "Next reviews",
    pauseLabel: "Pause the moving reviews",
    playLabel: "Move the reviews",
    starsLabel: "5 out of 5 stars",
    ratingPrefix: "Rated ",
    ratingScore: "4.7 / 5",
    ratingMid: " · based on ",
    ratingCount: "52,900+",
    ratingSuffix: " reviews on ",
    ratingSource: "Trustpilot",
    items: [
      {
        title: "Sorted in under ten minutes",
        body: "Switching was genuinely effortless. The quote was clear, no hidden fees, and my first bill was exactly what I was told it would be.",
        initial: "S",
        author: "Saleh A.",
        date: "3 days ago",
      },
      {
        title: "Knowledgeable and friendly",
        body: "I called with a meter question and got a real person who actually knew their stuff. Sorted it on the first call.",
        initial: "M",
        author: "Mohammed R.",
        date: "11 hours ago",
      },
      {
        title: "Cheaper than my old supplier",
        body: "Same energy, same home, noticeably smaller direct debit. Wish I had moved across sooner, honestly.",
        initial: "H",
        author: "Hannah W.",
        date: "1 week ago",
      },
      {
        title: "Clear, prompt answers",
        body: "Every question I had over email came back quickly and in plain English. No call-centre script nonsense.",
        initial: "E",
        author: "E. Williams",
        date: "2 days ago",
      },
      {
        title: "Quick to fix a billing query",
        body: "A reading came through wrong and it was corrected within a day, no chasing required. Properly impressed.",
        initial: "N",
        author: "Nadia K.",
        date: "1 day ago",
      },
      {
        title: "No surprises on my bill",
        body: "Simple monthly statements, fair rates and easy to reach someone when you need a hand.",
        initial: "R",
        author: "Raj P.",
        date: "2 weeks ago",
      },
    ],
  },
  es: {
    heading: "Lo que opinan nuestros clientes en Reino Unido",
    subtitle:
      "Valorados con 4,8 sobre 5 en Trustpilot con más de 58.000 opiniones. Ahora llegamos a España para hacerlo aún mejor.",
    prevLabel: "Opiniones anteriores",
    nextLabel: "Siguientes opiniones",
    pauseLabel: "Pausar el movimiento de las opiniones",
    playLabel: "Mover las opiniones",
    starsLabel: "5 de 5 estrellas",
    ratingPrefix: "Valoración ",
    ratingScore: "4,7 / 5",
    ratingMid: " · basada en más de ",
    ratingCount: "52.900",
    ratingSuffix: " opiniones en ",
    ratingSource: "Trustpilot",
    items: [
      {
        title: "Resuelto en menos de diez minutos",
        body: "Cambiar fue realmente sencillo. El presupuesto era claro, sin costes ocultos, y mi primera factura fue exactamente lo que me dijeron.",
        initial: "S",
        author: "Saleh A.",
        date: "Hace 3 días",
      },
      {
        title: "Cercanos y resolutivos",
        body: "Llamé con una duda sobre el contador y me atendió una persona real que sabía de lo que hablaba. Solucionado en la primera llamada.",
        initial: "M",
        author: "Mohammed R.",
        date: "Hace 11 horas",
      },
      {
        title: "Más barato que mi anterior compañía",
        body: "La misma energía, la misma casa y un recibo notablemente más bajo. Ojalá me hubiera cambiado antes.",
        initial: "H",
        author: "Hannah W.",
        date: "Hace 1 semana",
      },
      {
        title: "Respuestas claras y rápidas",
        body: "Cada duda que envié por correo la respondieron rápido y en lenguaje claro. Sin guiones de call center.",
        initial: "E",
        author: "E. Williams",
        date: "Hace 2 días",
      },
      {
        title: "Rápidos resolviendo una consulta de factura",
        body: "Llegó una lectura errónea y la corrigieron en un día, sin tener que insistir. Muy buena impresión.",
        initial: "N",
        author: "Nadia K.",
        date: "Hace 1 día",
      },
      {
        title: "Sin sorpresas en la factura",
        body: "Facturas mensuales sencillas, tarifas justas y muy fácil hablar con alguien cuando necesitas ayuda.",
        initial: "R",
        author: "Raj P.",
        date: "Hace 2 semanas",
      },
    ],
  },
};

function StarRow({ label, size = 17 }) {
  return (
    <div className="gx-rev-stars" aria-label={label}>
      {[0, 1, 2, 3, 4].map((idx) => (
        <span
          key={idx}
          className="gx-rev-star"
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          <img src="/assets/reviews/star.svg" alt="" width={13} height={13} />
        </span>
      ))}
    </div>
  );
}

export function UkReviewsSection({ locale = "es" }) {
  const copy = REVIEWS[locale === "en" ? "en" : "es"];
  const trackRef = useRef(null);

  const [playing, setPlaying] = useState(true);
  // The cards drift slowly sideways, except for visitors who ask their device for less motion.
  const loop = !useMediaQuery("(prefers-reduced-motion: reduce)");
  const count = copy.items.length;
  const step = useGentleDrift(trackRef, { count, loop, playing });
  const cards = loop ? [...copy.items, ...copy.items] : copy.items;

  return (
    <section className="gx-reviews" id="opiniones" aria-labelledby="gx-reviews-title">
      <div className="gx-reviews-inner">
        <div className="gx-reviews-head">
          <h2 id="gx-reviews-title">{copy.heading}</h2>
          <p>{copy.subtitle}</p>
        </div>

        <div className={`gx-reviews-track${loop ? " is-loop" : ""}`} ref={trackRef} tabIndex={0} aria-label={copy.heading}>
          {cards.map((item, i) => (
            <article className="gx-rev-card" key={`${item.author}-${i}`} aria-hidden={i >= count ? true : undefined}>
              <StarRow label={copy.starsLabel} size={17} />
              <h3>{item.title}</h3>
              <p className="gx-rev-body">{item.body}</p>
              <div className="gx-rev-author">
                <span className="gx-rev-avatar" aria-hidden="true">
                  {item.initial}
                </span>
                <div className="gx-rev-meta">
                  <strong>{item.author}</strong>
                  <span>{item.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="gx-reviews-foot">
          <div className="gx-reviews-rating">
            <StarRow label={copy.starsLabel} size={18} />
            <p>
              {copy.ratingPrefix}
              <strong>{copy.ratingScore}</strong>
              {copy.ratingMid}
              <strong>{copy.ratingCount}</strong>
              {copy.ratingSuffix}
              <strong>{copy.ratingSource}</strong>
            </p>
          </div>

          <div className="gx-reviews-nav">
            {loop ? (
              <button
                type="button"
                className="gx-rev-navbtn"
                aria-label={playing ? copy.pauseLabel : copy.playLabel}
                onClick={() => setPlaying(!playing)}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
                </svg>
              </button>
            ) : null}
            <button
              type="button"
              className="gx-rev-navbtn"
              aria-label={copy.prevLabel}
              onClick={() => step(-1)}
            >
              <img
                src="/assets/reviews/arrow-prev.svg"
                alt=""
                width={20}
                height={20}
                className="gx-rev-arrow-prev"
              />
            </button>
            <button
              type="button"
              className="gx-rev-navbtn"
              aria-label={copy.nextLabel}
              onClick={() => step(1)}
            >
              <img src="/assets/reviews/arrow-next.svg" alt="" width={20} height={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
