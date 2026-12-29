import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { FAQS, FAQ_CATEGORIES, faqAddress, faqFromHash, faqJsonLd, faqMeta, faqText, filterFaqs } from "./faq.js";

const source = readFileSync(new URL("./faq.js", import.meta.url), "utf8");
const keys = (filters) => filterFaqs({ query: "", category: "all", locale: "es", ...filters }).map((item) => item.key);

test("there are 10 questions, each complete in both languages and with its own address", () => {
  assert.equal(FAQS.length, 10);
  const categories = FAQ_CATEGORIES.map((category) => category.id);
  for (const item of FAQS) {
    assert.ok(categories.includes(item.category), item.key);
    for (const locale of ["es", "en"]) {
      assert.ok(item.question[locale] && item.answer[locale], `${item.key} ${locale}`);
      assert.match(item.slug[locale], /^[a-z0-9-]+$/);
    }
  }
  const slugs = FAQS.flatMap((item) => [item.slug.es, item.slug.en]);
  assert.equal(new Set(slugs).size, 20);
  assert.equal(new Set(FAQS.map((item) => item.key)).size, 10);
});

test("every item to confirm has a TODO comment, and the marker is never part of the text", () => {
  const toConfirm = FAQS.filter((item) => item.needsConfirmation).map((item) => item.key);
  assert.deepEqual(toConfirm, ["when-open", "how-to-know", "who-is-behind", "pvpc-vs-free-market"]);
  assert.equal(source.match(/\/\/ TODO\(CONFIRM\): /g).length, toConfirm.length);
  assert.doesNotMatch(JSON.stringify([FAQS, faqText, faqMeta]), /\[CONFIRM\]/);
});

test("no phone number anywhere", () => {
  assert.doesNotMatch(JSON.stringify([FAQS, faqText]), /tel:|\+34|\b[689]\d{2}[ .]?\d{3}[ .]?\d{3}\b/);
});

test("search ignores case and accents, and combines with the topic", () => {
  assert.deepEqual(keys({ query: "ELECTRICA", locale: "es" }), keys({ query: "eléctrica", locale: "es" }));
  assert.ok(keys({ query: "cámbio" }).includes("how-long-switch"));
  assert.deepEqual(keys({ query: "energia espana" }), ["when-open", "who-is-behind"]);
  assert.deepEqual(keys({ query: "cups" }), ["how-to-know", "what-is-cups"]);
  assert.deepEqual(keys({ query: "cups", category: "switching" }), ["what-is-cups"]);
  assert.deepEqual(keys({ query: "zzz" }), []);
  assert.equal(keys({}).length, 10);
});

test("an address keeps the same question in the other language", () => {
  assert.equal(faqFromHash("#cuanto-tarda-el-cambio").key, "how-long-switch");
  assert.equal(faqAddress("en", "#cuanto-tarda-el-cambio"), "/en/faq#how-long-does-switching-take");
  assert.equal(faqAddress("es", "#how-long-does-switching-take"), "/preguntas-frecuentes#cuanto-tarda-el-cambio");
  assert.equal(faqAddress("en", ""), "/en/faq");
  assert.equal(faqAddress("en", "#contacto"), "/en/faq");
});

test("the search engine data holds exactly the visible questions and answers", () => {
  for (const locale of ["es", "en"]) {
    const data = JSON.parse(JSON.stringify(faqJsonLd(locale)));
    assert.equal(data["@type"], "FAQPage");
    assert.equal(data.inLanguage, locale === "en" ? "en" : "es-ES");
    assert.deepEqual(
      data.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
      FAQS.map((item) => [item.question[locale], item.answer[locale]]),
    );
  }
});
