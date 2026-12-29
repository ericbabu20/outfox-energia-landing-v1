/**
 * B2 & B3. Partner spotlight section, styled with the landing page's building blocks:
 * purple eyebrow, headline with a purple accent word, hero-style tick badges and a light pull quote.
 * Odd-indexed partners mirror (copy left, photo right) on desktop; mobile always stacks photo first.
 * A partner whose feature photo is `wide` gets its own layout: the whole photo in a landscape frame with the
 * heading and facts beside it, and the story and quote underneath on the same two columns.
 */
import { useEffect, useState } from "react";
import { PartnerGallery } from "./PartnerGallery";

const SLIDE_MS = 1800;

/** On wide screens the photo is cropped to portrait; `objectPosition` says which part must stay in view. */
const focusOn = (photo) => (photo.objectPosition ? { "--pt-focus": photo.objectPosition } : undefined);

/** Changes photo by itself until the visitor picks one with the dots. Hovering or focusing it pauses it. */
function ClubSlideshow({ slides, locale, title }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [picked, setPicked] = useState(false);
  const count = slides.length;
  const paused = hovered || focused || picked;

  useEffect(() => {
    if (paused || count < 2) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  return (
    <div
      className="pt-slides"
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          className={`pt-slide${i === active ? " is-active" : ""}`}
          src={slide.src}
          alt={slide.alt[locale]}
          aria-hidden={i !== active || undefined}
          style={focusOn(slide)}
          width="800"
          height="1000"
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
      <div className="pt-slide-dots" role="group" aria-label={title}>
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-current={i === active || undefined}
            aria-label={`${i + 1} / ${count}`}
            className={`pt-slide-dot${i === active ? " is-active" : ""}`}
            onClick={() => {
              setActive(i);
              setPicked(true);
            }}
          >
            <span />
          </button>
        ))}
      </div>
    </div>
  );
}

export function PartnerSpotlight({ partner, locale, mirrored = false }) {
  const en = locale === "en";
  const sport = partner.sport[locale];
  const facts = partner.facts[locale];
  const whyHeading = partner.whyHeading[locale];
  const why = partner.why[locale];
  const quote = partner.quote;
  const featureImg = partner.images.feature;
  const crestImg = partner.images.crest;

  const nameParts = partner.name.split(" ");
  const accent = nameParts.length > 1 ? nameParts.pop() : "";
  const lead = nameParts.join(" ");

  const heading = (
    <>
      <p className="pt-club-eyebrow">
        {sport} · {en ? "UK partnership" : "Colaboración en Reino Unido"}
      </p>
      <h2 id={`partner-title-${partner.id}`}>
        {lead ? `${lead} ` : null}
        <span className="pt-club-accent">{accent || partner.name}</span>
      </h2>
    </>
  );
  const ticks = (
    <ul className="pt-club-ticks">
      {facts.map((fact) => (
        <li key={fact}>
          <span className="pt-club-tick" aria-hidden="true">✓</span>
          <span>{fact}</span>
        </li>
      ))}
    </ul>
  );
  const story = (
    <>
      <h3>{whyHeading}</h3>
      {why.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </>
  );
  const pullQuote = quote ? (
    <figure className="pt-club-quote">
      <blockquote>
        <p>{quote[locale]}</p>
      </blockquote>
      <figcaption>{quote.attribution}</figcaption>
    </figure>
  ) : null;

  return (
    <section
      className={`pt-partner-sec pt-club${mirrored ? " pt-club-alt" : ""}`}
      id={partner.anchor}
      aria-labelledby={`partner-title-${partner.id}`}
    >
      <div className="wrap">
        {featureImg.wide ? (
        <div className="pt-wide">
          <div className="pt-wide-row">
            <div className="pt-wide-photo ab-fade">
              <img
                src={featureImg.src}
                alt={featureImg.alt[locale]}
                width={featureImg.width}
                height={featureImg.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="pt-club-copy ab-fade">
              {heading}
              <p className="pt-club-lede">{partner.summary[locale]}</p>
              {ticks}
            </div>
          </div>
          <div className="pt-wide-row pt-wide-more ab-fade">
            <div className="pt-wide-story pt-club-about">{story}</div>
            {pullQuote}
          </div>
        </div>
        ) : (
        <div className={`pt-club-grid${mirrored ? " is-mirrored" : ""}`}>
          <div className="pt-club-media ab-fade">
            {featureImg.src && featureImg.slides?.length ? (
              <ClubSlideshow
                slides={[featureImg, ...featureImg.slides]}
                locale={locale}
                title={`${partner.name} – ${en ? "photos" : "fotos"}`}
              />
            ) : featureImg.src ? (
              <img
                src={featureImg.src}
                alt={featureImg.alt[locale]}
                style={focusOn(featureImg)}
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="pt-photo-placeholder" role="img" aria-label={featureImg.alt[locale]}>
                <span>{featureImg.placeholderLabel[locale]}</span>
              </div>
            )}
            {crestImg.src ? (
              <span className="pt-club-crest">
                <img src={crestImg.src} alt={crestImg.alt[locale]} width="96" height="56" loading="lazy" decoding="async" />
              </span>
            ) : null}
          </div>

          <div className="pt-club-copy ab-fade">
            {heading}
            <p className="pt-club-lede">{partner.summary[locale]}</p>
            {ticks}
            <div className="pt-club-about">{story}</div>
            {pullQuote}
          </div>
        </div>
        )}
      </div>

      {partner.images.gallery?.length ? (
        <PartnerGallery photos={partner.images.gallery} name={partner.name} locale={locale} />
      ) : null}
    </section>
  );
}
