import { legal } from "../../config/legal.js";
import { fmt } from "../format.js";

/**
 * All the words of the email sign-up form (UpdatesForm.jsx), Spanish and English, plus the pop-up around it.
 * Approved copy (Jira OFXS-19, pop-up heading and text from OFXS-15): change it only through the PO.
 * If any words of the form change, also change UPDATES_WORDING_VERSION, so each sign-up
 * shows exactly which wording the person saw.
 */
export const UPDATES_WORDING_VERSION = "2026-12-OFXS-19";

const wording = {
  es: {
    popupTitle: "Luz y gas a precio justo. En España desde febrero.",
    popupText: "Déjanos tu email y te avisaremos en cuanto abramos en España. Sin compromiso.",
    // The closing band. Its heading is `cta.title` in src/features/brand/copy.js.
    closingText: "Déjanos tu email y te avisaremos en cuanto abramos en España.",
    emailLabel: "Correo electrónico",
    placeholder: "nombre@email.com",
    button: "Avísame",
    newsConsent: "Quiero recibir también novedades y nuevas tarifas de Outfox Energía por email.",
    // {company} is the company name in src/config/legal.js.
    noticeBefore:
      "{company} usará tu email para avisarte cuando abramos y, si marcas la casilla, para enviarte novedades y nuevas tarifas. Puedes darte de baja cuando quieras y ejercer tus derechos como explica la ",
    noticeLink: "Política de privacidad",
    noticeAfter: ".",
    sent: "¡Gracias! Te hemos enviado un email. Confírmalo para recibir el aviso.",
    invalidEmail: "Escribe un email válido.",
  },
  en: {
    popupTitle: "Fairly priced electricity and gas. In Spain from February.",
    popupText: "Leave your email and we’ll tell you as soon as we open in Spain. No commitment.",
    closingText: "Leave your email and we’ll tell you as soon as we open in Spain.",
    emailLabel: "Email address",
    placeholder: "name@email.com",
    button: "Get updates",
    newsConsent: "I’d also like news and new tariffs from Outfox Energía by email.",
    noticeBefore:
      "{company} will use your email to tell you when we open and, if you tick the box, to send you news and new tariffs. You can unsubscribe at any time and exercise your rights as explained in the ",
    noticeLink: "Privacy policy",
    noticeAfter: ".",
    sent: "Thanks! We’ve sent you an email. Confirm it to get the notice.",
    invalidEmail: "Enter a valid email address.",
  },
};

export function updatesCopy(locale) {
  const copy = wording[locale === "en" ? "en" : "es"];
  return { ...copy, noticeBefore: fmt(copy.noticeBefore, { company: legal.companyName }) };
}
