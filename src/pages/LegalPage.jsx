import { Fragment, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { CookieConsent, hasStoredConsent } from "../components/CookieConsent";
import { nonEssentialCookies } from "../config/cookies";
import { A, contact, SiteFooter } from "../features/brand/BrandHome";
import { BrandChat } from "../features/brand/BrandChat";
import { brandCopy } from "../features/brand/copy";
import { useBrandPage } from "../features/brand/hooks";
import { consentCopy, legalDocument } from "../lib/i18n/legal";
import { legalNoticeHref, privacyHref } from "../lib/routes";
import aboutCss from "../features/brand/about.css?inline";
import legalCss from "./legal.css?inline";

const consentEnabled = nonEssentialCookies().length > 0;
const combinedCss = `${aboutCss}\n${legalCss}`;

export function LegalPage({ page, locale }) {
  const navigate = useNavigate();
  const en = locale === "en";
  const copy = brandCopy[locale];
  const doc = legalDocument(page, locale);
  const consent = consentCopy(locale);
  const [menuOpen, setMenuOpen] = useState(false);
  const [consentOpen, setConsentOpen] = useState(() => consentEnabled && !hasStoredConsent());

  const pageMeta = {
    htmlLang: en ? "en-GB" : "es-ES",
    metaTitle: doc.documentTitle,
    metaDescription: doc.description,
  };
  useBrandPage(pageMeta, locale, combinedCss);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, locale]);

  const switchLocale = (next) => {
    if (next === locale) return;
    const href = page === "privacy" ? privacyHref : legalNoticeHref;
    navigate(href(next));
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
    <div className="ab-root">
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
              <button type="button" lang="es-ES" aria-pressed={!en} onClick={() => switchLocale("es")}>
                ES
              </button>
              <button type="button" lang="en-GB" aria-pressed={en} onClick={() => switchLocale("en")}>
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
              aria-controls="lg-mnav"
              aria-label={copy.nav.menuLabel}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="ab-mnav" id="lg-mnav" hidden={!menuOpen} aria-label={copy.nav.menuLabel}>
          {copy.nav.items.map((item) => renderNavItem(item, () => setMenuOpen(false)))}
          <A to="signup" locale={locale} onClick={() => setMenuOpen(false)}>
            {copy.nav.cta}
          </A>
        </nav>
      </header>

      <main id="main" className="lg-main">
        <div className="lg-wrap">
          <header className="lg-head">
            <span className="ab-eyebrow">{en ? "Legal" : "Legal"}</span>
            <h1>{doc.title}</h1>
            <p className="lg-updated">{doc.updated}</p>
          </header>

          <nav className="lg-toc" aria-label={doc.tocLabel}>
            <p className="lg-toc-title">{doc.tocLabel}</p>
            <ul>
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ul>
          </nav>

          {doc.sections.map((section) => (
            <section className="lg-section" key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <LegalBlock key={index} block={block} caption={section.heading} />
              ))}
            </section>
          ))}
        </div>
      </main>

      <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark.png" />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />

      {consentEnabled && <CookieConsent copy={consent} open={consentOpen} onClose={() => setConsentOpen(false)} />}
    </div>
  );
}

function LegalBlock({ block, caption }) {
  if (block.kind === "p") {
    return (
      <p>
        <InlineParts parts={block.parts} />
      </p>
    );
  }
  if (block.kind === "ul") {
    return (
      <ul>
        {block.items.map((parts, index) => (
          <li key={index}>
            <InlineParts parts={parts} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="lg-table-wrap" tabIndex={0}>
      <table className="lg-table">
        <caption className="ab-sr">{caption}</caption>
        <thead>
          <tr>
            {block.headers.map((label) => (
              <th key={label} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((value, cellIndex) => (
                <td key={cellIndex}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InlineParts({ parts }) {
  return parts.map((part, index) => {
    if (part.kind === "text") return <Fragment key={index}>{part.text}</Fragment>;
    if (part.external) {
      return (
        <a key={index} href={part.href} target="_blank" rel="noopener noreferrer" className="lg-link">
          {part.text}
        </a>
      );
    }
    return (
      <a key={index} href={part.href} className="lg-link">
        {part.text}
      </a>
    );
  });
}
