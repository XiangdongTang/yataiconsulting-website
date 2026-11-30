/**
 * Site-wide settings for the YATAI website.
 *
 * CONTACT DETAILS: these are intentionally left empty. Fill them in only with
 * real, confirmed company information. Any empty field is hidden on the site;
 * if all are empty, a "contact details coming soon" notice is shown instead.
 */
export const site = {
  domain: 'yataiconsulting.com',
  url: 'https://yataiconsulting.com',
  nameEn: 'YATAI INTERNATIONAL BUSINESS CONSULTING',
  nameZh: '雅泰国际商务咨询公司',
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

  contact: {
    email: '', // e.g. 'contact@yataiconsulting.com' — only once the mailbox exists
    phone: '', // e.g. '+84 ...' or '+86 ...'
    address: '',
    wechat: '',
    zalo: '',
  },
};

export type ContactKey = keyof typeof site.contact;

export const hasContactDetails = Object.values(site.contact).some((v) => v.trim() !== '');
