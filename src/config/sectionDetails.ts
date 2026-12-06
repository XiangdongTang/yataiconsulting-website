/**
 * Full body text for the section and division pages (V2.0).
 * Written as explanations of what each division follows and why it matters to international
 * business. It contains no client names, case studies, credentials or performance figures.
 */
export interface SectionDetail {
  overviewTitle: string;
  overview: string[];
  questionsTitle: string;
  questions: { title: string; text: string }[];
  approachTitle?: string;
  approach?: { title: string; text: string }[];
}

const method = [
  { title: 'Start from primary sources', text: 'Laws, decrees, official announcements and statistics come first. Secondary reporting is used to add context and is labelled as such.' },
  { title: 'Date and attribute everything', text: 'Every item shows when it was published, which sources it rests on and how far it has been verified, so readers can judge it for themselves.' },
  { title: 'Explain what it means for business', text: 'Each update closes with the practical question for companies: who is affected, from when, and what to check next.' },
  { title: 'Correct openly', text: 'When a policy changes or a detail turns out to be wrong, the item is updated and the change date is shown.' },
];

export const sectionDetails: Record<string, SectionDetail> = {
  insights: {
    overviewTitle: 'Research for decisions, not headlines',
    overview: [
      'International business now moves with policy as much as with markets. Tariffs, investment screening, export controls, carbon rules and industrial policy can change the cost and risk of a project within months. Global Insights collects our research on these shifts in one place.',
      'The library brings together short dated policy updates, market briefings and longer practical guides. Use the category filters and the search box to find what concerns your industry or market; every entry opens to its full text, sources and verification status.',
    ],
    questionsTitle: 'How to use this library',
    questions: [
      { title: 'Policy updates', text: 'Short, dated notes on a specific policy event, with links to the documents behind it and a line on what it means for business.' },
      { title: 'Practical guides', text: 'Longer explanations of recurring cross-border questions, such as company setup, market entry and rules of origin.' },
      { title: 'Market briefings', text: 'Country, sector and supply-chain analysis for companies investing, sourcing or selling across borders.' },
    ],
    approachTitle: 'Our research standards',
    approach: method,
  },

  'policy-risk': {
    overviewTitle: 'Why policy risk now shapes business strategy',
    overview: [
      'For companies working across borders, the most expensive surprises rarely come from customers or competitors. They come from a new tariff schedule, an export licence requirement, a change in investment approval rules or a carbon cost added at the border. These changes are public, but they are scattered across ministries, languages and formats.',
      'The Policy & Risk Monitor follows these changes in the markets that matter most to companies operating between China, Vietnam and the wider world: trade and tariff policy, investment rules, export controls, regulatory and compliance requirements, and the geopolitical developments behind them.',
      'Each update is short, dated and sourced. It states where the change applies, when it takes effect and how far the information has been verified, followed by a plain note on who should pay attention.',
    ],
    questionsTitle: 'Questions the monitor helps answer',
    questions: [
      { title: 'Does a new rule apply to my products or project?', text: 'Scope, thresholds and effective dates are stated for each update, with the source document linked for checking.' },
      { title: 'Is this final, or still a draft?', text: 'Updates distinguish proposals, adopted measures and rules already in force, and are revised when the status changes.' },
      { title: 'What should we check internally?', text: 'Each update ends with the practical next step: classification, licensing, documentation, supplier data or timing.' },
      { title: 'Where can I read the original?', text: 'Official sources are linked first; reputable secondary analysis is listed separately and labelled.' },
    ],
    approachTitle: 'How updates are prepared',
    approach: method,
  },

  industries: {
    overviewTitle: 'Three forces reshaping global industry',
    overview: [
      'The energy transition, climate regulation and artificial intelligence are changing where factories are built, which products can be sold where, and how companies compete. For manufacturers and traders, these are no longer separate topics: a battery plant decision depends on energy policy, carbon rules and automation at the same time.',
      'Our three industry divisions follow these forces from the practical side of operations: supply chains, compliance requirements, production costs and the skills companies need to adapt.',
    ],
    questionsTitle: 'What the industry divisions follow',
    questions: [
      { title: 'New Energy & Industrial Transformation', text: 'Solar, wind, storage, electric vehicles, charging infrastructure and the supply chains being rebuilt around them.' },
      { title: 'Environment, Climate & Sustainability', text: 'Carbon markets, border carbon measures, ESG reporting and the environmental requirements buyers pass down their supply chains.' },
      { title: 'AI & Global Business Transformation', text: 'How AI changes productivity, quality management, operations and the competitive position of companies and countries.' },
    ],
  },

  'new-energy': {
    overviewTitle: 'The energy transition is an industrial story',
    overview: [
      'Solar modules, batteries, inverters, electric vehicles and charging equipment are now among the most traded manufactured goods in the world. Their supply chains are moving across Asia and beyond, driven by cost, trade measures and local-content rules.',
      'This division follows that movement: where capacity is being built, which policies support or restrict it, and what it means for suppliers, investors and buyers. Particular attention goes to Southeast Asia, where new energy manufacturing and electrification projects are growing fast.',
    ],
    questionsTitle: 'Questions this division follows',
    questions: [
      { title: 'Where is new energy manufacturing moving?', text: 'Investment announcements, incentives and trade measures that change the location of production.' },
      { title: 'Which rules apply to new energy products?', text: 'Tariffs, anti-dumping measures, local-content requirements, standards and certification.' },
      { title: 'How fast is electrification happening locally?', text: 'Policies for electric vehicles, charging networks and grid connection in the markets we cover.' },
      { title: 'What does it mean for suppliers?', text: 'Component sourcing, quality requirements and the documentation buyers increasingly ask for.' },
    ],
  },

  'climate-sustainability': {
    overviewTitle: 'Climate rules are becoming trade rules',
    overview: [
      'Carbon pricing, border carbon measures and sustainability reporting are moving from voluntary commitments to legal requirements. For exporters, this means buyers ask for verified emissions data, supplier audits and proof of responsible production before they place orders.',
      'This division explains these requirements in practical terms: what a rule requires, who it covers, when it applies and what a manufacturer or trader needs to prepare. It follows carbon markets in Asia, international measures such as the EU Carbon Border Adjustment Mechanism, and the ESG standards that buyers pass along their supply chains.',
    ],
    questionsTitle: 'Questions this division follows',
    questions: [
      { title: 'Which carbon rules affect my exports?', text: 'Border carbon measures, product scope, thresholds and the data importers will request.' },
      { title: 'How do Asian carbon markets work?', text: 'Domestic emissions trading and carbon credit rules, covered sectors and compliance timelines.' },
      { title: 'What do buyers expect on ESG?', text: 'Supplier codes, social and environmental audits, and reporting standards used in international procurement.' },
      { title: 'Where should a factory start?', text: 'Measurement and records, energy use, documentation and the order in which to build them.' },
    ],
  },

  'ai-transformation': {
    overviewTitle: 'From AI headlines to operational change',
    overview: [
      'Artificial intelligence is changing how companies plan, produce, inspect, sell and serve customers. The gap between large companies and small and mid-sized manufacturers is widening, not because tools are unavailable, but because processes, data and skills are not ready for them.',
      'This division looks at AI from the operations floor: where it improves productivity and quality, which data and process foundations it needs, what regulations are emerging, and how AI changes international competition between manufacturing locations.',
    ],
    questionsTitle: 'Questions this division follows',
    questions: [
      { title: 'Where does AI pay off first?', text: 'Practical uses in quality management, documentation, planning, customer service and reporting.' },
      { title: 'What foundations are needed?', text: 'Standardised processes, clean data and clear responsibilities before tools are introduced.' },
      { title: 'Which rules are emerging?', text: 'AI, data and technology export regulations that affect companies working across borders.' },
      { title: 'How does AI change competition?', text: 'The effect of automation and AI on costs, skills and the location of production.' },
    ],
  },

  'market-intelligence': {
    overviewTitle: 'Know the market before you commit',
    overview: [
      'Most cross-border projects that run into trouble do so because of something that could have been checked earlier: a licence condition, a realistic cost of land or labour, a channel structure, a tariff line or a partner background. Market intelligence is the work of checking those things before money is committed.',
      'This division prepares country and sector analysis, investment environment reviews and supply-chain assessments for companies moving between China, Vietnam and international markets. Published briefings appear below; tailored research is available through our advisory services.',
    ],
    questionsTitle: 'Questions this division helps answer',
    questions: [
      { title: 'Is this market right for us?', text: 'Demand, competition, entry routes, regulation and realistic costs for a specific product or service.' },
      { title: 'Where should we locate?', text: 'Comparing provinces, industrial zones, logistics, labour availability and incentives.' },
      { title: 'How should we structure the supply chain?', text: 'Sourcing options, rules of origin, logistics routes and risk of disruption.' },
      { title: 'Who should we work with?', text: 'Partner, supplier and distributor screening before agreements are signed.' },
    ],
    approachTitle: 'Our research standards',
    approach: method,
  },

  events: {
    overviewTitle: 'Business exchange that leads to real cooperation',
    overview: [
      'Many international partnerships begin with a well-prepared meeting: a site visit, a matchmaking session or a small executive roundtable where the right people speak directly. This division organises and supports such exchanges between companies from China, Vietnam and other markets.',
      'Events are announced on this page only when they are confirmed, with date, location, agenda and registration details. Companies and organisations interested in co-hosting or joining a delegation are welcome to contact us.',
    ],
    questionsTitle: 'Types of activity',
    questions: [
      { title: 'Business delegations and site visits', text: 'Visits to industrial zones, factories and partners, with meeting programmes prepared in advance.' },
      { title: 'Investment and partner matchmaking', text: 'Pre-screened introductions between companies looking for investors, suppliers or distributors.' },
      { title: 'Executive roundtables and forums', text: 'Focused discussions on policy, industry transformation and market entry.' },
    ],
  },
};
