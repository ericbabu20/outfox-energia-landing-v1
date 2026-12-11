import { TRUSTPILOT_RATING } from "../../config/reviews";

/**
 * All copy and image slot metadata for the "Sobre nosotros / About us" page (/sobre-nosotros).
 * Brand name: Outfox Energía. Sentence case. ES is default; EN via the ES/EN toggle.
 */
export const aboutCopy = {
  es: {
    htmlLang: "es",
    metaTitle: "Sobre nosotros · Outfox Energía",
    metaDescription:
      "Desde 2017 ayudamos a miles de hogares en el Reino Unido a pagar menos por su energía. Ahora llegamos a España con luz más barata y más simple.",
    hero: {
      headline: "Sobre nosotros",
      text: "Desde 2017 ayudamos a miles de hogares en el Reino Unido a pagar menos por su energía, con precios claros y personas reales para atenderles. Ahora llegamos a España con la misma idea: luz más barata y más simple.",
    },
    stats: [
      { value: "Desde 2017", label: "suministrando energía en el Reino Unido" },
      { value: `${TRUSTPILOT_RATING}/5`, label: "en Trustpilot (clientes del Reino Unido)" },
      { value: "Top 3", label: "en atención al cliente en la encuesta de Citizens Advice (Reino Unido)" },
    ],
    sections: [
      {
        id: "historia",
        eyebrow: "Nuestra historia",
        heading: "Nuestra historia",
        text: "Outfox nació en el Reino Unido en 2017 con una idea sencilla: la energía no debería ser complicada ni cara. Desde entonces nos hemos mantenido entre las comercializadoras más económicas y fiables del mercado británico, siempre con el cliente en el centro. Nuestro objetivo sigue siendo el mismo: ayudarte a ahorrar.",
        imageKey: "office",
        imageSide: "left",
      },
      {
        id: "atencion",
        eyebrow: "Atención de verdad",
        heading: "Personas reales que te ayudan",
        text: "Ahorrar está muy bien, pero no lo es todo. Queremos que te sientas acompañado. Por eso nuestro equipo está para responder tus dudas, resolver cualquier problema y ayudarte cuando lo necesites: una pregunta sobre tu factura, entender tu consumo o lo que haga falta. En español o en inglés.",
        imageKey: "support",
        imageSide: "right",
      },
      {
        id: "energia-facil",
        eyebrow: "Energía fácil",
        heading: "Energía sin letra pequeña",
        text: "La confianza empieza por la transparencia. Por eso nuestros precios y condiciones son claros y fáciles de entender. Sin costes ocultos y sin palabras raras: solo energía sencilla, pensada para tu casa.",
        imageKey: "people",
        imageSide: "left",
      },
      {
        id: "contigo",
        eyebrow: "Contigo",
        heading: "Más que una comercializadora",
        text: "Con Outfox no solo eliges quién te suministra la luz. Te unes a una comunidad de clientes que valoran pagar menos y recibir un buen servicio. Lo hemos hecho en el Reino Unido y ahora queremos hacerlo contigo en España.",
        imageKey: "community",
        imageSide: "right",
      },
    ],
    closing: {
      heading: "¿Por qué pagar más por tu luz?",
      text: "Muy pronto podrás cambiarte a Outfox Energía en unos minutos.",
      ctaLive: "Ver tarifas",
      ctaSoon: "Próximamente",
      foxAlt: "Mascota de Outfox Energía",
    },
    images: {
      hero: {
        file: "about-hero-team.jpg",
        src: "/images/about/about-hero-team.jpg",
        aspect: "16 / 9",
        size: "1600×900",
        slotLabel: "Foto de equipo (hero)",
        alt: "El equipo de Outfox Energy",
      },
      office: {
        file: "about-office.jpg",
        src: "/images/about/about-office.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        slotLabel: "Nuestra oficina",
        alt: "Nuestra oficina",
      },
      support: {
        file: "about-support-team.jpg",
        src: "/images/about/about-support-team.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        slotLabel: "Equipo de atención al cliente",
        alt: "Nuestro equipo de atención al cliente",
      },
      people: {
        file: "about-people.jpg",
        src: "/images/about/about-people.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        slotLabel: "Personas del equipo",
        alt: "Personas del equipo Outfox",
      },
      community: {
        file: "about-community.jpg",
        src: "/images/about/about-community.jpg",
        aspect: "16 / 9",
        size: "1600×900",
        slotLabel: "Comunidad y equipo",
        alt: "El equipo Outfox, juntos",
      },
    },
  },

  en: {
    htmlLang: "en",
    metaTitle: "About us · Outfox Energía",
    metaDescription:
      "Since 2017 we've helped thousands of homes in the UK pay less for their energy. Now we're coming to Spain with cheaper, simpler electricity.",
    hero: {
      headline: "About us",
      text: "Since 2017 we've helped thousands of homes in the UK pay less for their energy, with clear prices and real people to help them. Now we're coming to Spain with the same idea: cheaper, simpler electricity.",
    },
    stats: [
      { value: "Since 2017", label: "supplying energy in the UK" },
      { value: `${TRUSTPILOT_RATING}/5`, label: "on Trustpilot (UK customers)" },
      { value: "Top 3", label: "for customer service in the Citizens Advice survey (UK)" },
    ],
    sections: [
      {
        id: "story",
        eyebrow: "Our story",
        heading: "Our story",
        text: "Outfox started in the UK in 2017 with a simple idea: energy shouldn't be complicated or expensive. Since then we've stayed among the most affordable and reliable suppliers in the UK market, always putting customers first. Our goal is still the same: helping you save.",
        imageKey: "office",
        imageSide: "left",
      },
      {
        id: "support",
        eyebrow: "Real support",
        heading: "Real people who help you",
        text: "Saving money is great, but it's not everything. We want you to feel looked after. That's why our team is here to answer your questions, sort out any problem and help when you need it: a question about your bill, understanding your usage, or anything else. In Spanish or English.",
        imageKey: "support",
        imageSide: "right",
      },
      {
        id: "energy-easy",
        eyebrow: "Energy made easy",
        heading: "Energy without the small print",
        text: "Trust starts with transparency. That's why our prices and terms are clear and easy to understand. No hidden costs and no jargon: just simple energy, made for your home.",
        imageKey: "people",
        imageSide: "left",
      },
      {
        id: "with-you",
        eyebrow: "With you",
        heading: "More than an energy supplier",
        text: "With Outfox you're not just choosing who supplies your electricity. You're joining a community of customers who value paying less and getting great service. We've done it in the UK, and now we want to do it with you in Spain.",
        imageKey: "community",
        imageSide: "right",
      },
    ],
    closing: {
      heading: "Why pay more for your electricity?",
      text: "Soon you'll be able to switch to Outfox Energía in minutes.",
      ctaLive: "See tariffs",
      ctaSoon: "Coming soon",
      foxAlt: "Outfox Energía mascot",
    },
    images: {
      hero: {
        file: "about-hero-team.jpg",
        src: "/images/about/about-hero-team.jpg",
        aspect: "16 / 9",
        size: "1600×900",
        slotLabel: "Wide team photo",
        alt: "The Outfox Energy team",
      },
      office: {
        file: "about-office.jpg",
        src: "/images/about/about-office.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        slotLabel: "Our office",
        alt: "Our office",
      },
      support: {
        file: "about-support-team.jpg",
        src: "/images/about/about-support-team.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        slotLabel: "Customer service team",
        alt: "Our customer support team",
      },
      people: {
        file: "about-people.jpg",
        src: "/images/about/about-people.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        slotLabel: "Team members, candid",
        alt: "People from the Outfox team",
      },
      community: {
        file: "about-community.jpg",
        src: "/images/about/about-community.jpg",
        aspect: "16 / 9",
        size: "1600×900",
        slotLabel: "Team event / community",
        alt: "The Outfox team together",
      },
    },
  },
};
