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
  tagline: 'Managed IT, cybersecurity and cloud for growing businesses.',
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
    slug: 'managed-it',
    featured: true,
    title: 'Managed IT',
    icon: 'server',
    menu: "We look after every device, so you don't have to.",
    card: 'We monitor, update and manage every laptop, phone and server, and catch most problems before your team does.',
    seo: {
      title: 'Managed IT Services for Small and Mid-Sized Businesses, Veylan',
      description: 'We monitor, patch and manage every laptop, server and phone, so problems get fixed before your team notices them.',
    },
    hero: {
      headline: 'We look after your technology so your team can get on with their work.',
      sub: 'For one predictable monthly fee, we monitor, update and manage every laptop, server, phone and network device you have. Most problems get fixed before anyone in the office notices.',
      primary: { label: 'Talk to an expert', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Monitoring around the clock', 'If a server runs out of space or a firewall goes offline at 3 AM, we get the alert, not you.'],
          ['Updates and patching', 'Windows, macOS and app updates go on after hours, so nobody gets a forced restart in the middle of a client call.'],
          ['Device management', "New laptops arrive ready to use. If one is lost or stolen, we can lock it and wipe it remotely."],
          ['Starters and leavers', "New hires have email, accounts and a working laptop on their first morning. When someone leaves, their access is gone the same day."],
          ['Network and Wi-Fi', 'Firewalls, switches and wireless access points, kept patched and configured properly.'],
          ['Vendor calls', "We'll deal with your internet provider, printer company and software vendors, so you're not the one stuck on hold."],
          ['Your client dashboard', 'Device health, security status, backups and tickets on a single screen.'],
          ['Quarterly reviews', "Every three months, a short meeting about what happened and what we'd change next."],
        ],
      },
      {
        type: 'text',
        title: 'What changes for you',
        text: [`The "it's broken again" mornings get rare. You pay a known amount each month instead of surprise repair bills, and one company is responsible for the whole setup, not just the parts it sold you.`],
      },
      { type: 'text', title: "Who it's for", text: ['Businesses of 10 to 500 people with no IT team, or with one or two IT staff who are already stretched.'] },
    ],
    faq: [
      ['How is this different from help desk support?', 'Managed IT is the work behind the scenes: monitoring, updates, security and devices. The help desk is who your staff contact when they need help. Most clients have both.'],
      ['Do we need to buy new hardware first?', 'No. We start with what you have and will tell you when something is genuinely worth replacing.'],
    ],
    related: ['help-desk', 'cybersecurity', 'it-strategy'],
  },
  {
    slug: 'help-desk',
    featured: true,
    title: 'Help desk support',
    icon: 'headset',
    menu: 'Real people who answer and fix things fast.',
    card: "When someone's stuck, a technician picks up the phone. Most everyday issues get sorted the same day.",
    seo: {
      title: 'IT Help Desk Support That Actually Answers, Veylan Systems',
      description: 'Reach a real technician by phone, email or chat. Most everyday issues are fixed the same day.',
    },
    hero: {
      headline: 'When someone gets stuck, a real person answers.',
      sub: "Your team can call, email or chat with our technicians directly. You get a person, not a phone menu, and most everyday problems are fixed the same day, often before you've hung up.",
      primary: { label: 'Talk to an expert', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'text',
        title: 'What your team can ask us for',
        text: ["Password resets, email that won't sync, printers that vanish from the network, new software, new accounts, shared folder access, a laptop that's suddenly slow. If it has a power cable or a login, ask us."],
        chat: true,
      },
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
      { type: 'text', title: "Who it's for", text: ["Any team that's tired of the office manager being the unofficial IT person. It also works well alongside an in-house IT person who needs cover for busy weeks, holidays and evenings."] },
    ],
    faq: [
      ['How do my staff reach you?', `Call ${company.supportPhone}, email ${company.supportEmail}, or use the support portal. On day one, everyone gets a single-page guide.`],
      ['Is there a limit on tickets?', 'No. You pay per person, not per ticket, so nobody should hesitate to ask.'],
      ['Can you support people who work from home?', "Yes. Most support is remote anyway, so it doesn't matter where they log in from."],
      ["What if the problem is with another vendor's software?", "We'll still take the call and work it through with the vendor for you."],
    ],
    related: ['managed-it', 'cybersecurity', 'cloud-microsoft-365'],
  },
  {
    slug: 'cybersecurity',
    featured: true,
    title: 'Cybersecurity',
    icon: 'shield',
    menu: 'Practical protection against the attacks small firms actually face.',
    card: "Protection aimed at how small businesses really get breached, which is usually stolen passwords, fake emails and backups that don't work.",
    seo: {
      title: 'Cybersecurity for Small Businesses, Veylan Systems',
      description: 'Two-step sign-in, endpoint protection, backups and staff training. The security basics that stop most real attacks.',
    },
    hero: {
      headline: 'Security built around how small businesses actually get attacked.',
      sub: 'Most breaches start with something ordinary, like a reused password, a convincing fake invoice email, or a backup nobody has tested. We close those gaps first, then keep an eye on things.',
      primary: { label: 'Request a security assessment', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: 'What we put in place',
        items: [
          ['Two-step sign-in', 'On email and key apps for everyone, including the boss.'],
          ['Endpoint protection', 'On every laptop and server, watched by our team rather than left to pop up warnings nobody reads.'],
          ['Email filtering', "Catches phishing, malware and lookalike senders before they reach anyone's inbox."],
          ['Backups', 'Devices, servers and your Microsoft 365 or Google data, every day. We test restores regularly, because an untested backup is just a hope.'],
          ['Phishing training', 'Short lessons, plus safe practice emails now and then, so staff learn what a real attack looks like.'],
          ['A security review', "Lists where you're exposed, worst first, with what we'd fix and what it costs."],
          ['Compliance help', 'For HIPAA, SOC 2 and cyber insurance questionnaires, including the reports to back up your answers.'],
        ],
      },
      {
        type: 'text',
        title: 'If something does go wrong',
        text: ['We cut the affected devices off from the network, stop it spreading, and restore from backup. Then we walk you through what happened and help you work out what, if anything, you need to tell clients or your insurer.'],
        checks: true,
      },
      { type: 'text', title: "Who it's for", text: ["Anyone holding sensitive data: patient records, client files, payment details. And any business that has never had a proper security check, which is more of them than you'd think."] },
    ],
    faq: [
      ["We're small. Would anyone actually target us?", 'Yes. Most attacks are automated and simply go after whoever is easiest to get into. Size has little to do with it.'],
      ['Will this slow my team down?', 'Hardly. Two-step sign-in adds a few seconds at login, and the rest runs in the background.'],
    ],
    related: ['managed-detection-response', 'email-security', 'backup-recovery'],
  },
  {
    slug: 'cloud-microsoft-365',
    featured: true,
    title: 'Cloud and Microsoft 365',
    icon: 'cloud',
    menu: 'Moves and setups done over a weekend.',
    card: 'Moves to Microsoft 365, Google Workspace, Azure or AWS, done over a weekend so Monday starts as normal.',
    seo: {
      title: 'Microsoft 365 and Cloud Migration Services, Veylan Systems',
      description: 'Moves to Microsoft 365, Google Workspace, Azure or AWS, done over a weekend so nobody loses a working day.',
    },
    hero: {
      headline: 'Move to the cloud without losing a working day.',
      sub: 'We move your email, files and systems to Microsoft 365, Google Workspace, Azure or AWS over a weekend. On Monday morning your team logs in and everything is where it should be.',
      primary: { label: 'Plan my migration', to: '/contact' },
      secondary: { label: 'Talk to an expert', to: '/contact' },
    },
    blocks: [
      {
        type: 'list',
        title: 'What we do',
        items: [
          'Set up Microsoft 365 or Google Workspace properly from the start: email, Teams or Meet, SharePoint or Drive.',
          'Migrate from an old office server, another email provider or another Microsoft tenant, with a tested plan and a way back if anything goes wrong.',
          'Host apps and servers on Azure or AWS, sized for what you actually use.',
          "Sort out shared folders and permissions, so people can find their files and can't open what they shouldn't.",
          'Review your licences. Most companies we look at are paying for a handful nobody uses.',
          'Keep an eye on your monthly cloud bill and flag it before it creeps up.',
          'Run a short training session so staff know what changed and where things live now.',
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
      { type: 'text', title: "Who it's for", text: ['Businesses still running a server in a cupboard, juggling more than one email system, or already in the cloud but suspecting it was set up in a hurry.'] },
    ],
    faq: [
      ['Could we lose email or files?', "No. We copy and check everything first, and the old system stays available until you're happy."],
      ['Should we pick Microsoft 365 or Google Workspace?', "That mostly depends on what your team already uses day to day. We'll recommend one and tell you why."],
      ["Someone else set up our Microsoft 365 and it's a mess. Can you fix it?", "Yes, and it's one of the most common jobs we do."],
    ],
    related: ['cybersecurity', 'managed-it', 'software-automation'],
  },
  {
    slug: 'it-strategy',
    featured: true,
    title: 'IT strategy',
    icon: 'compass',
    menu: 'A clear plan and budget for the next 12 months.',
    card: 'A straight review of what you have, a one-page plan and budget, and a part-time IT director if you need one.',
    seo: {
      title: 'IT Strategy and Fractional IT Director Services, Veylan',
      description: 'A clear review of your IT, a one-page roadmap and budget, and a part-time IT director if you need one.',
    },
    hero: {
      headline: 'Know what to spend on IT, and why.',
      sub: 'We review what you have, then hand you a one-page plan and budget for the next 12 months. If you want ongoing guidance, a part-time IT director can sit in on your leadership meetings.',
      primary: { label: 'Book an IT review', to: '/contact' },
      secondary: { label: 'Ask for a quote', to: '/contact' },
    },
    blocks: [
      {
        type: 'text',
        title: 'What you get',
        text: ['It starts with an assessment of your devices, systems, security, software and contracts, written up so a non-technical owner can follow it.'],
        roadmap: true,
      },
      {
        type: 'list',
        title: 'From that we build',
        items: [
          'A one-page roadmap, quarter by quarter. For example: Q1 retire the old server, Q2 security training, Q3 move phones to Teams.',
          "A budget showing what each step costs and when, so year-end doesn't bring surprises.",
          "A check of your software, phone and support contracts. There's often money to claw back.",
          'If you want ongoing help, a part-time IT director (sometimes called a fractional CIO) gives you a few hours of senior advice each month, without a full-time salary.',
        ],
      },
      {
        type: 'list',
        title: "When it's worth doing",
        items: [
          'Your IT has grown by accident and nobody can explain how it all fits together.',
          "You're about to hire quickly, open a new office, or bring another company on board.",
          "An auditor, investor or insurer has started asking questions you can't answer.",
          "You suspect you're overpaying but don't know where.",
        ],
      },
    ],
    faq: [
      ['Do we have to be a managed IT client?', "No. Strategy work stands on its own, though it's included on the Enterprise plan."],
      ["Won't you just tell us to buy more?", "Often the opposite. A lot of our advice is to cancel something. We're paid for the advice, not for selling hardware."],
    ],
    related: ['managed-it', 'cybersecurity', 'software-automation'],
  },
  {
    slug: 'software-automation',
    featured: true,
    title: 'Software and automation',
    icon: 'flow',
    menu: 'Connect your apps and stop retyping data.',
    card: 'Get your apps talking to each other and stop retyping the same data every week.',
    seo: {
      title: 'Business Automation and Custom Software, Veylan Systems',
      description: 'Connect the apps you already pay for, cut out manual data entry, and get reports you can trust.',
    },
    hero: {
      headline: 'Get your apps working together and give your team their hours back.',
      sub: 'We connect the software you already pay for and automate the repetitive work. When nothing off the shelf fits, we build something small that does.',
      primary: { label: 'Discuss a project', to: '/contact' },
      secondary: { label: 'Talk to an expert', to: '/contact' },
    },
    blocks: [
      {
        type: 'text',
        title: 'A typical example',
        text: ["A web enquiry arrives. Someone copies it into the CRM, then into the accounting system to raise a quote, then emails the client. That's four systems and twenty minutes for every lead. We wire them together so the form does it all, and the team only steps in when a decision is needed."],
        flow: true,
      },
      {
        type: 'features',
        title: 'What we can help with',
        items: [
          ['Integrations', 'Between web forms, CRM, accounting, scheduling and email.'],
          ['Workflow automation', 'For approvals, reminders, onboarding checklists and recurring reports.'],
          ['Custom web apps and portals', "When your process doesn't fit an off-the-shelf tool."],
          ['Dashboards', 'That pull live numbers from your real systems, so nobody rebuilds the Monday spreadsheet.'],
          ['Data cleanup', 'Merging duplicate contacts and scattered spreadsheets into one source people trust.'],
          ['AI pilots', "Small, low-risk trials of AI tools on a real task. Each pilot ends with a clear answer on whether it's worth keeping."],
        ],
      },
      {
        type: 'steps',
        title: 'How a project runs',
        items: [
          'We watch how the work happens today and time it.',
          'You get a written scope with a fixed price and a delivery date.',
          "We build it, test it with the people who'll use it, and train them.",
          "We keep supporting it, so it doesn't break the next time one of your apps updates.",
        ],
      },
    ],
    faq: [
      ['Do we really need custom software?', "Usually not. Connecting what you already have tends to be quicker and cheaper, and we'll say so if that's the case."],
      ['Who owns what you build?', 'You do: the code, the documentation and the logins.'],
      ['Is it safe to use AI with our data?', "It can be, with the right setup. We only pilot tools that meet your privacy needs, and we'll show you exactly where your data goes."],
    ],
    related: ['cloud-microsoft-365', 'it-strategy', 'managed-it'],
  },
  // ---- Added to mirror ConnectWise's "Cybersecurity & Data Protection" and expert services.
  {
    slug: 'managed-detection-response',
    title: 'Managed detection and response',
    icon: 'eye',
    menu: 'Security specialists watching for threats around the clock.',
    card: 'Threat detection on every device, watched 24/7, with suspicious activity stopped before it spreads.',
    seo: {
      title: 'Managed Detection and Response (MDR) for Small Businesses, Veylan',
      description: 'Threat detection on every laptop and server, watched around the clock. Infected devices are isolated and cleaned up, and you get a plain-language report.',
    },
    hero: {
      headline: 'Someone watching for attacks, even at 3 AM.',
      sub: 'Antivirus on its own misses a lot. We put modern threat detection on every laptop and server and have security analysts watching the alerts around the clock. When something looks wrong, we isolate the device and deal with it.',
      primary: { label: 'Request a security assessment', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Endpoint detection and response', 'Software on every laptop and server that spots suspicious behaviour, not just known viruses.'],
          ['24/7 monitoring', 'Alerts are watched day and night by security analysts, including weekends and holidays.'],
          ['Fast isolation', 'If a device looks infected, we cut it off from your network so the problem can’t spread.'],
          ['Investigation and clean-up', 'We find out how it got in, remove it, and close the gap that let it through.'],
          ['Risky sign-in alerts', 'Logins to Microsoft 365 from unusual places or devices are flagged and checked.'],
          ['Monthly security report', 'What we saw, what we stopped and what we recommend, in plain language.'],
        ],
      },
      {
        type: 'steps',
        title: 'What happens when we spot something',
        items: [
          'An alert comes in and an analyst checks whether it’s real.',
          'If it is, the affected device is isolated from your network.',
          'We remove the threat and work out how it got in.',
          'You get a short summary of what happened and what we changed.',
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Businesses that hold sensitive data, rely on staff working remotely, or simply can’t afford a week offline after a ransomware attack.'] },
    ],
    faq: [
      ['How is this different from antivirus?', 'Antivirus looks for known threats. Detection and response watches for suspicious behaviour, such as a program suddenly encrypting files, and a person acts on it.'],
      ['Will you need us at night?', 'Rarely. Most threats are contained without anyone in your office having to do anything. We call you if a decision is needed.'],
      ['Do we need this if we already have Managed IT?', 'Managed IT keeps your systems healthy and patched. This adds round-the-clock security monitoring on top. Many clients have both.'],
    ],
    related: ['cybersecurity', 'email-security', 'backup-recovery'],
  },
  {
    slug: 'email-security',
    title: 'Email and Microsoft 365 security',
    icon: 'mail',
    menu: 'Stop phishing and lock down Microsoft 365.',
    card: 'Filtering that stops phishing and fake invoices, plus a properly secured Microsoft 365 setup.',
    seo: {
      title: 'Email Security and Microsoft 365 Security, Veylan Systems',
      description: 'Phishing and fake invoices stopped before they reach inboxes, plus Microsoft 365 settings tightened against account takeover.',
    },
    hero: {
      headline: 'Most attacks arrive by email. Let’s close that door.',
      sub: 'Fake invoices, lookalike senders and stolen passwords cause more damage to small businesses than anything else. We filter email before it reaches inboxes and tighten the Microsoft 365 or Google settings attackers rely on.',
      primary: { label: 'Request a security assessment', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: 'What we put in place',
        items: [
          ['Advanced email filtering', 'Phishing, malware and spam caught before anyone sees them.'],
          ['Impersonation protection', 'Messages pretending to be your boss, your bank or a supplier get flagged.'],
          ['Sender authentication', 'SPF, DKIM and DMARC set up properly, so nobody can send email pretending to be you.'],
          ['Microsoft 365 hardening', 'Admin accounts locked down, old sign-in methods switched off and sharing settings tightened.'],
          ['Risky sign-in alerts', 'Logins from unusual places or devices are checked and blocked when needed.'],
          ['Phishing training', 'Short lessons and safe practice emails, so staff spot the ones that slip through.'],
        ],
      },
      { type: 'text', title: "Who it's for", text: ['Any business that pays invoices by email, or has ever had a "the CEO needs gift cards urgently" message.'], checks: true },
    ],
    faq: [
      ['Isn’t Microsoft’s built-in filtering enough?', 'It catches a lot, and we make sure it’s configured properly. Many businesses add a second layer, because the attacks that get through tend to be the expensive ones.'],
      ['Will real emails get blocked?', 'We tune the filters in the first few weeks, and staff can release anything that was held by mistake.'],
    ],
    related: ['cybersecurity', 'managed-detection-response', 'cloud-microsoft-365'],
  },
  {
    slug: 'backup-recovery',
    title: 'Backup and disaster recovery',
    icon: 'database',
    menu: 'Tested backups, and a plan for the bad day.',
    card: 'Daily backups of servers, laptops and cloud data, with restores tested so you know you can recover.',
    seo: {
      title: 'Backup and Disaster Recovery for Businesses, Veylan Systems',
      description: 'Daily backups of servers, devices, Microsoft 365 and Google data, with restores tested and a written plan for getting back to work.',
    },
    hero: {
      headline: 'Get back to work quickly when something goes wrong.',
      sub: 'Hardware fails, files get deleted and ransomware happens. We back up your servers, devices and cloud data every day, test that we can restore them, and keep a written plan for getting you running again.',
      primary: { label: 'Check my backups', to: '/contact' },
      secondary: { label: 'See plans and pricing', to: '/pricing' },
    },
    blocks: [
      {
        type: 'features',
        title: "What's included",
        items: [
          ['Server and device backups', 'Daily backups of the machines your business depends on.'],
          ['Microsoft 365 and Google backup', 'A separate copy of email, OneDrive, SharePoint and Drive, outside Microsoft or Google.'],
          ['Off-site copies', 'Backups kept away from your office, so a fire, flood or attack doesn’t take them too.'],
          ['Restore testing', 'We regularly restore files and systems to prove the backups actually work.'],
          ['Recovery plan', 'A written, step-by-step plan for getting your business running after a serious outage.'],
          ['Quick file restores', 'Deleted the wrong folder? Ask the help desk and we’ll bring it back.'],
        ],
      },
      {
        type: 'text',
        title: 'How quickly can you recover?',
        text: ['We agree two things with you up front: how much data you could afford to lose, and how long you could afford to be offline. Then we design the backups around those answers, not the other way round.'],
        roadmap: false,
      },
    ],
    faq: [
      ['Doesn’t Microsoft 365 already back up our email?', 'Microsoft keeps the service running, but its recovery options for deleted or overwritten data are limited. A separate backup lets you get back files from months ago, or after an attack.'],
      ['Where are the backups stored?', 'In encrypted cloud storage in US data centers, kept separate from your own systems, with a copy retained off-site.'],
    ],
    related: ['cybersecurity', 'managed-it', 'managed-detection-response'],
  },
  {
    slug: 'compliance',
    title: 'Compliance and audits',
    icon: 'clipboard',
    menu: 'Get ready for HIPAA, SOC 2 and insurance questionnaires.',
    card: 'Put the right controls in place and keep the evidence auditors, insurers and clients ask for.',
    seo: {
      title: 'IT Compliance: HIPAA, SOC 2 Readiness and Cyber Insurance, Veylan',
      description: 'We find the gaps, put the right security controls in place and keep the evidence auditors, insurers and clients ask for.',
    },
    hero: {
      headline: 'Answer the auditor’s questions with confidence.',
      sub: 'Clients, insurers and regulators now ask hard questions about how you protect data. We find the gaps, fix them, and keep the records that show you’re doing what you say.',
      primary: { label: 'Book a compliance review', to: '/contact' },
      secondary: { label: 'Ask for a quote', to: '/contact' },
    },
    blocks: [
      {
        type: 'features',
        title: 'What we do',
        items: [
          ['Gap assessment', 'A clear picture of where you meet the requirements today, and where you don’t.'],
          ['Policies in plain language', 'The written policies auditors expect, worded so your staff can actually follow them.'],
          ['Technical controls', 'Two-step sign-in, encryption, logging and access reviews put in place and kept running.'],
          ['Evidence and reporting', 'The records and reports that prove the controls are working, ready when asked.'],
          ['Cyber insurance forms', 'Help answering insurer questionnaires accurately, so your cover holds up when you need it.'],
          ['Client security questionnaires', 'Support when a large customer sends you a long security checklist to fill in.'],
        ],
      },
      {
        type: 'list',
        title: 'Frameworks we help with',
        items: ['HIPAA, for healthcare practices and their suppliers', 'SOC 2 readiness, for software and service companies', 'PCI DSS basics, for businesses that take card payments', 'Cyber insurance requirements', 'CMMC readiness, for defense supply-chain businesses'],
      },
    ],
    faq: [
      ['Do you carry out the audit?', 'No. Audits are done by independent auditors. We get you ready, fix the gaps and support you through the process.'],
      ['How long does it take to get ready?', 'It depends on your starting point. After the gap assessment we’ll give you a realistic timeline in writing.'],
    ],
    related: ['cybersecurity', 'it-strategy', 'backup-recovery'],
  },
];

export const featuredServices = services.filter((s) => s.featured);
export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

// Services grouped the way the menu and Services page present them.
export const serviceGroups = [
  {
    title: 'Managed IT services',
    blurb: 'Day-to-day IT, looked after for a predictable monthly fee.',
    slugs: ['managed-it', 'help-desk', 'cloud-microsoft-365'],
  },
  {
    title: 'Cybersecurity and data protection',
    blurb: 'Stop attacks early, and recover quickly if something gets through.',
    slugs: ['cybersecurity', 'managed-detection-response', 'email-security', 'backup-recovery'],
  },
  {
    title: 'Consulting and projects',
    blurb: 'Plans, audits and builds, each with a fixed price agreed up front.',
    slugs: ['it-strategy', 'compliance', 'software-automation'],
  },
];

// "Find help by challenge": the problem in the client's words, pointing to the service that solves it.
export const challenges = [
  { label: 'Setting up new starters', slug: 'managed-it' },
  { label: 'Too many small IT problems', slug: 'help-desk' },
  { label: 'Moving off an old server', slug: 'cloud-microsoft-365' },
  { label: 'Worried about ransomware', slug: 'managed-detection-response' },
  { label: 'Fake invoices and phishing', slug: 'email-security' },
  { label: 'Backups nobody has tested', slug: 'backup-recovery' },
  { label: 'Cyber insurance questionnaire', slug: 'compliance' },
  { label: 'Getting ready for SOC 2 or HIPAA', slug: 'compliance' },
  { label: 'Planning next year\u2019s IT budget', slug: 'it-strategy' },
  { label: 'Copying data between apps', slug: 'software-automation' },
];

// Key facts shown under each service hero. Taken from the service copy; no invented statistics.
export const serviceFacts = {
  'managed-it': [['24/7', 'Monitoring of devices and network'], ['After hours', 'Updates installed and tested'], ['Same day', 'Access removed when someone leaves']],
  'help-desk': [['1 hour', 'Response to critical issues'], ['Same day', 'Most everyday requests fixed'], ['No limit', 'On the number of tickets']],
  cybersecurity: [['Every account', 'Protected by two-step sign-in'], ['Daily', 'Backups, with restores tested'], ['Worst first', 'Risks ranked in your security review']],
  'cloud-microsoft-365': [['1 weekend', 'To switch over'], ['Fixed price', 'Agreed before we start'], ['Monday', 'We’re on hand for questions']],
  'it-strategy': [['1 page', 'Roadmap for the next 12 months'], ['1 to 2 weeks', 'From kickoff to written report'], ['Part-time', 'IT director when you need one']],
  'managed-detection-response': [['24/7', 'Monitoring of security alerts'], ['Every device', 'Covered by threat detection'], ['Monthly', 'Security report in plain language']],
  'email-security': [['Before the inbox', 'Phishing and fake invoices stopped'], ['SPF, DKIM, DMARC', 'Set up so no one can send as you'], ['Every account', 'Watched for risky sign-ins']],
  'backup-recovery': [['Daily', 'Backups of servers, devices and cloud data'], ['Tested', 'Restores checked regularly'], ['In writing', 'A recovery plan for your business']],
  compliance: [['Gap report', 'Showing where you stand today'], ['Plain language', 'Policies your staff can follow'], ['Ready', 'Evidence when the auditor asks']],
  'software-automation': [['Fixed price', 'And a delivery date in writing'], ['You own it', 'Code, documentation and logins'], ['Clear answer', 'At the end of every AI pilot']],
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
  'managed-it': {
    headline: 'Proactive management of every device, server and network.',
    text: 'Continuous monitoring, patching and lifecycle management that keeps systems stable and contains issues before they reach your people.',
  },
  'help-desk': {
    headline: 'Responsive support from engineers who know your environment.',
    text: 'Phone, email and chat support with clear priorities, tracked tickets and a one-hour response for critical incidents.',
  },
  cybersecurity: {
    headline: 'Layered security designed around real-world threats.',
    text: 'Identity protection, endpoint security, email filtering and staff training, prioritized by risk and reviewed continuously.',
  },
  'cloud-microsoft-365': {
    headline: 'Cloud and Microsoft 365, planned and delivered without disruption.',
    text: 'Migrations, tenant configuration and cost governance across Microsoft 365, Google Workspace, Azure and AWS.',
  },
  'it-strategy': {
    headline: 'Technology decisions aligned with business priorities.',
    text: 'Assessments, 12-month roadmaps, budgeting and fractional CIO guidance for owners and leadership teams.',
  },
  'software-automation': {
    headline: 'Integration and automation that remove manual work.',
    text: 'Connected systems, workflow automation, reporting and custom tools, delivered against a fixed scope and price.',
  },
};

// Short highlights shown on the home page service cards.
export const serviceHighlights = {
  'managed-it': ['Monitoring around the clock', 'Updates installed after hours', 'Starters and leavers handled the same day'],
  'help-desk': ['Phone, email or chat with a real person', '1-hour response to critical issues', 'Remote fixes you can watch'],
  cybersecurity: ['Two-step sign-in for everyone', 'Daily backups with tested restores', 'Phishing training for staff'],
  'cloud-microsoft-365': ['Microsoft 365 and Google Workspace', 'Migrations done over a weekend', 'Licence and cloud cost reviews'],
  'it-strategy': ['One-page 12-month roadmap', 'Budget you can plan around', 'Part-time IT director'],
  'software-automation': ['Integrations between your apps', 'Workflow automation', 'Dashboards and small AI pilots'],
  'managed-detection-response': ['Threat detection on every device', 'Alerts watched around the clock', 'Infected devices isolated fast'],
  'email-security': ['Phishing stopped before the inbox', 'No one can send email as you', 'Microsoft 365 locked down'],
  'backup-recovery': ['Server, device and cloud backups', 'Restores tested regularly', 'A written recovery plan'],
  compliance: ['Gap assessment and fixes', 'Policies in plain language', 'Evidence ready for auditors'],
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
  interests: ['Managed IT', 'Help desk', 'Cybersecurity', 'Backup and recovery', 'Cloud and Microsoft 365', 'Compliance', 'IT strategy', 'Software and automation', 'Not sure yet'],
};

export const seo = {
  home: { title: 'Veylan Systems: IT Consulting, Managed IT and Cybersecurity', description: 'Veylan Systems designs, secures and supports the technology growing organizations depend on: managed IT, cybersecurity, cloud, IT strategy and automation.' },
  services: { title: 'IT Services: Managed IT, Security, Cloud and More, Veylan Systems', description: 'Ten services, one team. Take the full package or start with the part of your IT that causes the most trouble.' },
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
    'managed-it': unsplash('photo-1680992046626-418f7e910589', 1200), // OnI_TNcIv9U
    'help-desk': unsplash('photo-1758873268745-dd2cf0d677b5', 1200), // UikYLDQj9_I
    cybersecurity: unsplash('photo-1757466762489-52fea38071ad', 1200), // qY-XlCf9Zs4
    'cloud-microsoft-365': unsplash('photo-1784652852605-6945598f2af3', 1200), // fImCPTZ026U
    'it-strategy': unsplash('photo-1758691736407-02406d18df6c', 1200), // 6CfjB_bQ_FY
    'software-automation': unsplash('photo-1557804506-669a67965ba0', 1200), // wD1LRb9OeEo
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
};

// Photo for any service; services without their own photo borrow the closest match.
export function servicePhoto(slug) {
  return (
    stock.serviceArt[slug] ||
    {
      'managed-detection-response': stock.heroPoster,
      'email-security': categoryCovers.Security,
      'backup-recovery': stock.caseStudy,
      compliance: stock.aboutTeam,
    }[slug] ||
    stock.office
  );
}
