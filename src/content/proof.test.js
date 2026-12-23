import assert from "node:assert/strict";
import { test } from "node:test";
import { brandCopy } from "../features/brand/copy.js";
import { fillTemplate, formatCount, formatDate, formatRating, proofCards, proofCopy } from "./proof.js";

const cardsFor = (locale, options) => proofCards(locale, brandCopy[locale].story.cards, options);

test("numbers and dates are formatted per language", () => {
  assert.equal(formatRating(4.8, "es"), "4,8");
  assert.equal(formatRating(4.8, "en"), "4.8");
  assert.equal(formatCount(58000, "es"), "58.000");
  assert.equal(formatCount(58000, "en"), "58,000");
  assert.equal(formatDate("2026-12-22", "es"), "22 de diciembre de 2026");
  assert.equal(formatDate("2026-12-22", "en"), "22 December 2026");
});

test("templates fill known keys and leave unknown ones alone", () => {
  assert.equal(fillTemplate("Ir a la foto {n} de {total}", { n: 2, total: 4 }), "Ir a la foto 2 de 4");
  assert.equal(fillTemplate("{missing}", {}), "{missing}");
});

test("the Spanish proof cards read exactly as approved", () => {
  assert.deepEqual(
    cardsFor("es").map(({ id, title, text }) => ({ id, title, text })),
    [
      {
        id: "price",
        title: "Precios justos y claros",
        text: "Premio a la mejor relación calidad-precio en los Uswitch Energy Awards 2026 (pequeña comercializadora, Reino Unido).",
      },
      {
        id: "trustpilot",
        title: "Atención al cliente excelente",
        text: "Excelente: 4,8 de 5 en Trustpilot, con más de 58.000 opiniones de clientes en Reino Unido.",
      },
      {
        id: "uswitch",
        title: "Premiados en Reino Unido",
        text: "Ganadores de Satisfacción general del cliente en los Uswitch Energy Awards 2026 (pequeña comercializadora).",
      },
    ],
  );
});

test("the English proof cards read exactly as approved", () => {
  assert.deepEqual(
    cardsFor("en").map(({ id, title, text }) => ({ id, title, text })),
    [
      { id: "price", title: "Fair, clear prices", text: "Best Value for Money at the Uswitch Energy Awards 2026 (small supplier, UK)." },
      {
        id: "trustpilot",
        title: "Customer service people rate",
        text: "Excellent: 4.8 out of 5 on Trustpilot from more than 58,000 UK customer reviews.",
      },
      {
        id: "uswitch",
        title: "Award-winning in the UK",
        text: "Winner, Overall Customer Satisfaction at the Uswitch Energy Awards 2026 (small supplier).",
      },
    ],
  );
});

test("logo chips name the brand; the price card uses an icon, not a logo", () => {
  const [price, trustpilotCard, uswitchCard] = cardsFor("es");
  assert.equal(price.icon, "euro");
  assert.equal(price.logo, undefined);
  assert.equal(trustpilotCard.logoAlt, "Trustpilot");
  assert.equal(uswitchCard.logoAlt, "Uswitch");
});

test("switching the price card off leaves the other two cards", () => {
  for (const locale of ["es", "en"]) {
    assert.deepEqual(
      cardsFor(locale, { priceCardEnabled: false }).map((card) => card.id),
      ["trustpilot", "uswitch"],
    );
  }
});

test("the badges strip and its footnote are unchanged", () => {
  const es = proofCopy("es");
  const en = proofCopy("en");
  assert.equal(es.badges.trustpilot.headline, "Excelente · 4,8 de 5");
  assert.equal(es.badges.trustpilot.starsAlt, "4,8 de 5 estrellas");
  assert.equal(es.badges.trustpilot.reviews, "+58.000 opiniones");
  assert.equal(en.badges.trustpilot.reviews, "58,000+ reviews");
  assert.equal(en.badges.uswitch.headline, "Winner · Energy Awards 2026");
  assert.equal(es.badges.uswitch.sub, "Pequeño proveedor, Reino Unido");
  assert.equal(es.source, "Datos de Outfox Energy en Reino Unido. Valoración de Trustpilot consultada el 22 de diciembre de 2026.");
  assert.equal(en.source, "Outfox Energy UK data. Trustpilot rating checked on 22 December 2026.");
});

test("no placeholder text reaches the page", () => {
  for (const locale of ["es", "en"]) {
    const story = brandCopy[locale].story;
    const words = [
      story.heading,
      story.intro,
      story.cta,
      proofCopy(locale).source,
      ...cardsFor(locale).flatMap((card) => [card.title, card.text]),
    ].join(" ");
    assert.doesNotMatch(words, /\[|\{|APPROVED CLAIM|PLACEHOLDER/i);
  }
});
