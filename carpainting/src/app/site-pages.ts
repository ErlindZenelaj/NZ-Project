export const siteOrigin = 'https://autongjyrosjenaseri.com';
export const businessName = 'Auto Ngjyrosje Naseri';
export const workshopLocation = 'Greikoc, Suharekë';
export const workshopPhone = '+38349491331';
export const workshopPhoneLabel = '+383 49 491 331';
export const workshopMap = 'https://www.google.com/maps?cid=1931164766515075536';
export const workshopDirections = 'https://www.google.com/maps/dir/?api=1&destination=Auto+Ngjyrosje+Naseri%2C+Greikoc%2C+Suharek%C3%AB';

export const sitePages = {
  home: {
    sq: {
      path: '/',
      title: 'Auto Ngjyrosje në Suharekë, Kosovë | Naseri',
      description: 'Ngjyrosje e pjesshme dhe e plotë, riparim karoserie dhe polirim veturash në Greikoc, Suharekë. Shiko punët dhe kërko ofertë nga Auto Ngjyrosje Naseri.',
    },
    en: {
      path: '/en/',
      title: 'Car Painting in Suharekë, Kosovo | Naseri',
      description: 'Partial and full car repainting, bodywork repair and polishing in Greikoc, Suharekë. See completed work and request a quote from Auto Ngjyrosje Naseri.',
    },
  },
  paint: {
    sq: {
      path: '/ngjyrosje-veturash/',
      title: 'Ngjyrosje e pjesshme dhe e plotë në Suharekë | Naseri',
      description: 'Ngjyrosje veturash në Greikoc, Suharekë. Mëso çka përfshin ngjyrosja e një paneli ose e gjithë veturës dhe çka ndikon në ofertë.',
    },
    en: {
      path: '/en/car-painting/',
      title: 'Partial and Full Car Repainting in Suharekë | Naseri',
      description: 'Car painting in Greikoc, Suharekë. Find out what a panel or full-body repaint involves, what affects the price and how to request a quote.',
    },
  },
} as const;

export type SiteLanguage = 'sq' | 'en';
export type SitePage = keyof typeof sitePages;
