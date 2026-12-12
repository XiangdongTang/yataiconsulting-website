import type { PageSet } from './types';

const disclaimer = {
  type: 'note' as const,
  title: 'Please note',
  text: 'This page provides general information to help you understand typical processes and considerations. It is not legal, tax or investment advice. Regulations and approval requirements change over time — always confirm specific matters against the latest official rules and with qualified professionals.',
};

export const enPages: PageSet = {
  /* ------------------------------------------------------------------ */
  about: {
    title: 'About Us',
    metaTitle: 'About YATAI | International Business Advisory & Cross-border Services',
    description:
      'Meet YATAI International Business Consulting — a cross-border business advisory and enterprise services platform based in Vietnam, serving companies worldwide.',
    summary: 'Who we are, what we stand for and how we work.',
    hero: {
      kicker: 'About YATAI',
      title: 'Based in Vietnam, connected to the world',
      lead: 'YATAI International Business Consulting focuses on international business advisory and cross-border enterprise services. We help companies see the way forward in unfamiliar markets, avoid costly detours and establish themselves with confidence.',
      points: [
        'Specialists in Vietnam investment and cross-border business',
        'An international outlook for global markets',
        'One coordinated team from advisory to execution',
      ],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Who we are',
        title: 'A professional partner for cross-border growth',
        paragraphs: [
          'More and more companies are looking beyond their home market. International manufacturers are investing in Vietnam and expanding across Southeast Asia; Vietnamese businesses want to bring their products to international markets; and companies increasingly plan their supply chains and sales across several countries.',
          'The hardest part of cross-border business is rarely spotting the opportunity. It is dealing with information gaps, language and cultural differences, unfamiliar regulations and processes, and the lack of trusted local contacts. Our role is to break these uncertainties down, one by one, into a clear and workable plan of action.',
          'With Vietnam as our base and clients around the world, we provide international business consulting, investment and company setup assistance, cross-border trade and supply chain services, market research and expansion, and business operations consulting.',
        ],
        highlight: {
          title: 'Our positioning',
          items: [
            'International business advisory & cross-border enterprise services platform',
            'Vietnam investment and cross-border services at the core',
            'Serving companies from Vietnam and worldwide',
            'A results-focused, long-term partner',
          ],
        },
      },
      {
        type: 'cards',
        kicker: 'Mission & vision',
        title: 'What drives our work',
        columns: 3,
        items: [
          { title: 'Mission', text: 'To make cross-border business clearer, smoother and more dependable — so companies can enter new markets with less trial and error.' },
          { title: 'Vision', text: 'To become a trusted platform for international business, connecting opportunities across Vietnam and global markets.' },
          { title: 'Values', text: 'Professional, honest, practical and committed for the long term. We only promise what we can deliver, and we stand behind the quality of our work.' },
        ],
      },
      {
        type: 'cards',
        kicker: 'Our approach',
        title: 'How we create value for clients',
        intro: 'Every cross-border project is different. We start from your real objectives rather than from a ready-made template.',
        columns: 4,
        items: [
          { title: 'Understand first', text: 'Before recommending anything, we take time to understand your industry, resources, goals and constraints.' },
          { title: 'Be candid about risk', text: 'Risks matter as much as opportunities. We tell you openly where the difficulties and uncertainties lie.' },
          { title: 'Make it actionable', text: 'Recommendations must be executable — with clear steps, responsibilities, timing and resources.' },
          { title: 'Stay involved', text: 'We keep you updated as projects progress, and remain available for support after launch.' },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Who we serve',
        title: 'Companies we work with',
        groups: [
          { title: 'Companies investing in Vietnam', items: ['Planning to invest, build a factory or set up a company in Vietnam', 'Looking to grow in Vietnam and Southeast Asia', 'Searching for suppliers or partners in Vietnam', 'Rebalancing supply chains and production capacity'] },
          { title: 'Vietnamese companies', items: ['Exporting or selling products to international markets', 'Sourcing equipment, materials and supply chain partners abroad', 'Planning trade fairs or business trips abroad', 'Seeking international investment or partnerships'] },
          { title: 'International companies', items: ['Building operations across several countries', 'Researching and assessing entry into Asian markets', 'Needing coordinated business support across the region', 'Looking for a reliable execution partner in the region'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'How we work',
        title: 'A clear, transparent engagement process',
        items: [
          { title: 'Initial discussion', text: 'Your background, target markets, timeline and budget.' },
          { title: 'Diagnosis', text: 'Key issues, feasible routes and main risks.' },
          { title: 'Proposal', text: 'Scope of work, plan and deliverables.' },
          { title: 'Execution', text: 'Coordinating resources and reporting progress.' },
          { title: 'Review & support', text: 'Reviewing results and continued assistance as needed.' },
        ],
      },
    ],
    related: ['consulting', 'cross-border', 'contact'],
    cta: { title: 'Plan your cross-border growth with YATAI', text: 'Whether you are researching, preparing or ready to launch, we would be glad to hear about your plans.' },
  },

  /* ------------------------------------------------------------------ */
  consulting: {
    title: 'Business Consulting',
    metaTitle: 'International Business Consulting | Market Entry & Trade — YATAI',
    description:
      'International business consulting from YATAI: cross-border strategy, market entry assessment, international trade advisory, business planning and negotiation support for Vietnam and global markets.',
    summary: 'Cross-border strategy, market entry and international trade advisory.',
    hero: {
      kicker: 'International business consulting',
      title: 'Clear evidence and practical plans for cross-border decisions',
      lead: 'Before entering a new market, restructuring operations or partnering internationally, every company has to answer the same questions: where to go, how to do it, what it will take and where the risks are. Our consulting helps you think these through and plan properly.',
      points: [
        'Cross-border strategy and entry routes',
        'International trade and compliance essentials',
        'Business plans and feasibility analysis',
      ],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Overview',
        title: 'From an idea to a plan you can execute',
        paragraphs: [
          'Many cross-border projects run into trouble at the very beginning: objectives are vague, market judgments rest on scattered information, and the time and resources needed for execution are underestimated. Investing a little more time in advice and planning up front often saves a great deal of trial and error later.',
          'Our consulting starts from your actual situation and combines it with the realities and rules of the target market. The result is a structured assessment and a concrete action plan — which can lead directly into implementation support when you need it.',
        ],
        highlight: {
          title: 'Typical situations',
          items: [
            'Entering Vietnam or another overseas market for the first time',
            'Assessing an overseas investment or factory',
            'Changing your import or export model',
            'Preparing for negotiations with a foreign partner',
            'Getting an outside view on existing cross-border operations',
          ],
        },
      },
      {
        type: 'cards',
        kicker: 'Services',
        title: 'Our consulting services',
        columns: 3,
        items: [
          { title: 'Cross-border strategy', text: 'Define international objectives, priority markets and sequencing, and set out a phased growth roadmap.', points: ['Market prioritisation', 'Comparison of entry models', 'Phased goals and milestones'] },
          { title: 'Market entry assessment', text: 'Analyse demand, competition, channels and entry requirements to decide when and how to enter.', points: ['Industry and competitive landscape', 'Access and compliance essentials', 'Entry cost and timeline estimates'] },
          { title: 'International trade advisory', text: 'Review import and export processes, deal structures and common risks to make trade safer and more efficient.', points: ['Trade process and documents', 'Incoterms and payment methods', 'Rules of origin and tariff essentials'] },
          { title: 'Business plans & feasibility', text: 'Structure your business plan and test key assumptions to support investment and partnership decisions.', points: ['Business model review', 'Investment and return framework', 'Risk identification and mitigation'] },
          { title: 'Partnership & negotiation support', text: 'Prepare for cross-border partnership talks, with support on communication, negotiation points and meetings.', points: ['Partner background review', 'Negotiation preparation', 'Communication support'] },
          { title: 'Operations consulting', text: 'Practical recommendations on organisation, processes and management in cross-border businesses.', points: ['Managing overseas teams', 'Processes and policies', 'Localised operations'] },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Deliverables',
        title: 'What you receive',
        intro: 'Deliverables are tailored to each engagement. They commonly include:',
        groups: [
          { title: 'Analysis & insight', items: ['Market and industry summary', 'Opportunity and risk assessment', 'Comparison of entry options'] },
          { title: 'Plans & tools', items: ['Phased action plan', 'Key task list and timeline', 'Budget and resource framework'] },
          { title: 'Communication & next steps', items: ['Presentation and discussion session', 'Recommendations for implementation', 'Suggestions for local service partners'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Process',
        title: 'How a consulting engagement runs',
        items: [
          { title: 'Initial call', text: 'Understand the context and agree on scope.' },
          { title: 'Information gathering', text: 'Company data, market research and interviews.' },
          { title: 'Analysis', text: 'Key findings and options.' },
          { title: 'Delivery', text: 'Presenting results and agreeing next steps.' },
        ],
      },
      {
        type: 'faq',
        title: 'Business consulting FAQs',
        items: [
          { q: 'How are consulting fees set?', a: 'Fees depend on scope, workload and duration. After an initial conversation we provide a clear scope of work and fee proposal, and work begins only once both sides agree.' },
          { q: 'How long does a consulting project take?', a: 'A focused advisory topic may take a few weeks; multi-market research or complex investment assessments take longer. The timeline is set out in the proposal.' },
          { q: 'Can you help with implementation afterwards?', a: 'Yes. Consulting results can lead straight into company setup, market expansion or supply chain support — or you can execute in-house with our support as needed.' },
          { q: 'Will our information be kept confidential?', a: 'Yes. We treat all client business information as strictly confidential and can sign a non-disclosure agreement before work begins.' },
        ],
      },
    ],
    related: ['operations-consulting', 'market-expansion', 'cross-border'],
    cta: { title: 'Get your cross-border plan right from the start', text: 'Tell us which market and questions you are considering, and we will share an initial approach and recommendations.' },
  },

  /* ------------------------------------------------------------------ */
  'operations-consulting': {
    title: 'Operations Consulting',
    metaTitle: 'Business Operations Consulting | Overseas Subsidiaries — YATAI',
    description:
      'Operations consulting for cross-border businesses: overseas subsidiary governance, organisation and process design, localised operations and cross-cultural teamwork — helping overseas operations run smoothly.',
    summary: 'Overseas subsidiary management, processes and localisation.',
    hero: {
      kicker: 'Business operations consulting',
      title: 'Beyond setting up — keeping overseas operations running well',
      lead: 'Incorporating a company is only the start. How you manage the local team, connect processes and coordinate between headquarters and the subsidiary decides whether a cross-border business stays healthy. We help you build a management approach that works across borders.',
      points: [
        'Governance framework for overseas subsidiaries',
        'Organisation structure and roles',
        'Business processes and policies',
        'Cross-cultural communication and teamwork',
      ],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Common challenges',
        title: 'Management problems in cross-border operations',
        paragraphs: [
          'Many companies run into similar issues after setting up abroad: headquarters lacks visibility of local conditions and decisions take too long; expatriate managers and local staff struggle to communicate; policies copied from home do not work locally; and finance, purchasing and HR processes are poorly connected.',
          'Left unresolved, these issues turn into higher costs, lower efficiency and compliance risk. Operations consulting aims to balance headquarters control with local flexibility and to put in place a management system that is clear and workable.',
        ],
        highlight: {
          title: 'Does this sound familiar?',
          items: [
            'Limited visibility of the overseas company’s performance',
            'Friction between expatriate and local staff',
            'Policies that do not fit local conditions',
            'Poor hand-offs between departments',
            'High turnover in the local team',
          ],
        },
      },
      {
        type: 'cards',
        kicker: 'Services',
        title: 'Operations consulting services',
        columns: 3,
        items: [
          { title: 'Subsidiary governance', text: 'Clarify responsibilities, decision rights and reporting between headquarters and the subsidiary.', points: ['Delegation and approvals', 'Management reporting and dashboards', 'Key performance indicators'] },
          { title: 'Organisation & roles', text: 'Design a lean, effective structure and role definitions for your stage of growth.', points: ['Organisation chart', 'Job descriptions', 'Expatriate vs. local roles'] },
          { title: 'Processes & policies', text: 'Map core processes — purchasing, sales, finance, HR — and adapt policies to local conditions.', points: ['Core process maps', 'Policy framework', 'Internal control essentials'] },
          { title: 'Localisation', text: 'Understand local business practices, employment rules and management culture to operate more effectively.', points: ['Local business practices', 'Workforce management essentials', 'Managing local vendors'] },
          { title: 'Cross-cultural collaboration', text: 'Improve how Vietnamese and international teams communicate, reducing misunderstandings.', points: ['Communication routines', 'Cross-cultural guidance', 'Cross-border team support'] },
          { title: 'Operational review', text: 'Diagnose existing overseas operations, find root causes and set out an improvement plan.', points: ['Interviews and assessment', 'Prioritised issue list', 'Improvement roadmap'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Process',
        title: 'How operations consulting works',
        items: [
          { title: 'Assess', text: 'Interview headquarters and local teams.' },
          { title: 'Prioritise', text: 'Identify key issues and priorities.' },
          { title: 'Design', text: 'Organisation, process and policy improvements.' },
          { title: 'Implement', text: 'Support roll-out and track results.' },
        ],
      },
      {
        type: 'faq',
        title: 'Operations consulting FAQs',
        items: [
          { q: 'Our overseas company is small. Do we still need this?', a: 'Even small subsidiaries need clear responsibilities and basic processes. We tailor lean, practical solutions to your stage and avoid unnecessary complexity.' },
          { q: 'Will you manage day-to-day operations?', a: 'Our role is advisory and coaching: we help design and embed the right mechanisms, while your team stays responsible for daily management.' },
          { q: 'Can we work on just one specific issue?', a: 'Yes — for example, only the purchasing process or only reporting between headquarters and the subsidiary. We scope each topic separately.' },
        ],
      },
    ],
    related: ['consulting', 'vietnam-investment', 'about'],
    cta: { title: 'Help your overseas team run more smoothly', text: 'Tell us about the operational challenges you face abroad, and we will work out practical improvements together.' },
  },

  /* ------------------------------------------------------------------ */
  'cross-border': {
    title: 'Cross-border Services',
    metaTitle: 'Cross-border Enterprise Services | Vietnam & International — YATAI',
    description:
      'YATAI cross-border enterprise services: investment and company setup in Vietnam, international market research and expansion, and cross-border trade and supply chain support.',
    summary: 'Overview of Vietnam investment, market expansion and supply chain services.',
    hero: {
      kicker: 'Cross-border enterprise services',
      title: 'Cross-border services that help you land well',
      lead: 'Our cross-border services help companies invest and set up in Vietnam, trade and source across borders, and expand into international markets — from early assessment to on-the-ground execution.',
      points: [
        'Investment and company setup in Vietnam',
        'International market research and expansion',
        'Cross-border trade and supply chain',
        'Business visits and introductions',
      ],
    },
    blocks: [
      {
        type: 'cards',
        kicker: 'Service areas',
        title: 'Three cross-border service areas',
        intro: 'Choose the area that matches your direction of business to learn more.',
        columns: 3,
        items: [
          { title: 'Investing & setting up in Vietnam', text: 'Investment research, site visits, company setup support and post-launch compliance and operations.', points: ['Investment feasibility', 'Company setup process', 'Location and industrial park visits'] },
          { title: 'International market expansion', text: 'Target market research, entry strategy, channel and partner development, trade fairs and business visits.', points: ['Market and channel research', 'Entry strategy', 'Trade fairs and business visits'] },
          { title: 'Cross-border trade & supply chain', text: 'International trade processes, supplier sourcing and evaluation, logistics and supply chain optimisation.', points: ['Supplier sourcing and audits', 'Trade process and documents', 'Cross-border logistics'] },
        ],
      },
      {
        type: 'prose',
        kicker: 'Why Vietnam',
        title: 'Opportunities in Vietnam and beyond',
        paragraphs: [
          'Vietnam is a member of the Regional Comprehensive Economic Partnership (RCEP) and has signed numerous free trade agreements, making it both a production base and a growing consumer market.',
          'For international companies, Vietnam offers a young workforce, an open investment environment and a gateway to ASEAN. For Vietnamese companies, international markets offer new customers and partners. In every case, the key is choosing the right way in.',
        ],
        highlight: {
          title: 'What sets our cross-border service apart',
          items: [
            'Familiar with business conditions and etiquette in Vietnam',
            'Clear, direct communication with partners in each market',
            'Understanding of both outbound and inbound perspectives',
            'Able to coordinate resources across countries in parallel',
          ],
        },
      },
      {
        type: 'checklist',
        kicker: 'Common questions',
        title: 'What companies often ask us',
        groups: [
          { title: 'Investment & setup', items: ['What steps are needed to set up a company in Vietnam?', 'Which region suits our factory best?', 'Which licences does a foreign-invested company need?', 'What ongoing compliance applies after setup?'] },
          { title: 'Market & sales', items: ['Is there demand for our product in Vietnam or other target markets?', 'How do we find reliable distributors or buyers?', 'Which certifications or registrations are required?', 'Which trade fairs are worth attending?'] },
          { title: 'Trade & supply chain', items: ['How do we find and verify suppliers?', 'Sea, road or rail — which is best?', 'How can trade agreements reduce tariffs?', 'How do we control quality and delivery risk?'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Process',
        title: 'How cross-border projects move forward',
        items: [
          { title: 'Understand needs', text: 'Direction of business, target market and timeline.' },
          { title: 'Assess & plan', text: 'Research the market and route; build a workable plan.' },
          { title: 'Connect resources', text: 'Coordinate service providers and partners in each market.' },
          { title: 'Execute', text: 'Setup, visits, trade and other concrete tasks.' },
          { title: 'Ongoing support', text: 'Compliance, operations and expansion after launch.' },
        ],
      },
    ],
    related: ['vietnam-investment', 'market-expansion', 'trade-supply-chain'],
    cta: { title: 'Start your cross-border business', text: 'Tell us your direction and goals, and we will map out the most suitable cross-border route.' },
  },

  /* ------------------------------------------------------------------ */
  'vietnam-investment': {
    title: 'Investing in Vietnam',
    metaTitle: 'Investing & Setting Up a Company in Vietnam — YATAI',
    description:
      'YATAI helps international companies invest and set up in Vietnam: investment research, location and industrial park visits, company setup support, licensing guidance, bank accounts and post-launch compliance.',
    summary: 'Investment assessment, company setup and launch support in Vietnam.',
    hero: {
      kicker: 'Investment & company setup in Vietnam',
      title: 'Enter Vietnam with confidence, starting from a clear investment plan',
      lead: 'Vietnam is a key destination for companies expanding into Southeast Asia and diversifying their supply chains. We support every stage — investment assessment, site selection, company setup and the start of operations — so your project lands smoothly.',
      points: [
        'Investment environment and feasibility research',
        'On-site location and industrial park visits',
        'Support with the foreign-invested company setup process',
        'Compliance and operations support after launch',
      ],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Why Vietnam',
        title: 'Why companies look to Vietnam',
        paragraphs: [
          'Vietnam has a large population and a young workforce, has maintained solid economic growth, and has signed numerous free trade agreements. For manufacturers, traders, consumer brands and service businesses alike, Vietnam is both a production base and a growing consumer market.',
          'At the same time, Vietnam’s legal system, approval procedures, employment rules and business customs may differ significantly from those in your home market. Understanding these differences before investing — and planning time and resources accordingly — is essential to keeping a project on track.',
        ],
        highlight: {
          title: 'Common investment structures',
          items: [
            'A wholly foreign-owned company (e.g. a limited liability company)',
            'A joint venture with a Vietnamese partner',
            'Acquiring or buying into a Vietnamese company',
            'A representative office for early market research and liaison',
          ],
        },
      },
      {
        type: 'cards',
        kicker: 'Services',
        title: 'How we can help',
        columns: 3,
        items: [
          { title: 'Investment research', text: 'Industry policy, market conditions, cost structure and investment incentives, compiled into a basis for your decision.', points: ['Sector access and restrictions', 'Main cost components', 'Potentially applicable incentives'] },
          { title: 'Location & industrial parks', text: 'Shortlist regions and industrial parks against your sector, logistics, labour and cost needs, and arrange site visits.', points: ['Northern vs. southern regions', 'Industrial park information', 'Visit itinerary and meetings'] },
          { title: 'Company setup support', text: 'Map out the steps and documents for setting up a foreign-invested company, working alongside licensed professional firms.', points: ['Structure and shareholding advice', 'Document checklist and preparation', 'Coordination with law and accounting firms'] },
          { title: 'Pre-opening preparation', text: 'Company seal, bank accounts, tax registration and work permits for foreign staff after incorporation.', points: ['Bank and capital accounts', 'Tax and accounting arrangements', 'Work permit guidance for foreign staff'] },
          { title: 'Local service providers', text: 'Introductions to legal, tax, HR, logistics and premises providers to build your local team.', points: ['Professional service firms', 'Factories and offices', 'Recruitment and HR services'] },
          { title: 'Ongoing compliance & operations', text: 'Understand annual reporting, employment, import-export and other ongoing obligations, with operational advice.', points: ['Compliance reminders', 'Workforce management essentials', 'Operations consulting'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Typical process',
        title: 'General steps for a foreign-invested company in Vietnam',
        intro: 'This is a simplified overview. Actual steps and timing depend on your sector, investment size and location.',
        items: [
          { title: 'Pre-investment review', text: 'Choose the structure; confirm sector conditions, location and investment size.' },
          { title: 'Investment registration', text: 'Typically an Investment Registration Certificate (IRC) from the authority.' },
          { title: 'Enterprise registration', text: 'Obtain the Enterprise Registration Certificate (ERC) to incorporate.' },
          { title: 'Post-licensing steps', text: 'Company seal, bank accounts, tax registration and public disclosure.' },
          { title: 'Capital & licences', text: 'Contribute charter capital on time; obtain any sector licences.' },
          { title: 'Operations & compliance', text: 'Hiring, work permits for foreign staff, financial reporting.' },
        ],
      },
      disclaimer,
      {
        type: 'faq',
        title: 'Investing in Vietnam: FAQs',
        items: [
          { q: 'How long does it take to set up a foreign-invested company in Vietnam?', a: 'It depends on whether your sector is a conditional business line, how quickly documents are prepared and the authority’s processing time. Simple projects and those requiring sector licences differ significantly; we give a more specific estimate during the assessment.' },
          { q: 'Do we need a Vietnamese shareholder?', a: 'Most sectors allow 100% foreign ownership, but some restrict foreign ownership or impose conditions. The rules must be checked for your specific sector.' },
          { q: 'Should we choose northern or southern Vietnam?', a: 'The north and the south differ in logistics, supply chain links and labour markets; the south has a dynamic economy, strong ports and a large consumer market. The choice depends on your products, customers, supply chain and labour needs, ideally confirmed through site visits.' },
          { q: 'Can you handle all the licences for us?', a: 'We coordinate the overall process and support each step. Legal documents and government filings are handled together with licensed local law and accounting firms to ensure compliance.' },
        ],
      },
    ],
    related: ['trade-supply-chain', 'operations-consulting', 'market-expansion'],
    cta: { title: 'Planning to invest in Vietnam? Start with a full assessment', text: 'Share your industry, investment size and timeline, and we will help you map a workable route into Vietnam.' },
  },

  /* ------------------------------------------------------------------ */
  'trade-supply-chain': {
    title: 'Trade & Supply Chain',
    metaTitle: 'Cross-border Trade & Supply Chain Services — YATAI',
    description:
      'Cross-border trade and supply chain services: international trade advisory, supplier sourcing and evaluation, factory audits and quality follow-up, logistics planning, and rules of origin.',
    summary: 'Trade processes, supplier sourcing and cross-border logistics.',
    hero: {
      kicker: 'Cross-border trade & supply chain',
      title: 'Build a stable, reliable and cost-effective cross-border supply chain',
      lead: 'Whether you source internationally, manufacture in Vietnam or sell worldwide, a stable supply chain and sound trade processes directly affect your costs and delivery. We help you find the right suppliers and design sensible trade and logistics arrangements.',
      points: [
        'International trade advisory',
        'Supplier sourcing, evaluation and factory audits',
        'Cross-border logistics and transport options',
        'Rules of origin and preferential tariffs',
      ],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Background',
        title: 'Supply chain diversification brings new needs',
        paragraphs: [
          'More companies now run multi-country supply chains to spread risk, get closer to markets or reduce costs. That brings new management challenges: finding reliable suppliers in a new country, controlling quality and lead times, and designing cross-border transport and customs clearance.',
          'With Vietnam as our base — and support for sourcing and selling in global markets — we help you balance efficiency, cost and risk.',
        ],
        highlight: {
          title: 'Main transport options',
          items: [
            'Sea freight — for bulk and long-distance shipments',
            'Road — cross-border trucking with flexible lead times',
            'Rail — cross-border rail and multimodal routes',
            'Air freight — for high-value or urgent goods',
          ],
        },
      },
      {
        type: 'cards',
        kicker: 'Services',
        title: 'Trade and supply chain services',
        columns: 3,
        items: [
          { title: 'Trade process advisory', text: 'Review import and export procedures, contract terms, Incoterms, payment methods and documents to reduce transaction risk.', points: ['Contracts and Incoterms', 'Payment methods and risk', 'Import and export document checklist'] },
          { title: 'Supplier sourcing & evaluation', text: 'Find and shortlist suppliers in Vietnam and beyond against your specifications, capacity and quality needs.', points: ['Supplier shortlists', 'Initial background verification', 'Quotation and sample comparison'] },
          { title: 'Audits & quality follow-up', text: 'Coordinate factory audits, production follow-up and pre-shipment inspections to protect quality and delivery.', points: ['On-site factory audits', 'Production tracking', 'Pre-shipment inspection'] },
          { title: 'Cross-border logistics', text: 'Compare sea, road, rail and air options on time and cost, and coordinate logistics providers.', points: ['Transport mode comparison', 'Logistics provider introductions', 'Customs clearance coordination'] },
          { title: 'Origin & tariffs', text: 'Understand rules of origin and free trade agreement preferences to plan sourcing and product classification.', points: ['RCEP and other free trade agreements', 'Proof of origin guidance', 'Tariff cost estimates'] },
          { title: 'Supply chain optimisation', text: 'Review your current supply chain, identify cost and risk hotspots and propose diversification and improvements.', points: ['Current-state mapping', 'Risk identification', 'Multi-country footprint advice'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Process',
        title: 'How supply chain projects run',
        items: [
          { title: 'Confirm requirements', text: 'Product, volume, quality standards and delivery terms.' },
          { title: 'Source & shortlist', text: 'Identify and compare candidate suppliers.' },
          { title: 'Verify', text: 'Samples, factory audits and commercial terms.' },
          { title: 'Execute orders', text: 'Production, inspection, transport and clearance.' },
        ],
      },
      disclaimer,
      {
        type: 'faq',
        title: 'Trade & supply chain FAQs',
        items: [
          { q: 'Are you a trading company? Do you take a margin on goods?', a: 'No. YATAI acts as an advisor and service provider and charges agreed service fees. We help you build direct relationships with suppliers and logistics providers.' },
          { q: 'How can we tell whether a supplier is reliable?', a: 'Look at business licences, production capacity, quality systems, export track record, sample quality and on-site visits together. We can arrange verification and factory audits.' },
          { q: 'For cross-border shipments, is road or sea freight better?', a: 'It depends on the goods, volume, origin and destination, and time requirements. Road is flexible on lead time, sea suits large volumes, and rail balances cost and time on certain routes — each case needs a comparison.' },
        ],
      },
    ],
    related: ['vietnam-investment', 'market-expansion', 'consulting'],
    cta: { title: 'Strengthen your cross-border trade and supply chain', text: 'Tell us about your products and sourcing or sales needs, and we will design a suitable supply chain solution.' },
  },

  /* ------------------------------------------------------------------ */
  'market-expansion': {
    title: 'Market Expansion',
    metaTitle: 'International Market Research & Expansion — YATAI',
    description:
      'International market research and expansion: target market studies, competitor analysis, customer and channel research, entry strategy, distributor development and business introductions across Vietnam, ASEAN and beyond.',
    summary: 'Market research, entry strategy, channel development and introductions.',
    hero: {
      kicker: 'International market research & expansion',
      title: 'Solid market research behind every international move',
      lead: 'The risk in entering a new market usually comes from misjudging it. Through structured research we help you understand demand, competition and channels, then build a realistic plan for entry and growth — with a focus on Vietnam and ASEAN, and support for research worldwide.',
      points: ['Target market and industry research', 'Competitor and pricing analysis', 'Customer and channel research', 'Entry strategy and channel development'],
    },
    blocks: [
      {
        type: 'cards',
        kicker: 'Market research',
        title: 'International market research',
        intro: 'Depending on the decision at hand, research can be a quick market scan or an in-depth study.',
        columns: 4,
        items: [
          { title: 'Market overview', text: 'Market size, growth, policy environment and industry structure.' },
          { title: 'Competitor analysis', text: 'Key competitors, products, pricing, channels and marketing.' },
          { title: 'Customer research', text: 'Target customer profiles, buying behaviour and pain points.' },
          { title: 'Channel research', text: 'Distribution structure, retail and e-commerce, key intermediaries.' },
        ],
      },
      {
        type: 'cards',
        kicker: 'Market expansion',
        title: 'From strategy to execution',
        columns: 3,
        items: [
          { title: 'Market entry strategy', text: 'Define target segments, positioning, pricing and entry mode, with phased goals.', points: ['Segment selection', 'Positioning and pricing', 'Entry mode and pace'] },
          { title: 'Channel development', text: 'Find and screen distributors, agents, wholesalers and retail partners to build your sales channels.', points: ['Potential channel lists', 'Partnership terms advice', 'Meeting arrangements'] },
          { title: 'Introductions & market visits', text: 'Meetings with potential customers and partners, market visits and industry exchanges.', points: ['Business meetings', 'Market visit itineraries', 'Cross-border team support'] },
          { title: 'Trade fair support', text: 'Recommend relevant trade fairs in the target market and support preparation and follow-up.', points: ['Choosing fairs', 'Exhibition materials', 'Post-show lead follow-up'] },
          { title: 'Localised marketing advice', text: 'Adapt brand messaging, product materials and promotion to local customers.', points: ['Multilingual materials', 'Promotion channels', 'Digital marketing direction'] },
          { title: 'Performance review', text: 'Track market feedback and sales data, evaluate results and adjust strategy.', points: ['Periodic reviews', 'Issues and opportunities', 'Strategy adjustments'] },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Focus markets',
        title: 'Markets we focus on',
        groups: [
          { title: 'Vietnam', items: ['Manufacturing and industrial supply', 'Consumer goods and retail', 'Agriculture and food', 'Building materials and infrastructure-related industries'] },
          { title: 'ASEAN & global', items: ['Expanding across ASEAN from Vietnam', 'Assessing entry into Asian markets', 'Export planning for Europe, North America and beyond', 'Comparing and prioritising multiple markets'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Process',
        title: 'How research and expansion projects run',
        items: [
          { title: 'Frame the questions', text: 'Research objectives and key questions.' },
          { title: 'Research', text: 'Desk research, interviews and field work.' },
          { title: 'Strategy', text: 'Findings and entry or expansion strategy.' },
          { title: 'Expansion', text: 'Channels, introductions and tracking.' },
        ],
      },
      {
        type: 'faq',
        title: 'Market research & expansion FAQs',
        items: [
          { q: 'What sources does your research use?', a: 'Typically a mix of public data and industry reports, government and trade association information, interviews with companies and channel players, and field research where needed. Reports state their sources and limitations.' },
          { q: 'Can we commission research only, without expansion support?', a: 'Yes. Research and expansion can be engaged separately, and you decide the next steps based on the findings.' },
          { q: 'Do you guarantee customers or distributors?', a: 'We work hard to identify and introduce suitable partners, but whether a deal is made depends on your product’s competitiveness and the commercial terms. We do not make unrealistic promises.' },
        ],
      },
    ],
    related: ['consulting', 'vietnam-investment', 'trade-supply-chain'],
    cta: { title: 'Ready to open a new market?', text: 'Tell us about your product and target market, and we will design the right research and expansion plan.' },
  },

  /* ------------------------------------------------------------------ */
  resources: {
    title: 'Business Resources',
    metaTitle: 'Business Resources & Partners | Cross-border Network — YATAI',
    description:
      'YATAI business resources and partnerships: introductions to cross-border service providers, our partner programme, official Vietnam information sources, and a practical cross-border readiness checklist.',
    summary: 'Service introductions, partner programme and practical information.',
    hero: {
      kicker: 'Business resources & partners',
      title: 'Connect with reliable resources and get more done across borders',
      lead: 'Cross-border projects depend on legal, tax, logistics, industrial property, HR and other professional services. We help companies find suitable providers — and we welcome professional firms that would like to partner with us.',
      points: ['Introductions to professional services', 'Partner programme', 'Official Vietnam sources', 'Cross-border readiness checklist'],
    },
    blocks: [
      {
        type: 'cards',
        kicker: 'Resource introductions',
        title: 'Types of resources we help you reach',
        intro: 'Depending on your project, we help you find, compare and connect with the following types of providers. You choose and contract with providers directly.',
        columns: 4,
        items: [
          { title: 'Legal services', text: 'Company setup, contracts, employment and intellectual property.' },
          { title: 'Accounting & tax', text: 'Bookkeeping, tax filing, audit and compliance.' },
          { title: 'Logistics & customs', text: 'International freight, cross-border trucking, warehousing and customs brokerage.' },
          { title: 'Industrial parks & premises', text: 'Industrial parks, ready-built factories, warehouses and offices.' },
          { title: 'Human resources', text: 'Recruitment, staffing, payroll and HR outsourcing.' },
          { title: 'Inspection & certification', text: 'Factory audits, product inspection, testing and certification bodies.' },
          { title: 'Translation & localisation', text: 'Introductions to business translation and interpreting providers.' },
          { title: 'Marketing & exhibitions', text: 'Trade fair services, brand design and digital marketing.' },
        ],
      },
      {
        type: 'prose',
        kicker: 'Partner programme',
        title: 'Professional firms are welcome to partner with us',
        paragraphs: [
          'YATAI welcomes professional service firms in Vietnam and other markets to work with us — including law firms, accounting firms, logistics companies, industrial parks, HR agencies, inspection and certification bodies, translation providers and marketing agencies.',
          'We value professional capability, service quality and integrity. Through partnership we aim to give clients a more complete and dependable cross-border service, while bringing new business opportunities to our partners.',
        ],
        highlight: {
          title: 'Ways to collaborate',
          items: ['Joint delivery on client projects', 'Complementary expertise', 'Co-hosted events and briefings', 'Sharing industry insight and resources'],
        },
      },
      {
        type: 'links',
        kicker: 'Official sources',
        title: 'Useful official websites',
        intro: 'Commonly used official websites in Vietnam for checking policies and procedures (external links; content is the responsibility of each website).',
        items: [
          { title: 'Vietnam National Business Registration Portal', text: 'Business registration lookups and online filings in Vietnam.', href: 'https://dangkykinhdoanh.gov.vn/', label: 'dangkykinhdoanh.gov.vn' },
          { title: 'Vietnam Customs', text: 'Import, export and customs procedures in Vietnam.', href: 'https://www.customs.gov.vn/', label: 'customs.gov.vn' },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Checklist',
        title: 'Cross-border readiness checklist',
        intro: 'Before launching a cross-border project, check how prepared you are against these questions:',
        groups: [
          { title: 'Strategy & market', items: ['Why are we entering this market?', 'Do we understand customers and competitors?', 'Have we estimated investment and expected returns?', 'Do we have phased goals and an exit plan?'] },
          { title: 'Compliance & operations', items: ['Sector access and licence requirements confirmed', 'Tax, foreign exchange and employment rules understood', 'Local team and management model decided', 'Contracts and materials prepared in the right languages'] },
          { title: 'Partners & resources', items: ['Partner background and reputation checked', 'Proposals from several providers compared', 'Responsibilities and delivery standards agreed', 'A steady communication routine in place'] },
        ],
      },
    ],
    related: ['cross-border', 'news', 'contact'],
    cta: { title: 'Need cross-border service providers, or want to partner with us?', text: 'Get in touch with your requirements or partnership proposal — we will reply as soon as possible.' },
  },

  /* ------------------------------------------------------------------ */
  news: {
    title: 'News & Insights',
    metaTitle: 'News & Insights | Cross-border Business — YATAI',
    description:
      'YATAI news and insights: practical know-how on investment in Vietnam, trade and market expansion, plus company updates to keep you informed about cross-border business.',
    summary: 'Practical cross-border insights and company updates.',
    hero: {
      kicker: 'News & insights',
      title: 'Cross-border business insights and YATAI updates',
      lead: 'We share practical knowledge on common questions in international business to help you understand markets and plan ahead. Company news will also be published here.',
    },
    blocks: [
      {
        type: 'articles',
        kicker: 'Insights',
        title: 'Practical cross-border insights',
        intro: 'These articles share general knowledge and are not legal, tax or investment advice.',
        items: [
          {
            category: 'Investing in Vietnam',
            title: 'Five questions foreign companies should answer before setting up in Vietnam',
            summary: 'Investment structure, sector access, location, funding and staffing are the five issues that most often decide whether a project goes smoothly.',
            body: [
              'First, which investment structure? A wholly foreign-owned company, a joint venture, an acquisition or a representative office each suits different situations. Full ownership gives control; a joint venture brings local partner resources; a representative office suits early research but cannot carry out direct business activities.',
              'Second, does your sector have access restrictions? Some sectors are conditional business lines with requirements on foreign ownership, capital or qualifications, which must be checked before investing.',
              'Third, where should you locate? The north and the south differ in logistics, industrial clusters and labour markets; the south has a dynamic economy, strong ports and a large consumer market. Decide based on your supply chain, customers and labour needs — and visit in person.',
              'Fourth, how will you fund it? Plan charter capital, contribution timing, foreign currency accounts and fund flows, and keep working capital for the period before and after opening.',
              'Fifth, who will run it? How you combine expatriate managers and local staff — and how they communicate — directly shapes how efficiently the business runs after opening.',
            ],
          },
        ],
      },
      {
        type: 'cards',
        kicker: 'Company news',
        title: 'YATAI updates',
        intro: 'Company news, events and service updates from YATAI will be published here.',
        columns: 2,
        items: [
          { title: 'Official website launched', text: 'The YATAI CONSULTING website brings together our advisory services, research areas and contact information in one place.' },
          { title: 'More updates coming soon', text: 'Upcoming events, briefings and service updates will be shared here. To receive the latest news, please get in touch.' },
        ],
      },
    ],
    related: ['resources', 'vietnam-investment', 'market-expansion'],
    cta: { title: 'Have a specific question?', text: 'Articles can only offer general information. Tell us about your situation and we will give you tailored advice.' },
  },

  /* ------------------------------------------------------------------ */
  contact: {
    title: 'Contact Us',
    metaTitle: 'Contact YATAI | Business Inquiries & Partnerships',
    description:
      'Contact YATAI International Business Consulting: send a business inquiry about cross-border investment, market entry, trade and supply chain or partnerships.',
    summary: 'Business inquiry form and partnership enquiries.',
    hero: {
      kicker: 'Business inquiries & contact',
      title: 'Tell us what you need and start working across borders',
      lead: 'Whether you are planning to invest in Vietnam, expanding into international markets or seeking business support in Asia, please complete the form below. We will reply by email or WhatsApp.',
    },
    blocks: [
      { type: 'contact' },
      {
        type: 'cards',
        kicker: 'Ways to work together',
        title: 'We welcome the following enquiries',
        columns: 3,
        items: [
          { title: 'Client enquiries', text: 'Advisory and services for cross-border investment, company setup, market entry, trade, supply chain and operations.' },
          { title: 'Professional partnerships', text: 'Law and accounting firms, logistics providers, industrial parks, HR agencies, certification bodies and other professional firms.' },
          { title: 'Business events & exchanges', text: 'Industry exchanges, business delegations, promotional events and media collaboration.' },
        ],
      },
    ],
    related: ['about', 'cross-border', 'resources'],
    cta: { title: 'We look forward to hearing from you', text: 'If you would like to learn more first, take a look at our services.' },
  },
};
