/**
 * The "Our story" roadmap on the About page (/sobre-nosotros), Spanish and English.
 * Change the words here; add or remove an item and the timeline adjusts automatically.
 *
 * - `icon`: lightbulb, users, star, thumbs-up or globe (drawn in src/features/brand/about/storyIcons.js).
 * - `current: true`: the milestone with the "Coming soon" label.
 * - TODO(MARKETING): replace every text marked [PLACEHOLDER], and the marker itself, before launch.
 */
export const ourStoryMilestones = [
  {
    id: "idea",
    icon: "lightbulb",
    year: { es: "2017", en: "2017" },
    title: { es: "La idea", en: "The idea" },
    text: {
      es: "[PLACEHOLDER] Outfox nació en Reino Unido en 2017 con una idea sencilla: la energía debería ser justa, clara y fácil de gestionar.",
      en: "[PLACEHOLDER] Outfox started in the UK in 2017 with a simple idea: energy should be fair, clear and easy to manage.",
    },
  },
  {
    id: "growth",
    icon: "users",
    year: { es: "[PLACEHOLDER] Año", en: "[PLACEHOLDER] Year" },
    title: { es: "Creciendo en Reino Unido", en: "Growing in the UK" },
    text: {
      es: "[PLACEHOLDER] Miles de hogares británicos se pasaron a Outfox. Crecimos escuchando a nuestros clientes y mejorando cada día.",
      en: "[PLACEHOLDER] Thousands of UK homes switched to Outfox. We grew by listening to our customers and improving every day.",
    },
  },
  {
    id: "recognition",
    icon: "star",
    year: { es: "[PLACEHOLDER] Año", en: "[PLACEHOLDER] Year" },
    title: { es: "Reconocidos por nuestros clientes", en: "Recognised by customers" },
    text: {
      es: "[PLACEHOLDER] Nuestros clientes nos valoran con un Excelente en Trustpilot y ganamos premios en los Uswitch Energy Awards.",
      en: "[PLACEHOLDER] Customers rate us Excellent on Trustpilot, and we've won at the Uswitch Energy Awards.",
    },
  },
  {
    id: "communities",
    icon: "thumbs-up",
    year: { es: "2026/27", en: "2026/27" },
    title: { es: "Con nuestras comunidades", en: "Backing our communities" },
    text: {
      es: "[PLACEHOLDER] Nos unimos a Exeter Chiefs y Derby County, clubes que comparten nuestra forma de trabajar.",
      en: "[PLACEHOLDER] We partnered with Exeter Chiefs and Derby County, clubs that share how we work.",
    },
  },
  {
    id: "spain",
    icon: "globe",
    current: true,
    year: { es: "[PLACEHOLDER] 2027", en: "[PLACEHOLDER] 2027" },
    title: { es: "Ahora, España", en: "Now Spain" },
    text: {
      es: "[PLACEHOLDER] Traemos a España lo que hemos aprendido: precios claros, atención real y una cuenta online sencilla.",
      en: "[PLACEHOLDER] We're bringing what we've learned to Spain: clear prices, real help and a simple online account.",
    },
  },
];

/** The chip on the `current` item. */
export const comingSoonLabel = { es: "Próximamente", en: "Coming soon" };
