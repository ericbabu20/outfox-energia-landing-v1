/**
 * Everything the FAQ page says (/preguntas-frecuentes and /en/faq), Spanish and English.
 * The page (src/features/brand/FaqPage.jsx) and the Google data (`faqJsonLd`) are both built from this file,
 * so a CMS can replace it later without touching the page.
 *
 * Items with `needsConfirmation: true` have a TODO(CONFIRM) comment saying what to check before launch.
 *
 * @typedef {"about" | "switching" | "basics" | "rights"} FaqCategory
 * @typedef {{ es: string, en: string }} Localized
 * @typedef {object} FaqItem
 * @property {string} key Shared by both languages; the language switch uses it to keep the same question open.
 * @property {FaqCategory} category
 * @property {Localized} slug The part after "#" in the address of the question.
 * @property {Localized} question
 * @property {Localized} answer
 * @property {{ label: Localized, url?: string | Localized }} [source]
 * @property {boolean} [needsConfirmation]
 */
import { aboutHref, faqHref, privacyHref } from "../lib/routes.js";
import { plain } from "../lib/text.js";

/** @type {{ id: FaqCategory, label: Localized }[]} */
export const FAQ_CATEGORIES = [
  { id: "about", label: { es: "Sobre Outfox", en: "About Outfox" } },
  { id: "switching", label: { es: "Cambiar de compañía", en: "Switching" } },
  { id: "basics", label: { es: "Entender la luz", en: "Energy basics" } },
  { id: "rights", label: { es: "Tus derechos", en: "Your rights" } },
];

const ROYAL_DECREE_ART_18 = {
  label: { es: "Real Decreto 88/2026, art. 18 (BOE)", en: "Royal Decree 88/2026, art. 18 (BOE, Spanish)" },
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-3212",
};
const CNMC = {
  label: { es: "CNMC", en: "CNMC (Spanish energy regulator)" },
  url: "https://www.cnmc.es/facil-para-ti/que-hace-la-cnmc-para-consumidores/comercializacion-y-suministro-electrico",
};

/** @type {FaqItem[]} */
export const FAQS = [
  {
    key: "when-open",
    category: "about",
    // TODO(CONFIRM): the launch date (February 2027).
    needsConfirmation: true,
    slug: { es: "cuando-abre-outfox", en: "when-does-outfox-open" },
    question: { es: "¿Cuándo abre Outfox Energía en España?", en: "When does Outfox Energía open in Spain?" },
    answer: {
      es: "Tenemos previsto abrir en febrero de 2027. Ahora mismo todavía no vendemos energía y no se puede contratar. Si nos dejas tu email, te avisaremos en cuanto abramos.",
      en: "We're planning to open in February 2027. Right now we're not selling energy yet, and sign-up isn't open. Leave us your email and we'll let you know as soon as we open.",
    },
  },
  {
    key: "how-to-know",
    category: "about",
    // TODO(CONFIRM): the button name (the site's Spanish button says «Avísame», not «Recibir novedades») and the privacy wording.
    needsConfirmation: true,
    slug: { es: "como-sabre-cuando-contratar", en: "how-will-i-know-when-i-can-sign-up" },
    question: { es: "¿Cómo sabré cuándo puedo contratar?", en: "How will I know when I can sign up?" },
    answer: {
      es: "Déjanos tu email con el botón «Recibir novedades» y te escribiremos cuando abramos las altas. Solo usaremos tu email para hablarte de Outfox Energía y puedes darte de baja cuando quieras. Mientras tanto no te pediremos ni tu CUPS ni tus datos bancarios.",
      en: 'Leave your email using the "Get updates" button and we\'ll write to you when sign-up opens. We\'ll only use your email to tell you about Outfox Energía, and you can unsubscribe at any time. Until then, we won\'t ask for your CUPS or bank details.',
    },
    source: {
      label: { es: "Política de privacidad", en: "Privacy policy" },
      url: { es: privacyHref("es"), en: privacyHref("en") },
    },
  },
  {
    key: "who-is-behind",
    category: "about",
    // TODO(CONFIRM): how Outfox Energy and EV-Parking S.L. are related, and the legal wording.
    needsConfirmation: true,
    slug: { es: "quien-esta-detras", en: "who-is-behind-outfox" },
    question: { es: "¿Quién está detrás de Outfox Energía?", en: "Who is behind Outfox Energía?" },
    answer: {
      es: "Outfox Energía es el lanzamiento en España de Outfox Energy, una comercializadora británica independiente fundada en 2017 en Leicester (Reino Unido) con el nombre de Outfox the Market. En España, la sociedad responsable es EV-Parking S.L.",
      en: "Outfox Energía is the Spanish launch of Outfox Energy, an independent British energy supplier founded in Leicester in 2017 as Outfox the Market. In Spain, the company responsible is EV-Parking S.L.",
    },
    source: {
      label: { es: "Sobre nosotros", en: "About us" },
      url: { es: aboutHref("es"), en: aboutHref("en") },
    },
  },
  {
    key: "is-switching-free",
    category: "switching",
    slug: { es: "cambiar-es-gratis-sin-cortes", en: "is-switching-free-will-power-be-cut" },
    question: {
      es: "¿Cambiar de compañía de luz es gratis? ¿Me quedaré sin luz?",
      en: "Is switching free? Will my power be cut off?",
    },
    answer: {
      es: "Sí, es gratis: la ley prohíbe cobrar una tasa por cambiar de comercializadora a los hogares con peaje 2.0TD. Y no te quedarás sin luz, porque es un trámite administrativo: los cables, el contador y la distribuidora siguen siendo los mismos. Solo podría haber un coste si tu contrato actual incluye una penalización por permanencia válida (mira la última pregunta).",
      en: "Yes, it's free: the law bans any switching fee for households on the 2.0TD access tariff. And your power won't be cut off, because switching is an administrative process: the cables, the meter and the distributor all stay the same. The only possible cost is a valid early-exit penalty in your current contract (see the last question).",
    },
    source: ROYAL_DECREE_ART_18,
  },
  {
    key: "how-long-switch",
    category: "switching",
    slug: { es: "cuanto-tarda-el-cambio", en: "how-long-does-switching-take" },
    question: {
      es: "¿Cuánto tarda el cambio? ¿Tengo que avisar a mi compañía actual?",
      en: "How long does switching take? Do I need to tell my current supplier?",
    },
    answer: {
      es: "El cambio debe completarse en un máximo de 10 días hábiles desde que firmas, ampliable excepcionalmente 5 días hábiles si hace falta una actuación técnica compleja. La nueva comercializadora lo tramita todo con la distribuidora, así que no tienes que llamar a tu compañía actual. Eso sí, no pidas la baja del suministro: podrías quedarte sin luz.",
      en: "The switch must be completed within 10 working days of signing, extendable by 5 working days in exceptional cases that need complex on-site work. Your new supplier handles everything with the distributor, so you don't need to call your current one. Just don't ask to cancel your supply, as that could leave you without power.",
    },
    source: ROYAL_DECREE_ART_18,
  },
  {
    key: "what-is-cups",
    category: "switching",
    slug: { es: "que-es-el-cups", en: "what-is-the-cups" },
    question: { es: "¿Qué es el CUPS y dónde lo encuentro?", en: "What is the CUPS and where do I find it?" },
    answer: {
      es: "El CUPS (Código Universal de Punto de Suministro) es como el DNI de tu punto de luz: lo identifica y no cambia aunque cambies de compañía. Aparece en cualquier factura de luz y empieza por «ES» seguido de 20 o 22 caracteres. Lo necesitarás para contratar con cualquier comercializadora.",
      en: 'The CUPS (Universal Supply Point Code) is like an ID number for your electricity supply point: it identifies it and stays the same even if you switch supplier. You\'ll find it on any electricity bill. It starts with "ES" followed by 20 or 22 characters. You\'ll need it to sign up with any supplier.',
    },
    source: CNMC,
  },
  {
    key: "distributor-vs-supplier",
    category: "basics",
    slug: { es: "distribuidora-o-comercializadora", en: "distributor-vs-supplier" },
    question: {
      es: "¿Qué diferencia hay entre la distribuidora y la comercializadora?",
      en: "What's the difference between the distributor and the supplier?",
    },
    answer: {
      es: "La distribuidora es la empresa dueña de la red de tu zona: lleva la electricidad hasta tu casa, lee el contador y resuelve averías. La comercializadora es la empresa con la que contratas la energía y que te factura. Tú eliges comercializadora, pero la distribuidora depende de dónde vives; si se va la luz, llama al teléfono de averías de tu distribuidora que aparece en tu factura.",
      en: "The distributor owns the network in your area: it brings electricity to your home, reads your meter and fixes faults. The supplier (retailer) is the company you buy energy from and that bills you. You choose your supplier, but your distributor depends on where you live. If the power goes off, call the distributor's fault line printed on your bill.",
    },
    source: CNMC,
  },
  {
    key: "pvpc-vs-free-market",
    category: "basics",
    // TODO(CONFIRM): that Outfox Energía will operate on the free market only.
    needsConfirmation: true,
    slug: { es: "pvpc-o-mercado-libre", en: "pvpc-vs-free-market" },
    question: {
      es: "¿Qué diferencia hay entre el PVPC y el mercado libre?",
      en: "What's the difference between PVPC and the free market?",
    },
    answer: {
      es: "El PVPC es la tarifa regulada: su precio cambia cada hora según una fórmula oficial y solo lo ofrecen las comercializadoras de referencia, para potencias de hasta 10 kW. En el mercado libre, cada comercializadora fija sus precios, que pueden ser fijos durante un periodo o indexados al mercado mayorista. El bono social solo se aplica con el PVPC de una comercializadora de referencia; Outfox Energía operará en el mercado libre, así que si tienes bono social te conviene mantenerlo.",
      en: "PVPC is the regulated tariff: its price changes every hour under an official formula, and only \"reference retailers\" can offer it, for supplies of up to 10 kW. On the free market, each supplier sets its own prices, either fixed for a period or indexed to the wholesale market. The bono social discount only applies on PVPC with a reference retailer. Outfox Energía will operate on the free market, so if you receive bono social, it's worth keeping it.",
    },
    source: {
      label: {
        es: "Bono social (Ministerio para la Transición Ecológica)",
        en: "Bono social (Spanish Ministry for the Ecological Transition)",
      },
      url: "https://www.bonosocial.gob.es",
    },
  },
  {
    key: "time-periods",
    category: "basics",
    slug: { es: "horas-punta-llano-valle", en: "peak-standard-off-peak-hours" },
    question: { es: "¿Qué son las horas punta, llano y valle?", en: "What are peak, standard and off-peak hours?" },
    answer: {
      es: "Con el peaje 2.0TD (suministros de hasta 15 kW, como la mayoría de hogares), los días laborables se dividen en punta (10–14 h y 18–22 h), llano (8–10 h, 14–18 h y 22–24 h) y valle (0–8 h). Los sábados, domingos y festivos nacionales son valle todo el día (en Ceuta y Melilla, los tramos empiezan una hora más tarde). Los peajes y cargos son más baratos en valle, aunque cuánto se nota en tu factura depende de los precios de tu contrato.",
      en: "On the 2.0TD access tariff (supplies up to 15 kW, which covers most homes), weekdays are split into peak (10:00–14:00 and 18:00–22:00), standard (08:00–10:00, 14:00–18:00 and 22:00–24:00) and off-peak (00:00–08:00). Saturdays, Sundays and national holidays are off-peak all day (in Ceuta and Melilla, the periods start an hour later). Network charges are lowest off-peak, but how much that shows on your bill depends on your contract's prices.",
    },
    source: {
      label: { es: "Circular 3/2020 de la CNMC (BOE)", en: "CNMC Circular 3/2020 (BOE, Spanish)" },
      url: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-1066",
    },
  },
  {
    key: "withdrawal-and-penalties",
    category: "rights",
    slug: { es: "desistimiento-y-penalizaciones", en: "change-my-mind-or-leave-without-penalty" },
    question: {
      es: "¿Puedo echarme atrás o cambiar de compañía sin penalización?",
      en: "Can I change my mind or leave without a penalty?",
    },
    answer: {
      es: "Si contratas a distancia (online o por teléfono), tienes 14 días naturales para desistir sin dar explicaciones ni pagar penalización. Además, desde el 12 de junio de 2026, si eres persona física con peaje 2.0TD puedes dejar tu contrato de luz cuando quieras sin penalización. La única excepción son los contratos a precio fijo antes de su primera prórroga anual, y aun así la penalización no puede superar el 5 % de la energía estimada pendiente.",
      en: "If you sign up remotely (online or by phone), you have 14 calendar days to withdraw, with no reason needed and no penalty. On top of that, since 12 June 2026, individuals on the 2.0TD tariff can leave their electricity contract at any time without a penalty. The only exception is a fixed-price contract before its first annual renewal, and even then the penalty can't exceed 5% of the estimated remaining energy.",
    },
    source: {
      label: {
        es: "Ley General para la Defensa de los Consumidores, art. 102, y Real Decreto 88/2026, art. 28 (BOE)",
        en: "Spanish Consumer Protection Act, art. 102, and Royal Decree 88/2026, art. 28 (BOE, Spanish)",
      },
      url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555",
    },
  },
];

/** The words around the questions. The "Get updates" button takes its label from src/lib/i18n/updates.js. */
export const faqText = {
  es: {
    title: "Preguntas frecuentes",
    intro:
      "Todavía no hemos abierto en España, pero ya podemos resolver tus dudas sobre Outfox Energía y sobre cómo funciona la luz en España.",
    search: "Buscar en las preguntas frecuentes",
    clear: "Borrar la búsqueda",
    filters: "Filtrar por tema",
    all: "Todas",
    count: (n) => (n === 1 ? "1 resultado" : `${n} resultados`),
    none: "No hemos encontrado nada. Escríbenos y te ayudamos.",
    source: "Fuente:",
    newTab: "(se abre en una pestaña nueva)",
    ctaTitle: "¿Te queda alguna duda?",
    ctaText: "Escríbenos y te responderemos lo antes posible.",
    ctaEmail: "Escríbenos",
  },
  en: {
    title: "Frequently asked questions",
    intro:
      "We haven't opened in Spain yet, but we can already answer your questions about Outfox Energía and how electricity works in Spain.",
    search: "Search the FAQs",
    clear: "Clear the search",
    filters: "Filter by topic",
    all: "All",
    count: (n) => (n === 1 ? "1 result" : `${n} results`),
    none: "We couldn't find anything. Email us and we'll help.",
    source: "Source:",
    newTab: "(opens in a new tab)",
    ctaTitle: "Still have questions?",
    ctaText: "Email us and we'll get back to you as soon as we can.",
    ctaEmail: "Email us",
  },
};

const paths = { es: faqHref("es"), en: faqHref("en") };
const hreflangs = { "es-ES": paths.es, en: paths.en, "x-default": paths.es };

/** Title, description and addresses of the page, for useBrandPage (src/features/brand/hooks.js). */
export const faqMeta = {
  es: {
    htmlLang: "es",
    metaTitle: "Preguntas frecuentes | Outfox Energía",
    metaDescription: "Respuestas claras sobre Outfox Energía y sobre cómo cambiar de compañía de luz en España.",
    paths,
    hreflangs,
  },
  en: {
    htmlLang: "en",
    metaTitle: "FAQ | Outfox Energía",
    metaDescription: "Clear answers about Outfox Energía and switching electricity supplier in Spain.",
    paths,
    hreflangs,
  },
};

/** The questions that match both the chosen topic ("all" for every topic) and every word of the search. */
export function filterFaqs({ query, category, locale }) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return FAQS.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    const text = plain(`${item.question[locale]} ${item.answer[locale]}`);
    return words.every((word) => text.includes(word));
  });
}

/** The question an address ending in "#..." points to, in either language. */
export function faqFromHash(hash) {
  const slug = hash.replace(/^#/, "");
  return FAQS.find((item) => item.slug.es === slug || item.slug.en === slug) ?? null;
}

/** The address of the FAQ page in `locale`, with the question of `hash` (if any) translated too. */
export function faqAddress(locale, hash = "") {
  const item = faqFromHash(hash);
  return `${faqHref(locale)}${item ? `#${item.slug[locale]}` : ""}`;
}

/** schema.org data for search engines: the same questions and answers as on the page, without the sources. */
export function faqJsonLd(locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale === "en" ? "en" : "es-ES",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question[locale],
      acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
    })),
  };
}
