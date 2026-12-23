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
    sport: {
      es: "Rugby",
      en: "Rugby",
    },
    summary: {
      es: "Patrocinador principal de la camiseta del equipo masculino y de la equipación de entrenamiento desde la temporada 2026/27.",
      en: "Front-of-shirt partner for the men's squad and training kit sponsor from the 2026/27 season.",
    },
    factsHeading: {
      es: "La colaboración",
      en: "The partnership",
    },
    facts: {
      es: [
        "Patrocinador principal de la camiseta del equipo masculino",
        "Patrocinador oficial de la equipación de entrenamiento",
        "Desde la temporada 2026/27",
        "Nuestro logo en las tres equipaciones de partido masculinas, en Sandy Park y fuera de casa",
      ],
      en: [
        "Front-of-shirt partner for the men's squad",
        "Official training kit sponsor",
        "From the 2026/27 season",
        "Our logo on all three men's matchday kits, at Sandy Park and away",
      ],
    },
    aboutHeading: {
      es: "Sobre el club",
      en: "About the club",
    },
    about: {
      es: "Fundado en 1871, el Exeter Rugby Club es una de las grandes historias del rugby inglés. Campeón de la Premiership en 2016/17 y 2019/20 y de la European Rugby Champions Cup en 2020, es el único club de Inglaterra que ha ganado las cuatro categorías de la liga nacional.",
      en: "Founded in 1871, Exeter Rugby Club is one of English rugby's great success stories. Premiership champions in 2016/17 and 2019/20 and European Rugby Champions Cup winners in 2020, they are the only club in England to have won all four tiers of the domestic league.",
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
      feature: {
        // TODO: needs approval — confirm final high-res 4:3 match/kit photo
        src: "/assets/partner-exeter-chiefs.png",
        alt: {
          es: "Colaboración entre Outfox Energy y Exeter Chiefs en Sandy Park",
          en: "Outfox Energy and Exeter Chiefs partnership at Sandy Park",
        },
        slides: [
          {
            src: "/assets/partner-exeter-match-1.png",
            alt: {
              es: "Jugador de Exeter Chiefs con la camiseta de Outfox Energy recogiendo el balón",
              en: "Exeter Chiefs player in the Outfox Energy shirt gathering the ball",
            },
          },
          {
            src: "/assets/partner-exeter-match-2.png",
            alt: {
              es: "Jugador de Exeter Chiefs con la camiseta de Outfox Energy a punto de patear",
              en: "Exeter Chiefs player in the Outfox Energy shirt lining up a kick",
            },
          },
        ],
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
    sport: {
      es: "Fútbol",
      en: "Football",
    },
    summary: {
      es: "Patrocinador principal de la espalda de la camiseta y del pantalón del primer equipo masculino.",
      en: "Back-of-shirt and shorts primary partner for the men's first team.",
    },
    factsHeading: {
      es: "La colaboración",
      en: "The partnership",
    },
    facts: {
      es: [
        "Patrocinador principal de la espalda de la camiseta y del pantalón del primer equipo masculino",
        "Presencia en el estadio Pride Park y en los canales digitales del club",
        "Durante la temporada 2026/27, con opción de ampliar dos temporadas más",
        "Nuestra primera colaboración en el fútbol",
      ],
      en: [
        "Back-of-shirt and shorts primary partner for the men's first team",
        "Brand presence at Pride Park Stadium and across the club's media channels",
        "For the 2026/27 season, with an option to extend for two more seasons",
        "Our first football partnership",
      ],
    },
    aboutHeading: {
      es: "Por qué Derby",
      en: "Why Derby",
    },
    about: {
      es: "Outfox tiene sus raíces en las East Midlands, así que apoyar a un club local con tanta afición era el paso natural. Para nosotros es una forma de acercarnos a los seguidores y contarles cómo ayudamos a nuestros clientes a pagar menos por su energía.",
      en: "Outfox has its roots in the East Midlands, so backing a much-loved local club was a natural step. It's a way to get closer to supporters and show them how we help our customers pay less for their energy.",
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
      feature: {
        // TODO: needs approval — confirm final 4:3 match/kit photo
        src: "/assets/partner-derby-county.jpg",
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
      "En el Reino Unido apoyamos a Exeter Chiefs en rugby y Derby County en fútbol: clubes que comparten nuestra ambición y ponen a las personas primero.",
    hero: {
      eyebrow: "Colaboraciones",
      heading: "Orgullosos de jugar en equipo",
      subtitle:
        "En el Reino Unido apoyamos a dos clubes con mucha historia: Exeter Chiefs en rugby y Derby County en fútbol. Comparten nuestra forma de ser: competir con ambición y poner a las personas primero.",
      visualLabel: "Nuestros clubes colaboradores en el Reino Unido",
    },
    shared: {
      heading: "Lo que compartimos",
      items: [
        {
          id: "team-spirit",
          icon: "team",
          title: "Espíritu de equipo",
          body: "Grandes resultados se consiguen juntos, dentro y fuera del campo.",
        },
        {
          id: "ambition",
          icon: "ambition",
          title: "Ambición",
          body: "Como los clubes que apoyamos, nos gusta competir para ganar.",
        },
        {
          id: "people-first",
          icon: "people",
          title: "Las personas primero",
          body: "Aficionados o clientes, las personas están en el centro de todo.",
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
      "In the UK we back Exeter Chiefs in rugby and Derby County in football — two historic clubs that share our ambition and put people first.",
    hero: {
      eyebrow: "Partnerships",
      heading: "Proud to play as a team",
      subtitle:
        "In the UK we back two clubs with real history: Exeter Chiefs in rugby and Derby County in football. They share how we work: compete with ambition and put people first.",
      visualLabel: "Our UK club partnerships",
    },
    shared: {
      heading: "What we share",
      items: [
        {
          id: "team-spirit",
          icon: "team",
          title: "Team spirit",
          body: "Great results are won together, on and off the pitch.",
        },
        {
          id: "ambition",
          icon: "ambition",
          title: "Ambition",
          body: "Like the clubs we back, we compete to win.",
        },
        {
          id: "people-first",
          icon: "people",
          title: "People first",
          body: "Fans or customers, people come first in everything we do.",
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
