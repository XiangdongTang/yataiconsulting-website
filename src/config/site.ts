/**
 * Site-wide settings for the YATAI website.
 *
 * CONTACT DETAILS: confirmed by the company (George Tang, Dec 2026). Use only
 * real, confirmed company information. Any empty field is hidden on the site;
 * if all are empty, a "contact details coming soon" notice is shown instead.
 */
export const site = {
  domain: 'yataiconsulting.com',
  url: 'https://yataiconsulting.com',
  /** Brand name shown on the site. */
  nameEn: 'YATAI CONSULTING',
  /** Positioning line (hero and page titles). */
  positioning: 'Global Business Intelligence & Strategic Advisory',
  /** Homepage headline (decision 14). */
  headline: 'Navigate Global Change. Anticipate Business Risk. Seize Strategic Opportunities.',
  /** Brand message: footer and search descriptions (decision 14). */
  brandMessage: 'Understanding Global Change. Managing Business Risk. Creating Strategic Opportunities.',
  /** Hero description (Brief v2). */
  heroDescription:
    'We provide global business environment intelligence, policy risk analysis and strategic advisory to help organizations understand international developments, assess emerging risks and identify sustainable growth opportunities.',
  foundedYearForCopyright: null as number | null, // e.g. 2026 → "© 2026–2027"; null → current year only

  /**
   * Contact form endpoint. Leave empty until a real form backend exists
   * (e.g. a Formspree / Getform URL, or your own API). While empty, the form
   * tells visitors honestly that online submission is not active yet.
   */
  formEndpoint: '',

  /**
   * Web3Forms access key (https://web3forms.com). Not a secret — Web3Forms keys are meant to sit
   * in the page. When set, formEndpoint defaults to https://api.web3forms.com/submit and every
   * inquiry is emailed to the address the key was created for.
   */
  formAccessKey: '',

  /**
   * Photography. Leave empty until a licensed (or own) greyscale city photo is supplied;
   * empty values show a plain dark charcoal background instead. Paths are under public/,
   * e.g. '/images/photos/hero-skyline.jpg'.
   */
  photos: {
    hero: '',
    pageBanner: '',
    footer: '',
  },

  /**
   * Newsletter (decision 15): disabled until an external email service is selected and configured.
   * Set provider and formAction only then; while enabled is false no sign-up form is shown.
   */
  newsletter: {
    enabled: false,
    provider: '',
    formAction: '',
  },

  contact: {
    email: 'georgetang@yataiconsulting.com',
    phone: '+84 971 231 148 (Phone / WhatsApp)',
    address: 'L61, NB4 Street, My Xuan B1 - Conac Industrial Zone, Phu My Ward, Ho Chi Minh City, Vietnam',
    wechat: '',
    zalo: '+84 971 231 148',
  },
};

export type ContactKey = keyof typeof site.contact;

export const hasContactDetails = Object.values(site.contact).some((v) => v.trim() !== '');
