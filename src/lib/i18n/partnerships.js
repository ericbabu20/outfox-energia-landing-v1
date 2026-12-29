/**
 * Single source of truth for Outfox Energía partnerships.
 * Used by BOTH the About Us page (Section 7) and the Partnerships page (/es/colaboraciones, /en/partnerships).
 * To add a new partner (e.g. a future Spanish club), append one entry to PARTNERS below — no code changes needed.
 */

export const PARTNERSHIPS_ROUTES = {
  es: "/es/colaboraciones",
  en: "/en/partnerships",
};

/**
 * Config array of all club partnerships.
 * Every image slot accepts `src` + ES/EN `alt` + fallback `placeholderLabel`.
 * Set `src: null` on any slot to display the neutral grey placeholder until approved assets are supplied.
 */
export const PARTNERS = [
  {
    id: "exeter-chiefs",
    anchor: "exeter-chiefs",
    name: "Exeter Chiefs",
    ground: "Sandy Park",
    sport: {
      es: "Rugby",
      en: "Rugby",
    },
    role: {
      es: "Patrocinador principal de la camiseta y de la equipación de entrenamiento",
      en: "Main shirt and training kit sponsor",
    },
    summary: {
      es: "Estamos orgullosos de apoyar a los Chiefs como patrocinador principal de su camiseta y de su equipación de entrenamiento desde la temporada 2026/27.",
      en: "We're proud to be backing the Chiefs as their main shirt and training kit sponsor from the 2026/27 season.",
    },
    factsHeading: {
      es: "La colaboración",
      en: "The partnership",
    },
    facts: {
      es: [
        "Nuestro logo en la parte delantera de la camiseta del equipo masculino",
        "En las tres equipaciones de partido, en Sandy Park y fuera de casa",
        "En la equipación de entrenamiento, sesión tras sesión",
      ],
      en: [
        "Our logo on the front of the men's shirt",
        "On all three matchday kits, at Sandy Park and away",
        "On the training kit, session after session",
      ],
    },
    whyHeading: {
      es: "Por qué los Chiefs",
      en: "Why the Chiefs",
    },
    why: {
      es: [
        "Exeter Chiefs es un club que no tiene miedo de plantar cara a los grandes. Su ambición, su determinación y su compromiso con su comunidad reflejan cómo entendemos nosotros el sector de la energía.",
        "Fundado en 1871, ha llegado desde abajo hasta lo más alto: campeón de la Premiership en 2016/17 y 2019/20, campeón de Europa en 2020 y el único club de Inglaterra que ha ganado las cuatro categorías de la liga nacional.",
      ],
      en: [
        "Exeter Chiefs are a club that isn't afraid to challenge the competition. Their ambition, determination and commitment to their community reflect our own approach to the energy industry.",
        "Founded in 1871, they've climbed all the way to the top: Premiership champions in 2016/17 and 2019/20, European champions in 2020 and the only club in England to have won all four tiers of the domestic league.",
      ],
    },
    quote: {
      es: "«Un club que comparte nuestra convicción de que la gente merece algo mejor.»",
      en: "“A club that shares our belief that people deserve better.”",
      attribution: "Alec Bastian, CEO, Outfox Energy",
    },
    images: {
      card: {
        // TODO: needs approval — confirm final high-res Exeter Chiefs sponsorship photography
        src: "/assets/partner-exeter-chiefs.png",
        alt: {
          es: "Representantes de Outfox Energy y Exeter Chiefs en el estadio Sandy Park",
          en: "Outfox Energy and Exeter Chiefs representatives at Sandy Park stadium",
        },
        placeholderLabel: {
          es: "Imagen del patrocinio – pendiente",
          en: "Sponsorship image – pending",
        },
      },
      // About page card, 3-4 photos shown as a slideshow. A single photo is shown on its own, with no controls.
      // `objectPosition` is the part of a wide photo to keep in view. Falls back to `card` if absent.
      slides: [
        {
          src: "/assets/partner-exeter-connacht-1.jpg",
          objectPosition: "56% center",
          alt: {
            es: "Jugador de Exeter Chiefs con la camiseta de Outfox Energy haciendo girar el balón sobre un dedo",
            en: "Exeter Chiefs player in an Outfox Energy shirt spinning the ball on his finger",
          },
        },
        {
          src: "/assets/partner-exeter-connacht-2.jpg",
          objectPosition: "42% center",
          alt: {
            es: "La mascota de Exeter Chiefs toca el tambor junto a los jugadores entre aficionados con banderas",
            en: "The Exeter Chiefs mascot drumming alongside players as fans wave flags",
          },
        },
        {
          src: "/assets/partner-exeter-connacht-3.jpg",
          objectPosition: "54% center",
          alt: {
            es: "Jugador de Exeter Chiefs y tres invitados en el campo con una camiseta firmada y enmarcada",
            en: "Exeter Chiefs player and three guests on the pitch with a framed, signed shirt",
          },
        },
      ],
      // Partnerships page: moving row of square photos under the partner. Leave it out and no row is shown.
      gallery: [
        {
          src: "/assets/partner-exeter-gallery-1.jpg",
          alt: {
            es: "Jugador de Exeter Chiefs corriendo con el balón mientras la afición lo celebra",
            en: "Exeter Chiefs player running with the ball as fans cheer",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-2.jpg",
          alt: {
            es: "Camisetas de Exeter Chiefs con el logotipo de Outfox Energy colgadas en el vestuario",
            en: "Exeter Chiefs shirts with the Outfox Energy logo hanging in the changing room",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-3.jpg",
          alt: {
            es: "Jugador de Exeter Chiefs haciendo girar el balón sobre un dedo",
            en: "Exeter Chiefs player spinning the ball on his finger",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-4.jpg",
          alt: {
            es: "Jugador de Exeter Chiefs avanzando con el balón entre dos rivales",
            en: "Exeter Chiefs player driving forward with the ball past two opponents",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-5.jpg",
          alt: {
            es: "La mascota de Exeter Chiefs toca el tambor entre aficionados con banderas",
            en: "The Exeter Chiefs mascot drumming between fans waving flags",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-6.jpg",
          alt: {
            es: "Jugadores de Exeter Chiefs calentando con la camiseta de Outfox Energy",
            en: "Exeter Chiefs players warming up in Outfox Energy shirts",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-7.jpg",
          alt: {
            es: "Jugador de Exeter Chiefs a punto de recibir un pase",
            en: "Exeter Chiefs player about to catch a pass",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-8.jpg",
          alt: {
            es: "Detalle de la camiseta con el logotipo de Outfox Energy y el escudo de Exeter Chiefs",
            en: "Close-up of the shirt with the Outfox Energy logo and the Exeter Chiefs crest",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-9.jpg",
          alt: {
            es: "Exeter Chiefs calentando delante de una grada llena",
            en: "Exeter Chiefs warming up in front of a full stand",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-10.jpg",
          alt: {
            es: "Jugador de Exeter Chiefs y tres invitados con una camiseta firmada y enmarcada",
            en: "Exeter Chiefs player and three guests with a framed, signed shirt",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-11.jpg",
          alt: {
            es: "Jugadores de Exeter Chiefs placando a un rival",
            en: "Exeter Chiefs players tackling an opponent",
          },
        },
        {
          src: "/assets/partner-exeter-gallery-12.jpg",
          alt: {
            es: "Jugadores de Exeter Chiefs corriendo juntos por el campo",
            en: "Exeter Chiefs players running together across the pitch",
          },
        },
      ],
      // Hero circle on the Partnerships page (kit photo). Falls back to `feature` if absent.
      hero: {
        src: "/assets/partner-exeter-jersey.jpg",
        alt: {
          es: "Camiseta de Outfox Energy con el escudo de Exeter Chiefs",
          en: "Outfox Energy kit with the Exeter Chiefs crest",
        },
        placeholderLabel: {
          es: "Foto de la equipación – pendiente",
          en: "Kit photo – pending",
        },
      },
      // `wide` shows the whole photo in a landscape frame, with the wide section layout (PartnerSpotlight.jsx).
      feature: {
        // TODO: needs approval — confirm final high-res photo
        src: "/assets/partner-exeter-handshake.jpg",
        wide: true,
        width: 1024,
        height: 682,
        alt: {
          es: "Representantes de Outfox Energy y Exeter Chiefs se dan la mano en el estadio Sandy Park",
          en: "Outfox Energy and Exeter Chiefs representatives shaking hands at Sandy Park stadium",
        },
        placeholderLabel: {
          es: "Foto de partido / equipación – pendiente",
          en: "Match / kit photo – pending",
        },
      },
      crest: {
        // TODO: needs approval — supply approved Exeter Chiefs club crest asset
        src: null,
        alt: {
          es: "Escudo de Exeter Chiefs",
          en: "Exeter Chiefs crest",
        },
        placeholderLabel: {
          es: "Escudo de Exeter Chiefs – pendiente",
          en: "Exeter Chiefs crest – pending",
        },
      },
    },
  },
  {
    id: "derby-county",
    anchor: "derby-county",
    name: "Derby County",
    ground: "Pride Park",
    sport: {
      es: "Fútbol",
      en: "Football",
    },
    role: {
      es: "Patrocinador de la espalda de la camiseta y del pantalón",
      en: "Back-of-shirt and shorts partner",
    },
    summary: {
      es: "Estamos orgullosos de apoyar a los Rams, un club que tenemos al lado de casa, en las East Midlands, y nuestro primer paso en el fútbol.",
      en: "We're proud to be backing the Rams, a club right on our doorstep in the East Midlands, and our first step into football.",
    },
    factsHeading: {
      es: "La colaboración",
      en: "The partnership",
    },
    facts: {
      es: [
        "Patrocinador principal en la espalda de la camiseta y en el pantalón del primer equipo masculino",
        "Presencia en el estadio Pride Park y en los canales digitales del club",
        "Temporada 2026/27, con opción de ampliar dos temporadas más",
      ],
      en: [
        "Primary partner on the back of the shirt and shorts for the men's first team",
        "Brand presence at Pride Park Stadium and across the club's channels",
        "2026/27 season, with an option to extend for two more",
      ],
    },
    whyHeading: {
      es: "Por qué Derby",
      en: "Why Derby",
    },
    why: {
      es: [
        "Outfox tiene sus raíces en las East Midlands, así que apoyar al Derby County es apoyar a una comunidad muy cercana. Los Rams tienen una afición fiel y apasionada que está con su equipo en lo bueno y en lo malo, y esa es justo la comunidad de la que queremos formar parte.",
        "Además, es nuestra forma de conocer a los aficionados de la zona y contarles cómo ayudamos a los hogares a pagar menos por su energía.",
      ],
      en: [
        "Outfox has its roots in the East Midlands, so backing Derby County means supporting a community close to home. The Rams have loyal, passionate fans who stick with their team through every high and low, and that's exactly the kind of community we want to be part of.",
        "It's also our chance to meet local supporters and show them how we help households pay less for their energy.",
      ],
    },
    quote: null,
    images: {
      card: {
        // TODO: needs approval — confirm final Derby County kit photography
        src: "/assets/partner-derby-county.jpg",
        alt: {
          es: "Equipación del Derby County con el logotipo de Outfox Energy en camiseta y pantalón",
          en: "Derby County kit featuring the Outfox Energy logo on back of shirt and shorts",
        },
        placeholderLabel: {
          es: "Imagen del patrocinio – pendiente",
          en: "Sponsorship image – pending",
        },
      },
      slides: [
        {
          src: "/assets/partner-derby-match-1.png",
          objectPosition: "center 25%",
          alt: {
            es: "Jugadores del Derby County con la camiseta de Outfox Energy celebrando un gol",
            en: "Derby County players in Outfox Energy shirts celebrating a goal",
          },
        },
        {
          // TODO: replace with a larger, clean photo (this one is small and has logos printed on it)
          src: "/assets/partner-derby-match-2.png",
          objectPosition: "center 60%",
          alt: {
            es: "Pride Park lleno, con vallas publicitarias de Outfox Energy junto al campo",
            en: "A full Pride Park with Outfox Energy pitchside advertising boards",
          },
        },
        {
          src: "/assets/partner-derby-county.jpg",
          objectPosition: "5% center",
          alt: {
            es: "Camiseta blanca y pantalón negro del Derby County con el logotipo de Outfox Energy",
            en: "White Derby County shirt and black shorts with the Outfox Energy logo",
          },
        },
      ],
      // Hero circle: the same kit photo, moved so the whole logo on the white shirt fits in the circle.
      hero: {
        src: "/assets/partner-derby-county.jpg",
        objectPosition: "15% center",
        alt: {
          es: "Camiseta blanca del Derby County con el logotipo de Outfox Energy",
          en: "White Derby County shirt with the Outfox Energy logo",
        },
        placeholderLabel: {
          es: "Foto de la equipación – pendiente",
          en: "Kit photo – pending",
        },
      },
      feature: {
        // TODO: needs approval — confirm final 4:3 match/kit photo
        src: "/assets/partner-derby-county.jpg",
        objectPosition: "8% center",
        alt: {
          es: "Camiseta y pantalón del Derby County patrocinados por Outfox Energy",
          en: "Derby County shirt and shorts sponsored by Outfox Energy",
        },
        slides: [
          {
            src: "/assets/partner-derby-match-1.png",
            alt: {
              es: "Jugadores del Derby County con la camiseta de Outfox Energy celebrando un gol",
              en: "Derby County players in Outfox Energy shirts celebrating a goal",
            },
          },
          {
            src: "/assets/partner-derby-match-2.png",
            alt: {
              es: "Pride Park con vallas publicitarias de Outfox Energy junto al campo",
              en: "Pride Park with Outfox Energy pitchside advertising boards",
            },
          },
        ],
        placeholderLabel: {
          es: "Foto de partido / equipación – pendiente",
          en: "Match / kit photo – pending",
        },
      },
      crest: {
        // TODO: needs approval — supply approved Derby County club crest asset
        src: null,
        alt: {
          es: "Escudo de Derby County",
          en: "Derby County crest",
        },
        placeholderLabel: {
          es: "Escudo de Derby County – pendiente",
          en: "Derby County crest – pending",
        },
      },
    },
  },
];

export const partnershipsCopy = {
  es: {
    htmlLang: "es-ES",
    metaTitle: "Colaboraciones | Outfox Energía",
    metaDescription:
      "Exeter Chiefs en rugby y Derby County en fútbol: celebramos dos clubes con aficiones apasionadas y las ganas de plantar cara a los grandes que también nos mueven a nosotros.",
    hero: {
      eyebrow: "Colaboraciones",
      heading: "Orgullosos de jugar en equipo",
      subtitle:
        "Exeter Chiefs en rugby y Derby County en fútbol: dos clubes con historia, aficiones apasionadas y muchas ganas de competir. Estamos orgullosos de formar parte de su historia.",
      visualLabel: "Nuestros clubes colaboradores en el Reino Unido",
    },
    gallery: { label: "Fotos de {name}", pause: "Pausar fotos", play: "Reanudar fotos" },
    // TODO: needs approval — confirm which activities run at each club before launch
    fans: {
      heading: "Más que un logo en la camiseta",
      intro:
        "Desde experiencias únicas en los días de partido hasta acercar a los aficionados a la acción, queremos que nuestras colaboraciones vayan más allá del juego.",
      items: [
        {
          id: "matchday",
          title: "Días de partido",
          body: "Juegos, sorteos y mucha diversión con sello Outfox alrededor del estadio.",
          image: { src: null, alt: "Actividad de Outfox en un día de partido" },
        },
        {
          id: "fan-zone",
          title: "Zona de aficionados",
          body: "Actividades para seguidores de todas las edades antes del pitido inicial.",
          image: { src: null, alt: "Aficionados en la zona de Outfox" },
        },
        {
          id: "tickets",
          title: "Sorteo de entradas",
          body: "Oportunidades para que aficionados y clientes ganen entradas y vivan el partido de cerca.",
          image: { src: null, alt: "Ganadores de entradas de Outfox en el estadio" },
        },
        {
          id: "foxy",
          title: "Foxy en el estadio",
          body: "Nuestra mascota, Foxy, se pasa a saludar, hacerse fotos con los fans y animar a los equipos.",
          image: { src: null, alt: "Foxy, la mascota de Outfox, con aficionados" },
        },
      ],
    },
    shared: {
      heading: "Lo que compartimos",
      intro:
        "Igual que nuestros clubes plantan cara a sus rivales en el campo, nosotros plantamos cara al sector de la energía para que los hogares paguen un precio más justo.",
      items: [
        {
          id: "team-spirit",
          icon: "team",
          title: "Espíritu de equipo",
          body: "Las grandes cosas pasan cuando trabajamos juntos.",
        },
        {
          id: "ambition",
          icon: "ambition",
          title: "Ambición",
          body: "No nos da miedo plantar cara a los grandes ni subir el listón.",
        },
        {
          id: "people-first",
          icon: "people",
          title: "Las personas primero",
          body: "De los aficionados en la grada a los clientes en casa, las personas están en el centro de todo lo que hacemos.",
        },
      ],
    },
    spainCta: {
      heading: "Y ahora, España",
      // TODO: needs approval
      text: "Igual que en el Reino Unido, queremos formar parte de las comunidades a las que damos energía.",
      primaryLabel: "Conoce más sobre nosotros",
      secondaryLabel: "Calcula tu precio",
    },
  },
  en: {
    htmlLang: "en-GB",
    metaTitle: "Partnerships | Outfox Energía",
    metaDescription:
      "Exeter Chiefs in rugby and Derby County in football: celebrating two clubs with passionate fans and the same fight to challenge the competition that drives us.",
    hero: {
      eyebrow: "Partnerships",
      heading: "Proud to play as a team",
      subtitle:
        "Exeter Chiefs in rugby and Derby County in football: two clubs with real history, passionate fans and plenty of fight. We're proud to be part of their story.",
      visualLabel: "Our UK club partnerships",
    },
    gallery: { label: "{name} photos", pause: "Pause photos", play: "Play photos" },
    // TODO: needs approval — confirm which activities run at each club before launch
    fans: {
      heading: "More than a logo on a shirt",
      intro:
        "From exciting matchday experiences to bringing fans closer to the action, we're making our partnerships about more than just the game.",
      items: [
        {
          id: "matchday",
          title: "Matchday activations",
          body: "Games, giveaways and plenty of fox-themed fun around the ground on matchdays.",
          image: { src: null, alt: "Outfox matchday activation" },
        },
        {
          id: "fan-zone",
          title: "Fan zone fun",
          body: "Activities for supporters of all ages before kick-off.",
          image: { src: null, alt: "Supporters in the Outfox fan zone" },
        },
        {
          id: "tickets",
          title: "Ticket giveaways",
          body: "Chances for fans and customers to win tickets and see the action up close.",
          image: { src: null, alt: "Outfox ticket winners at the stadium" },
        },
        {
          id: "foxy",
          title: "Meet Foxy",
          body: "Our mascot Foxy drops by to meet fans, pose for photos and cheer the teams on.",
          image: { src: null, alt: "Foxy, the Outfox mascot, with supporters" },
        },
      ],
    },
    shared: {
      heading: "What we share",
      intro:
        "Just as our partner clubs challenge the competition on the pitch, we're challenging the energy industry to deliver better value for households.",
      items: [
        {
          id: "team-spirit",
          icon: "team",
          title: "Team spirit",
          body: "Great things happen when we work together.",
        },
        {
          id: "ambition",
          icon: "ambition",
          title: "Ambition",
          body: "We're not afraid to challenge the competition and raise the bar.",
        },
        {
          id: "people-first",
          icon: "people",
          title: "People first",
          body: "From fans in the stands to customers at home, people are at the heart of everything we do.",
        },
      ],
    },
    spainCta: {
      heading: "And now, Spain",
      // TODO: needs approval
      text: "Just as in the UK, we want to be part of the communities we power.",
      primaryLabel: "More about us",
      secondaryLabel: "Get your price",
    },
  },
};
