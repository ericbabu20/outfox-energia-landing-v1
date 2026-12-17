/**
 * Configuration for the "Sobre nosotros / About us" page (/sobre-nosotros).
 */

/**
 * Page-level version switch:
 * - "v1" (launch default): no launch video section.
 * - "v2": includes the launch video section directly after the hero.
 * Can be overridden in the URL with ?version=v1 or ?version=v2.
 */
export const ABOUT_PAGE_VERSION = "v1";

/**
 * Controls the closing CTA block on /sobre-nosotros:
 * - false (default): shows a single primary CTA button linking to "Get your price".
 * - true: shows an email capture field + "Avísame / Notify me" button + privacy consent checkbox.
 */
export const ABOUT_EMAIL_CAPTURE = false;

/**
 * Whether non-production review helpers (like the floating V1 | V2 toggle and unapproved stat placeholders)
 * are allowed to appear. Never true in a standard production build.
 */
export const isAboutPreviewEnv = import.meta.env.DEV || import.meta.env.MODE === "staging";
