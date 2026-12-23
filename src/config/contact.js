import { CONTACT_EMAIL } from "../content/contact.js";

/**
 * Contact details for the earlier landing page (src/pages/HomePage.jsx, not routed).
 * The e-mail comes from src/content/contact.js. There is no phone number; while `phone` is empty, that page
 * shows "[POR CONFIRMAR]" / "[TO BE CONFIRMED]".
 */
export const contact = {
  email: CONTACT_EMAIL,
  /** Written as people say it, e.g. "900 000 000". */
  phone: "",
};
