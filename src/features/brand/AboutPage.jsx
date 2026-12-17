import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ABOUT_PAGE_VERSION, isAboutPreviewEnv } from "../../config/about";
import { aboutCopy } from "../../lib/i18n/about";
import { A, contact, SiteFooter } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import { useBrandPage } from "./hooks";
import { AboutHero } from "./about/AboutHero";
import { AboutLaunchVideo } from "./about/AboutLaunchVideo";
import { AboutFounderNote } from "./about/AboutFounderNote";
import { AboutStoryExperience } from "./about/AboutStoryExperience";
import { AboutSupportSection } from "./about/AboutSupportSection";
import { AboutSimpleEnergy } from "./about/AboutSimpleEnergy";
import { AboutPartnerships } from "./about/AboutPartnerships";
import { AboutMission } from "./about/AboutMission";
import { AboutClosingCta } from "./about/AboutClosingCta";
import aboutCss from "./about.css?inline";

function resolveVersion(param) {
  if (param === "v1" || param === "v2") return param;
  return ABOUT_PAGE_VERSION === "v2" ? "v2" : "v1";
}

/**
 * "Sobre nosotros / About us" page at /sobre-nosotros.
 * Same route for ES (default, lang="es-ES") and EN (via ES/EN toggle or ?lang=en, lang="en-GB").
 * Supports V1 (default, no launch video) and V2 (?version=v2 or dev/staging floating toggle).
 */
export function AboutPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locale = searchParams.get("lang") === "en" ? "en" : "es";
  const en = locale === "en";
  const version = resolveVersion(searchParams.get("version"));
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
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.querySelectorAll(".ab-fade").forEach((el) => el.classList.add("in"));
      return undefined;
    }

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
  }, [locale, version]);

  const setLang = (next) => {
    const nextParams = new URLSearchParams(searchParams);
    if (next === "en") nextParams.set("lang", "en");
    else nextParams.delete("lang");
    setSearchParams(nextParams, { replace: true });
  };

  const setVersion = (next) => {
    const nextParams = new URLSearchParams(searchParams);
    if (next === "v2") nextParams.set("version", "v2");
    else nextParams.set("version", "v1");
    setSearchParams(nextParams, { replace: true });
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
              <button type="button" lang="es-ES" aria-pressed={!en} onClick={() => setLang("es")}>
                ES
              </button>
              <button type="button" lang="en-GB" aria-pressed={en} onClick={() => setLang("en")}>
                EN
              </button>
            </div>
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
          <A to="signup" locale={locale} onClick={() => setMenuOpen(false)}>
            {copy.nav.cta}
          </A>
        </nav>
      </header>

      <main id="main">
        {/* 1. Hero + left-to-right team photo marquee */}
        <AboutHero hero={ab.hero} />

        {/* 2. Launch video (V2 only) */}
        {version === "v2" ? (
          <AboutLaunchVideo copy={ab.launchVideo} captionsLang={en ? "en" : "es"} />
        ) : null}

        {/* 3. Founder's note */}
        <AboutFounderNote founder={ab.founder} />

        {/* 4. Our story: the UK experience + stat tiles */}
        <AboutStoryExperience story={ab.story} />

        {/* 5. Real people who help you */}
        <AboutSupportSection support={ab.support} />

        {/* 6. Energy without the small print */}
        <AboutSimpleEnergy simpleEnergy={ab.simpleEnergy} />

        {/* 7. Partnerships summary cards -> Partnerships page */}
        <AboutPartnerships partnerships={ab.partnerships} locale={locale} />

        {/* 8. Our mission */}
        <AboutMission mission={ab.mission} />

        {/* 9. Closing CTA */}
        <AboutClosingCta closing={ab.closing} locale={locale} />
      </main>

      {isAboutPreviewEnv ? (
        <div
          className="ab-version-toggle"
          role="group"
          aria-label={ab.versionToggle.ariaLabel}
        >
          <button
            type="button"
            className={version === "v1" ? "active" : undefined}
            aria-pressed={version === "v1"}
            onClick={() => setVersion("v1")}
          >
            {ab.versionToggle.v1}
          </button>
          <button
            type="button"
            className={version === "v2" ? "active" : undefined}
            aria-pressed={version === "v2"}
            onClick={() => setVersion("v2")}
          >
            {ab.versionToggle.v2}
          </button>
        </div>
      ) : null}

      <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark.png" />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
