import assert from "node:assert/strict";
import { test } from "node:test";
import { CONSENT_VERSION, consentCopy, updatesSignupError, updatesSignupRecord } from "./updatesConsent.js";

test("a sign-up needs a valid email first, then ticked consent", () => {
  assert.equal(updatesSignupError("not-an-email", true), "email");
  assert.equal(updatesSignupError("ana@example.com", false), "consent");
  assert.equal(updatesSignupError(" ana@example.com ", true), null);
});

test("each sign-up keeps the exact wording, version and time of consent", () => {
  const record = updatesSignupRecord({
    email: " ana@example.com ",
    locale: "en",
    source: "home-hero",
    now: new Date("2026-12-23T10:00:00Z"),
  });
  const copy = consentCopy("en");
  assert.equal(record.email, "ana@example.com");
  assert.equal(record.source, "home-hero");
  assert.deepEqual(record.consent, {
    given: true,
    version: CONSENT_VERSION,
    text: copy.before + copy.link + copy.after,
    at: "2026-12-23T10:00:00.000Z",
  });
});

test("Spanish is the default wording", () => {
  assert.equal(consentCopy("fr"), consentCopy("es"));
  assert.match(consentCopy("es").before, /^Quiero recibir emails/);
});
