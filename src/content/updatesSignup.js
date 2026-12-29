import { UPDATES_WORDING_VERSION } from "../lib/i18n/updates.js";

/**
 * What the email sign-up form (UpdatesForm.jsx) checks and sends. The words are in src/lib/i18n/updates.js.
 * Sending the form is enough for the opening notice; `newsConsent` is the optional box, saved as its own yes or no.
 */

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** `formLocation` is "popup", "header", "closing" or "blog". */
export function updatesSignupRecord({ email, newsConsent, formLocation, locale }) {
  return {
    email: email.trim(),
    newsConsent: newsConsent === true,
    formLocation,
    language: locale === "en" ? "en" : "es",
    wordingVersion: UPDATES_WORDING_VERSION,
  };
}

/**
 * NOT CONNECTED YET: nothing is stored and no confirmation email is sent, although the form says one was.
 * TODO OFXS-19: send `record` to the backend. It has to accept newsConsent, formLocation, language and
 * wordingVersion, add the date and time, and send the confirmation email. Do this before the form goes live.
 */
export function saveUpdatesSignup(record) {
  return record;
}
