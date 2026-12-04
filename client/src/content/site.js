// All website copy lives here so it can be edited without touching layout code.
// Anything in [square brackets] is a placeholder the client still needs to supply.

export const company = {
  name: 'Veylan Systems',
  email: 'hello@veylan.com',
  // DUMMY DATA: replace with the client's real details before launch.
  phone: '+1 (555) 014-2290',
  supportEmail: 'support@veylan.com',
  supportPhone: '+1 (555) 014-2291',
  location: 'Dallas, Texas',
  address: '4500 Innovation Drive, Suite 210, Dallas, TX 75201',
  portalUrl: 'https://portal.veylan.com',
  remoteToolUrl: 'https://get.veylan.com/remote',
  linkedin: 'https://www.linkedin.com/company/veylan-systems',
  hours: 'Mon to Fri, 8 AM to 6 PM CT',
  serviceArea: 'the Dallas–Fort Worth area',
  tagline: 'IT support, cybersecurity, cloud and software for growing businesses.',
};

export const nav = [
  { label: 'Services', to: '/services', mega: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
];

export const tools = ['Microsoft 365', 'Google Workspace', 'Azure', 'AWS', 'Cisco Meraki', 'Fortinet', 'Teams', 'SharePoint', 'Intune', 'Entra ID'];

export const services = [
  {
    slug: 'network-monitoring',
    featured: true,
    title: 'Network configuration and monitoring',
    icon: 'server',
    menu: 'Firewalls, switches and Wi-Fi set up properly and watched around the clock.',
    card: 'We design, configure and monitor your network, so slow Wi-Fi, dropped connections and unpatched firewalls stop being part of the working day.',
    seo: {
      title: 'Network Configuration and Monitoring, Veylan Systems',
      description: 'Firewalls, switches, Wi-Fi and VPNs configured properly, documented, and monitored 24/7 so problems are caught before your team notices.',
    },
    hero: {
      headline: 'A network that stays fast, secure and up, without anyone in the office babysitting it.',
      sub: 'We set up your firewalls, switches, Wi-Fi and remote access properly, write down how it all fits together, and monitor it around the clock. When something starts to fail, we usually know before you do.',
      primary: { label: 'Talk to an expert', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Network design', 'A layout that fits how you work: separate networks for staff, guests, phones and payment devices.'],
          ['Firewall configuration', 'Rules set up deliberately, firmware kept current, and remote access locked down.'],
          ['Wi-Fi that reaches', 'Access points placed and tuned so meeting rooms and the far end of the office both get a signal.'],
          ['VPN and remote access', 'Secure connections for people working from home or another site.'],
          ['24/7 monitoring', 'Alerts for outages, overloaded links and devices going offline, handled by our team.'],
          ['Documentation', 'Diagrams, IP plans and admin details written down and shared with you.'],
        ],
      },
      {
        type: 'steps',
        title: 'How we take over a network',
        items: [
          'We survey what you have and map every device, cable run and connection.',
          'We fix the urgent risks first: default passwords, open ports and out-of-date firmware.',
          'We tidy and reconfigure, usually out of hours so nobody loses a working day.',
          'Monitoring goes live and you get a written network diagram.',
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Offices with patchy Wi-Fi, more than one site, or a network that was set up years ago by someone who has since moved on.'] },
    ],
    faq: [
      ['Do we need new hardware?', "Not necessarily. We start with what you have and only recommend replacing equipment that is out of support or genuinely holding you back."],
      ['Can you look after more than one office?', 'Yes. We connect and monitor multiple sites, and can manage everything from one place.'],
    ],
    related: ['cybersecurity', 'help-desk', 'cloud-migration'],
  },
  {
    slug: 'cybersecurity',
    featured: true,
    title: 'Cybersecurity services',
    icon: 'shield',
    menu: 'Practical protection against the attacks small firms actually face.',
    card: 'Two-step sign-in, protected devices, email filtering, staff training and 24/7 threat monitoring, prioritised by real risk.',
    seo: {
      title: 'Cybersecurity Services for Growing Businesses, Veylan Systems',
      description: 'Layered protection for accounts, devices and email, with 24/7 threat monitoring, staff training and a clear plan for what to fix first.',
    },
    hero: {
      headline: 'Security that stops the attacks small businesses actually face.',
      sub: 'Most breaches start with a stolen password, a fake email or an unpatched laptop. We close those gaps first, watch for threats around the clock, and make sure you can recover if something does get through.',
      primary: { label: 'Book a security review', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Security review', 'A written report on where you stand, with risks ranked from most to least urgent.'],
          ['Two-step sign-in', 'Turned on for every account, so a stolen password alone is not enough.'],
          ['Device protection', 'Threat detection on every laptop and server, watched 24/7, with infected devices isolated quickly.'],
          ['Email security', 'Phishing and fake invoices filtered out before they reach the inbox.'],
          ['Backups you can trust', 'Daily backups with restores tested regularly.'],
          ['Staff training', 'Short, practical sessions and simulated phishing emails, so people know what to look for.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ["Anyone holding sensitive data: patient records, client files, payment details. And any business that has never had a proper security check, which is more of them than you'd think."], checks: true },
    ],
    faq: [
      ['Where do you start?', 'With a security review. It tells us, and you, what matters most, so the budget goes on the biggest risks first.'],
      ['Will this slow my team down?', 'Very little. Two-step sign-in adds a few seconds now and then, and most protection runs quietly in the background.'],
    ],
    related: ['compliance', 'network-monitoring', 'microsoft-365'],
  },
  {
    slug: 'cloud-migration',
    featured: true,
    title: 'Cloud migration',
    icon: 'cloud',
    menu: 'Move off old servers to the cloud, planned and done over a weekend.',
    card: 'We move files, email, apps and servers to the cloud with a written plan, a fixed price and no lost working days.',
    seo: {
      title: 'Cloud Migration Services, Veylan Systems',
      description: 'Planned migrations from office servers to the cloud, with a fixed price, a written plan and a weekend switchover so work carries on.',
    },
    hero: {
      headline: 'Move to the cloud without losing a working day.',
      sub: 'Whether it is an ageing office server, a shared drive full of folders or a line-of-business app, we plan the move, copy everything across in the background and switch over when nobody is working.',
      primary: { label: 'Plan a migration', to: '/contact' },
      secondary: { label: 'See how we work', to: '/about' },
    },
    blocks: [
      {
        type: 'list',
        title: 'What we move',
        items: [
          'File servers and shared drives to SharePoint, OneDrive or cloud storage.',
          'Email from old servers or other providers to Microsoft 365 or Google Workspace.',
          'Servers and applications to AWS, Azure or Google Cloud.',
          'Databases, with a tested cut-over plan and a way back if needed.',
        ],
      },
      {
        type: 'steps',
        title: 'How a migration works',
        items: [
          'We look at what you have and agree a written plan and a fixed price.',
          'Data copies across in the background while everyone keeps working.',
          'Over a weekend we switch over and test every account.',
          `On Monday we're on call for the inevitable "where did my folder go?" questions.`,
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Businesses still running a server in a cupboard, paying to maintain hardware they no longer need, or planning to grow into new offices.'] },
    ],
    faq: [
      ['How long does a migration take?', 'Most small and mid-sized moves are planned in a week or two and switched over in a single weekend. Larger moves run in stages.'],
      ['What if something goes wrong?', 'Every plan includes a tested way back, and nothing old is switched off until you have confirmed everything works.'],
    ],
    related: ['cloud-platforms', 'microsoft-365', 'it-project-management'],
  },
  {
    slug: 'cloud-platforms',
    featured: false,
    title: 'AWS, Azure and GCP services',
    icon: 'database',
    menu: 'Set up, secure and keep costs under control on AWS, Azure and Google Cloud.',
    card: 'Architecture, setup, security and cost management for AWS, Microsoft Azure and Google Cloud, from first account to production.',
    seo: {
      title: 'AWS, Azure and Google Cloud Services, Veylan Systems',
      description: 'Cloud architecture, setup, security and cost reviews across AWS, Microsoft Azure and Google Cloud Platform.',
    },
    hero: {
      headline: 'AWS, Azure and Google Cloud, set up properly and kept under control.',
      sub: 'We design and build cloud environments that are secure from the start, keep them patched and monitored, and review the bill so you only pay for what you use.',
      primary: { label: 'Talk to a cloud engineer', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Architecture and setup', 'Accounts, networks and services laid out cleanly, with separate environments for testing and production.'],
          ['Security baseline', 'Identity and access, encryption, logging and alerts configured from day one.'],
          ['Cost reviews', 'Unused resources removed, right-sized servers and reserved pricing where it saves money.'],
          ['Monitoring and patching', 'Servers and services watched 24/7 and kept up to date.'],
          ['Backup and recovery', 'Snapshots and backups with a documented recovery plan.'],
          ['Infrastructure as code', 'Environments described in code, so they can be rebuilt and changed safely.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Teams already on AWS, Azure or Google Cloud who suspect it was set up in a hurry, and businesses choosing a platform for the first time.'] },
    ],
    faq: [
      ['Which platform should we use?', "It depends on what you already run. Microsoft-heavy businesses often suit Azure; many software teams prefer AWS or Google Cloud. We'll recommend one and explain why."],
      ['Can you reduce our cloud bill?', 'Usually. A cost review often finds forgotten resources and oversized servers. We report what we find before changing anything.'],
    ],
    related: ['cloud-migration', 'software-development', 'cybersecurity'],
  },
  {
    slug: 'software-development',
    featured: true,
    title: 'Software services',
    icon: 'flow',
    menu: 'Software, mobile apps, full-stack builds, databases and ERP.',
    card: 'Custom software, mobile apps, full-stack web development, database management and ERP implementation, delivered against a fixed scope.',
    seo: {
      title: 'Software Development, Mobile Apps and ERP, Veylan Systems',
      description: 'Custom software development, mobile application development, full-stack web development, database management and ERP implementation.',
    },
    hero: {
      headline: 'Software built around how your business actually works.',
      sub: 'From a mobile app to a full ERP rollout, we scope the work clearly, agree a price and a delivery date in writing, and hand over code and documentation you own.',
      primary: { label: 'Discuss a project', to: '/contact' },
      secondary: { label: 'See how we work', to: '/about' },
    },
    blocks: [
      {
        type: 'features',
        title: 'What we build',
        items: [
          ['Software development', 'Custom business applications and internal tools that replace spreadsheets and manual steps.'],
          ['Mobile application development', 'iOS and Android apps for your customers or your field teams.'],
          ['Full-stack development', 'Web applications built end to end: interface, back end, APIs and hosting.'],
          ['Database management', 'Design, performance tuning, backups and upkeep for the databases your systems rely on.'],
          ['ERP implementation', 'Planning, configuration, data migration and training for your ERP system.'],
          ['Integrations', 'Connecting the apps you already use so data moves between them automatically.'],
        ],
      },
      {
        type: 'steps',
        title: 'How a project runs',
        items: [
          'A short discovery to agree what the software must do and what success looks like.',
          'A written scope, price and timeline before any build work starts.',
          'Regular demos so you see progress and can steer early.',
          'Launch, handover of code and documentation, and support afterwards.',
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Businesses outgrowing spreadsheets, running on systems that no longer fit, or with an idea for an app that needs a dependable team to build it.'], flow: true },
    ],
    faq: [
      ['Who owns the code?', 'You do. Code, documentation and logins are handed over at the end of the project.'],
      ['Can you support the software after launch?', 'Yes. We offer ongoing support and improvement plans, or we can hand over to your own team.'],
    ],
    related: ['cloud-platforms', 'it-project-management', 'technology-consulting'],
  },
  {
    slug: 'it-strategy',
    featured: true,
    title: 'IT strategy and planning',
    icon: 'compass',
    menu: 'A clear plan and budget for the next 12 months.',
    card: 'An honest look at your technology, then a one-page roadmap and budget tied to where the business is heading.',
    seo: {
      title: 'IT Strategy and Planning, Veylan Systems',
      description: 'Technology assessments, 12-month roadmaps and IT budgets that line up with your business plans.',
    },
    hero: {
      headline: 'Know what to spend on IT, and why, before the year starts.',
      sub: 'We review your systems, talk to the people who use them, and give you a plain-language plan: what to fix, what to replace, what to leave alone and what it will cost.',
      primary: { label: 'Talk to an expert', to: '/contact' },
      secondary: { label: 'See how we work', to: '/about' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Technology assessment', 'Devices, accounts, network, security and software, reviewed and written up.'],
          ['12-month roadmap', 'A one-page plan of what happens when, in order of importance.'],
          ['Budget', 'Costs broken down by quarter, so there are no surprises.'],
          ['Vendor review', 'Contracts and licences checked for overlap and waste.'],
          ['Quarterly check-ins', 'Progress reviewed and the plan adjusted as the business changes.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Owners and leadership teams planning growth, a move, an acquisition or simply next year’s budget.'], roadmap: true },
    ],
    faq: [
      ['How long does an assessment take?', 'Usually one to two weeks from kickoff to written report.'],
      ['Do we have to use you to carry out the plan?', 'No. The plan is yours to use however you like.'],
    ],
    related: ['technology-consulting', 'it-project-management', 'compliance'],
  },
  {
    slug: 'technology-consulting',
    featured: false,
    title: 'Technology consulting',
    icon: 'briefcase',
    menu: 'Independent advice on the technology decisions in front of you.',
    card: 'Experienced consultants to help you choose systems, compare vendors and make technology decisions with confidence.',
    seo: {
      title: 'Technology Consulting, Veylan Systems',
      description: 'Independent advice on systems, vendors and technology decisions, from people who have implemented them.',
    },
    hero: {
      headline: 'Clear, independent advice on the technology decisions in front of you.',
      sub: 'Choosing a new system, comparing vendors or wondering whether a project is worth it? We give you a straight answer, explain the trade-offs and put it in writing.',
      primary: { label: 'Talk to a consultant', to: '/contact' },
      secondary: { label: 'See how we work', to: '/about' },
    },
    blocks: [
      {
        type: 'list',
        title: 'Where we help',
        items: [
          'Choosing software and platforms, with a side-by-side comparison of the options.',
          'Reviewing vendor proposals and contracts before you sign.',
          'Fractional IT leadership: a part-time IT director for leadership meetings and big decisions.',
          'Due diligence on technology during a merger or acquisition.',
          'A second opinion on a project that is running late or over budget.',
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Leadership teams without a senior IT person, and IT managers who want an experienced second opinion.'] },
    ],
    faq: [
      ['Are you tied to any vendors?', 'No. We recommend what fits your business, and we tell you if we have a partnership with a vendor we suggest.'],
      ['Can we book consulting by the hour?', 'Yes, or as a fixed-price piece of work for a defined question.'],
    ],
    related: ['it-strategy', 'it-project-management', 'software-development'],
  },
  {
    slug: 'it-project-management',
    featured: false,
    title: 'IT project management',
    icon: 'clipboard',
    menu: 'Technology projects delivered on time, on budget and without the chaos.',
    card: 'A dedicated project manager who plans, coordinates vendors, tracks budget and keeps everyone informed until the project is done.',
    seo: {
      title: 'IT Project Management, Veylan Systems',
      description: 'Experienced project managers for office moves, system rollouts, migrations and upgrades, from plan to handover.',
    },
    hero: {
      headline: 'Technology projects, delivered on time and without the chaos.',
      sub: 'Office moves, system rollouts, migrations and upgrades all go better with one person in charge. We plan the work, coordinate vendors and keep you updated until it is finished.',
      primary: { label: 'Discuss a project', to: '/contact' },
      secondary: { label: 'See how we work', to: '/about' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Project plan', 'Scope, milestones, owners and risks agreed and written down before work starts.'],
          ['Vendor coordination', 'One point of contact for suppliers, contractors and your internal team.'],
          ['Budget tracking', 'Spend tracked against plan, with changes agreed before they happen.'],
          ['Weekly updates', 'A short status report: done, next, and anything that needs a decision.'],
          ['Testing and sign-off', 'Nothing is called finished until it has been tested and you have signed it off.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Businesses with a big technology change coming and nobody with the time to run it day to day.'] },
    ],
    faq: [
      ['What kind of projects do you manage?', 'Office moves, cloud migrations, ERP and software rollouts, network upgrades and hardware refreshes.'],
      ['Can you manage a project another company is delivering?', 'Yes. We can act on your side to keep a vendor on track.'],
    ],
    related: ['cloud-migration', 'software-development', 'technology-consulting'],
  },
  {
    slug: 'compliance',
    featured: false,
    title: 'IT compliance consulting',
    icon: 'eye',
    menu: 'Get ready for HIPAA, SOC 2, PCI and cyber insurance reviews.',
    card: 'Gap assessments, plain-language policies and the evidence auditors and insurers ask for.',
    seo: {
      title: 'IT Compliance Consulting: HIPAA, SOC 2, PCI, Veylan Systems',
      description: 'Gap assessments, policies and technical controls for HIPAA, SOC 2, PCI DSS and cyber insurance requirements.',
    },
    hero: {
      headline: 'Be ready when the auditor, insurer or client asks.',
      sub: 'We find the gaps between where you are and what the standard requires, fix the technical ones, write the policies in plain language and gather the evidence.',
      primary: { label: 'Book a gap assessment', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Gap assessment', 'A report showing where you meet the standard today and what is missing.'],
          ['Technical controls', 'Encryption, access controls, logging and backups put in place.'],
          ['Policies', 'Written in plain language your staff can actually follow.'],
          ['Evidence', 'Screenshots, reports and records organised for the auditor.'],
          ['Questionnaires', 'Help with cyber insurance and client security questionnaires.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Healthcare practices, firms handling client or payment data, and startups preparing for their first SOC 2 audit.'], checks: true },
    ],
    faq: [
      ['Which standards do you cover?', 'HIPAA, SOC 2, PCI DSS and the controls most cyber insurers ask about.'],
      ['Do you replace our auditor?', 'No. We prepare you for the audit; an independent auditor still carries it out.'],
    ],
    related: ['cybersecurity', 'it-strategy', 'network-monitoring'],
  },
  {
    slug: 'microsoft-365',
    featured: false,
    title: 'Microsoft 365 support',
    icon: 'monitor',
    menu: 'Email, Teams, SharePoint and licences set up and supported properly.',
    card: 'Setup, security, licences and day-to-day support for Outlook, Teams, SharePoint, OneDrive and the rest of Microsoft 365.',
    seo: {
      title: 'Microsoft 365 Support and Management, Veylan Systems',
      description: 'Microsoft 365 setup, security, licence management and day-to-day support for Outlook, Teams, SharePoint and OneDrive.',
    },
    hero: {
      headline: 'Microsoft 365, set up properly and supported every day.',
      sub: 'We configure Outlook, Teams, SharePoint and OneDrive the right way, lock down security settings, tidy up licences and help your staff whenever something does not work.',
      primary: { label: 'Talk to an expert', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Setup and migration', 'New tenants set up cleanly, or email and files moved in from another system.'],
          ['Security settings', 'Two-step sign-in, conditional access and email protection configured.'],
          ['Teams and SharePoint', 'Sites, channels and permissions organised so people can find things.'],
          ['Licence management', 'The right licences for each person, with unused ones removed.'],
          ['Everyday support', 'Help with Outlook, Teams, OneDrive and shared mailboxes when staff need it.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Businesses already on Microsoft 365 that feel it was set up in a hurry, and those moving to it from another system.'] },
    ],
    faq: [
      ['Can you take over an existing Microsoft 365 setup?', 'Yes. We review it, fix any security gaps and document how it is configured.'],
      ['Do you sell licences?', 'We can, or we can manage licences you already buy elsewhere.'],
    ],
    related: ['help-desk', 'cybersecurity', 'cloud-migration'],
  },
  {
    slug: 'help-desk',
    featured: true,
    title: 'Help desk support',
    icon: 'headset',
    menu: 'Real people who answer and fix things fast.',
    card: 'Phone, email or chat support from engineers who know your setup, with a one-hour response for critical issues.',
    seo: {
      title: 'IT Help Desk Support, Veylan Systems',
      description: 'Friendly help desk support by phone, email and chat, with fast response times and engineers who know your systems.',
    },
    hero: {
      headline: 'When something breaks, a real person answers and fixes it.',
      sub: 'Your team gets one number, one email address and one chat to call for help. Engineers who know your setup pick up, fix most issues remotely and keep you posted until it is done.',
      primary: { label: 'Talk to an expert', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'list',
        title: 'How it works',
        items: [
          `Phone, email or chat during ${company.hours}.`,
          "If the whole office can't work, we respond within an hour. On the Business plan, that's 24/7.",
          'Most fixes happen remotely. With your permission, a technician connects to your screen and you can watch what they do.',
          `For hardware problems and installs within ${company.serviceArea}, we come on site.`,
          "You'll always know who has your ticket and roughly when it'll be done.",
          'Every ticket shows up in your client dashboard, so you can see how quickly things get solved.',
        ],
      },
      { type: 'text', title: "Who it's for", text: ["Any team that's tired of the office manager being the unofficial IT person. It also works well alongside an in-house IT person who needs cover for busy weeks, holidays and evenings."], chat: true },
    ],
    faq: [
      ['Is there a limit on tickets?', 'No. Plans cover unlimited support requests for the people on the plan.'],
      ['Can we keep our in-house IT person?', 'Yes. Many clients use us for overflow, evenings and specialist work.'],
    ],
    related: ['microsoft-365', 'network-monitoring', 'cybersecurity'],
  },
];

export const featuredServices = services.filter((s) => s.featured);
export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

// Services grouped the way the menu and Services page present them.
export const serviceGroups = [
  {
    title: 'IT support and infrastructure',
    blurb: 'Help desk, networks and Microsoft 365, looked after every day.',
    slugs: ['help-desk', 'network-monitoring', 'microsoft-365'],
  },
  {
    title: 'Cloud and security',
    blurb: 'Move to the cloud, run it well and keep attackers out.',
    slugs: ['cybersecurity', 'cloud-migration', 'cloud-platforms'],
  },
  {
    title: 'Software and consulting',
    blurb: 'Software builds, plans, projects and compliance, each with a clear scope and price.',
    slugs: ['software-development', 'it-strategy', 'technology-consulting', 'it-project-management', 'compliance'],
  },
];

// "Find help by challenge": the problem in the client's words, pointing to the service that solves it.
export const challenges = [
  { label: 'Slow or patchy Wi-Fi', slug: 'network-monitoring' },
  { label: 'Too many small IT problems', slug: 'help-desk' },
  { label: 'Moving off an old server', slug: 'cloud-migration' },
  { label: 'Worried about ransomware', slug: 'cybersecurity' },
  { label: 'Cloud bill keeps growing', slug: 'cloud-platforms' },
  { label: 'Outlook and Teams headaches', slug: 'microsoft-365' },
  { label: 'Getting ready for SOC 2 or HIPAA', slug: 'compliance' },
  { label: 'Planning next year\u2019s IT budget', slug: 'it-strategy' },
  { label: 'An app or system to build', slug: 'software-development' },
  { label: 'A big IT project coming up', slug: 'it-project-management' },
];

// Key facts shown under each service hero. Taken from the service copy; no invented statistics.
export const serviceFacts = {
  'network-monitoring': [['24/7', 'Monitoring of network devices'], ['Out of hours', 'Changes made when nobody is working'], ['Written down', 'Diagrams and settings shared with you']],
  cybersecurity: [['Every account', 'Protected by two-step sign-in'], ['24/7', 'Threat monitoring on every device'], ['Worst first', 'Risks ranked in your security review']],
  'cloud-migration': [['1 weekend', 'To switch over'], ['Fixed price', 'Agreed before we start'], ['Monday', 'We\u2019re on hand for questions']],
  'cloud-platforms': [['AWS, Azure, GCP', 'Set up and managed'], ['Secure', 'From the first day'], ['Cost reviews', 'So you only pay for what you use']],
  'software-development': [['Fixed scope', 'And a delivery date in writing'], ['You own it', 'Code, documentation and logins'], ['Regular demos', 'So you can steer early']],
  'it-strategy': [['1 page', 'Roadmap for the next 12 months'], ['1 to 2 weeks', 'From kickoff to written report'], ['Quarterly', 'Check-ins to adjust the plan']],
  'technology-consulting': [['Independent', 'Advice not tied to a vendor'], ['In writing', 'Recommendations and trade-offs'], ['Hourly or fixed', 'Whichever suits the question']],
  'it-project-management': [['One owner', 'For the whole project'], ['Weekly', 'Status updates'], ['Signed off', 'Only when it works']],
  compliance: [['Gap report', 'Showing where you stand today'], ['Plain language', 'Policies your staff can follow'], ['Ready', 'Evidence when the auditor asks']],
  'microsoft-365': [['Every account', 'Secured with two-step sign-in'], ['Tidy licences', 'Unused ones removed'], ['Everyday help', 'With Outlook, Teams and OneDrive']],
  'help-desk': [['1 hour', 'Response to critical issues'], ['Same day', 'Most everyday requests fixed'], ['No limit', 'On the number of tickets']],
};

// "Switching to Veylan" block shown on every service page.
export const onboarding = [
  { icon: 'shield', title: 'We handle the handover', text: 'We contact your current provider and collect passwords, documents and vendor details, so you don’t have to.' },
  { icon: 'monitor', title: 'Everything gets written down', text: 'Every system, licence and vendor we look after is documented and shared with you.' },
  { icon: 'headset', title: 'Your team knows how to reach us', text: 'Everyone gets a one-page guide on day one, plus a named contact who knows your account.' },
];

export const problems = [
  {
    title: 'Key-person dependency',
    problem: 'Admin access and system knowledge sit with one employee or a former provider, leaving the business exposed when they leave.',
    fix: 'We recover and secure every admin account, document each system, and keep credentials in a vault your organization owns.',
  },
  {
    title: 'Recurring disruption',
    problem: 'The same outages and slowdowns keep returning because the underlying cause has never been properly diagnosed.',
    fix: 'We identify and resolve root causes, then monitor continuously so issues are caught before they affect your people.',
  },
  {
    title: 'Unverified recovery',
    problem: 'Backups exist on paper, but no one has confirmed the business could actually recover its systems and data.',
    fix: 'Daily backups across devices, servers and cloud data, with scheduled restore tests and a documented recovery plan.',
  },
  {
    title: 'Fragmented vendors',
    problem: 'Several providers each manage a piece of your IT, so problems bounce between them and nobody owns the outcome.',
    fix: 'One accountable partner that coordinates your vendors, manages the whole environment and answers for the results.',
  },
];

// Home page service cards: professional headline and summary for each featured service.
export const serviceHome = {
  'network-monitoring': { headline: 'Networks configured properly and monitored around the clock.', text: 'Firewalls, switches, Wi-Fi and VPNs designed, documented and watched 24/7.' },
  cybersecurity: { headline: 'Layered security designed around real-world threats.', text: 'Identity protection, device security, email filtering and staff training, prioritised by risk.' },
  'cloud-migration': { headline: 'Cloud migrations planned and delivered without disruption.', text: 'Servers, files, email and apps moved to the cloud with a fixed price and a weekend switchover.' },
  'cloud-platforms': { headline: 'AWS, Azure and Google Cloud, set up and kept under control.', text: 'Architecture, security, monitoring and cost reviews across all three platforms.' },
  'software-development': { headline: 'Software, apps and ERP built around how you work.', text: 'Custom software, mobile and full-stack development, databases and ERP implementation.' },
  'it-strategy': { headline: 'Technology decisions aligned with business priorities.', text: 'Assessments, 12-month roadmaps and budgets for owners and leadership teams.' },
  'technology-consulting': { headline: 'Independent advice on the decisions in front of you.', text: 'System choices, vendor reviews and part-time IT leadership.' },
  'it-project-management': { headline: 'IT projects delivered on time and on budget.', text: 'Planning, vendor coordination and weekly updates from start to sign-off.' },
  compliance: { headline: 'Ready for the auditor, insurer or client questionnaire.', text: 'Gap assessments, technical controls, policies and evidence for HIPAA, SOC 2 and PCI.' },
  'microsoft-365': { headline: 'Microsoft 365 set up properly and supported every day.', text: 'Outlook, Teams, SharePoint, OneDrive and licences, secured and managed.' },
  'help-desk': { headline: 'Responsive support from engineers who know your environment.', text: 'Phone, email and chat support with a one-hour response for critical incidents.' },
};

// Short highlights shown on the home page service cards.
export const serviceHighlights = {
  'network-monitoring': ['Firewalls, switches and Wi-Fi configured', 'Monitoring around the clock', 'Network diagrams you keep'],
  cybersecurity: ['Two-step sign-in for everyone', 'Threat detection on every device', 'Phishing training for staff'],
  'cloud-migration': ['Servers, files and email moved', 'Switchover done over a weekend', 'Fixed price agreed up front'],
  'cloud-platforms': ['AWS, Azure and Google Cloud', 'Secure setup from day one', 'Regular cost reviews'],
  'software-development': ['Custom software and mobile apps', 'Full-stack and database work', 'ERP implementation'],
  'it-strategy': ['One-page 12-month roadmap', 'Budget you can plan around', 'Quarterly check-ins'],
  'technology-consulting': ['Software and vendor selection', 'Contract and proposal reviews', 'Part-time IT director'],
  'it-project-management': ['One project manager in charge', 'Vendors coordinated for you', 'Weekly status updates'],
  compliance: ['Gap assessment and fixes', 'Policies in plain language', 'Evidence ready for auditors'],
  'microsoft-365': ['Outlook, Teams and SharePoint', 'Security settings locked down', 'Licences tidied up'],
  'help-desk': ['Phone, email or chat with a real person', '1-hour response to critical issues', 'Remote fixes you can watch'],
};

export const steps = [
  { title: 'Discover', when: 'Week 1', text: 'An initial consultation to understand your organization, your priorities and the issues affecting your team today.' },
  { title: 'Assess', when: 'Weeks 1 to 2', text: 'A review of your devices, accounts, network and security, delivered as a written report with risks ranked and costs stated.' },
  { title: 'Stabilize', when: 'Weeks 2 to 4', text: 'We resolve urgent risks first at a fixed price, take over from your previous provider and document the full environment.' },
  { title: 'Manage and improve', when: 'Ongoing', text: 'Monitoring, support and maintenance every day, with quarterly reviews that plan the next set of improvements.' },
];

export const industries = [
  {
    title: 'Clinics and practices',
    icon: 'clinic',
    short: 'Patient records kept private, and systems that stay up during appointments.',
    body: 'When the scheduling system goes down, patients wait and staff scramble. We keep practice software, workstations and Wi-Fi running, protect patient data, and help you meet HIPAA requirements.',
    work: ['Secure email', 'Encrypted devices', 'Backups of practice software', 'Staff access controls', 'HIPAA risk assessments'],
  },
  {
    title: 'Law, accounting and agencies',
    icon: 'briefcase',
    short: 'Email, documents and client data that are always available and always protected.',
    body: "Your work lives in documents and inboxes, and your clients trust you with sensitive information. We keep files organised and accessible from anywhere, and make sure the wrong person can't get in.",
    work: ['Microsoft 365 setup', 'Document permissions', 'Secure file sharing', 'Phishing protection', 'Deadline-season support'],
  },
  {
    title: 'Retail and e-commerce',
    icon: 'cart',
    short: 'Tills, store Wi-Fi and your online shop working on your busiest day.',
    body: 'A down card reader on a Saturday is lost revenue. We look after point-of-sale systems, store networks and the systems behind your online shop, with fast response when it counts.',
    work: ['Separate payment, guest and staff Wi-Fi', 'PCI basics', 'Multi-location support', 'Inventory and order integrations'],
  },
  {
    title: 'Startups',
    icon: 'rocket',
    short: 'Cloud costs under control, and security ready for your first SOC 2 audit.',
    body: "You need IT that scales with headcount, not a full-time hire on day one. We set up devices, accounts and cloud properly from the start, so growing to 50 or 200 people doesn't mean starting over.",
    work: ['Laptop setup for remote hires', 'Google Workspace or Microsoft 365', 'AWS or Azure cost reviews', 'SOC 2 readiness'],
  },
];

export const plans = [
  {
    name: 'Essentials',
    price: '$95',
    unit: 'per user / month',
    blurb: 'Small teams that want dependable support.',
    features: ['Help desk, business hours', 'Monitoring and updates', 'Device management', 'Client dashboard'],
    cta: 'Choose Essentials',
  },
  {
    name: 'Business',
    badge: 'Most chosen',
    featured: true,
    price: '$145',
    unit: 'per user / month',
    blurb: 'Teams that want full support and complete security.',
    features: ['Everything in Essentials', '24/7 response to critical issues', 'Backup and disaster recovery', 'Endpoint security and two-step sign-in', 'Staff phishing training'],
    cta: 'Choose Business',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'quote',
    blurb: 'Growing firms with compliance needs.',
    features: ['Everything in Business', 'Part-time IT director and roadmap', 'Compliance reporting', 'Dedicated account manager'],
    cta: 'Ask for a quote',
  },
];

export const pricingFaq = [
  ['What counts as a "person"?', 'Anyone on your team who uses a computer or company email. Shared devices such as reception PCs are included.'],
  ['Is there a setup fee?', 'Onboarding is a one-time fee, starting at $1,500, quoted in writing after the initial assessment. It covers documentation, security fixes and the handover from your previous provider.'],
  ['Can we change plans later?', 'Yes. Move up or down at the start of any month.'],
];

export const faqGroups = [
  {
    title: 'Getting started',
    items: [
      ['We already have an IT person. Can you still help?', 'Yes. Many clients keep their in-house person and use us for help desk overflow, security tools and bigger projects. That frees them up for the work only they can do.'],
      ['What happens in the initial consultation?', "We spend 30 minutes understanding your environment and priorities, then send a short written summary of the main risks and recommended next steps. There's no obligation to continue."],
      ['How long does it take to get set up?', 'Most clients are fully set up within a month. Urgent fixes start in the first couple of weeks.'],
      ["We're unhappy with our current provider. How does switching work?", 'We handle the handover: collecting passwords, documents and vendor details, and planning the switch so nothing gets missed.'],
    ],
  },
  {
    title: 'Support',
    items: [
      ['How quickly do you respond?', 'Critical issues, such as the whole office being unable to work, get a response within one hour. Everyday requests are handled during business hours, usually the same day.'],
      ['Do you work on site or remotely?', `Mostly remotely, which is faster for you. We visit in person for installs, hardware problems and quarterly reviews within ${company.serviceArea}.`],
      ['What hours is the help desk open?', `${company.hours}. Critical issues are covered 24/7 on the Business and Enterprise plans.`],
    ],
  },
  {
    title: 'Contracts and pricing',
    items: [
      ['Do we have to sign a long contract?', 'No. Managed plans run month to month with 30 days’ notice. Projects have a fixed price agreed before we start.'],
      ['How is pricing worked out?', 'Per person, per month, based on your plan. Projects are quoted separately. No surprise hourly bills for things the plan covers.'],
      ['What if we leave?', 'We hand over everything: passwords, documentation and admin access. Your systems and data are always yours.'],
    ],
  },
  {
    title: 'Security and data',
    items: [
      ['Where is our data stored?', 'In your own Microsoft 365, Google Workspace or cloud accounts. We manage them, but you own them.'],
      ['Can you help with HIPAA, SOC 2 or cyber insurance?', 'Yes. We help put the right controls in place and produce the reports auditors and insurers ask for.'],
    ],
  },
];

export const enquiryOptions = {
  teamSizes: ['1 to 9', '10 to 50', '51 to 200', '201 to 500', '500+'],
  interests: ['Network configuration and monitoring', 'Cybersecurity', 'Cloud migration', 'AWS, Azure or GCP', 'Software services', 'IT strategy and planning', 'Technology consulting', 'IT project management', 'IT compliance', 'Microsoft 365 support', 'Help desk support', 'Not sure yet'],
};

export const seo = {
  home: { title: 'Veylan Systems: IT Consulting, Managed IT and Cybersecurity', description: 'Veylan Systems designs, secures and supports the technology growing organizations depend on: networks, cybersecurity, cloud, software, IT strategy and help desk support.' },
  services: { title: 'IT Services: Networks, Security, Cloud, Software and More, Veylan Systems', description: 'Eleven services, one team. Take the full package or start with the part of your IT that causes the most trouble.' },
  how: { title: 'How We Work: From First Call to Fully Supported, Veylan', description: 'Talk, review, fix, look after. Most clients are fully set up within a month.' },
  industries: { title: 'IT Support for Clinics, Law Firms, Retail and Startups, Veylan', description: 'IT support shaped around businesses where downtime costs money.' },
  pricing: { title: 'Managed IT Pricing: Simple Monthly Plans, Veylan Systems', description: 'Per-person monthly plans with no long-term contract. Fixed prices for projects.' },
  about: { title: 'About Veylan Systems', description: 'Who we are, how we work, and why clients stay.' },
  faq: { title: 'IT Support FAQ, Veylan Systems', description: 'Answers to the questions we hear most about contracts, response times and switching providers.' },
  contact: { title: 'Contact Us: Talk to an IT Expert, Veylan Systems', description: 'Tell us about your organization and an IT consultant will reply within one business day.' },
  support: { title: 'Client Support, Veylan Systems', description: "Existing clients: here's the fastest way to reach our help desk." },
};

// =====================================================================
// SAMPLE CONTENT: dummy testimonials, case study, founder and team.
// Replace with the client's real content, then set SHOW_SAMPLE_BADGE to false.
// While true, these items carry a visible "Sample" tag so visitors are not misled.
// =====================================================================
export const SHOW_SAMPLE_BADGE = true;

// =====================================================================
// STOCK MEDIA (placeholders until the client supplies their own)
// Photos: Unsplash License (free commercial use, attribution not required).
// Video: Mixkit Stock Video Free License (free commercial use).
// Source pages are listed next to each item for credits and replacement.
// =====================================================================
// Self-hosted, compressed copies live in /public/media/stock (originals: images.unsplash.com/<id>).
// The width argument records the size each copy was exported at.
const unsplash = (id, w = 1400) => `/media/stock/${id}.webp`; // eslint-disable-line no-unused-vars

export const stock = {
  // pexels.com/video/women-talking-while-looking-at-the-laptop-8631874/ (Kampus Production, Pexels licence)
  heroVideo: '/media/stock/hero.mp4',
  heroPoster: '/media/stock/hero-poster.webp',
  office: unsplash('photo-1497366754035-f200968a6e72', 1800), // unsplash.com/photos/yWwob8kwOCk
  aboutTeam: unsplash('photo-1573164574572-cb89e39749b4', 1400), // unsplash.com/photos/faEfWCdOKIg
  whoWeAre: unsplash('photo-1758518731706-be5d5230e5a5', 1400), // unsplash.com/photos/_4tpElFQemQ
  caseStudy: unsplash('photo-1695668548342-c0c1ad479aee', 1400), // unsplash.com/photos/2JJ3wBHu4_0
  serviceArt: {
    'network-monitoring': unsplash('photo-1680992046626-418f7e910589', 1200), // OnI_TNcIv9U
    'help-desk': unsplash('photo-1758873268745-dd2cf0d677b5', 1200), // UikYLDQj9_I
    cybersecurity: unsplash('photo-1757466762489-52fea38071ad', 1200), // qY-XlCf9Zs4
    'cloud-migration': unsplash('photo-1784652852605-6945598f2af3', 1200), // fImCPTZ026U
    'it-strategy': unsplash('photo-1758691736407-02406d18df6c', 1200), // 6CfjB_bQ_FY
    'software-development': unsplash('photo-1557804506-669a67965ba0', 1200), // wD1LRb9OeEo
  },
  portraits: {
    founder: unsplash('photo-1568602471122-7832951cc4c5', 900), // DItYlc26zVI
    a: unsplash('photo-1760543998147-117ae5649c5c', 700), // SLd8M9knkGc
    b: unsplash('photo-1765005204058-10418f5123c5', 700), // 1l6UeCc9P9o
  },
};


export const testimonials = [
  {
    quote: 'Within the first month they had documented everything, fixed our backups and taken the IT calls off our office manager. Our staff now just get help when they need it.',
    name: 'Jordan Ellis',
    title: 'Practice Manager',
    company: 'Multi-location dental group',
    avatar: '/media/avatar-1.jpg',
  },
  {
    quote: 'We moved from an old office server to Microsoft 365 over a single weekend. On Monday everyone logged in and carried on working. That was exactly the outcome we were promised.',
    name: 'Priya Raman',
    title: 'Operations Director',
    company: 'Regional accounting firm',
    avatar: '/media/avatar-2.jpg',
  },
  {
    quote: 'Our cyber insurance renewal used to be guesswork. Veylan put the controls in place and gave us the evidence, and the questionnaire took an afternoon instead of a month.',
    name: 'Marcus Webb',
    title: 'Chief Financial Officer',
    company: 'Specialty retail chain',
    avatar: '/media/avatar-3.jpg',
  },
];

export const caseStudy = {
  label: 'Case study',
  // The case study sits inside this industry's section on the Industries page.
  industry: 'Clinics and practices',
  to: '/industries#case-clinics',
  client: 'Regional healthcare practice, 85 staff across 4 sites',
  title: 'From recurring outages to a stable, secure and documented environment in 30 days',
  image: stock.caseStudy,
  challenge: 'Unreliable Wi-Fi in clinics, untested backups and one external contractor holding every admin password.',
  approach: 'A two-week assessment, then a fixed-price stabilization: network replaced at two sites, daily tested backups, two-step sign-in for every account and full documentation.',
  outcomes: ['Admin access recovered and stored in a vault the practice owns', 'Daily backups with monthly restore tests', 'Two-step sign-in enforced for all staff', 'One accountable partner for all IT and vendors'],
};

export const founder = {
  name: 'Daniel Hart',
  title: 'Founder and CEO',
  photo: stock.portraits.founder,
  story: [
    'Veylan Systems started with a simple observation: growing organizations were paying for IT support but still did not feel supported. Replies were slow, invoices were confusing, and nobody could explain what was actually going on.',
    'We built Veylan to be the opposite: one accountable team that documents everything, explains decisions in plain language and measures success by how little our clients have to think about their technology.',
  ],
};

export const team = [
  { name: 'Daniel Hart', title: 'Founder and CEO', photo: stock.portraits.founder, bio: 'Leads strategy and client relationships.' },
  { name: 'Aisha Morgan', title: 'Head of Service Delivery', photo: stock.portraits.a, bio: 'Runs the help desk and managed services team.' },
  { name: 'Sofia Navarro', title: 'Client Success Manager', photo: stock.portraits.b, bio: 'Every client’s day-to-day point of contact.' },
];

export const industryImages = {
  'Clinics and practices': unsplash('photo-1758691462863-9e1b8a863140', 1200), // MJmsLpeHPfg
  'Law, accounting and agencies': unsplash('photo-1758518731462-d091b0b4ed0d', 1200), // iPheGw7_UaI
  'Retail and e-commerce': unsplash('photo-1771033834141-023d630b3965', 1200), // lkDZJL5psKU
  Startups: unsplash('photo-1758873269811-4e62e346b4b7', 1200), // PSksbOVDhWk
};

export const categoryCovers = {
  Security: unsplash('photo-1614064641938-3bbee52942c7', 1200), // mT7lXZPjk7U
  Cloud: unsplash('photo-1784652852605-6945598f2af3', 1200), // fImCPTZ026U
  'Managed IT': unsplash('photo-1758873268745-dd2cf0d677b5', 1200), // UikYLDQj9_I
  Strategy: unsplash('photo-1758691736407-02406d18df6c', 1200), // 6CfjB_bQ_FY
  Software: unsplash('photo-1557804506-669a67965ba0', 1200), // wD1LRb9OeEo
  'Case studies': unsplash('photo-1695668548342-c0c1ad479aee', 1400), // 2JJ3wBHu4_0
};

/** Cover photo for an article: its own cover if the admin set one, otherwise its topic's photo. */
export const articleCover = (a) => (a && a.cover) || categoryCovers[a?.category] || categoryCovers['Managed IT'];

// Photo for any service; services without their own photo borrow the closest match.
export function servicePhoto(slug) {
  return (
    stock.serviceArt[slug] ||
    {
      'cloud-platforms': stock.caseStudy,
      'technology-consulting': stock.whoWeAre,
      'it-project-management': stock.aboutTeam,
      compliance: categoryCovers.Security,
      'microsoft-365': stock.office,
    }[slug] ||
    stock.office
  );
}
