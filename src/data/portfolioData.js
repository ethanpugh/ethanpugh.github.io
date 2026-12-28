export const PROFILE = {
  name: 'Ethan Pugh',
  username: 'ethanpugh',
  title: 'Systems Engineer & Software Developer',
  credentials: 'BSc Computer Science (First Class Honours)',
  eyebrow: 'INDEX // SYSTEMS & SOFTWARE ENGINEERING',
  summary:
    'Systems Engineer and First Class Computer Science graduate specialising in build & release engineering, systems integration, C#/.NET and full-stack TypeScript development, and local-first self-hosted software.',
  emailParts: {
    user: 'ethanpugh.business',
    domain: 'hotmail.com',
  },
  github: 'https://github.com/ethanpugh',
  portfolioUrl: 'https://ethanpugh.github.io',
  avatarUrl: '/images/avatar.jpg',
  specs: [
    { label: 'ROLE', value: 'Systems Engineer' },
    { label: 'EXPERIENCE', value: '4+ Years Industry' },
    { label: 'DEGREE', value: '1st Class BSc (Hons)' },
    { label: 'PRIMARY STACK', value: 'C# · TypeScript · Docker' },
    { label: 'FOCUS', value: 'Build, Release & Self-Hosting' },
  ],
}

export const EXPERIENCE = [
  {
    id: 'systems-engineer',
    role: 'Systems Engineer',
    company: 'Defence & Mission Systems Sector',
    period: '2024 – Present',
    current: true,
    tags: [
      'C#',
      'Windows & Linux',
      'Build & Release',
      'Systems Integration',
      'Virtualisation',
      'Software Assurance',
    ],
    highlights: [
      {
        title: 'Build & Release Engineering',
        description:
          'Build, configure, and support Windows and Linux-based systems and virtual environments through verification and release readiness.',
      },
      {
        title: 'Systems Integration',
        description:
          'Integrate operating systems, software, virtualisation, and hardware, identifying compatibility and deployment issues during engineering activities.',
      },
      {
        title: 'Software Engineering',
        description:
          'Contribute to the development and maintenance of internal software applications using C#, supporting engineering requirements and improvements to existing functionality.',
      },
      {
        title: 'Automation & Process Improvement',
        description:
          'Develop scripts, tooling, and standardised workflows to automate repetitive activities, reduce manual effort, and improve engineering repeatability.',
      },
      {
        title: 'Technical Troubleshooting',
        description:
          'Investigate system, software, networking, and hardware issues, developing and validating practical engineering solutions.',
      },
      {
        title: 'System Verification & Testing',
        description:
          'Create and perform repeatable verification activities, investigate unexpected results, and maintain supporting technical evidence.',
      },
      {
        title: 'Software Assurance',
        description:
          'Perform software composition and inventory analysis, review results, and produce supporting information for licensing and assurance.',
      },
      {
        title: 'Technical Documentation & Ownership',
        description:
          'Produce and maintain build instructions, technical guidance, and test material while driving engineering issues towards evidenced resolutions across cross-functional teams.',
      },
    ],
  },
  {
    id: 'operations-engineer',
    role: 'Operations Engineer',
    company: 'Managed IT Services Provider',
    period: '2023 – 2024',
    current: false,
    tags: [
      '2nd/3rd Line Support',
      'Datto RMM',
      'Autotask',
      'P1/P2 Incident Escalation',
      'Knowledge Management',
    ],
    highlights: [
      {
        title: '2nd & 3rd Line Enterprise Support',
        description:
          'Delivered 2nd and 3rd line technical support across hundreds of client organisations via Autotask and Datto RMM, resolving complex infrastructure issues with minimal disruption.',
      },
      {
        title: 'P1/P2 Incident Escalation',
        description:
          'Served as an escalation point for critical P1 and P2 incidents, delivering rapid root-cause resolution for business-critical internal and client outages.',
      },
      {
        title: 'Throughput & SLA Performance',
        description:
          'Consistently exceeded team ticket-closure and SLA benchmarks through structured triage and remote diagnostics.',
      },
      {
        title: 'Knowledge Base & Stakeholder Liaison',
        description:
          'Authored service-desk runbooks and onboarding documentation while partnering with senior client stakeholders on implementations and out-of-hours incidents.',
      },
    ],
  },
  {
    id: 'it-engineer-technician',
    role: 'IT Engineer & IT Technician',
    company: 'Semiconductor Manufacturing',
    period: '2022 – 2023',
    current: false,
    subRoles: [
      { role: 'IT Engineer', period: '2023' },
      { role: 'IT Technician', period: '2022' },
    ],
    tags: [
      'Azure / Intune',
      'M365 Admin',
      'NTLite Imaging',
      'Windows 11',
      'Cisco Networking',
      'ISO 6 Cleanroom',
      'ServiceNow',
    ],
    highlights: [
      {
        title: 'Enterprise Support & M365 Admin',
        description:
          'Progressed from IT Technician to IT Engineer supporting 500+ staff via ServiceNow, managing Microsoft 365 (Azure/Intune) administration and hardware asset lifecycles.',
      },
      {
        title: 'OS Imaging & Windows 11 Trial',
        description:
          'Engineered a bespoke NTLite imaging pipeline to automate endpoint provisioning, coordinated a 200+ laptop rollout, and led a Windows 11 migration trial.',
      },
      {
        title: 'Network & Virtualisation Infrastructure',
        description:
          'Patched and configured Cisco switches and routers while deploying virtualised environments and documenting workarounds for legacy manufacturing software.',
      },
      {
        title: 'ISO 6 Cleanroom Compliance',
        description:
          'Delivered hands-on technical support inside strict ISO 6 semiconductor cleanroom environments while maintaining compliance and minimal production downtime.',
      },
    ],
  },
]

export const FEATURED_PROJECTS = [
  {
    id: 'howard',
    num: '01',
    code: 'HW-26',
    title: 'Howard',
    subtitle: 'Self-Hosted Household Hub & Daily Briefing Suite',
    category: 'Full-Stack TypeScript · Docker',
    period: '2026',
    repoUrl: 'https://github.com/ethanpugh/howard',
    image: '/images/Howard.png',
    description:
      'An eight-module, 100% self-hosted household platform combining daily briefings, pet and mantis care, shared calendars, household bookkeeping, clinical symptom logs, shared notes, and caregiver guides in a single lightweight Docker container.',
    highlights: [
      'Built end-to-end in strict TypeScript with Zod v4 shared contracts, Hono RPC, and real-time Server-Sent Events (SSE) multi-device sync.',
      'Unifies eight dedicated modules (Foyer, Cadence, Bloom, Almanac, Floodgate, Ledger, Quill, and Beacon) with role-scoped Partner and Caregiver profiles.',
      'Backed by Node.js 24 built-in node:sqlite with zero external database dependencies, Warm Beige / Softened Dark themes, and printable clinical reports.',
    ],
    tech: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'Hono', 'Node.js 24', 'SQLite', 'Docker'],
  },
  {
    id: 'clockwork',
    num: '02',
    code: 'CW-26',
    title: 'Clockwork',
    subtitle: 'Local-Network Multi-User Office Time Tracker',
    category: 'Full-Stack TypeScript · PWA',
    period: '2026',
    repoUrl: 'https://github.com/ethanpugh/clockwork',
    liveUrl: 'https://ethanpugh.github.io/clockwork/',
    image: '/images/Clockwork.png',
    description:
      'A multi-user LAN web application and installable PWA designed to replace traditional weekly team time-tracking spreadsheets with independent staff logbooks, live validation, and manager reporting.',
    highlights: [
      'Role-based staff logbooks and admin Team Summary matrices tracking hours by division/client and daily totals across the team.',
      'Built-in live entry validation, week locking after sign-off, dynamic client/task lists, and one-click Excel (.xlsx) & CSV import/export.',
      'Self-contained Node.js/Express + SQLite backend for office LAN deployment, plus a zero-backend browser demo hosted on GitHub Pages.',
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Express', 'SQLite', 'ExcelJS', 'PWA'],
  },
  {
    id: 'floodgate',
    num: '03',
    code: 'FG-26',
    title: 'Floodgate',
    subtitle: 'Privacy-First Clinical Symptom & Analytics Journal',
    category: 'Full-Stack Web · Analytics',
    period: '2026',
    repoUrl: 'https://github.com/ethanpugh/floodgate',
    image: '/images/Floodgate.png',
    description:
      'A zero-cloud, self-hosted daily health journal and analytics suite engineered for local-first privacy, multi-metric symptom tracking, medication efficacy logging, and printable clinical summaries across phone and tablet.',
    highlights: [
      'Tracks multi-level symptom severity, pain location mapping, and per-medication relief effectiveness with zero third-party telemetry.',
      'Generates printable GP and specialist consultation summaries featuring 30/60/90/365-day KPI cards and longitudinal correlation charts.',
      'Runs in a single lightweight Docker container with local SQLite persistence and automatic LAN device sync.',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS v4', 'Node.js 22', 'SQLite', 'Docker'],
  },
  {
    id: 'wepa',
    num: '04',
    code: 'WP-21',
    title: 'WEPA',
    subtitle: 'Windows 10/11 Easy Privacy & Bloatware Utility',
    category: 'Desktop · Systems Engineering',
    period: '2021 · 2026',
    repoUrl: 'https://github.com/ethanpugh/wepa',
    image: '/images/WEPA.png',
    description:
      'Created as part of my final-year BSc dissertation (adopted as a reference exemplar for future students) and uplifted to .NET 10 for Windows 10 and Windows 11. A C# and PowerShell desktop utility that empowers novice and advanced users to strip Windows bloatware and telemetry.',
    highlights: [
      'Dual-mode workflow: guided "Easy Privacy" explanations for novices and selective/bulk Appx package removal for power users.',
      'Combines a native C#/.NET 10 WinForms GUI with automated PowerShell scripting to detect and remove preinstalled Windows 10/11 bloatware.',
      'Accompanying research dissertation analysing Windows privacy and bloat was retained by the Computer Science department as a student exemplar.',
    ],
    tech: ['C#', '.NET 10', 'PowerShell', 'Windows 10/11', 'WinForms'],
  },
]

export const ARCHIVE_PROJECTS = [
  {
    title: 'Jailscape',
    language: 'Java · JavaFX',
    year: '2019',
    repoUrl: 'https://github.com/ethanpugh/jailscape',
    description:
      '2D turn-based game built in JavaFX featuring a custom A* pathfinding algorithm, bespoke game engine, graphics, and audio. Led a 4-person engineering team.',
  },
  {
    title: 'Gomoku Solver',
    language: 'Python',
    year: '2021',
    repoUrl: 'https://github.com/ethanpugh/gomoku-solver',
    description:
      'Autonomous Python game-playing agent designed to evaluate board states and solve Gomoku (Five in a Row) matches.',
  },
  {
    title: 'LastBiscuit',
    language: 'Java',
    year: '2020',
    repoUrl: 'https://github.com/ethanpugh/last-biscuit',
    description:
      'Implementation of the strategic mathematical game Nim, where players take biscuits from barrels to claim the final biscuit.',
  },
  {
    title: 'Boing',
    language: 'Java',
    year: '2019',
    repoUrl: 'https://github.com/ethanpugh/boing',
    description:
      'Graphical window simulation rendering geometric shapes with real-time velocity vectors and boundary collision physics.',
  },
]

export const EDUCATION = [
  {
    id: 'bsc-computer-science',
    badge: '1st Class (Hons)',
    period: 'Undergraduate',
    title: 'BSc (Hons) Computer Science',
    subtitle: 'First Class Honours',
    scores: [
      { label: 'Systems Modelling', score: '87%' },
      { label: 'Software Engineering', score: '86%' },
      { label: 'Project Development', score: '83%' },
    ],
    footnote:
      'Graduated with First Class Honours across core systems, algorithms, and software engineering modules.',
  },
  {
    id: 'dissertation-exemplar',
    badge: 'Student Exemplar',
    period: 'Final Year',
    title: 'Privacy in Windows 10',
    subtitle: 'Undergraduate Research Dissertation',
    summary:
      'Investigated OS telemetry, preinstalled bloatware, and end-user privacy controls in Windows 10, culminating in WEPA, a C# and PowerShell utility later uplifted to .NET 10 for Windows 10 and 11.',
    highlights: [
      'Empirical analysis of default Windows telemetry & Appx permissions',
      'Dual-mode novice & power-user removal architecture',
    ],
    footnote:
      'Selected and retained by the department as a reference exemplar for future students.',
  },
  {
    id: 'distinctions-foundations',
    badge: 'Distinctions',
    period: 'Academic Track',
    title: 'Exemplars & Foundations',
    subtitle: 'Recognised Coursework & Core Qualifications',
    items: [
      {
        label: 'Volume Visualiser Codebase',
        detail:
          'Retained by faculty as a reference exemplar for architecture and graphics implementation.',
      },
      {
        label: 'Engineering Team Lead (Jailscape)',
        detail:
          'Coordinated a 4-person JavaFX team delivering custom A* pathfinding, engine, and audio.',
      },
      {
        label: 'Prior Qualifications',
        detail:
          '4 A-Levels / Level 3 Qualifications and 12 GCSEs (A*–C, including Maths A*, ICT A & Triple Science A).',
      },
    ],
  },
]

export const SKILL_CATEGORIES = [
  {
    num: '01',
    category: 'Systems & Infrastructure',
    skills: [
      'Systems Integration',
      'Build & Release Engineering',
      'Windows & Linux Administration',
      'Virtualisation',
      'System Verification & Testing',
      'Cisco Switching & Routing',
      'NTLite OS Imaging & Deployment',
      'ISO 6 Cleanroom Compliance',
    ],
  },
  {
    num: '02',
    category: 'Software & Web Development',
    skills: [
      'C# & .NET',
      'TypeScript & JavaScript (ES6+)',
      'Node.js & Hono / Express',
      'React & Vite',
      'Tailwind CSS',
      'PowerShell Scripting & Automation',
      'Java & Python',
      'SQLite & REST APIs',
    ],
  },
  {
    num: '03',
    category: 'Cloud, DevOps & Tooling',
    skills: [
      'Docker & Containerisation',
      'Microsoft 365 (Azure / Intune)',
      'Software Assurance & Composition Analysis',
      'Git & GitHub Actions',
      'ServiceNow',
      'Datto RMM & Autotask',
      'Visual Studio & JetBrains Rider',
    ],
  },
  {
    num: '04',
    category: 'Core Engineering Competencies',
    skills: [
      'Technical Ownership',
      'P1/P2 Incident Escalation',
      'Technical Documentation',
      'Cross-Functional Collaboration',
      'Client & Stakeholder Liaison',
      'Team Leadership',
      'Asset & Device Management',
      'Problem Solving & Precision',
    ],
  },
]
