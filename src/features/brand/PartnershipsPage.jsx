import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { PARTNERS, PARTNERSHIPS_ROUTES, partnershipsCopy } from "../../lib/i18n/partnerships";
import { A, contact, SiteFooter } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import { useBrandPage } from "./hooks";
import { PartnershipsHero } from "./partnerships/PartnershipsHero";
import { PartnerSpotlight } from "./partnerships/PartnerSpotlight";
import { PartnershipsSharedValues } from "./partnerships/PartnershipsSharedValues";
import { PartnershipsSpainCta } from "./partnerships/PartnershipsSpainCta";
import aboutCss from "./about.css?inline";
import partnershipsCss from "./partnerships.css?inline";

const combinedCss = `${aboutCss}\n${partnershipsCss}`;

/**
 * Partnerships page:
 * - ES: /es/colaboraciones (lang="es-ES")
 * - EN: /en/partnerships   (lang="en-GB")
 * Supports smooth anchor scrolling for #exeter-chiefs, #derby-county (and future partners).
 */
export function PartnershipsPage({ locale = "es" }) {
  const en = locale === "en";
  const copy = brandCopy[locale];
  const pt = partnershipsCopy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef(null);
  const navigate = useNavigate();
  const { hash } = useLocation();

  const pageMeta = {
    htmlLang: pt.htmlLang,
    metaTitle: pt.metaTitle,
    metaDescription: pt.metaDescription,
  };
  useBrandPage(pageMeta, locale, combinedCss);

  // Scroll to target #anchor on mount/hash change (respecting prefers-reduced-motion); otherwise scroll to top.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const id = hash.slice(1);
    const scrollToAnchor = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    };
    const raf = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollToAnchor));
    return () => window.cancelAnimationFrame(raf);
  }, [hash, locale]);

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
  }, [locale]);

  const switchLang = (next) => {
    if (next === locale) return;
    navigate(`${PARTNERSHIPS_ROUTES[next]}${hash || ""}`);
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
        <Link key={item.href} to={en ? "/sobre-nosotros?lang=en" : "/sobre-nosotros"} onClick={onClick}>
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
    <div ref={rootRef} className="ab-root pt-root">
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
              <button type="button" lang="es-ES" aria-pressed={!en} onClick={() => switchLang("es")}>
                ES
              </button>
              <button type="button" lang="en-GB" aria-pressed={en} onClick={() => switchLang("en")}>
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
              aria-controls="pt-mnav"
              aria-label={copy.nav.menuLabel}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="ab-mnav" id="pt-mnav" hidden={!menuOpen} aria-label={copy.nav.menuLabel}>
          {copy.nav.items.map((item) => renderNavItem(item, () => setMenuOpen(false)))}
          <A to="signup" locale={locale} onClick={() => setMenuOpen(false)}>
            {copy.nav.cta}
          </A>
        </nav>
      </header>

      <main id="main">
        {/* B1. Hero */}
        <PartnershipsHero hero={pt.hero} partners={PARTNERS} locale={locale} />

        {/* B2 & B3 (+ any future partners from PARTNERS config) */}
        {PARTNERS.map((partner, index) => (
          <PartnerSpotlight
            key={partner.id}
            partner={partner}
            locale={locale}
            mirrored={index % 2 === 1}
          />
        ))}

        {/* B4. What we share */}
        <PartnershipsSharedValues shared={pt.shared} />

        {/* B5. Spain + CTA */}
        <PartnershipsSpainCta spainCta={pt.spainCta} locale={locale} />
      </main>

      <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark.png" />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
