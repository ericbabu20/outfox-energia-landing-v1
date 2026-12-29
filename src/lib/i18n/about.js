/**
 * All copy, alt text and asset slot metadata for the "Sobre nosotros / About us" page (/sobre-nosotros).
 * Brand: Outfox Energía. Spanish (es-ES) is primary; English (en-GB) via the ES/EN toggle or ?lang=en.
 */
export const aboutCopy = {
  es: {
    htmlLang: "es-ES",
    metaTitle: "Sobre nosotros · Outfox Energía",
    metaDescription:
      "Desde 2017 ayudamos a miles de hogares en el Reino Unido a pagar menos por su energía. Ahora llegamos a España con luz más barata y más simple.",
    hero: {
      headline: "Sobre nosotros",
      // TODO: needs approval — claims "miles de hogares" ("thousands of homes") and "más barata" ("cheaper")
      text: "Desde 2017 ayudamos a miles de hogares en el Reino Unido a pagar menos por su energía, con precios claros y personas reales para atenderles. Ahora llegamos a España con la misma idea: luz más barata y más simple.",
      marqueeLabel: "Nuestro equipo",
      teamAlts: [
        "Miembros del equipo de Outfox Energía sonriendo juntos",
        "El equipo de Outfox Energía en un encuentro de empresa",
        "Compañeros de Outfox Energía colaborando en la oficina",
        "Celebración del equipo de Outfox Energía",
        "Tres compañeros con camisetas de Outfox Energy sonríen ante un panel morado con el logo",
      ],
    },
    launchVideo: {
      // TODO: needs approval
      eyebrow: "Presentación",
      heading: "Conoce a Outfox Energía",
      comingSoon: "Vídeo próximamente",
      playLabel: "Reproducir vídeo",
      pauseLabel: "Pausar vídeo",
      captionsLabel: "Español",
      placeholderAria: "Espacio reservado para el vídeo de lanzamiento de Outfox Energía, próximamente",
    },
    founder: {
      // TODO: needs approval
      eyebrow: "Carta del fundador",
      heading: "Por qué traemos Outfox a España",
      quote:
        "Cuando fundamos Outfox en el Reino Unido en 2017, teníamos una convicción muy simple: nadie debería necesitar un máster para entender su factura de la luz, ni pagar de más por fidelidad. Durante casi una década hemos demostrado que se puede ofrecer energía a un precio justo, con un equipo humano que responde de verdad cuando hace falta. Hoy traemos esa misma forma de hacer las cosas a España: tarifas claras, sin letra pequeña y con el cliente siempre en el centro.",
      // TODO: needs approval
      name: "Alec Bastian – TODO confirm",
      // TODO: needs approval
      role: "Fundador, Outfox Energía",
      portraitPlaceholder: "Retrato del fundador pendiente",
      portraitAlt: "Espacio reservado para el retrato del fundador de Outfox Energía",
      signaturePlaceholder: "Firma pendiente",
      signatureAlt: "Firma del fundador de Outfox Energía",
    },
    story: {
      eyebrow: "Nuestra historia",
      heading: "Nuestra historia: la experiencia en Reino Unido",
      text: "Outfox nació en Reino Unido en 2017 con una misión: hacer que la energía sea más barata para todos. Desde entonces seguimos entre las comercializadoras más asequibles y fiables del mercado británico, poniendo siempre al cliente primero. Nuestro objetivo sigue siendo el mismo: ayudarte a ahorrar.",
      milestones: [
        {
          id: "mission",
          eyebrow: "2017 · Reino Unido",
          title: "Nuestra misión: energía más barata",
          body: "Nos propusimos que la energía del hogar fuera más barata, más justa y más fácil de entender.",
        },
        {
          id: "growth",
          eyebrow: "Crecimiento",
          title: "Miles de hogares, el mismo compromiso",
          body: "Construimos una comercializadora centrada en precios competitivos y atención cercana, sin letra pequeña.",
        },
        {
          id: "spain",
          eyebrow: "Ahora · España",
          title: "Un nuevo capítulo",
          body: "Traemos esa misma experiencia y forma de trabajar a los hogares de España con Outfox Energía.",
        },
      ],
      officeImage: {
        // TODO: supply approved office building photo
        src: null,
        alt: "Edificio de oficinas de Outfox",
        placeholderTitle: "Foto del edificio de oficinas — pendiente",
        placeholderMeta: "about-office-building.jpg · 1200×900",
        caption: "Nuestras oficinas",
      },
      stats: [
        {
          id: "founded",
          value: "2017",
          label: "Fundada en el Reino Unido",
          placeholder: false,
        },
        {
          id: "homes",
          // TODO: needs approval
          value: "[X]",
          label: "hogares en el Reino Unido",
          placeholder: true,
        },
        {
          id: "rating",
          // TODO: needs approval
          value: "[X]",
          label: "valoración de clientes",
          placeholder: true,
        },
      ],
    },
    support: {
      eyebrow: "Atención de verdad",
      heading: "Personas reales que te ayudan",
      // TODO: needs approval — "En español o en inglés" ("In Spanish or English") support claim
      text: "Ahorrar está muy bien, pero no lo es todo. Queremos que te sientas acompañado. Por eso nuestro equipo está para responder tus dudas, resolver cualquier problema y ayudarte cuando lo necesites: una pregunta sobre tu factura, entender tu consumo o lo que haga falta. En español o en inglés.",
      captionChip: "Nuestro equipo de atención al cliente",
      image: {
        // TODO: needs approval — replace with UK contact-centre photo when supplied
        file: "about-support-team.jpg",
        src: "/assets/about-support-team.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        alt: "Nuestro equipo de atención al cliente de Outfox Energía",
      },
    },
    simpleEnergy: {
      eyebrow: "Energía fácil",
      heading: "Energía sin letra pequeña",
      text: "La confianza empieza por la transparencia. Por eso nuestros precios y condiciones son claros y fáciles de entender. Sin costes ocultos y sin palabras raras: solo energía sencilla, pensada para tu casa.",
      cards: [
        {
          id: "tariffs",
          title: "Dos tarifas claras",
          body: "Dos tarifas claras, un precio con todos los impuestos.",
          // TODO: needs approval — replace with final 3D icon if new set is supplied
          iconSrc: "/assets/promise-1.png",
          iconAlt: "Icono de dos tarifas claras de energía",
        },
        {
          id: "switch",
          title: "Sin cortes ni papeleo",
          body: "Y un cambio sin cortes ni papeleo.",
          // TODO: needs approval — replace with final 3D icon if new set is supplied
          iconSrc: "/assets/promise-2.png",
          iconAlt: "Icono de cambio de compañía sin cortes ni papeleo",
        },
        {
          id: "clarity",
          title: "Siempre sabes lo que pagas",
          body: "Para que sepas siempre lo que pagas.",
          // TODO: needs approval — replace with final 3D icon if new set is supplied
          iconSrc: "/assets/promise-3.png",
          iconAlt: "Icono de factura transparente verificada",
        },
      ],
    },
    partnerships: {
      eyebrow: "Colaboraciones",
      heading: "Nuestras colaboraciones",
      intro:
        "Estamos orgullosos de apoyar a clubes que juegan como trabajamos nosotros: con ambición, corazón y las personas primero.",
      ctaLabel: "Descubre nuestras colaboraciones",
      photos: { photo: "Foto {n} de {total}, {name}", pause: "Pausar fotos", play: "Reanudar fotos" },
    },
    mission: {
      eyebrow: "Nuestra misión",
      // TODO: needs approval
      heading: "Hacer que la energía sea más justa, clara y humana para cada hogar.",
      text: "Con Outfox no solo eliges quién te suministra la luz. Te unes a una comunidad de clientes que valoran pagar menos y recibir un buen servicio. Lo hemos hecho en el Reino Unido y ahora queremos hacerlo contigo en España.",
      values: [
        { id: "prices", icon: "prices", label: "Precios claros" },
        { id: "people", icon: "people", label: "Personas reales" },
        { id: "customers", icon: "customers", label: "El cliente primero" },
      ],
    },
    closing: {
      heading: "¿Por qué pagar más por tu luz?",
      text: "Muy pronto podrás cambiarte a Outfox Energía en unos minutos.",
      ctaLabel: "Calcula tu precio",
      foxAlt: "Mascota de Outfox Energía",
      // TODO: needs approval — email capture has no backend yet (controlled by ABOUT_EMAIL_CAPTURE)
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu@correo.es",
      notifyButton: "Avísame",
      consentPrefix: "Acepto la ",
      consentLink: "política de privacidad",
      consentSuffix: " para recibir el aviso de lanzamiento.",
      submittedMessage: "¡Gracias! Te avisaremos en cuanto abramos. (Prototipo: no se envía ningún dato todavía.)",
    },
    versionToggle: {
      ariaLabel: "Selector de versión de vista previa",
      v1: "V1",
      v2: "V2",
    },
  },

  en: {
    htmlLang: "en-GB",
    metaTitle: "About us · Outfox Energía",
    metaDescription:
      "Since 2017 we've helped thousands of homes in the UK pay less for their energy. Now we're coming to Spain with cheaper, simpler electricity.",
    hero: {
      headline: "About us",
      // TODO: needs approval — claims "thousands of homes" and "cheaper"
      text: "Since 2017 we've helped thousands of homes in the UK pay less for their energy, with clear prices and real people to help them. Now we're coming to Spain with the same idea: cheaper, simpler electricity.",
      marqueeLabel: "Our team",
      teamAlts: [
        "Outfox Energía team members smiling together",
        "The Outfox Energía team at a company gathering",
        "Outfox Energía colleagues collaborating in the office",
        "Outfox Energía team celebration",
        "Three colleagues in Outfox Energy T-shirts smiling in front of a purple logo backdrop",
      ],
    },
    launchVideo: {
      // TODO: needs approval
      eyebrow: "Launch film",
      heading: "Meet Outfox Energía",
      comingSoon: "Video coming soon",
      playLabel: "Play video",
      pauseLabel: "Pause video",
      captionsLabel: "English",
      placeholderAria: "Placeholder for the Outfox Energía launch video, coming soon",
    },
    founder: {
      // TODO: needs approval
      eyebrow: "Founder's note",
      heading: "Why we're bringing Outfox to Spain",
      quote:
        "When we started Outfox in the UK in 2017, we built it on a simple belief: nobody should need a degree to understand their energy bill, or pay a loyalty penalty just for staying put. For nearly a decade we've shown that fairly priced energy and genuinely helpful customer support can go hand in hand. Now we're bringing that same approach to Spain — clear tariffs, no fine print, and real people on your side from day one.",
      // TODO: needs approval
      name: "Alec Bastian – TODO confirm",
      // TODO: needs approval
      role: "Founder, Outfox Energía",
      portraitPlaceholder: "Founder portrait TBC",
      portraitAlt: "Placeholder for the Outfox Energía founder portrait",
      signaturePlaceholder: "Signature TBC",
      signatureAlt: "Signature of the Outfox Energía founder",
    },
    story: {
      eyebrow: "Our story",
      heading: "Our story: the UK experience",
      text: "Outfox started in the UK in 2017 on a mission to make energy cheaper for everyone. Since then we've stayed among the most affordable and reliable suppliers in the UK market, always putting customers first. Our goal is still the same: helping you save.",
      milestones: [
        {
          id: "mission",
          eyebrow: "2017 · UK",
          title: "Our mission: cheaper energy",
          body: "We set out to make home energy cheaper, fairer and easier to understand.",
        },
        {
          id: "growth",
          eyebrow: "Growing up",
          title: "Thousands of homes, same promise",
          body: "We built a supplier focused on competitive pricing and human support, with no small print.",
        },
        {
          id: "spain",
          eyebrow: "Now · Spain",
          title: "A new chapter",
          body: "We're bringing that same experience and straightforward approach to homes across Spain with Outfox Energía.",
        },
      ],
      officeImage: {
        // TODO: supply approved office building photo
        src: null,
        alt: "Outfox office building",
        placeholderTitle: "Office building photo — TBC",
        placeholderMeta: "about-office-building.jpg · 1200×900",
        caption: "Our office",
      },
      stats: [
        {
          id: "founded",
          value: "2017",
          label: "Founded in the UK",
          placeholder: false,
        },
        {
          id: "homes",
          // TODO: needs approval
          value: "[X]",
          label: "UK homes supplied",
          placeholder: true,
        },
        {
          id: "rating",
          // TODO: needs approval
          value: "[X]",
          label: "customer rating",
          placeholder: true,
        },
      ],
    },
    support: {
      eyebrow: "Real support",
      heading: "Real people who help you",
      // TODO: needs approval — "In Spanish or English" support claim
      text: "Saving money is great, but it's not everything. We want you to feel looked after. That's why our team is here to answer your questions, sort out any problem and help when you need it: a question about your bill, understanding your usage, or anything else. In Spanish or English.",
      captionChip: "Our customer support team",
      image: {
        // TODO: needs approval — replace with UK contact-centre photo when supplied
        file: "about-support-team.jpg",
        src: "/assets/about-support-team.jpg",
        aspect: "4 / 3",
        size: "1200×900",
        alt: "Our Outfox Energía customer support team",
      },
    },
    simpleEnergy: {
      eyebrow: "Energy made easy",
      heading: "Energy without the small print",
      text: "Trust starts with transparency. That's why our prices and terms are clear and easy to understand. No hidden costs and no jargon: just simple energy, made for your home.",
      cards: [
        {
          id: "tariffs",
          title: "Two clear tariffs",
          body: "Two clear tariffs, one price with every tax included.",
          // TODO: needs approval — replace with final 3D icon if new set is supplied
          iconSrc: "/assets/promise-1.png",
          iconAlt: "Icon of two clear energy tariffs",
        },
        {
          id: "switch",
          title: "No cuts, no paperwork",
          body: "A switch with no cuts and no paperwork.",
          // TODO: needs approval — replace with final 3D icon if new set is supplied
          iconSrc: "/assets/promise-2.png",
          iconAlt: "Icon of a smooth energy switch with no paperwork",
        },
        {
          id: "clarity",
          title: "Always know what you pay",
          body: "So you always know what you pay.",
          // TODO: needs approval — replace with final 3D icon if new set is supplied
          iconSrc: "/assets/promise-3.png",
          iconAlt: "Icon of a verified transparent bill",
        },
      ],
    },
    partnerships: {
      eyebrow: "Partnerships",
      heading: "Our partnerships",
      intro:
        "We're proud to back clubs that play the way we work: with ambition, heart and people first.",
      ctaLabel: "Explore our partnerships",
      photos: { photo: "Photo {n} of {total}, {name}", pause: "Pause photos", play: "Play photos" },
    },
    mission: {
      eyebrow: "Our mission",
      // TODO: needs approval
      heading: "Making energy fairer, clearer and more human for every home.",
      text: "With Outfox you're not just choosing who supplies your electricity. You're joining a community of customers who value paying less and getting great service. We've done it in the UK, and now we want to do it with you in Spain.",
      values: [
        { id: "prices", icon: "prices", label: "Clear prices" },
        { id: "people", icon: "people", label: "Real people" },
        { id: "customers", icon: "customers", label: "Customers first" },
      ],
    },
    closing: {
      heading: "Why pay more for your electricity?",
      text: "Soon you'll be able to switch to Outfox Energía in minutes.",
      ctaLabel: "Get your price",
      foxAlt: "Outfox Energía mascot",
      // TODO: needs approval — email capture has no backend yet (controlled by ABOUT_EMAIL_CAPTURE)
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      notifyButton: "Notify me",
      consentPrefix: "I accept the ",
      consentLink: "privacy policy",
      consentSuffix: " to receive a launch notification.",
      submittedMessage: "Thanks! We'll let you know as soon as we launch. (Prototype: no data is sent yet.)",
    },
    versionToggle: {
      ariaLabel: "Preview version toggle",
      v1: "V1",
      v2: "V2",
    },
  },
};
