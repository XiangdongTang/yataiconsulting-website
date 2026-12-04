/**
 * Main navigation (Brief v2, decisions of 4 Dec 2026).
 * Order and labels are fixed: HOME, ABOUT US, GLOBAL INSIGHTS, POLICY & RISK, INDUSTRIES,
 * MARKET INTELLIGENCE, EVENTS & NETWORKING, CONTACT.
 */
export interface NavItem {
  label: string;
  href: string;
  /** Optional sub-links (shown as a small dropdown on desktop and indented in the mobile menu). */
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about/',
    children: [
      { label: 'About YATAI', href: '/about/' },
      { label: 'Advisory Services', href: '/services/' },
    ],
  },
  { label: 'Global Insights', href: '/insights/' },
  { label: 'Policy & Risk', href: '/policy-risk/' },
  {
    label: 'Industries',
    href: '/industries/',
    children: [
      { label: 'New Energy & Industrial Transformation', href: '/industries/new-energy/' },
      { label: 'Environment, Climate & Sustainability', href: '/industries/climate-sustainability/' },
      { label: 'AI & Global Business Transformation', href: '/industries/ai-transformation/' },
    ],
  },
  { label: 'Market Intelligence', href: '/market-intelligence/' },
  { label: 'Events & Networking', href: '/events/' },
  { label: 'Contact', href: '/contact/' },
];

/** True when `current` (a URL path) is inside the section `href`. Home only matches itself. */
export function isActive(href: string, current: string): boolean {
  if (href === '/') return current === '/';
  if (href === '/about/' && current.startsWith('/services/')) return true;
  return current.startsWith(href);
}
