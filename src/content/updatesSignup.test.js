import assert from "node:assert/strict";
import { test } from "node:test";
import { legal } from "../config/legal.js";
import { updatesCopy } from "../lib/i18n/updates.js";
import { isValidEmail, updatesSignupRecord } from "./updatesSignup.js";

const noticeText = (copy) => copy.noticeBefore + copy.noticeLink + copy.noticeAfter;

test("only a valid email can be sent", () => {
  assert.equal(isValidEmail(""), false);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail("ana@example"), false);
  assert.equal(isValidEmail(" ana@example.com "), true);
});

test("a sign-up carries the box as yes or no, the form, the language and the wording version", () => {
  const signup = { email: " ana@example.com ", formLocation: "popup", locale: "en" };
  assert.deepEqual(updatesSignupRecord({ ...signup, newsConsent: false }), {
    email: "ana@example.com",
    newsConsent: false,
    formLocation: "popup",
    language: "en",
    wordingVersion: "2026-12-OFXS-19",
  });
  assert.equal(updatesSignupRecord({ ...signup, newsConsent: true }).newsConsent, true);
  assert.equal(updatesSignupRecord(signup).newsConsent, false);
});

test("the Spanish form reads exactly as approved in OFXS-19", () => {
  const copy = updatesCopy("es");
  assert.equal(copy.newsConsent, "Quiero recibir también novedades y nuevas tarifas de Outfox Energía por email.");
  assert.equal(
    noticeText(copy),
    "EV-Parking S.L. usará tu email para avisarte cuando abramos y, si marcas la casilla, para enviarte novedades y nuevas tarifas. Puedes darte de baja cuando quieras y ejercer tus derechos como explica la Política de privacidad.",
  );
  assert.equal(copy.sent, "¡Gracias! Te hemos enviado un email. Confírmalo para recibir el aviso.");
  assert.equal(copy.invalidEmail, "Escribe un email válido.");
});

test("the English form reads exactly as approved in OFXS-19", () => {
  const copy = updatesCopy("en");
  assert.equal(copy.newsConsent, "I’d also like news and new tariffs from Outfox Energía by email.");
  assert.equal(
    noticeText(copy),
    "EV-Parking S.L. will use your email to tell you when we open and, if you tick the box, to send you news and new tariffs. You can unsubscribe at any time and exercise your rights as explained in the Privacy policy.",
  );
  assert.equal(copy.sent, "Thanks! We’ve sent you an email. Confirm it to get the notice.");
  assert.equal(copy.invalidEmail, "Enter a valid email address.");
});

test("the notice takes the company name from the legal details", () => {
  assert.equal(legal.companyName, "EV-Parking S.L.");
  for (const locale of ["es", "en"]) assert.ok(updatesCopy(locale).noticeBefore.startsWith(legal.companyName));
});

test("Spanish is the default wording", () => {
  assert.deepEqual(updatesCopy("fr"), updatesCopy("es"));
});
