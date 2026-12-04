/**
 * The six business divisions (Brief v2) and the section pages that present them.
 * Focus areas are taken from Brief v2; one-line descriptions from plan section H.
 * Phase 2 adds live content listings to each page; until then each page states
 * plainly that its first publications are being prepared.
 */
export interface Division {
  number: string;
  name: string;
  shortName: string;
  href: string;
  summary: string;
}

export const divisions: Division[] = [
  {
    number: '01',
    name: 'Global Business Environment & Policy Risk',
    shortName: 'Environment & Policy Risk',
    href: '/policy-risk/',
    summary: 'Tracking the policy, trade and geopolitical shifts that change where and how companies can do business.',
  },
  {
    number: '02',
    name: 'New Energy & Industrial Transformation',
    shortName: 'New Energy & Industry',
    href: '/industries/new-energy/',
    summary: 'Following the energy transition and the industrial supply chains it is reshaping, from solar and storage to EV charging.',
  },
  {
    number: '03',
    name: 'Environment, Climate & Sustainability',
    shortName: 'Climate & Sustainability',
    href: '/industries/climate-sustainability/',
    summary: 'Explaining climate policy, carbon markets and ESG rules, and what they require of international business.',
  },
  {
    number: '04',
    name: 'AI & Global Business Transformation',
    shortName: 'AI & Transformation',
    href: '/industries/ai-transformation/',
    summary: 'Assessing how artificial intelligence is changing industries, productivity and international competition.',
  },
  {
    number: '05',
    name: 'International Trade & Investment Intelligence',
    shortName: 'Trade & Investment',
    href: '/market-intelligence/',
    summary: 'Market, country and supply-chain research for companies investing, sourcing or selling across borders.',
  },
  {
    number: '06',
    name: 'Global Business Exchange & Events',
    shortName: 'Exchange & Events',
    href: '/events/',
    summary: 'Business forums, executive networking and delegations, announced here when they are scheduled.',
  },
];

export interface SectionPage {
  path: string;
  /** Breadcrumb trail above this page (Home is added automatically). */
  parents?: { name: string; path: string }[];
  menuName: string;
  kicker: string;
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  focusTitle: string;
  focus: string[];
  /** Optional legend explaining what every published item shows. */
  itemFields?: { label: string; text: string }[];
  status: { title: string; text: string };
  related: { label: string; href: string }[];
  cta: { label: string; href: string };
}

const verification =
  'Verification status: Verified against official source / Reported by credible secondary sources / Developing, details may change / Analysis, YATAI view.';

export const sectionPages: Record<string, SectionPage> = {
  insights: {
    path: '/insights/',
    menuName: 'Global Insights',
    kicker: 'Global Insights',
    title: 'Research and analysis from our six business divisions',
    metaTitle: 'Global Insights | Research & Analysis | YATAI CONSULTING',
    description:
      'Research and analysis on the global business environment, policy risk, new energy, climate, AI and international markets from YATAI CONSULTING.',
    lead: 'Global Insights brings together our research on the international business environment, policy risk, industry transformation and markets. Every item shows its publication date, sources and verification status.',
    focusTitle: 'What you will find here',
    focus: [
      'Global business environment analysis',
      'Policy and risk assessments',
      'New energy and industrial transformation',
      'Climate, environment and sustainability',
      'AI and global business transformation',
      'International trade and investment intelligence',
    ],
    status: {
      title: 'Research library in preparation',
      text: 'New research from the six divisions will appear here as it is published. The guides below are earlier practical articles on cross-border business.',
    },
    related: [
      { label: 'Policy & Risk Monitor', href: '/policy-risk/' },
      { label: 'Industries', href: '/industries/' },
      { label: 'Market Intelligence', href: '/market-intelligence/' },
    ],
    cta: { label: 'Talk to an Advisor', href: '/contact/' },
  },

  'policy-risk': {
    path: '/policy-risk/',
    menuName: 'Policy & Risk',
    kicker: 'Division 01 · Global Business Environment & Policy Risk',
    title: 'Policy & Risk Monitor',
    metaTitle: 'Policy & Risk Monitor | Trade Policy, Regulation & Country Risk | YATAI CONSULTING',
    description:
      'Policy and risk updates on trade policy, tariffs, investment restrictions, regulation, geopolitics and country risk, each with date, source and country or region.',
    lead: 'Tracking the policy, trade and geopolitical shifts that change where and how companies can do business, with the date, source and country or region of every update.',
    focusTitle: 'What the monitor covers',
    focus: [
      'International trade policy',
      'Tariffs and trade restrictions',
      'Geopolitical developments',
      'Investment restrictions and regulations',
      'Regulatory and compliance changes',
      'Country and regional risk',
      'Cross-border business risks',
      'Global economic developments',
    ],
    itemFields: [
      { label: 'Date', text: 'When the update was published, plus the effective date of the policy where known.' },
      { label: 'Source', text: 'The official document or publication it is based on, linked.' },
      { label: 'Country or region', text: 'Where the change applies.' },
      { label: 'Risk type and status', text: 'For example trade and tariffs or investment rules; proposed, enacted or in force.' },
      { label: 'Verification', text: verification },
    ],
    status: {
      title: 'First updates in preparation',
      text: 'The first Policy & Risk updates are being prepared. Updates are general information, not legal, tax or investment advice.',
    },
    related: [
      { label: 'Business Consulting', href: '/services/consulting/' },
      { label: 'Cross-border Services', href: '/services/cross-border/' },
      { label: 'Market Intelligence', href: '/market-intelligence/' },
    ],
    cta: { label: 'Discuss a policy risk', href: '/contact/' },
  },

  industries: {
    path: '/industries/',
    menuName: 'Industries',
    kicker: 'Industries',
    title: 'Industry intelligence',
    metaTitle: 'Industries | New Energy, Climate & AI | YATAI CONSULTING',
    description:
      'Industry intelligence from YATAI CONSULTING on new energy and industrial transformation, climate and sustainability, and AI and global business transformation.',
    lead: 'Three divisions follow the forces reshaping global industry: the energy transition, climate and sustainability rules, and artificial intelligence.',
    focusTitle: 'Our industry divisions',
    focus: [],
    status: {
      title: 'First publications in preparation',
      text: 'Industry research will appear on each division page as it is published, with dates, sources and verification status.',
    },
    related: [
      { label: 'Market Expansion', href: '/services/market-expansion/' },
      { label: 'Trade & Supply Chain', href: '/services/trade-supply-chain/' },
    ],
    cta: { label: 'Talk to an Advisor', href: '/contact/' },
  },

  'new-energy': {
    path: '/industries/new-energy/',
    parents: [{ name: 'Industries', path: '/industries/' }],
    menuName: 'New Energy',
    kicker: 'Division 02',
    title: 'New Energy & Industrial Transformation',
    metaTitle: 'New Energy & Industrial Transformation | YATAI CONSULTING',
    description:
      'Intelligence on renewable energy, solar and wind, energy storage, electric vehicles, charging infrastructure and industrial supply-chain transformation.',
    lead: 'Following the energy transition and the industrial supply chains it is reshaping, from solar and storage to EV charging.',
    focusTitle: 'What this division covers',
    focus: [
      'Renewable energy',
      'Solar and wind power',
      'Energy storage',
      'Electric vehicles',
      'Charging infrastructure',
      'Global energy transition',
      'Industrial supply chain transformation',
    ],
    status: {
      title: 'First publications in preparation',
      text: 'New Energy research will appear here as it is published, with dates, sources and verification status.',
    },
    related: [
      { label: 'Market Expansion', href: '/services/market-expansion/' },
      { label: 'Trade & Supply Chain', href: '/services/trade-supply-chain/' },
    ],
    cta: { label: 'Talk to an Advisor', href: '/contact/' },
  },

  'climate-sustainability': {
    path: '/industries/climate-sustainability/',
    parents: [{ name: 'Industries', path: '/industries/' }],
    menuName: 'Climate & Sustainability',
    kicker: 'Division 03',
    title: 'Environment, Climate & Sustainability',
    metaTitle: 'Environment, Climate & Sustainability | YATAI CONSULTING',
    description:
      'Intelligence on climate policy, carbon emissions and carbon markets, ESG, environmental regulation, green trade requirements and sustainable business strategy.',
    lead: 'Explaining climate policy, carbon markets and ESG rules, and what they require of international business.',
    focusTitle: 'What this division covers',
    focus: [
      'Climate policies',
      'Carbon emissions and carbon markets',
      'ESG developments',
      'Environmental regulations',
      'Green trade requirements',
      'Sustainable business strategies',
    ],
    status: {
      title: 'First publications in preparation',
      text: 'Climate and sustainability research will appear here as it is published, with dates, sources and verification status.',
    },
    related: [
      { label: 'Trade & Supply Chain', href: '/services/trade-supply-chain/' },
      { label: 'Operations Consulting', href: '/services/operations-consulting/' },
    ],
    cta: { label: 'Talk to an Advisor', href: '/contact/' },
  },

  'ai-transformation': {
    path: '/industries/ai-transformation/',
    parents: [{ name: 'Industries', path: '/industries/' }],
    menuName: 'AI & Transformation',
    kicker: 'Division 04',
    title: 'AI & Global Business Transformation',
    metaTitle: 'AI & Global Business Transformation | YATAI CONSULTING',
    description:
      'Intelligence on AI developments, their impact on global industries, enterprise AI transformation, productivity, international competition and new business models.',
    lead: 'Assessing how artificial intelligence is changing industries, productivity and international competition.',
    focusTitle: 'What this division covers',
    focus: [
      'Artificial intelligence developments',
      "AI's impact on global industries",
      'Enterprise AI transformation',
      'AI-driven productivity',
      'AI and international competition',
      'Emerging business models',
    ],
    status: {
      title: 'First publications in preparation',
      text: 'AI and technology research will appear here as it is published, with dates, sources and verification status.',
    },
    related: [
      { label: 'Operations Consulting', href: '/services/operations-consulting/' },
      { label: 'Business Consulting', href: '/services/consulting/' },
    ],
    cta: { label: 'Talk to an Advisor', href: '/contact/' },
  },

  'market-intelligence': {
    path: '/market-intelligence/',
    menuName: 'Market Intelligence',
    kicker: 'Division 05 · International Trade & Investment Intelligence',
    title: 'International Market Intelligence',
    metaTitle: 'International Market Intelligence | Trade & Investment | YATAI CONSULTING',
    description:
      'Country and regional analysis, overseas investment environments, supply-chain strategy, cross-border trade and market entry assessments from YATAI CONSULTING.',
    lead: 'Market, country and supply-chain research for companies investing, sourcing or selling across borders.',
    focusTitle: 'What this division covers',
    focus: [
      'International market research',
      'Overseas investment environments',
      'Global supply chain strategies',
      'Cross-border trade',
      'Market entry assessments',
      'International business opportunities',
    ],
    status: {
      title: 'First analyses in preparation',
      text: 'Country and regional analyses and research reports will appear here as they are published, each with its date and sources.',
    },
    related: [
      { label: 'Market Expansion', href: '/services/market-expansion/' },
      { label: 'Investing in Vietnam', href: '/services/china-to-vietnam/' },
      { label: 'Entering China', href: '/services/vietnam-to-china/' },
    ],
    cta: { label: 'Talk to an Advisor', href: '/contact/' },
  },

  events: {
    path: '/events/',
    menuName: 'Events & Networking',
    kicker: 'Division 06 · Global Business Exchange & Events',
    title: 'Events & Networking',
    metaTitle: 'Events & Networking | YATAI CONSULTING',
    description:
      'Business forums, executive networking, investment matchmaking, industry conferences and business delegations from YATAI CONSULTING, announced when scheduled.',
    lead: 'Business forums, executive networking and delegations, announced here when they are scheduled.',
    focusTitle: 'Activities this division covers',
    focus: [
      'International business forums',
      'Executive networking',
      'Investment matchmaking',
      'Industry conferences',
      'Business delegations',
      'International cooperation activities',
    ],
    status: {
      title: 'No events are scheduled at the moment',
      text: 'Upcoming events will be announced here with their date, location and registration details. To hear about them, or to propose a partnership, contact us.',
    },
    related: [{ label: 'Contact', href: '/contact/' }],
    cta: { label: 'Register your interest', href: '/contact/' },
  },
};
