/**
 * Consent for the "Get updates" / "Avísame" email forms (home page hero and the email band).
 * The box starts unticked and the form will not submit until it is ticked.
 *
 * Wording needs Legal sign-off. If you change any words, bump CONSENT_VERSION so each
 * saved sign-up shows exactly which wording the person agreed to.
 */
export const CONSENT_VERSION = "updates-2026-12-23";

const wording = {
  es: {
    before: "Quiero recibir emails de Outfox Energía con novedades sobre nuestra llegada a España. He leído la ",
    link: "política de privacidad",
    after: ". Puedes darte de baja cuando quieras.",
    required: "Marca la casilla para que podamos enviarte novedades.",
    invalidEmail: "Por favor, introduce un email válido.",
  },
  en: {
    before: "I want to receive emails from Outfox Energía with updates about our launch in Spain. I have read the ",
    link: "privacy policy",
    after: ". You can unsubscribe at any time.",
    required: "Please tick the box so we can send you updates.",
    invalidEmail: "Please enter a valid email address.",
  },
};

export function consentCopy(locale) {
  return wording[locale === "en" ? "en" : "es"];
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Checks a sign-up. Returns "email", "consent" or null when it is fine to send. */
export function updatesSignupError(email, consent) {
  if (!isValidEmail(email)) return "email";
  if (!consent) return "consent";
  return null;
}

/** What gets saved with each sign-up: the email plus proof of consent (wording, version, time, where). */
export function updatesSignupRecord({ email, locale, source, now = new Date() }) {
  const copy = consentCopy(locale);
  return {
    email: email.trim(),
    locale: locale === "en" ? "en" : "es",
    source,
    consent: {
      given: true,
      version: CONSENT_VERSION,
      text: copy.before + copy.link + copy.after,
      at: now.toISOString(),
    },
  };
}

/**
 * Not connected yet: nothing is stored or sent. Before launch, Engineering must send `record`
 * to the mailing-list service, which has to keep the consent fields alongside the email.
 */
export function saveUpdatesSignup(record) {
  return record;
}
