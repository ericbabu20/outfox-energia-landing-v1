import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { signupLive } from "../../config/launch";
import { aboutCopy } from "../../lib/i18n/about";
import { A, contact, SiteFooter } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import { useBrandPage } from "./hooks";
import { ImagePlaceholder } from "./ImagePlaceholder";
import aboutCss from "./about.css?inline";

/**
 * "Sobre nosotros / About us" page at /sobre-nosotros.
 * Same route for ES (default) and EN (via the ES/EN toggle or ?lang=en).
 * Uses the dark purple night design system (site.css + about.css, without light.css).
 */
export function AboutPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locale = searchParams.get("lang") === "en" ? "en" : "es";
  const en = locale === "en";
  const copy = brandCopy[locale];
  const ab = aboutCopy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef(null);

  const pageMeta = {
    htmlLang: ab.htmlLang,
    metaTitle: ab.metaTitle,
    metaDescription: ab.metaDescription,
  };
  useBrandPage(pageMeta, locale, aboutCss);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Subtle fade-in on scroll (skipped if visitor prefers reduced motion).
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const nodes = [...root.querySelectorAll(".ab-fade")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    nodes.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add("in");
      } else {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, [locale]);

  const setLang = (next) => {
    if (next === "en") setSearchParams({ lang: "en" }, { replace: true });
    else setSearchParams({}, { replace: true });
  };

  const homeHref = en ? "/en/glow" : "/glow";
  const tariffsHref = `${homeHref}#tarifas`;
  const faqHref = `${homeHref}#preguntas`;

  const navLinkFor = (href) => {
    if (href === "tariffs") return tariffsHref;
    if (href === "faq") return faqHref;
    if (href === "contact") return "#contacto";
    return null;
  };

  const renderNavItem = (item, onClick) => {
    if (item.href === "about") {
      return (
        <Link key={item.href} to={en ? "/sobre-nosotros?lang=en" : "/sobre-nosotros"} aria-current="page" onClick={onClick}>
          {item.text}
        </Link>
      );
    }
    const target = navLinkFor(item.href);
    if (target && target.startsWith("#")) {
      return (
        <a key={item.href} href={target} onClick={onClick}>
          {item.text}
        </a>
      );
    }
    if (target) {
      return (
        <Link key={item.href} to={target} onClick={onClick}>
          {item.text}
        </Link>
      );
    }
    return (
      <A key={item.href} to={item.href} locale={locale} onClick={onClick}>
        {item.text}
      </A>
    );
  };

  return (
    <div ref={rootRef} className="ab-root">
      <a className="skip" href="#main">
        {copy.skip}
      </a>

      <header className="ab-header">
        <div className="ab-bar">
          <Link className="ab-logo" to={homeHref} aria-label={copy.logoLabel}>
            <img src="/assets/logo-wordmark-dark.png" alt="Outfox Energía" width="128" height="22" />
          </Link>

          <nav className="ab-nav" aria-label={copy.nav.label}>
            {copy.nav.items.map((item) => renderNavItem(item))}
          </nav>

          <div className="ab-right">
            <div className="ab-lang" role="group" aria-label={copy.nav.langLabel}>
              <button type="button" lang="es" aria-pressed={!en} onClick={() => setLang("es")}>
                ES
              </button>
              <button type="button" lang="en" aria-pressed={en} onClick={() => setLang("en")}>
                EN
              </button>
            </div>
            <A className="ab-account" to="account" locale={locale}>
              {copy.nav.account}
            </A>
            <A className="ab-cta" to="signup" locale={locale}>
              {copy.nav.cta}
            </A>
            <button
              type="button"
              className="ab-menubtn"
              aria-expanded={menuOpen}
              aria-controls="ab-mnav"
              aria-label={copy.nav.menuLabel}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="ab-mnav" id="ab-mnav" hidden={!menuOpen} aria-label={copy.nav.menuLabel}>
          {copy.nav.items.map((item) => renderNavItem(item, () => setMenuOpen(false)))}
          <A to="account" locale={locale} onClick={() => setMenuOpen(false)}>
            {copy.nav.account}
          </A>
          <A to="signup" locale={locale} onClick={() => setMenuOpen(false)}>
            {copy.nav.cta}
          </A>
        </nav>
      </header>

      <main id="main">
        {/* 1. Hero */}
        <section className="ab-hero" aria-labelledby="about-hero-title">
          <div className="wrap">
            <div className="ab-hero-head ab-fade">
              <h1 id="about-hero-title">{ab.hero.headline}</h1>
              <p className="ab-hero-text">{ab.hero.text}</p>
            </div>
            <div className="ab-fade">
              <div className="ab-marquee" aria-label={ab.images.hero.alt}>
                <div className="ab-marquee-track">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="ab-marquee-set" aria-hidden={dup === 1 ? "true" : undefined}>
                      {[
                        "/media/about/team-1.jpg",
                        "/media/about/team-2.jpg",
                        "/media/about/team-3.jpg",
                        "/media/about/team-4.jpg",
                      ].map((src, idx) => (
                        <figure key={`${dup}-${src}`} className="ab-marquee-item">
                          <img
                            src={src}
                            alt={dup === 0 ? `${ab.images.hero.alt} (${idx + 1})` : ""}
                            loading={dup === 0 && idx < 2 ? "eager" : "lazy"}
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

        {/* 2–5. Alternating story sections */}
        {ab.sections.map((section) => {
          const img = ab.images[section.imageKey];
          const isRight = section.imageSide === "right";
          return (
            <section key={section.id} className="ab-story" id={section.id} aria-labelledby={`heading-${section.id}`}>
              <div className="wrap">
                <div className={`ab-split ab-fade${isRight ? " rev" : ""}`}>
                  <div className="ab-split-media">
                    <ImagePlaceholder {...img} />
                  </div>
                  <div className="ab-split-copy">
                    <span className="ab-eyebrow">{section.eyebrow}</span>
                    <h2 id={`heading-${section.id}`}>{section.heading}</h2>
                    <p>{section.text}</p>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* 7. Closing CTA */}
        <section className="ab-closing-sec" aria-labelledby="about-closing-title">
          <div className="wrap">
            <div className="ab-closing ab-fade">
              <img
                src="/assets/fox-blink.webp"
                alt={ab.closing.foxAlt}
                width="108"
                height="108"
                loading="lazy"
                className="ab-closing-fox"
              />
              <div className="ab-closing-copy">
                <h2 id="about-closing-title">{ab.closing.heading}</h2>
                <p>{ab.closing.text}</p>
              </div>
              {signupLive ? (
                <Link className="ab-closing-btn" to={tariffsHref}>
                  {ab.closing.ctaLive}
                </Link>
              ) : (
                <button type="button" className="ab-closing-btn" disabled>
                  {ab.closing.ctaSoon}
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark-dark.png" />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
