import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  FAQ_CATEGORIES,
  faqAddress,
  faqFromHash,
  faqJsonLd,
  faqMeta,
  faqText,
  filterFaqs,
} from "../../content/faq";
import { updatesCopy } from "../../lib/i18n/updates";
import { A, contact, SiteFooter } from "./BrandHome";
import { brandCopy } from "./copy";
import { FaqAccordion } from "./faq/FaqAccordion";
import { useBrandPage } from "./hooks";
import { UpdatesDialog, useUpdatesDialog } from "./UpdatesDialog";
import aboutCss from "./about.css?inline";
import blogCss from "./blog.css?inline";
import faqCss from "./faq.css?inline";

// The search box and the topic buttons look like the ones on the Blog page (blog.css).
const combinedCss = `${aboutCss}\n${blogCss}\n${faqCss}`;

/** Changes the "#..." of the address without scrolling and without a new step for the Back button. */
function setHash(slug) {
  const { pathname, search } = window.location;
  window.history.replaceState(window.history.state, "", `${pathname}${search}${slug ? `#${slug}` : ""}`);
}

/**
 * FAQ page: /preguntas-frecuentes (Spanish) and /en/faq (English). All the words are in src/content/faq.js.
 * An address ending in "#<question>" opens that question. `singleOpen` keeps one question open at a time.
 */
export function FaqPage({ locale, singleOpen = true }) {
  const copy = brandCopy[locale];
  const t = faqText[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [openKeys, setOpenKeys] = useState([]);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { openFrom, dialogProps } = useUpdatesDialog();

  useBrandPage(faqMeta[locale], locale, combinedCss);

  // Arriving with "#<question>": show every question, open that one, scroll to it and put the focus on it.
  useEffect(() => {
    const item = faqFromHash(location.hash);
    if (!item) {
      if (!location.hash) window.scrollTo(0, 0);
      return undefined;
    }
    setQuery("");
    setCategory("all");
    setOpenKeys([item.key]);
    setHash(item.slug[locale]); // an address with the other language's words also works
    let left = false;
    const scrollToItem = () => {
      const element = document.getElementById(item.slug[locale]);
      element?.scrollIntoView({ block: "start", behavior: "instant" });
      return element;
    };
    const frame = window.requestAnimationFrame(() => {
      scrollToItem()?.querySelector("[data-faq-button]").focus({ preventScroll: true });
      // The fonts can arrive later and move the text: scroll again, unless the visitor has already scrolled.
      const y = window.scrollY;
      document.fonts.ready.then(() => {
        if (!left && window.scrollY === y) scrollToItem();
      });
    });
    return () => {
      left = true;
      window.cancelAnimationFrame(frame);
    };
  }, [location.key, location.hash, locale]);

  const toggle = (item, open) => {
    const others = singleOpen ? [] : openKeys.filter((key) => key !== item.key);
    setOpenKeys(open ? [...others, item.key] : others);
    setHash(open ? item.slug[locale] : "");
  };

  const shown = filterFaqs({ query, category, locale });
  const groups = FAQ_CATEGORIES.filter(({ id }) => category === "all" || category === id)
    .map(({ id, label }) => ({
      id,
      title: label[locale],
      hidden: category !== "all",
      items: shown.filter((item) => item.category === id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="ab-root fq-root">
      <a className="skip" href="#main">
        {copy.skip}
      </a>

      <FaqHeader
        copy={copy}
        locale={locale}
        onSwitch={(next) => navigate(faqAddress(next, window.location.hash))}
        onGetUpdates={openFrom}
      />

      <main id="main" className="fq-main">
        <div className="fq-wrap">
          <div className="ofx-copy ofx-blog-head">
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>

          <div className="fq-tools">
            <div className="ofx-search" role="search">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <label className="ab-sr" htmlFor="faq-search">
                {t.search}
              </label>
              <input
                ref={searchRef}
                id="faq-search"
                type="search"
                autoComplete="off"
                placeholder={t.search}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query ? (
                <button
                  type="button"
                  className="fq-clear"
                  aria-label={t.clear}
                  onClick={() => {
                    setQuery("");
                    searchRef.current.focus();
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              ) : null}
            </div>

            <div className="ofx-filters" role="group" aria-label={t.filters}>
              {[{ id: "all", label: { [locale]: t.all } }, ...FAQ_CATEGORIES].map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
                  {category === id ? (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  ) : null}
                  {label[locale]}
                </button>
              ))}
            </div>
          </div>

          <p className="fq-count" role="status" aria-live="polite">
            {t.count(shown.length)}
          </p>

          {shown.length ? (
            <FaqAccordion
              groups={groups}
              openKeys={openKeys}
              onToggle={toggle}
              locale={locale}
              t={t}
            />
          ) : (
            <div className="fq-none">
              <p>{t.none}</p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          )}

          <section className="fq-cta" aria-labelledby="faq-cta-title">
            <h2 id="faq-cta-title">{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
            <p className="fq-cta-email">{contact.email}</p>
            <div className="fq-cta-buttons">
              <a className="gx-story-btn" href={`mailto:${contact.email}`}>
                {t.ctaEmail}
              </a>
              <button type="button" className="fq-btn-line" onClick={(event) => openFrom(event.currentTarget)}>
                {updatesCopy(locale).button}
              </button>
            </div>
          </section>
        </div>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(locale)).replaceAll("<", "\\u003c") }}
      />
      <UpdatesDialog {...dialogProps} locale={locale} />
      <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark.png" />
    </div>
  );
}

/** The same header as the About, Blog and legal pages, with "FAQ" marked as the current page. */
function FaqHeader({ copy, locale, onSwitch, onGetUpdates }) {
  const { nav } = copy;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const links = (onClick) =>
    nav.items.map((item) => (
      <A
        key={item.href}
        to={item.href}
        locale={locale}
        aria-current={item.href === "faq" ? "page" : undefined}
        onClick={onClick}
      >
        {item.text}
      </A>
    ));

  return (
    <header className="ab-header">
      <div className="ab-bar">
        <Link className="ab-logo" to={locale === "en" ? "/en/glow" : "/glow"} aria-label={copy.logoLabel}>
          <img src="/assets/logo-wordmark-dark.png" alt="Outfox Energía" width="128" height="22" />
        </Link>

        <nav className="ab-nav" aria-label={nav.label}>
          {links()}
        </nav>

        <div className="ab-right">
          <div className="ab-lang" role="group" aria-label={nav.langLabel}>
            {["es", "en"].map((lang) => (
              <button
                key={lang}
                type="button"
                lang={lang}
                aria-pressed={lang === locale}
                onClick={() => (lang === locale ? undefined : onSwitch(lang))}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="ab-cta fq-header-cta" onClick={(event) => onGetUpdates(event.currentTarget)}>
            {nav.updates}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className="ab-menubtn"
            aria-expanded={menuOpen}
            aria-controls="faq-mnav"
            aria-label={nav.menuLabel}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <nav className="ab-mnav" id="faq-mnav" hidden={!menuOpen} aria-label={nav.menuLabel}>
        {links(() => setMenuOpen(false))}
        <A
          to="updates"
          locale={locale}
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            // This link disappears with the menu, so the focus goes back to the menu button.
            onGetUpdates(menuButtonRef.current);
          }}
        >
          {nav.updates}
        </A>
      </nav>
    </header>
  );
}
