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
   * V2.0 inquiry backend (Cloudflare Worker + D1). When set, the form posts here and shows
   * "sent" only after the server confirms the inquiry was saved, with its inquiry number.
   * Fill in after the Worker is deployed, e.g. 'https://yatai-backend.<subdomain>.workers.dev/api/inquiries'.
   * While empty, the form hands the completed inquiry to WhatsApp or email (previous behaviour).
   */
      inquiryApi: 'https://yatai-backend.georgetxd.workers.dev/api/inquiries',

  /** Cloudflare Turnstile site key (optional anti-spam check; public, not a secret). Empty = off. */
  turnstileSiteKey: '',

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
   * Homepage hero slides. Each slide may name a licensed photo under public/ (e.g.
   * '/images/photos/port.jpg'); without one, the animated global-network background is shown.
   * heroVideo: optional MP4 (muted loop) under public/, shown behind the slides when set.
   */
  heroVideo: '',
  heroSlides: [
    {
      label: 'Global Business Intelligence',
      title: 'Navigate Global Change. Anticipate Business Risk. Seize Strategic Opportunities.',
      photo: '',
    },
    {
      label: 'Policy & Risk Monitor',
      title: 'Dated, sourced and verified updates on the policies that move international business.',
      photo: '',
    },
    {
      label: 'China · Vietnam · Global',
      title: 'Practical advisory for companies investing, sourcing and selling across borders.',
      photo: '',
    },
  ],

  /** WhatsApp number in international format, digits only (used for wa.me links). */
  whatsapp: '84971231148',
  whatsappGreeting: 'Hello YATAI CONSULTING, I would like to ask about your advisory services.',

  /**
   * Figures shown with the count-up animation. Only confirmed, verifiable facts may be listed.
   * Founder figures confirmed by George Tang; division and service counts are counted from this site.
   */
  stats: [
    { value: 15, suffix: '+', label: 'Years in manufacturing and quality management', note: 'Founder' },
    { value: 12, suffix: '', label: 'Years of technology entrepreneurship', note: 'Founder' },
    { value: 6, suffix: '', label: 'Research and advisory divisions', note: 'YATAI CONSULTING' },
    { value: 8, suffix: '', label: 'Advisory service lines', note: 'YATAI CONSULTING' },
  ],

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

/**
 * Global Business Network map. Base: the registered office. Focus markets: the confirmed target
 * markets. Experience: countries where the founder has worked on business projects (confirmed by
 * George Tang). Edit or remove entries here; nothing else needs to change.
 */
export const networkMap = {
  base: { name: 'Ho Chi Minh City', country: 'Vietnam', lon: 106.7, lat: 10.8, role: 'Registered office' },
  points: [
    { name: 'China', lon: 113.3, lat: 23.1, kind: 'focus', note: 'Core market' },
    { name: 'South Korea', lon: 127.0, lat: 37.5, kind: 'experience', note: 'Founder project experience' },
    { name: 'United States', lon: -95.4, lat: 37.0, kind: 'experience', note: 'Founder project experience' },
    { name: 'Mexico', lon: -100.3, lat: 23.6, kind: 'experience', note: 'Founder project experience' },
    { name: 'Ethiopia', lon: 38.7, lat: 9.0, kind: 'experience', note: 'Founder project experience' },
  ],
} as const;
