/**
 * Blog data, article bodies, and ES/EN copy for /blog (listing + reading view).
 * TODO: replace sample articles, author, date, and image slots with real content before launch.
 */

export const CATEGORIES = [
  { id: "saving", es: "Ahorro", en: "Saving tips" },
  { id: "bill", es: "Tu factura", en: "Your bill" },
  { id: "tariffs", es: "Tarifas", en: "Tariffs" },
  { id: "news", es: "Novedades de Outfox", en: "Outfox news" },
];

export const ARTICLES = [
  {
    id: 1,
    slug: "use-less-electricity",
    category: "saving",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    inlineImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    author: "Alina",
    role: { es: "Equipo de Outfox Energía", en: "Outfox Energía Team" },
    bio: {
      es: "Comparte consejos prácticos para ayudar a los hogares a entender y reducir su consumo diario.",
      en: "Shares practical tips to help households understand and reduce their everyday energy usage.",
    },
    date: { es: "12 dic 2026", en: "12 Dec 2026" },
    es: {
      title: "Pequeños cambios para gastar menos luz en casa",
      text: "Ideas sencillas para usar menos energía en el día a día.",
    },
    en: {
      title: "Small changes that use less electricity at home",
      text: "Simple ideas for using less energy day to day.",
    },
  },
  {
    id: 2,
    slug: "read-your-bill",
    category: "bill",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    inlineImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80",
    author: "Adrien",
    role: { es: "Equipo de Outfox Energía", en: "Outfox Energía Team" },
    bio: {
      es: "Explica las facturas y tarifas de energía con claridad y sin letra pequeña.",
      en: "Explains energy bills and tariffs clearly, without the jargon or small print.",
    },
    date: { es: "4 dic 2026", en: "4 Dec 2026" },
    es: {
      title: "Cómo leer tu factura de la luz, paso a paso",
      text: "Qué significa cada parte de la factura, sin palabras raras.",
    },
    en: {
      title: "How to read your electricity bill, step by step",
      text: "What each part of the bill means, without the jargon.",
    },
  },
  {
    id: 3,
    slug: "fixed-or-indexed",
    category: "tariffs",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    inlineImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    author: "Eric",
    role: { es: "Equipo de Outfox Energía", en: "Outfox Energía Team" },
    bio: {
      es: "Ayuda a los clientes a comparar tarifas y elegir la opción que mejor encaja con su casa.",
      en: "Helps customers compare tariffs and choose the option that best fits their home.",
    },
    date: { es: "26 nov 2026", en: "26 Nov 2026" },
    es: {
      title: "Tarifa fija o indexada: en qué se diferencian",
      text: "Una comparación clara para saber cuál encaja contigo.",
    },
    en: {
      title: "Fixed or indexed tariff: what’s the difference?",
      text: "A clear comparison to help you see which one suits you.",
    },
  },
  {
    id: 4,
    slug: "outfox-in-spain",
    category: "news",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=900&q=80",
    inlineImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    author: "Nadeem",
    role: { es: "Equipo de Outfox Energía", en: "Outfox Energía Team" },
    bio: {
      es: "Cuenta las novedades de Outfox Energía y nuestro lanzamiento en España.",
      en: "Shares the latest updates from Outfox Energía and our launch in Spain.",
    },
    date: { es: "18 nov 2026", en: "18 Nov 2026" },
    es: {
      title: "Outfox llega a España",
      text: "Quiénes somos y qué queremos hacer aquí.",
    },
    en: {
      title: "Outfox is coming to Spain",
      text: "Who we are and what we want to do here.",
    },
  },
  {
    id: 5,
    slug: "ready-for-winter",
    category: "saving",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    inlineImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    author: "Alina",
    role: { es: "Equipo de Outfox Energía", en: "Outfox Energía Team" },
    bio: {
      es: "Comparte consejos prácticos para ayudar a los hogares a entender y reducir su consumo diario.",
      en: "Shares practical tips to help households understand and reduce their everyday energy usage.",
    },
    date: { es: "9 nov 2026", en: "9 Nov 2026" },
    es: {
      title: "Prepara tu casa para el invierno",
      text: "Una lista rápida para revisar antes de que llegue el frío.",
    },
    en: {
      title: "Get your home ready for winter",
      text: "A quick list to check before the cold arrives.",
    },
  },
  {
    id: 6,
    slug: "contracted-power",
    category: "bill",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80",
    inlineImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    author: "Eric",
    role: { es: "Equipo de Outfox Energía", en: "Outfox Energía Team" },
    bio: {
      es: "Ayuda a los clientes a comparar tarifas y elegir la opción que mejor encaja con su casa.",
      en: "Helps customers compare tariffs and choose the option that best fits their home.",
    },
    date: { es: "2 nov 2026", en: "2 Nov 2026" },
    es: {
      title: "Qué es la potencia contratada",
      text: "Para qué sirve y dónde encontrarla en tu factura.",
    },
    en: {
      title: "What is contracted power?",
      text: "What it’s for and where to find it on your bill.",
    },
  },
];

// Keyed by article id. Each section is [heading, paragraph, optionalList]. `slot` puts an image after that section index.
export const BODIES = {
  1: {
    slot: 1,
    es: {
      intro: [
        "Gastar menos luz no siempre significa pasar frío o vivir a oscuras. Muchas veces basta con cambiar un par de costumbres y fijarse en los aparatos que pasan más horas encendidos.",
        "Aquí tienes unas cuantas ideas para empezar hoy mismo, sin obras y sin comprar nada.",
      ],
      sections: [
        [
          "Empieza por lo que está siempre encendido",
          "La nevera, el router o la tele en espera consumen a todas horas. Da una vuelta por casa y mira qué podrías apagar del todo cuando no lo usas.",
          [
            "Apaga del todo los aparatos que dejas en espera.",
            "Usa una regleta con interruptor para apagar varios a la vez.",
            "Deja espacio detrás de la nevera para que respire.",
          ],
        ],
        [
          "Aprovecha mejor la cocina y la lavadora",
          "Llena la lavadora y el lavavajillas antes de ponerlos y elige el programa de baja temperatura cuando la ropa no esté muy sucia. Al cocinar, tapa las ollas: el agua hierve antes.",
        ],
        [
          "Cuida la temperatura de casa",
          "Baja las persianas cuando aprieta el sol en verano y ábrelas en invierno para que entre calor. Ventila un rato corto y cierra bien después.",
        ],
        [
          "Ve paso a paso",
          "No hace falta hacerlo todo a la vez. Elige una idea, pruébala unas semanas y compara tu consumo en la siguiente factura.",
        ],
      ],
    },
    en: {
      intro: [
        "Using less electricity doesn’t have to mean being cold or sitting in the dark. Often it’s enough to change a couple of habits and look at the appliances that stay on the longest.",
        "Here are a few ideas you can start today, with no building work and nothing to buy.",
      ],
      sections: [
        [
          "Start with what’s always on",
          "The fridge, the router and a TV on standby use power all day long. Walk around your home and see what you could switch off completely when you’re not using it.",
          [
            "Switch off appliances you usually leave on standby.",
            "Use a power strip with a switch to turn several off at once.",
            "Leave some space behind the fridge so air can move.",
          ],
        ],
        [
          "Get more from the kitchen and the washing machine",
          "Fill the washing machine and dishwasher before you run them, and choose a low-temperature programme when clothes aren’t very dirty. When you cook, put a lid on the pan: water boils sooner.",
        ],
        [
          "Look after the temperature at home",
          "Lower the blinds when the summer sun is strong, and open them in winter to let warmth in. Air the rooms for a short while, then close up well.",
        ],
        [
          "Take it step by step",
          "You don’t have to do it all at once. Pick one idea, try it for a few weeks and compare your usage on the next bill.",
        ],
      ],
    },
  },
  2: {
    slot: 1,
    es: {
      intro: [
        "La factura de la luz tiene muchas líneas, pero casi todas responden a tres preguntas: cuánta energía has usado, cuánta potencia tienes contratada y qué impuestos se añaden.",
        "Vamos parte por parte, para que la próxima vez sepas qué estás mirando.",
      ],
      sections: [
        [
          "Tus datos y el periodo",
          "Arriba suelen estar tu nombre, la dirección, el CUPS (el código que identifica tu punto de suministro) y las fechas que cubre la factura. Comprueba siempre que sean correctos.",
        ],
        [
          "Energía y potencia",
          "Son las dos partes principales y se calculan de forma distinta.",
          [
            "Energía: la electricidad que has usado en esas fechas.",
            "Potencia: lo que pagas por tener una capacidad disponible, la uses o no.",
          ],
        ],
        [
          "Peajes, impuestos y otros conceptos",
          "El resto son costes regulados, impuestos y, a veces, el alquiler del contador. Si ves un servicio que no reconoces, pregunta a tu compañía.",
        ],
        [
          "Compara con la factura anterior",
          "Fíjate en el consumo y no solo en el total: las fechas o los precios pueden cambiar de una factura a otra.",
        ],
      ],
    },
    en: {
      intro: [
        "An electricity bill has a lot of lines, but nearly all of them answer three questions: how much energy you used, how much power you have contracted and which taxes are added.",
        "Let’s go through it part by part, so next time you know what you’re looking at.",
      ],
      sections: [
        [
          "Your details and the dates",
          "At the top you’ll usually find your name, address, CUPS (the code that identifies your supply point) and the dates the bill covers. Always check they’re right.",
        ],
        [
          "Energy and power",
          "These are the two main parts, and they’re worked out differently.",
          [
            "Energy: the electricity you used between those dates.",
            "Power: what you pay to have a certain capacity available, whether you use it or not.",
          ],
        ],
        [
          "Network charges, taxes and other items",
          "The rest is regulated costs, taxes and sometimes meter rental. If you see a service you don’t recognise, ask your supplier.",
        ],
        [
          "Compare it with your last bill",
          "Look at your usage and not only the total: the dates or the prices can change from one bill to the next.",
        ],
      ],
    },
  },
  3: {
    slot: 1,
    es: {
      intro: [
        "Elegir tarifa es más fácil cuando sabes qué cambia de una a otra. La diferencia principal es quién asume los cambios de precio del mercado.",
        "Ninguna es mejor para todo el mundo: depende de cómo usas la energía y de cuánta tranquilidad buscas.",
      ],
      sections: [
        [
          "Tarifa indexada",
          "El precio de la energía sigue al mercado. Cuando el mercado baja, lo notas; cuando sube, también.",
        ],
        [
          "Tarifa fija",
          "Pagas el mismo precio por la energía durante el tiempo acordado, aunque el mercado se mueva.",
        ],
        [
          "¿Cuál encaja contigo?",
          "Estas preguntas te ayudan a decidir.",
          [
            "¿Prefieres saber de antemano el precio de la energía?",
            "¿Puedes mover parte de tu consumo a las horas más baratas?",
            "¿Te preocupa que una factura sea más alta que otra?",
          ],
        ],
        [
          "Antes de firmar",
          "Mira cuánto dura el precio, si hay permanencia y si los impuestos están incluidos en lo que te enseñan.",
        ],
      ],
    },
    en: {
      intro: [
        "Choosing a tariff is easier when you know what changes between them. The main difference is who takes on the ups and downs of the market price.",
        "Neither is better for everyone: it depends on how you use energy and how much certainty you want.",
      ],
      sections: [
        [
          "Indexed tariff",
          "The price of energy follows the market. When the market goes down you notice it, and when it goes up you notice that too.",
        ],
        [
          "Fixed tariff",
          "You pay the same price for energy for the agreed time, even if the market moves.",
        ],
        [
          "Which one suits you?",
          "These questions can help you decide.",
          [
            "Would you rather know the price of energy in advance?",
            "Can you move some of your usage to cheaper hours?",
            "Would it worry you if one bill were higher than another?",
          ],
        ],
        [
          "Before you sign",
          "Check how long the price lasts, whether there’s a minimum term and whether taxes are included in what you’re shown.",
        ],
      ],
    },
  },
  4: {
    slot: 0,
    es: {
      intro: [
        "Outfox empezó en Reino Unido en 2017 con una idea sencilla: la energía no tiene por qué ser complicada. Ahora llegamos a España con la misma idea.",
        "Todavía estamos preparando el lanzamiento. Esto es lo que queremos hacer.",
      ],
      sections: [
        [
          "Precios que se entienden",
          "Queremos que veas cada parte del precio, con los impuestos incluidos, antes de decidir.",
        ],
        [
          "Luz y gas para tu casa",
          "Podrás elegir entre dos tarifas claras: una indexada al precio del mercado y otra con precio fijo.",
        ],
        [
          "Personas que te ayudan",
          "Si tienes una duda, queremos que hables con alguien que te la resuelva, en español o en inglés.",
        ],
        [
          "Qué viene ahora",
          "Déjanos tu email y te avisaremos en cuanto abramos.",
        ],
      ],
    },
    en: {
      intro: [
        "Outfox started in the UK in 2017 with a simple idea: energy doesn’t have to be complicated. Now we’re coming to Spain with the same idea.",
        "We’re still getting ready to launch. This is what we want to do.",
      ],
      sections: [
        [
          "Prices you can understand",
          "We want you to see every part of the price, with taxes included, before you decide.",
        ],
        [
          "Electricity and gas for your home",
          "You’ll be able to choose between two clear tariffs: one indexed to the market price and one with a fixed price.",
        ],
        [
          "People who help you",
          "If you have a question, we want you to speak to someone who can sort it out, in Spanish or English.",
        ],
        [
          "What happens next",
          "Leave us your email and we’ll tell you as soon as we open.",
        ],
      ],
    },
  },
  5: {
    slot: 0,
    es: {
      intro: [
        "Unos minutos de revisión antes del frío pueden evitarte sorpresas en pleno invierno.",
        "Guarda esta lista y ve marcando lo que ya tienes hecho.",
      ],
      sections: [
        [
          "Busca las corrientes de aire",
          "Pasa la mano por los marcos de puertas y ventanas. Si notas aire, un burlete suele ser suficiente.",
        ],
        [
          "Revisa la calefacción",
          "Enciéndela un día antes de necesitarla de verdad.",
          [
            "Comprueba que todos los radiadores se calientan por igual.",
            "Purga los que hagan ruido o estén fríos por arriba.",
            "No los tapes con muebles ni con ropa.",
          ],
        ],
        [
          "Pide la revisión de la caldera si toca",
          "De la caldera debe ocuparse siempre un profesional. Si hace tiempo de la última revisión, pídela antes de que llegue el frío.",
        ],
        [
          "Usa el calor que ya tienes",
          "Abre las persianas cuando dé el sol y ciérralas al anochecer para que el calor no se escape.",
        ],
      ],
    },
    en: {
      intro: [
        "A few minutes of checks before the cold arrives can save you surprises in the middle of winter.",
        "Keep this list and tick things off as you go.",
      ],
      sections: [
        [
          "Look for draughts",
          "Run your hand around door and window frames. If you feel air, a draught strip is usually enough.",
        ],
        [
          "Check the heating",
          "Turn it on a day before you really need it.",
          [
            "Check that all the radiators heat up evenly.",
            "Bleed any that are noisy or cold at the top.",
            "Don’t cover them with furniture or clothes.",
          ],
        ],
        [
          "Book a boiler check if it’s due",
          "A boiler should always be looked after by a professional. If the last check was a while ago, book one before the cold arrives.",
        ],
        [
          "Use the warmth you already have",
          "Open the blinds when the sun is on the windows and close them at dusk so the heat stays in.",
        ],
      ],
    },
  },
  6: {
    slot: 1,
    es: {
      intro: [
        "La potencia contratada es la cantidad de electricidad que puedes usar a la vez en casa. Se mide en kilovatios (kW).",
        "Si la superas, puede saltar la luz. Si tienes mucha más de la que necesitas, pagas por algo que no usas.",
      ],
      sections: [
        [
          "Dónde encontrarla",
          "Aparece en tu factura, normalmente junto a los datos del contrato o en la línea de potencia.",
        ],
        [
          "Cómo saber si es la adecuada",
          "Piensa en los aparatos que usas al mismo tiempo en un día normal.",
          [
            "¿Salta la luz cuando pones el horno y la lavadora?",
            "¿Ha cambiado el número de personas en casa?",
            "¿Has instalado aire acondicionado o un cargador de coche?",
          ],
        ],
        [
          "Qué tener en cuenta antes de cambiarla",
          "Cambiar la potencia puede tener un coste y hay límites. Pregunta antes a tu compañía y pide que te lo expliquen con claridad.",
        ],
        [
          "En resumen",
          "La potencia adecuada es la que cubre tu día a día sin que salte la luz y sin pagar de más.",
        ],
      ],
    },
    en: {
      intro: [
        "Contracted power is the amount of electricity you can use at the same time at home. It’s measured in kilowatts (kW).",
        "If you go over it, the power may cut out. If you have far more than you need, you’re paying for something you don’t use.",
      ],
      sections: [
        [
          "Where to find it",
          "It’s on your bill, usually next to the contract details or on the power line.",
        ],
        [
          "How to tell if it’s right for you",
          "Think about the appliances you use at the same time on a normal day.",
          [
            "Does the power cut out when the oven and washing machine are on?",
            "Has the number of people at home changed?",
            "Have you installed air conditioning or a car charger?",
          ],
        ],
        [
          "What to check before you change it",
          "Changing your power can have a cost, and there are limits. Ask your supplier first and have them explain it clearly.",
        ],
        [
          "In short",
          "The right amount of power covers your day-to-day without cutting out and without paying for more than you need.",
        ],
      ],
    },
  },
};

export const blogText = {
  es: {
    title: "Blog",
    caption: "Consejos y novedades sobre la energía de tu casa.",
    sample: "Artículo de ejemplo",
    slot: "Imagen pendiente",
    author: "[Autor]",
    date: "[Fecha]",
    all: "Todos",
    filters: "Filtrar por tema",
    search: "Buscar artículos",
    hint: "Buscar artículos…",
    none: "No hay artículos que coincidan.",
    reset: "Ver todos",
    count: (n) => `${n} ${n === 1 ? "artículo" : "artículos"}`,
  },
  en: {
    title: "Blogs",
    caption: "Tips and news about the energy in your home.",
    sample: "Sample article",
    slot: "Image to be added",
    author: "[Author]",
    date: "[Date]",
    all: "All",
    filters: "Filter by topic",
    search: "Search articles",
    hint: "Search articles…",
    none: "No articles match.",
    reset: "Show all",
    count: (n) => `${n} ${n === 1 ? "article" : "articles"}`,
  },
};

export const articleText = {
  es: {
    back: "Volver al blog",
    sample: "Artículo de ejemplo",
    slot: "Imagen pendiente",
    author: "[Autor]",
    date: "[Fecha]",
    role: "[Cargo]",
    bio: "[Breve presentación del autor]",
    related: "Artículos relacionados",
    helpTitle: "¿Tienes alguna duda?",
    helpText: "Cuéntanos qué necesitas y te ayudamos, en español o en inglés.",
    helpButton: "Habla con nosotros",
    share: "Comparte este artículo",
    copy: "Copiar enlace",
    copied: "Enlace copiado",
    failed: "No se pudo copiar",
    email: "Email",
  },
  en: {
    back: "Back to blogs",
    sample: "Sample article",
    slot: "Image to be added",
    author: "[Author]",
    date: "[Date]",
    role: "[Job title]",
    bio: "[Short author introduction]",
    related: "Related blogs",
    helpTitle: "Have a question?",
    helpText: "Tell us what you need and we’ll help, in Spanish or English.",
    helpButton: "Talk to us",
    share: "Share this article",
    copy: "Copy link",
    copied: "Link copied",
    failed: "Couldn’t copy",
    email: "Email",
  },
};

export const blogMeta = {
  es: {
    htmlLang: "es-ES",
    metaTitle: "Blog · Outfox Energía",
    metaDescription: blogText.es.caption,
  },
  en: {
    htmlLang: "en-GB",
    metaTitle: "Blogs · Outfox Energía",
    metaDescription: blogText.en.caption,
  },
};

export const articleHref = (article, locale) =>
  `/blog?${locale === "en" ? "lang=en&" : ""}article=${article.slug}`;

export const findArticle = (slug) => ARTICLES.find((a) => a.slug === slug);

export const articleMeta = (article, locale) => ({
  htmlLang: locale === "en" ? "en-GB" : "es-ES",
  metaTitle: `${article[locale].title} · Outfox Energía`,
  metaDescription: article[locale].text,
});
