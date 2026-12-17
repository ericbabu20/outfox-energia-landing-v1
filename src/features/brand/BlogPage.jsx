import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ARTICLES,
  BODIES,
  CATEGORIES,
  articleHref,
  articleMeta,
  articleText,
  blogMeta,
  blogText,
  findArticle,
} from "../../lib/i18n/blog";
import { A, contact, SiteFooter } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import { useBrandPage } from "./hooks";
import aboutCss from "./about.css?inline";
import blogCss from "./blog.css?inline";

const combinedCss = `${aboutCss}\n${blogCss}`;

// Accent-insensitive normalisation so "energia" also finds "energía"
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function SvgIcon({ size, paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths.map((p) => (
        <path key={p} d={p} />
      ))}
    </svg>
  );
}

function PersonIcon({ size }) {
  return (
    <SvgIcon
      size={size}
      paths={["M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0", "M4 21c1-4 4-6 8-6s7 2 8 6"]}
    />
  );
}

function BlogListing({ locale }) {
  const t = blogText[locale];
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const label = (id) => CATEGORIES.find((c) => c.id === id)[locale];
  const words = plain(query).split(/\s+/).filter(Boolean);
  const shown = ARTICLES.filter((a) => {
    const text = plain(`${a[locale].title} ${a[locale].text} ${label(a.category)}`);
    return (topic === "all" || a.category === topic) && words.every((w) => text.includes(w));
  });

  return (
    <main id="main" className="ofx-page">
      <section className="ofx-sec" aria-labelledby="blog-title">
        <div className="wrap">
          <div className="ofx-copy ofx-blog-head">
            <h1 id="blog-title">{t.title}</h1>
            <p>{t.caption}</p>
          </div>

          <div className="ofx-blog-tools">
            <div className="ofx-filters" role="group" aria-label={t.filters}>
              {[{ id: "all", [locale]: t.all }, ...CATEGORIES].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={topic === c.id}
                  onClick={() => setTopic(c.id)}
                >
                  {c[locale]}
                </button>
              ))}
            </div>

            <label className="ofx-search">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                type="search"
                aria-label={t.search}
                placeholder={t.hint}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <p className="ofx-sr" role="status">
            {t.count(shown.length)}
          </p>

          {shown.length ? (
            <div className="ofx-posts">
              {shown.map((a) => (
                <article key={a.id} className="ofx-post">
                  <div className="ofx-post-img">
                    {a.image ? (
                      <img src={a.image} alt={a[locale].title} loading="lazy" decoding="async" />
                    ) : (
                      <>
                        <b>{t.sample}</b>
                        <span>{t.slot}</span>
                      </>
                    )}
                  </div>
                  <p className="ofx-post-topic">{label(a.category)}</p>
                  <h2>
                    <Link to={articleHref(a, locale)}>{a[locale].title}</Link>
                  </h2>
                  <p>{a[locale].text}</p>
                  <div className="ofx-post-by">
                    <span className="ofx-avatar">
                      <PersonIcon size={16} />
                    </span>
                    <span>{a.author || t.author}</span>
                    <span className="ofx-post-date">{a.date?.[locale] || t.date}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ofx-posts-none">
              <p>{t.none}</p>
              <button
                type="button"
                onClick={() => {
                  setTopic("all");
                  setQuery("");
                }}
              >
                {t.reset}
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function ArticleReading({ article, locale }) {
  const t = articleText[locale];
  const body = BODIES[article.id][locale];
  const { title } = article[locale];
  const [copyState, setCopyState] = useState("copy");

  useEffect(() => {
    setCopyState("copy");
  }, [article.id, locale]);

  const label = (id) => CATEGORIES.find((c) => c.id === id)[locale];
  const related = ARTICLES.filter((a) => a.id !== article.id)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  const copyLink = () => {
    if (!navigator.clipboard) {
      setCopyState("failed");
      return;
    }
    navigator.clipboard.writeText(window.location.href).then(
      () => setCopyState("copied"),
      () => setCopyState("failed"),
    );
  };

  const renderSlot = (className, src) => (
    <div className={className}>
      {src ? (
        <img src={src} alt={title} loading="lazy" decoding="async" />
      ) : (
        <>
          <b>{t.sample}</b>
          <span>{t.slot}</span>
        </>
      )}
    </div>
  );

  return (
    <main id="main" className="ofx-page">
      <div className="wrap ofx-article">
        <Link className="ofx-back" to={locale === "en" ? "/blog?lang=en" : "/blog"}>
          <SvgIcon size={18} paths={["m15 18-6-6 6-6"]} />
          {t.back}
        </Link>

        {renderSlot("ofx-article-img ofx-article-cover", article.image)}

        <header className="ofx-article-head">
          <h1>{title}</h1>
          <div className="ofx-article-meta">
            <span className="ofx-avatar">
              <PersonIcon size={18} />
            </span>
            <b>{article.author || t.author}</b>
            <span>{article.date?.[locale] || t.date}</span>
            <span>{label(article.category)}</span>
          </div>
        </header>

        <div className="ofx-article-cols">
          <article className="ofx-prose" aria-label={title}>
            {body.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}

            {body.sections.map(([heading, text, list], idx) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
                {list ? (
                  <ul>
                    {list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : null}
                {idx === BODIES[article.id].slot ? renderSlot("ofx-article-img", article.inlineImage) : null}
              </section>
            ))}

            <div className="ofx-author">
              <span className="ofx-avatar">
                <PersonIcon size={24} />
              </span>
              <div>
                <b>{article.author || t.author}</b>
                <span>{article.role?.[locale] || t.role}</span>
                <p>{article.bio?.[locale] || t.bio}</p>
              </div>
            </div>
          </article>

          <aside className="ofx-side">
            <section aria-labelledby="related-title">
              <h2 id="related-title">{t.related}</h2>
              <ul className="ofx-related">
                {related.map((a) => (
                  <li key={a.id}>
                    <Link to={articleHref(a, locale)}>
                      <span className="ofx-related-img">
                        {a.image ? (
                          <img src={a.image} alt="" loading="lazy" decoding="async" />
                        ) : (
                          <SvgIcon size={20} paths={["M4 5h16v14H4z", "m4 16 5-5 4 4 3-3 4 4"]} />
                        )}
                      </span>
                      <span>
                        <b>{a[locale].title}</b>
                        <small>{`${label(a.category)} · ${a.date?.[locale] || t.date}`}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ofx-help">
              <h2>{t.helpTitle}</h2>
              <p>{t.helpText}</p>
              <a href="#contacto" className="ofx-help-btn">
                {t.helpButton}
              </a>
            </section>

            <section aria-labelledby="share-title">
              <h2 id="share-title">{t.share}</h2>
              <div className="ofx-share">
                <button type="button" onClick={copyLink}>
                  <SvgIcon
                    size={18}
                    paths={[
                      "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1",
                      "M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
                    ]}
                  />
                  <span role="status">{t[copyState]}</span>
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
                    typeof window !== "undefined" ? window.location.href : "",
                  )}`}
                >
                  <SvgIcon size={18} paths={["M3 6h18v12H3z", "m3 7 9 7 9-7"]} />
                  {t.email}
                </a>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

/**
 * Blog listing & reading page at /blog (and /blog?lang=en, /blog?article=<slug>).
 */
export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locale = searchParams.get("lang") === "en" ? "en" : "es";
  const en = locale === "en";
  const slug = searchParams.get("article");
  const article = slug ? findArticle(slug) : null;
  const copy = brandCopy[locale];
  const [menuOpen, setMenuOpen] = useState(false);

  const pageMeta = article ? articleMeta(article, locale) : blogMeta[locale];
  useBrandPage(pageMeta, locale, combinedCss);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, locale]);

  const setLang = (next) => {
    const nextParams = new URLSearchParams(searchParams);
    if (next === "en") nextParams.set("lang", "en");
    else nextParams.delete("lang");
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
              aria-controls="blog-mnav"
              aria-label={copy.nav.menuLabel}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="ab-mnav" id="blog-mnav" hidden={!menuOpen} aria-label={copy.nav.menuLabel}>
          {copy.nav.items.map((item) => renderNavItem(item, () => setMenuOpen(false)))}
          <A to="signup" locale={locale} onClick={() => setMenuOpen(false)}>
            {copy.nav.cta}
          </A>
        </nav>
      </header>

      {article ? <ArticleReading article={article} locale={locale} /> : <BlogListing locale={locale} />}

      <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark.png" />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
