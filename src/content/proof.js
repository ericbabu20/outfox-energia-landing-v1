/**
 * Proof points for the "Our story" section on the home page (src/features/brand/StoryProof.jsx):
 * the three proof cards under the slideshow and the scrolling strip of badges at the bottom.
 * Every number, award name and date the section shows comes from this file; update them here and nowhere else.
 * The sentences around them live in src/features/brand/copy.js (`story`).
 *
 * Logos: official artwork only (supplied by Marketing), never recoloured or redrawn. Save the files in
 * public/assets/proof/ and point `logo` / `stars` below at them.
 * The current files are stand-ins from the internet: the public Trustpilot brand assets (cdn.trustpilot.net) and the
 * plain Uswitch wordmark from uswitch.com, not the Uswitch Energy Awards 2026 badge. Replace them before launch.
 * If a file is missing the section shows the brand name as text instead.
 */

/** Check the rating on https://uk.trustpilot.com/review/outfoxthemarket.co.uk and update lastChecked (YYYY-MM-DD) at the same time. */
export const trustpilot = {
  rating: 4.8,
  reviewCount: 58000,
  lastChecked: "2026-12-22",
  logo: "/assets/proof/trustpilot-logo-placeholder.svg",
  stars: "/assets/proof/trustpilot-stars-5-placeholder.svg",
};

export const uswitch = {
  year: 2026,
  /** Award names as they read inside a sentence in each language. */
  awards: {
    valueForMoney: { es: "mejor relación calidad-precio", en: "Best Value for Money" },
    customerSatisfaction: { es: "Satisfacción general del cliente", en: "Overall Customer Satisfaction" },
  },
  logo: "/assets/proof/uswitch-logo-placeholder.svg",
};

/**
 * BSI certification marks, as supplied: the BSI mark with UKAS accreditation, and the ISO/IEC 27001 mark.
 * Before launch, Compliance must confirm the certificates belong to the company named on this site and that the
 * marks may be used this way; BSI's rules usually want the certificate number shown with the mark.
 */
export const bsi = {
  logo: "/assets/proof/bsi-ukas-mark.png",
  iso27001Logo: "/assets/proof/bsi-iso-27001-mark.png",
};

export const proofPoints = {
  priceCard: {
    // Copy pending Compliance sign-off before launch.
    // false hides the price card; the other two cards then share the row.
    enabled: true,
  },
};

const intlLocale = (locale) => (locale === "en" ? "en-GB" : "es-ES");

/** 4.8 -> "4,8" (es) / "4.8" (en). */
export function formatRating(rating, locale) {
  return new Intl.NumberFormat(intlLocale(locale), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating);
}

/** 58000 -> "58.000" (es) / "58,000" (en). */
export function formatCount(count, locale) {
  return new Intl.NumberFormat(intlLocale(locale), { useGrouping: true }).format(count);
}

/** "2026-12-22" -> "22 de diciembre de 2026" (es) / "22 December 2026" (en). */
export function formatDate(isoDate, locale) {
  return new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

/** "{rating} de 5" + { rating: "4,8" } -> "4,8 de 5". */
export function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}

/**
 * The proof cards for one language, in order: price (only if enabled), Trustpilot, Uswitch.
 * `cardCopy` is `brandCopy[locale].story.cards` from copy.js; `options` lets tests switch the price card off.
 */
export function proofCards(locale, cardCopy, { priceCardEnabled = proofPoints.priceCard.enabled } = {}) {
  const lang = locale === "en" ? "en" : "es";
  const rating = formatRating(trustpilot.rating, locale);
  const count = formatCount(trustpilot.reviewCount, locale);
  const year = uswitch.year;

  const cards = [
    {
      id: "price",
      icon: "euro",
      title: cardCopy.price.title,
      text: fillTemplate(cardCopy.price.text, { award: uswitch.awards.valueForMoney[lang], year }),
    },
    {
      id: "trustpilot",
      logo: trustpilot.logo,
      logoAlt: "Trustpilot",
      title: cardCopy.trustpilot.title,
      text: fillTemplate(cardCopy.trustpilot.text, { rating, count }),
    },
    {
      id: "uswitch",
      logo: uswitch.logo,
      logoAlt: "Uswitch",
      title: cardCopy.uswitch.title,
      text: fillTemplate(cardCopy.uswitch.text, { award: uswitch.awards.customerSatisfaction[lang], year }),
    },
  ];
  return priceCardEnabled ? cards : cards.filter((card) => card.id !== "price");
}

/** The badges strip and its footnote, already worded and formatted for one language. */
export function proofCopy(locale) {
  const en = locale === "en";
  const rating = formatRating(trustpilot.rating, locale);
  const count = formatCount(trustpilot.reviewCount, locale);
  const checked = formatDate(trustpilot.lastChecked, locale);

  return {
    badges: {
      trustpilot: {
        logo: trustpilot.logo,
        logoAlt: "Trustpilot",
        stars: trustpilot.stars,
        starsAlt: en ? `${rating} out of 5 stars` : `${rating} de 5 estrellas`,
        headline: en ? `Excellent · ${rating} out of 5` : `Excelente · ${rating} de 5`,
        reviews: en ? `${count}+ reviews` : `+${count} opiniones`,
      },
      uswitch: {
        logo: uswitch.logo,
        logoAlt: `Uswitch Energy Awards ${uswitch.year}`,
        brand: "Uswitch",
        headline: en ? `Winner · Energy Awards ${uswitch.year}` : `Ganadores · Energy Awards ${uswitch.year}`,
        sub: en ? "Small supplier, UK" : "Pequeño proveedor, Reino Unido",
      },
      bsi: {
        logo: bsi.logo,
        logoAlt: en ? "BSI certification mark with UKAS accreditation" : "Marca de certificación BSI con acreditación UKAS",
        brand: "BSI",
        headline: en ? "BSI certified" : "Certificados por BSI",
        sub: en ? "UKAS-accredited management system" : "Sistema de gestión acreditado por UKAS",
      },
      iso27001: {
        logo: bsi.iso27001Logo,
        logoAlt: en
          ? "BSI ISO/IEC 27001 Information Security Management certified"
          : "Certificado BSI ISO/IEC 27001 de gestión de la seguridad de la información",
        brand: "ISO/IEC 27001",
        headline: en ? "ISO/IEC 27001 certified" : "Certificados ISO/IEC 27001",
        sub: en ? "Information security management" : "Gestión de la seguridad de la información",
      },
    },
    source: en
      ? `Outfox Energy UK data. Trustpilot rating checked on ${checked}.`
      : `Datos de Outfox Energy en Reino Unido. Valoración de Trustpilot consultada el ${checked}.`,
  };
}
