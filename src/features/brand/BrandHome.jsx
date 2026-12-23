import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { legal } from "../../config/legal";
import { CONTACT_EMAIL } from "../../content/contact";
import { consentCopy, saveUpdatesSignup, updatesSignupError, updatesSignupRecord } from "../../content/updatesConsent";
import { ph } from "../../lib/dev";
import { legalNoticeHref, privacyHref, signupPreviewHref } from "../../lib/routes";
import { brandCopy, hourlyPrices } from "./copy";
import { BrandChat } from "./BrandChat";
import { HowItWorksSection } from "./HowItWorksSection";
import { UpdatesConsent } from "./UpdatesConsent";
import { useBrandPage, useCycle, useReveal } from "./hooks";

/**
 * The Outfox Energía home page, built from the brand spec ("aubergine night" look).
 * The look is the brand's own stylesheet, unchanged: site.css (loaded only while this page is open, see hooks.js).
 * The words are in copy.js. Routes: "/" is Spanish, "/en" is English.
 */

/** Contact details for the footer and chat panel. E-mail only; change it in src/content/contact.js. */
export const contact = { email: CONTACT_EMAIL };

/** Turns a link key from copy.js into an address. `null` means "this page does not exist yet" (PLACEHOLDER). */
export function linkFor(key, locale, plan) {
  switch (key) {
    case "tariffs":
      return "#tarifas";
    case "how":
      return "#como-funciona";
    case "about":
      return locale === "en" ? "/sobre-nosotros?lang=en" : "/sobre-nosotros";
    case "blog":
      return locale === "en" ? "/blog?lang=en" : "/blog";
    case "contact":
      return `mailto:${CONTACT_EMAIL}`;
    case "updates":
      return locale === "en" ? "/en#novedades" : "/#novedades";
    case "updates-here":
      return "#novedades";
    case "signup":
      return plan ? `${signupPreviewHref(locale)}&plan=${plan}` : signupPreviewHref(locale);
    case "notice":
      return legalNoticeHref(locale);
    case "privacy":
      return privacyHref(locale);
    case "cnmc":
      return "https://comparador.cnmc.gob.es/";
    default:
      return null;
  }
}

/** A link that works for every kind of address: a part of this page, a page of this site, another site, or "not yet". */
export function A({ to, locale, plan, external, children, ...rest }) {
  const href = linkFor(to, locale, plan);
  if (href === null) {
    // PLACEHOLDER: this page does not exist yet (customer area, complaints, cookies, ...). Shown, but does nothing.
    return (
      <a
        href="#"
        aria-disabled="true"
        title={locale === "en" ? "Coming soon" : "Próximamente"}
        onClick={(event) => event.preventDefault()}
        {...ph(`link "${to}": the page does not exist yet`)}
        {...rest}
      >
        {children}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (external) {
    return (
      <a href={href} rel="noopener" target="_blank" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

/** The 24 bars of the hourly price chart. The 3 cheapest hours are mint, the rest lilac (spec section 7). */
export function PriceChart({ copy }) {
  const cheapest = [...hourlyPrices.keys()].sort((a, b) => hourlyPrices[a] - hourlyPrices[b]).slice(0, 3);
  const maxPrice = Math.max(...hourlyPrices);
  const minPrice = Math.min(...hourlyPrices);
  const barHeight = (price) => (84 * price) / 145;
  const labels = [
    { x: 0, text: "0h", anchor: "start" },
    { x: 91, text: "6h", anchor: "middle" },
    { x: 175, text: "12h", anchor: "middle" },
    { x: 259, text: "18h", anchor: "middle" },
    { x: 336, text: "23h", anchor: "end" },
  ];
  return (
    <svg viewBox="0 0 336 118" role="img" aria-label={copy.feature.chartLabel}>
      <line x1="0" y1="96" x2="336" y2="96" stroke="rgba(255,255,255,.2)" />
      {hourlyPrices.map((price, hour) => {
        const height = barHeight(price);
        const isCheap = cheapest.includes(hour);
        return (
          <rect
            key={hour}
            x={2 + 14 * hour}
            y={96 - height}
            width="10"
            height={height}
            rx="2"
            fill={isCheap ? "#bdf7ee" : "#c084fc"}
            fillOpacity={isCheap ? 1 : 0.55}
          >
            <title>{`${hour}:00 · ${price} €/MWh`}</title>
          </rect>
        );
      })}
      {labels.map((label) => (
        <text key={label.text} x={label.x} y="112" textAnchor={label.anchor} fontSize="10" fill="#b9b8bb">
          {label.text}
        </text>
      ))}
      {/* the lowest price, written above the 13h bar */}
      <text x="189" y={96 - barHeight(hourlyPrices[13]) - 5} textAnchor="middle" fontSize="10" fill="#bdf7ee">
        {minPrice}
      </text>
      <text x="273" y="9" textAnchor="middle" fontSize="10" fill="#e9e6ee">
        {maxPrice}
      </text>
    </svg>
  );
}

export const whyIcons = {
  price: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 7h16M4 12h10M4 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  euro: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M17.5 6.6A7 7 0 1 0 17.5 17.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4.5 10h9M4.5 14h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M13 2 5 13h6l-1 9 8-11h-6z" fill="currentColor" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 10h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  account: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 15v-3M12 15V9M16 15v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
};

const socials = [
  {
    name: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
      </>
    ),
  },
  {
    name: "TikTok",
    icon: <path d="M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3z" fill="currentColor" />,
  },
  {
    name: "X",
    icon: <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />,
  },
  {
    name: "Facebook",
    icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" fill="currentColor" />,
  },
  {
    name: "LinkedIn",
    icon: (
      <>
        <rect x="3" y="9" width="4" height="12" fill="currentColor" />
        <circle cx="5" cy="5" r="2.2" fill="currentColor" />
        <path d="M10 9h4v2a4.5 4.5 0 0 1 7 3V21h-4v-6.5a2 2 0 0 0-4 0V21h-3z" fill="currentColor" />
      </>
    ),
  },
  {
    name: "WhatsApp",
    icon: (
      <>
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1a5 5 0 0 1-2.4-2.4l1-1-1-2z" fill="currentColor" />
      </>
    ),
  },
];

/** A heading with one highlighted (lilac) part, e.g. ["Two tariffs. ", "You choose."] */
export function Title({ parts }) {
  if (parts.length === 3) {
    return (
      <>
        {parts[0]}
        <em>{parts[1]}</em>
        {parts[2]}
      </>
    );
  }
  return (
    <>
      {parts[0]}
      <em>{parts[1]}</em>
    </>
  );
}

function SiteHeader({ copy, locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { nav } = copy;
  const en = locale === "en";
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" to={en ? "/en" : "/"} aria-label={copy.logoLabel}>
          <img src="/assets/logo-wordmark.png" alt="Outfox Energía" width="140" height="24" />
        </Link>
        <nav className="nav" aria-label={nav.label}>
          {nav.items.map((item) => (
            <A key={item.href} to={item.href} locale={locale}>
              {item.text}
            </A>
          ))}
        </nav>
        <div className="acts">
          <A className="btn small" to="signup" locale={locale}>
            {nav.cta}
          </A>
          <div className="langtog" role="group" aria-label={nav.langLabel}>
            <Link to="/" hrefLang="es" lang="es" aria-current={String(!en)}>
              ES
            </Link>
            <Link to="/en" hrefLang="en" lang="en" aria-current={String(en)}>
              EN
            </Link>
          </div>
          <button
            type="button"
            className="menubtn"
            aria-expanded={menuOpen}
            aria-controls="mnav"
            aria-label={nav.menuLabel}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <nav className="wrap mnav" id="mnav" hidden={!menuOpen} aria-label={nav.menuLabel}>
        {nav.items.map((item) => (
          <A key={item.href} to={item.href} locale={locale} onClick={() => setMenuOpen(false)}>
            {item.text}
          </A>
        ))}
        <A className="btn" to="signup" locale={locale}>
          {nav.cta}
        </A>
      </nav>
    </header>
  );
}

function Hero({ copy, locale }) {
  const { hero, quote } = copy;
  const [bubble, bubbleOut] = useCycle(hero.bubble, 3200);
  const en = locale === "en";
  return (
    <section className="hero">
      <div className="wrap">
        <div className="htext">
          <span className="pill warn">{hero.pill}</span>
          <h1>
            {hero.h1}
            <span>{hero.h1Accent}</span>
          </h1>
          <p className="lede">{hero.lede}</p>
          <div className="hero-trust">
            {hero.trust.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="hfox" aria-hidden="true">
          <div className="halo" />
          <div className={`bubble hb${bubbleOut ? " out" : ""}`}>{bubble}</div>
          <img className="fox-img hero-fox" src="/assets/fox-blink.webp" width="512" height="768" alt="" fetchPriority="high" />
          <div className="shadow" />
        </div>
        {/* The quote form sends the postcode and the product to the sign-up prototype (it only opens with preview=1). */}
        <form className="quote" action="/contratar" method="get">
          <input type="hidden" name="preview" value="1" />
          {en ? <input type="hidden" name="lang" value="en" /> : null}
          <h2>{quote.title}</h2>
          <div className="field">
            <label htmlFor="qq-cp">{quote.postcode}</label>
            <input
              id="qq-cp"
              name="cp"
              inputMode="numeric"
              pattern="[0-9]{5}"
              maxLength={5}
              autoComplete="postal-code"
              placeholder="28013"
              required
            />
          </div>
          <div className="field">
            <span className="legend" id="qq-p">
              {quote.legend}
            </span>
            <div className="seg three" role="radiogroup" aria-labelledby="qq-p">
              <label>
                <input type="radio" name="p" value="luz" />
                {quote.options.luz}
              </label>
              <label>
                <input type="radio" name="p" value="gas" />
                {quote.options.gas}
              </label>
              <label>
                <input type="radio" name="p" value="ambos" defaultChecked />
                {quote.options.ambos}
              </label>
            </div>
          </div>
          <button className="btn big" type="submit">
            {quote.cta}
          </button>
          <p className="hint">{quote.hint}</p>
        </form>
      </div>
    </section>
  );
}

function TariffCard({ data, featured, locale, plan }) {
  return (
    <article className={`tcard${featured ? " feat" : ""}`}>
      {featured ? <span className="tag">{data.tag}</span> : null}
      <div>
        <p className="eyebrow">{data.eyebrow}</p>
        <h3 style={{ marginTop: "8px" }}>{data.name}</h3>
      </div>
      <p className="mut">{data.text}</p>
      <div className="from">
        {data.price}
        <small>{data.unit}</small>
      </div>
      <ul className="ticks">
        {data.ticks.map((tick) => (
          <li key={tick}>{tick}</li>
        ))}
      </ul>
      <span className={`term${featured ? " ok" : ""}`}>{data.status}</span>
      <A className={featured ? "btn" : "btn line"} to="signup" plan={plan} locale={locale}>
        {data.cta}
      </A>
    </article>
  );
}

/** Outfox Energía's social media pages, linked from the footer. */
const socialLinks = {
  facebook: "https://www.facebook.com/outfoxenergia/",
  instagram: "https://www.instagram.com/outfox.energia/",
  linkedin: "https://www.linkedin.com/company/outfox-energia/",
};

export function SiteFooter({ copy, locale, logoSrc = "/assets/logo-wordmark.png" }) {
  const { footer } = copy;
  const en = locale === "en";
  const pageLinks = footer.columns[0]?.links ?? [];
  const moreLinks = [...(footer.columns[1]?.links ?? []), ...(footer.columns[2]?.links ?? [])];
  return (
    <footer className="foot foot-purple" id="contacto">
      <div className="foot-top">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <Link className="logo" to={en ? "/en" : "/"}>
              <img src={logoSrc} alt="Outfox Energía" width="180" height="31" />
            </Link>
            <p className="foot-social-label">
              {en ? "Follow us on social media" : "Síguenos en redes sociales"}
            </p>
            <div className="foot-socials" role="group" aria-label={en ? "Social media" : "Redes sociales"}>
              <a
                className="foot-soc"
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                className="foot-soc"
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <span className="foot-soc" role="img" title={footer.soon} aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                </svg>
              </span>
              <a
                className="foot-soc"
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4V22h-4V8Zm7.5 0h3.8v1.9h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V22h-4v-6.8c0-1.62-.03-3.7-2.25-3.7-2.26 0-2.6 1.76-2.6 3.58V22h-4V8Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="foot-right">
            <div className="foot-cols">
              <div className="foot-col foot-col-contact">
                <h2>{en ? "Contact" : "Contacto"}</h2>
                <div className="foot-contact-row">
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M2.5 4.5A1.5 1.5 0 0 1 4 3h12a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 16 17H4a1.5 1.5 0 0 1-1.5-1.5v-11Zm1.7.3L10 9.15 15.8 4.8H4.2ZM16 6.55l-5.55 4.16a.75.75 0 0 1-.9 0L4 6.55v8.95h12V6.55Z" />
                  </svg>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
                <div className="foot-contact-row">
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M10 17.5s5.5-4.7 5.5-9.25a5.5 5.5 0 1 0-11 0C4.5 12.8 10 17.5 10 17.5Z" />
                    <circle cx="10" cy="8.25" r="2" />
                  </svg>
                  <p className="foot-address">{legal.address}</p>
                </div>
              </div>

              <div className="foot-col">
                <h2>{en ? "Page" : "Páginas"}</h2>
                <ul>
                  {pageLinks.map((link) => (
                    <li key={link.href}>
                      <A to={link.href} locale={locale} external={link.external}>
                        {link.text}
                      </A>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="foot-col">
                <h2>{en ? "More" : "Más"}</h2>
                <ul>
                  {moreLinks.map((link) => (
                    <li key={link.href}>
                      <A to={link.href} locale={locale} external={link.external}>
                        {link.text}
                      </A>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="foot-bottom">
        <div className="wrap">
          <p className="foot-copy">{footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Outfox Energía",
  legalName: "EV-Parking S.L.",
  url: "https://outfoxenergia.es",
  logo: "https://outfoxenergia.es/assets/logo-wordmark.png",
  email: contact.email,
  sameAs: [],
};

/** The tariffs: two cards, a footnote and a notice. The glow page places this section higher up, so it is its own component. */
export function TariffsSection({ copy, locale }) {
  return (
        <section className="sec" id="tarifas">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{copy.tariffs.eyebrow}</p>
              <h2>
                <Title parts={copy.tariffs.title} />
              </h2>
              <p className="lede">{copy.tariffs.lede}</p>
            </div>
            <div className="grid2">
              <TariffCard data={copy.tariffs.indexed} featured locale={locale} plan="indexado" />
              <TariffCard data={copy.tariffs.fixed} locale={locale} plan="fijo" />
            </div>
            <p className="hint" style={{ marginTop: "16px" }}>
              {copy.tariffs.footnote}{" "}
              <A to="tariffs" locale={locale}>
                {copy.tariffs.footnoteLink}
              </A>
            </p>
            <div style={{ marginTop: "16px" }}>
              <div className="notice">
                <b>{copy.tariffs.notice.title}</b>
                {copy.tariffs.notice.text}
              </div>
            </div>
          </div>
        </section>
  );
}

/** Everything under the hero: tariffs, price chart, steps, why Outfox and the call to action. Shared by every version of the home page. */
export function LowerSections({ copy, locale, includeTariffs = true, includeFeature = true, onGetUpdates }) {
  return (
    <>
        {includeTariffs ? <TariffsSection copy={copy} locale={locale} /> : null}

        {includeFeature ? (
        <section className="sec band">
          <div className="wrap feature">
            <div className="chartcard">
              <figure className="chart">
                <figcaption>{copy.feature.caption}</figcaption>
                <PriceChart copy={copy} />
                <span className="hint">{copy.feature.hint}</span>
              </figure>
            </div>
            <div className="sec-head" style={{ margin: 0 }}>
              <p className="eyebrow">{copy.feature.eyebrow}</p>
              <h2>
                <Title parts={copy.feature.title} />
              </h2>
              <p className="lede">{copy.feature.lede}</p>
              <ul className="ticks" style={{ marginTop: "8px" }}>
                {copy.feature.ticks.map((tick) => (
                  <li key={tick}>{tick}</li>
                ))}
              </ul>
              <A className="btn" style={{ width: "max-content", marginTop: "10px" }} to="signup" plan="indexado" locale={locale}>
                {copy.feature.cta}
              </A>
            </div>
          </div>
        </section>
        ) : null}

        <section className="sec band">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{copy.why.eyebrow}</p>
              <h2>
                <Title parts={copy.why.title} />
              </h2>
            </div>
            <div className="grid3 why-grid">
              {copy.why.cards.map((card) => (
                <div key={card.title} className="card ic">
                  <i className="ico ico-3d">
                    <img src={`/assets/why-${card.icon}.jpg`} alt="" loading="lazy" decoding="async" />
                  </i>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorksSection how={copy.how} locale={locale} Title={Title} />

        <EmailUpdatesBand copy={copy} locale={locale} onGetUpdates={onGetUpdates} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    </>
  );
}

/**
 * The "Get updates" band. With `onGetUpdates` it shows a single button that calls it (the home and About pages
 * open the pop-up); without it, the email form itself.
 */
export function EmailUpdatesBand({ copy, locale, className = "", onGetUpdates }) {
  const en = locale === "en";
  return (
    <section className="sec tight" id="novedades">
      <div className="wrap">
        {onGetUpdates ? (
          <div className={`ctaband ctaband-updates${className ? ` ${className}` : ""}`}>
            <h2>{copy.cta.title}</h2>
            <p className="ctaband-sub">
              {en
                ? "Leave your email and we’ll tell you as soon as we open in Spain."
                : "Déjanos tu email y te avisaremos en cuanto abramos en España."}
            </p>
            <div className="ctaband-cta">
              <button type="button" className="gx-story-btn" onClick={onGetUpdates}>
                {en ? "Get updates" : "Avísame"}
              </button>
            </div>
          </div>
        ) : (
          <UpdatesSignupCard copy={copy} locale={locale} className={className} idPrefix="home-updates" source="updates-band" />
        )}
      </div>
    </section>
  );
}

/** The "Get updates" card: heading, email field, consent tickbox and messages. Used in the band and in the header pop-up. */
export function UpdatesSignupCard({ copy, locale, className = "", idPrefix, source, headingId }) {
  const en = locale === "en";
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const consentText = consentCopy(locale);

  const handleSubmit = (event) => {
    event.preventDefault();
    const problem = updatesSignupError(email, consent);
    if (problem) {
      setStatus(problem);
      return;
    }
    saveUpdatesSignup(updatesSignupRecord({ email, locale, source }));
    setStatus("sent");
    setEmail("");
    setConsent(false);
  };

  const errorId = `${idPrefix}-error`;
  return (
    <div className={`ctaband ctaband-updates${className ? ` ${className}` : ""}`}>
      <h2 id={headingId}>{copy.cta.title}</h2>
      <p className="ctaband-sub">
        {en
          ? "Leave your email and we’ll tell you as soon as we open in Spain."
          : "Déjanos tu email y te avisaremos en cuanto abramos en España."}
      </p>

      <form className="ctaband-form" onSubmit={handleSubmit} noValidate>
        <label className="sr-only" htmlFor={`${idPrefix}-email`}>
          {en ? "Email address" : "Correo electrónico"}
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          autoComplete="email"
          placeholder={en ? "name@email.com" : "nombre@email.com"}
          value={email}
          aria-invalid={status === "email"}
          aria-describedby={status === "email" ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
        />
        <button type="submit" className="ctaband-submit">
          <span>{en ? "Get updates" : "Avísame"}</span>
          <span className="ctaband-arrow" aria-hidden="true">
            →
          </span>
        </button>
        <UpdatesConsent
          id={`${idPrefix}-consent`}
          className="ctaband-consent"
          locale={locale}
          checked={consent}
          invalid={status === "consent"}
          errorId={errorId}
          onChange={(checked) => {
            setConsent(checked);
            if (status !== "idle") setStatus("idle");
          }}
        />
      </form>

      {status === "email" || status === "consent" ? (
        <p id={errorId} className="ctaband-note ctaband-err" role="alert">
          {status === "email" ? consentText.invalidEmail : consentText.required}
        </p>
      ) : status === "sent" ? (
        <p className="ctaband-note ctaband-ok" role="status">
          {en
            ? "Thanks! We’ll let you know as soon as we open in Spain."
            : "¡Gracias! Te avisaremos en cuanto abramos en España."}
        </p>
      ) : null}
    </div>
  );
}

/** `locale` is "es" (route "/") or "en" (route "/en"). */
export function BrandHome({ locale }) {
  const copy = brandCopy[locale];
  const rootRef = useRef(null);
  useBrandPage(copy, locale);
  useReveal(rootRef, locale);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [locale]);
  // Make sure a hash in the address (e.g. /#tarifas) scrolls to its section once the page is there.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div ref={rootRef}>
      <a className="skip" href="#main">
        {copy.skip}
      </a>
      <div className="prebar">
        {copy.prebar.text}{" "}
        <A to="signup" locale={locale}>
          {copy.prebar.link}
        </A>
      </div>
      <SiteHeader copy={copy} locale={locale} />

      <main id="main">
        <Hero copy={copy} locale={locale} />

        <section className="sec tight">
          <div className="wrap">
            <div className="strip">
              {copy.stats.map((stat) => (
                <div key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <LowerSections copy={copy} locale={locale} />
      </main>

      <SiteFooter copy={copy} locale={locale} />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
