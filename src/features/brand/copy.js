/**
 * All the words of the brand home page, Spanish (default) and English.
 * To change a sentence, change it here; the layout lives in BrandHome.jsx and the look in site.css.
 *
 * Link keys (`href: "tariffs"`, ...) are turned into real addresses by `linkFor` in BrandHome.jsx.
 */

/** Example hourly wholesale prices (EUR/MWh) for the chart, 0h to 23h. EXAMPLE DATA, not real prices. */
export const hourlyPrices = [95, 88, 84, 82, 83, 90, 105, 118, 96, 62, 38, 22, 15, 12, 18, 35, 70, 110, 138, 145, 132, 118, 108, 100];

export const brandCopy = {
  es: {
    htmlLang: "es",
    metaTitle: "Outfox Energía · Luz y gas para tu casa, a precio claro",
    metaDescription:
      "Contrata luz y gas con Outfox Energía: tarifa indexada al mercado sin permanencia o precio fijo 12 meses. Cambio gratis y sin cortes.",
    skip: "Saltar al contenido",
    prebar: { text: "Próximamente en España. Calcula tu precio y te avisamos en cuanto abramos.", link: "Calcular" },
    logoLabel: "Outfox Energía, inicio",
    nav: {
      label: "Principal",
      menuLabel: "Menú",
      items: [
        { text: "Sobre nosotros", href: "about" },
        { text: "Blog", href: "blog" },
        { text: "Preguntas frecuentes", href: "faq" },
      ],
      account: "Área de cliente",
      cta: "Calcula tu precio",
      updates: "Avísame",
      langLabel: "Idioma",
    },
    hero: {
      pill: "Próximamente en España",
      h1: "Energía a precio justo.",
      h1Accent: "Sin líos.",
      lede: "Luz y gas para tu casa con dos tarifas claras: indexada al precio real del mercado, sin permanencia, o un precio fijo durante 12 meses. Te cambiamos gratis y sin cortes.",
      trust: ["0 € por cambiarte", "Sin cortes de suministro", "Nosotros avisamos a tu compañía", "14 días para desistir"],
      bubble: ["¡Hola! 👋", "Cambiarte es gratis", "Sin cortes, palabra de zorro", "Tu precio en 2 minutos →"],
    },
    quote: {
      title: "Calcula tu precio en 2 minutos",
      postcode: "Código postal de tu casa",
      legend: "¿Qué quieres contratar?",
      options: { luz: "Luz", gas: "Gas", ambos: "Luz y gas" },
      cta: "Calcula tu precio →",
      hint: "Sin compromiso. Tardas 2 minutos y no te pedimos datos bancarios para ver tu precio.",
    },
    stats: [
      { value: "0 €", label: "por cambiarte de compañía" },
      { value: "2", label: "tarifas claras, para luz y para gas" },
      { value: "0,012", label: "€/kWh de gestión en la indexada, y nada más" },
      { value: "13:00", label: "cada día ves los precios de mañana" },
    ],
    tariffs: {
      eyebrow: "Nuestras tarifas",
      title: ["Dos tarifas. ", "Tú eliges."],
      lede: "Las mismas dos opciones para la luz y para el gas. Puedes combinarlas: por ejemplo, la luz indexada y el gas fijo.",
      indexed: {
        tag: "Nuestra favorita si puedes mover tu consumo",
        eyebrow: "Precio de mercado",
        name: "Fox Indexada",
        text: "Pagas la luz al precio real del mercado mayorista, hora a hora, más una gestión fija y transparente. Si usas la energía en las horas baratas, ahorras.",
        price: "≈ 58 €",
        unit: "/mes luz",
        ticks: [
          "Sin permanencia: te vas cuando quieras",
          "Gestión de solo 0,012 €/kWh sobre el precio de mercado",
          "Ves los precios de mañana cada día desde las 13:00",
        ],
        status: "Sin permanencia",
        cta: "Calcula tu precio",
      },
      fixed: {
        eyebrow: "Precio estable",
        name: "Fox Fija",
        text: "Un único precio por kWh, a todas horas, durante 12 meses. Sabes lo que pagas cada mes, pase lo que pase en el mercado.",
        price: "61 €",
        unit: "/mes luz",
        ticks: [
          "0,129 €/kWh fijo, día y noche",
          "Ideal si usas la energía a cualquier hora",
          "Al final de los 12 meses, tú decides: renovar o pasarte a la indexada",
        ],
        status: "Precio fijo 12 meses",
        cta: "Calcula tu precio",
      },
      footnote: "Hogar tipo: 2900 kWh de luz al año con 4,6 kW, y 8200 kWh de gas. IVA incluido.",
      footnoteLink: "Ver todos los precios y condiciones",
      notice: { title: "Precios provisionales", text: "Son precios de ejemplo mientras preparamos el lanzamiento. Antes de que firmes nada te enviaremos el precio definitivo." },
    },
    feature: {
      caption: "Ejemplo: precio mayorista de mañana, hora a hora (€/MWh)",
      chartLabel: "Gráfico de ejemplo: el precio es más bajo a mediodía y más alto por la tarde-noche",
      hint: "En verde, las 3 horas más baratas. Datos de ejemplo.",
      eyebrow: "Tarifa indexada",
      title: ["Sabes el precio de mañana ", "hoy."],
      lede: "Cada día, hacia las 13:00, el mercado mayorista publica el precio de cada hora del día siguiente. Te lo enseñamos en tu área de cliente para que pongas la lavadora, el lavavajillas o el coche eléctrico cuando la luz está más barata.",
      ticks: [
        "Las horas de sol suelen ser las más baratas gracias a la solar",
        "Pagas lo que cuesta la energía, sin margen escondido",
        "El precio puede subir o bajar: si prefieres tranquilidad, elige la fija",
      ],
      cta: "Quiero la indexada",
    },
    how: {
      // Approved copy (Jira OFXS-12): change it only through the PO.
      title: ["Cambiarte es ", "fácil."],
      lede: "Cuando abramos en España, podrás hacerlo en tres pasos.",
      steps: [
        { title: "Elige tu tarifa", text: "Mira nuestros precios y quédate con el que más te convenga." },
        { title: "Contrata por internet", text: "Ten a mano tu DNI o NIE, tu número de cuenta y tu última factura." },
        { title: "Nos encargamos del resto", text: "Hacemos el cambio por ti, sin cortes de luz ni gas. Solo notarás la diferencia en tu factura." },
      ],
    },
    why: {
      eyebrow: "Por qué Outfox",
      title: ["Hecho para que ", "entiendas", " lo que pagas."],
      cards: [
        { icon: "price", title: "Precio transparente", text: "Te enseñamos cada parte de tu precio: energía, potencia, peajes e impuestos. Sin ofertas que caducan ni subidas por sorpresa." },
        { icon: "chat", title: "Atención de verdad", text: "Chat, email y redes. Nuestro asistente te responde al momento y, si hace falta, una persona del equipo." },
        { icon: "account", title: "Tu área de cliente", text: "Facturas, consumo por horas, precios de mañana y tus datos, todo en un sitio." },
        { icon: "globe", title: "Experiencia en Reino Unido", text: "Outfox ya suministra energía a hogares en Reino Unido. Ahora traemos a España la misma forma de hacer las cosas." },
      ],
    },
    cta: {
      title: "¿Quieres pagar menos con Outfox?",
      text: "Calcula tu precio ahora y te avisamos en cuanto abramos. Sin compromiso.",
      button: "Calcula tu precio →",
    },
    // "Our story" section. {award}, {year}, {rating} and {count} are filled in from src/content/proof.js.
    story: {
      heading: "Empezamos en Reino Unido en 2017. Ahora llegamos a España.",
      intro: "Ayudamos a miles de hogares en Reino Unido a pagar menos por su energía. Ahora traemos lo mismo a España.",
      cta: "Conoce nuestra historia",
      slideshow: {
        label: "Fotos del equipo de Outfox Energy",
        roleDescription: "carrusel",
        imgAlt: "El equipo de Outfox Energy en Reino Unido",
        pause: "Pausar presentación",
        play: "Reanudar presentación",
        goTo: "Ir a la foto {n} de {total}",
      },
      cards: {
        price: {
          title: "Precios justos y claros",
          text: "Premio a la {award} en los Uswitch Energy Awards {year} (pequeña comercializadora, Reino Unido).",
        },
        trustpilot: {
          title: "Atención al cliente excelente",
          text: "Excelente: {rating} de 5 en Trustpilot, con más de {count} opiniones de clientes en Reino Unido.",
        },
        uswitch: {
          title: "Premiados en Reino Unido",
          text: "Ganadores de {award} en los Uswitch Energy Awards {year} (pequeña comercializadora).",
        },
      },
    },
    footer: {
      soon: "Próximamente",
      soonShort: "pronto",
      follow: "Síguenos",
      contact: "Contacto",
      columns: [
        {
          title: "Empresa",
          links: [
            { text: "Sobre nosotros", href: "about" },
          ],
        },
        {
          title: "Legal",
          links: [
            { text: "Aviso legal", href: "notice" },
            { text: "Política de privacidad", href: "privacy" },
          ],
        },
      ],
      legal: "© 2026 EV-Parking S.L. · Outfox Energía es una marca de EV-Parking S.L.",
      miteco: "Comercializadora inscrita en el registro del MITECO:",
      mitecoPending: "nº pendiente",
    },
    chat: {
      label: "Chatea con nosotros",
      aria: "Abrir el chat",
      panelLabel: "Habla con nosotros",
      close: "Cerrar",
      hello: "¡Hola! 👋",
      weAre: "Somos Outfox Energía",
      note: "El chat abrirá en cuanto lancemos. Mientras, te atendemos aquí:",
      email: "Email",
      more: "Más formas de contactar",
      moreText: "Redes sociales, dirección y reclamaciones",
    },
  },

  en: {
    htmlLang: "en",
    metaTitle: "Outfox Energía · Electricity and gas for your home, clearly priced",
    metaDescription:
      "Electricity and gas from Outfox Energía: a market-indexed tariff with no contract length, or a price fixed for 12 months. Free switching, no interruptions.",
    skip: "Skip to content",
    prebar: { text: "Coming soon to Spain. Get your price and we’ll let you know as soon as we open.", link: "Get a quote" },
    logoLabel: "Outfox Energía, home",
    nav: {
      label: "Main",
      menuLabel: "Menu",
      items: [
        { text: "About us", href: "about" },
        { text: "Blog", href: "blog" },
        { text: "FAQs", href: "faq" },
      ],
      account: "My account",
      cta: "Get your price",
      updates: "Get updates",
      langLabel: "Language",
    },
    hero: {
      pill: "Coming soon to Spain",
      h1: "Fairly priced energy.",
      h1Accent: "No hassle.",
      lede: "Electricity and gas for your home with two clear tariffs: indexed to the real market price with no contract length, or one fixed price for 12 months. We switch you for free, with no interruptions.",
      trust: ["€0 to switch", "No supply interruptions", "We tell your old supplier", "14 days to change your mind"],
      bubble: ["Hi there! 👋", "Switching is free", "No cut-offs, fox’s honour", "Your price in 2 minutes →"],
    },
    quote: {
      title: "Get your price in 2 minutes",
      postcode: "Your home postcode",
      legend: "What do you need?",
      options: { luz: "Electricity", gas: "Gas", ambos: "Both" },
      cta: "Get your price →",
      hint: "No commitment. It takes 2 minutes and we don’t ask for bank details to show your price.",
    },
    stats: [
      { value: "0 €", label: "to switch supplier" },
      { value: "2", label: "clear tariffs, for electricity and gas" },
      { value: "0.012", label: "€/kWh fee on indexed, and nothing else" },
      { value: "13:00", label: "every day you see tomorrow’s prices" },
    ],
    tariffs: {
      eyebrow: "Our tariffs",
      title: ["Two tariffs. ", "You choose."],
      lede: "The same two options for electricity and gas. Mix them if you like: indexed electricity and fixed gas, for example.",
      indexed: {
        tag: "Our pick if you can shift your usage",
        eyebrow: "Market price",
        name: "Fox Indexed",
        text: "You pay the real wholesale price, hour by hour, plus one fixed, transparent fee. Use energy in the cheap hours and you save.",
        price: "≈ €58",
        unit: "/month electricity",
        ticks: [
          "No contract length: leave whenever you like",
          "Just €0.012/kWh on top of the market price",
          "See tomorrow’s prices every day from 13:00",
        ],
        status: "No contract length",
        cta: "Get your price",
      },
      fixed: {
        eyebrow: "Steady price",
        name: "Fox Fixed",
        text: "One price per kWh, at every hour, for 12 months. You know what you’ll pay each month, whatever the market does.",
        price: "€61",
        unit: "/month electricity",
        ticks: [
          "€0.129/kWh, day and night",
          "Ideal if you use energy at any time of day",
          "After 12 months you choose: renew or move to indexed",
        ],
        status: "Price fixed for 12 months",
        cta: "Get your price",
      },
      footnote: "Typical home: 2,900 kWh of electricity a year with 4.6 kW, and 8,200 kWh of gas. VAT included.",
      footnoteLink: "See all prices and terms",
      notice: { title: "Provisional prices", text: "These are example prices while we prepare for launch. We’ll send you the final price before you sign anything." },
    },
    feature: {
      caption: "Example: tomorrow’s wholesale price, hour by hour (€/MWh)",
      chartLabel: "Example chart: the price is lowest around midday and highest in the evening",
      hint: "Green marks the 3 cheapest hours. Example data.",
      eyebrow: "Indexed tariff",
      title: ["Know tomorrow’s price ", "today."],
      lede: "Every day around 13:00 the wholesale market publishes the price for each hour of the next day. We show it in your account, so you can run the washing machine, dishwasher or electric car when power is cheapest.",
      ticks: [
        "Sunny hours are often cheapest thanks to solar",
        "You pay what energy costs, with no hidden margin",
        "Prices can go up or down: if you want certainty, pick fixed",
      ],
      cta: "I want indexed",
    },
    how: {
      // Approved copy (Jira OFXS-12): change it only through the PO.
      title: ["Switching will be ", "easy."],
      lede: "When we open in Spain, it’ll take just three steps.",
      steps: [
        { title: "Choose your tariff", text: "Take a look at our prices and pick the one that’s right for you." },
        { title: "Sign up online", text: "You’ll need your DNI or NIE, your bank details and the CUPS code from your bill." },
        { title: "We’ll do the rest", text: "We’ll handle the switch, and your electricity and gas will stay on. The only change you’ll notice is on your bill." },
      ],
    },
    why: {
      eyebrow: "Why Outfox",
      title: ["Built so you ", "understand", " what you pay."],
      cards: [
        { icon: "price", title: "Transparent pricing", text: "We show every part of your price: energy, power, network charges and taxes. No expiring offers or surprise rises." },
        { icon: "chat", title: "Real help", text: "Chat, email and social. Our assistant answers straight away, and a person from the team when you need one." },
        { icon: "account", title: "Your online account", text: "Bills, hourly usage, tomorrow’s prices and your details, all in one place." },
        { icon: "globe", title: "Proven in the UK", text: "Outfox already supplies energy to homes in the UK. Now we’re bringing the same approach to Spain." },
      ],
    },
    cta: {
      title: "Do you want to pay less with Outfox?",
      text: "Get your price now and we’ll tell you as soon as we open. No commitment.",
      button: "Get your price →",
    },
    // "Our story" section. {award}, {year}, {rating} and {count} are filled in from src/content/proof.js.
    story: {
      heading: "Started in the UK in 2017. Now coming to Spain.",
      intro: "We help thousands of UK homes pay less for their energy. Now we're bringing the same to Spain.",
      cta: "Read our story",
      slideshow: {
        label: "Photos of the Outfox Energy team",
        roleDescription: "carousel",
        imgAlt: "The Outfox Energy team in the UK",
        pause: "Pause slideshow",
        play: "Play slideshow",
        goTo: "Go to photo {n} of {total}",
      },
      cards: {
        price: {
          title: "Fair, clear prices",
          text: "{award} at the Uswitch Energy Awards {year} (small supplier, UK).",
        },
        trustpilot: {
          title: "Customer service people rate",
          text: "Excellent: {rating} out of 5 on Trustpilot from more than {count} UK customer reviews.",
        },
        uswitch: {
          title: "Award-winning in the UK",
          text: "Winner, {award} at the Uswitch Energy Awards {year} (small supplier).",
        },
      },
    },
    footer: {
      soon: "Coming soon",
      soonShort: "soon",
      follow: "Follow us",
      contact: "Contact us",
      columns: [
        {
          title: "Company",
          links: [
            { text: "About us", href: "about" },
          ],
        },
        {
          title: "Legal",
          links: [
            { text: "Legal notice", href: "notice" },
            { text: "Privacy policy", href: "privacy" },
          ],
        },
      ],
      legal: "© 2026 EV-Parking S.L. · Outfox Energía is a brand of EV-Parking S.L.",
      miteco: "Supplier registered with MITECO:",
      mitecoPending: "no. pending",
    },
    chat: {
      label: "Chat with us",
      aria: "Open chat",
      panelLabel: "Talk to us",
      close: "Close",
      hello: "Hi there! 👋",
      weAre: "We’re Outfox Energía",
      note: "Chat opens as soon as we launch. Until then, we’re here:",
      email: "Email",
      more: "More ways to contact us",
      moreText: "Social media, address and complaints",
    },
  },
};
