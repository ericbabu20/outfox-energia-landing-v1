import { useCallback, useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import siteCss from "./site.css?inline";
import lightCss from "./light.css?inline";

/** True when the visitor asked their system for less motion. */
function reducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

/** True while the CSS media query matches; updates when the window or the system setting changes. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

/** Adds the <meta>/<link> tags of this page to <head> and returns a function that puts everything back. */
function addHeadTags(tags) {
  // A <meta> with the same name in index.html would be read before ours, so it is set aside while the page is open.
  const replaced = tags.flatMap(({ tag, attrs }) => {
    if (tag !== "meta") return [];
    const key = attrs.name ? `name="${attrs.name}"` : `property="${attrs.property}"`;
    return [...document.head.querySelectorAll(`meta[${key}]:not([data-brand-home])`)];
  });
  const placeholders = replaced.map((element) => {
    const marker = document.createComment("");
    element.replaceWith(marker);
    return marker;
  });
  const added = tags.map(({ tag, attrs }) => {
    const element = document.createElement(tag);
    Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
    element.dataset.brandHome = "";
    document.head.appendChild(element);
    return element;
  });
  return () => {
    added.forEach((element) => element.remove());
    placeholders.forEach((marker, index) => marker.replaceWith(replaced[index]));
  };
}

/**
 * Everything the brand home page needs from the document, and nothing more once it is closed:
 *  - the brand stylesheet (site.css). It is added while this page is open and removed when you leave,
 *    so it can never change the look of the sign-up or the legal pages;
 *  - the page language, the title, the description, "noindex" (pre-launch), theme colour and favicon.
 */
export function useBrandPage(copy, locale, extraCss = "", { light = true } = {}) {
  useLayoutEffect(() => {
    const style = document.createElement("style");
    style.dataset.brandHome = "";
    // `extraCss` lets another version of the home page add its own rules after the brand ones.
    // The white theme (light.css) comes last when `light` is true so it wins over the dark colours.
    style.textContent = siteCss + extraCss + (light ? lightCss : "");
    document.head.appendChild(style);

    // The older pages of this app style <body data-page="home"> and hide elements named .hero-fox / .rise / ...
    // until their entrance animation runs (html.motion). Switch both off while the brand page is open.
    const { body, documentElement } = document;
    const previousPage = body.dataset.page;
    const hadMotion = documentElement.classList.contains("motion");
    body.dataset.page = "brand";
    documentElement.classList.remove("motion");

    return () => {
      style.remove();
      if (previousPage === undefined) delete body.dataset.page;
      else body.dataset.page = previousPage;
      if (hadMotion) documentElement.classList.add("motion");
    };
  }, [extraCss, light]);

  useEffect(() => {
    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    document.title = copy.metaTitle;
    document.documentElement.lang = copy.htmlLang;
    const origin = "https://outfoxenergia.es";
    // `copy.paths` ({ es, en }) gives a page its own addresses; without it they are the home page's.
    const paths = copy.paths ?? { es: "/", en: "/en" };
    // `copy.hreflangs` ({ "es-ES": path, ... }) lists the language versions when a page needs other codes than es and en.
    const hreflangs = copy.hreflangs ?? { es: paths.es, en: paths.en };
    const removeTags = addHeadTags([
      { tag: "meta", attrs: { name: "description", content: copy.metaDescription } },
      // Pre-launch: keep the page out of search engines.
      { tag: "meta", attrs: { name: "robots", content: "noindex, nofollow" } },
      { tag: "meta", attrs: { name: "theme-color", content: "#120c1c" } },
      { tag: "link", attrs: { rel: "canonical", href: `${origin}${paths[locale === "en" ? "en" : "es"]}` } },
      ...Object.entries(hreflangs).map(([hreflang, path]) => ({
        tag: "link",
        attrs: { rel: "alternate", hreflang, href: `${origin}${path}` },
      })),
      { tag: "link", attrs: { rel: "icon", type: "image/png", href: "/assets/favicon.png" } },
      { tag: "link", attrs: { rel: "apple-touch-icon", href: "/assets/apple-touch-icon.png" } },
      { tag: "meta", attrs: { property: "og:title", content: copy.metaTitle } },
      { tag: "meta", attrs: { property: "og:description", content: copy.metaDescription } },
    ]);
    return () => {
      removeTags();
      document.title = previousTitle;
      document.documentElement.lang = previousLang;
    };
  }, [copy, locale]);
}

/** Cycles through `lines` every `interval` ms. Returns [current line, true while it is fading out]. */
export function useCycle(lines, interval) {
  const [index, setIndex] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    let swap = 0;
    const timer = window.setInterval(() => {
      setOut(true);
      swap = window.setTimeout(() => {
        setIndex((current) => (current + 1) % lines.length);
        setOut(false);
      }, 260);
    }, interval);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, [lines, interval]);

  return [lines[index] ?? lines[0], out];
}

/**
 * Sections fade up as they scroll into view (spec section 6.3). Whatever is already on screen is left alone.
 * Skipped completely when the visitor prefers reduced motion.
 */
export function useReveal(rootRef, locale) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window) || reducedMotion()) return undefined;

    const selector = ".sec .sec-head, .sec .grid2 > *, .sec .grid3 > *, .steps3 > li, .strip, .chartcard, .ctaband, .faq";
    const elements = [...root.querySelectorAll(selector)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const touched = [];
    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return; // already visible: leave alone
      element.classList.add("rv");
      element.style.transitionDelay = `${(index % 3) * 70}ms`;
      observer.observe(element);
      touched.push(element);
    });

    return () => {
      observer.disconnect();
      touched.forEach((element) => {
        element.classList.remove("rv", "in");
        element.style.transitionDelay = "";
      });
    };
  }, [rootRef, locale]);
}
