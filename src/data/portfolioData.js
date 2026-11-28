export const PROFILE = {
  name: 'Ethan Pugh',
  username: 'ethanpugh',
  title: 'Systems Engineer & Software Developer',
  credentials: 'BSc Computer Science (First Class Honours)',
  currentRole: 'Systems Engineer @ General Dynamics Mission Systems',
  summary:
    'Systems Engineer and First Class Computer Science graduate specialising in build & release engineering, systems integration, C#/.NET and full-stack JavaScript development, and infrastructure automation. Passionate about building reliable mission-critical systems and privacy-first, self-hosted software.',
  emailParts: {
    user: 'ethanpugh.business',
    domain: 'hotmail.com',
  },
  github: 'https://github.com/ethanpugh',
  linkedin: 'https://www.linkedin.com/in/ethantpugh',
  portfolioUrl: 'https://ethanpugh.github.io',
  avatarUrl: 'https://avatars.githubusercontent.com/u/57467541?v=4',
  highlights: [
    {
      label: 'Experience',
      value: '4+ Years Industry',
      subtext: 'Mission Systems, Enterprise IT & Semiconductor',
    },
    {
      label: 'Academic',
      value: '1st Class BSc (Hons)',
      subtext: 'Swansea University • Two Student Exemplars',
    },
    {
      label: 'Core Stack',
      value: 'Systems & Full-Stack',
      subtext: 'Windows/Linux • C#/.NET • React • Docker',
    },
    {
      label: 'Specialism',
      value: 'Build & Automation',
      subtext: 'Release Engineering, Verification & Self-Hosting',
    },
  ],
}

export const EXPERIENCE = [
  {
    id: 'gdms-systems-engineer',
    role: 'Systems Engineer',
    company: 'General Dynamics Mission Systems',
    period: 'July 2024 – Present',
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
          'Produce and maintain build instructions, technical guidance, and test material while taking ownership of engineering problems and driving issues towards evidenced resolutions across cross-functional teams.',
      },
    ],
  },
  {
    id: 'centerprise-operations-engineer',
    role: 'Operations Engineer',
    company: 'Centerprise International',
    period: 'August 2023 – June 2024',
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
          'Served as a key escalation point for critical P1 and P2 incidents, delivering rapid root-cause resolution for business-critical internal and client outages.',
      },
      {
        title: 'Throughput & SLA Performance',
        description:
          'Consistently exceeded team ticket-closure and SLA benchmarks within 10 months of joining through structured triage and remote diagnostics.',
      },
      {
        title: 'Knowledge Base & Stakeholder Liaison',
        description:
          'Authored service-desk runbooks and onboarding documentation while partnering with senior client stakeholders on implementations and out-of-hours incidents.',
      },
    ],
  },
  {
    id: 'nexperia-newport',
    role: 'IT Engineer & IT Technician',
    company: 'Nexperia Newport',
    period: 'June 2022 – August 2023',
    current: false,
    subRoles: [
      { role: 'IT Engineer', period: 'Jan 2023 – Aug 2023' },
      { role: 'IT Technician', period: 'Jun 2022 – Dec 2022' },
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
          'Engineered a bespoke NTLite imaging pipeline to automate endpoint provisioning, coordinated a 200+ laptop rollout, and led a successful Windows 11 migration trial.',
      },
      {
        title: 'Network & Virtualisation Infrastructure',
        description:
          'Patched and configured Cisco switches and routers while deploying virtualised environments and documented workarounds for legacy manufacturing software.',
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
    id: 'cadence',
    title: 'Cadence',
    subtitle: 'Real-Time Household Pet Medication Tracker',
    category: 'Full-Stack Web & Docker',
    period: '2026',
    repoUrl: 'https://github.com/ethanpugh/cadence',
    image: '/images/Cadence.png',
    description:
      'A 100% self-hosted, mobile-first web application designed to coordinate twice-daily pet medication across multiple household caregivers and prevent accidental double-dosing.',
    highlights: [
      'Anti-double-dose status banner with live time-since-last-dose counter and caregiver attribution.',
      'Zero-dependency Node.js 22 Alpine server backed by built-in node:sqlite and 2.5s LAN live polling.',
      'Bottle shelf-life expiry tracker, weekly adherence score browser, and multi-stage Docker deployment.',
    ],
    tech: ['React 19', 'Vite', 'Tailwind CSS v4', 'Node.js 22', 'SQLite', 'Docker'],
  },
  {
    id: 'floodgate',
    title: 'Floodgate',
    subtitle: 'Privacy-First Clinical Symptom & Analytics Journal',
    category: 'Full-Stack Web & Analytics',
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
    title: 'WEPA (Windows Easy Privacy Application)',
    subtitle: 'BSc Dissertation & Windows 10/11 Privacy Utility',
    category: 'Desktop & Systems Engineering',
    period: '2021 · Updated 2026',
    repoUrl: 'https://github.com/ethanpugh/wepa',
    image: '/images/WEPA.png',
    description:
      'Created as part of my third-year BSc dissertation at Swansea University (adopted as a reference for future students) and uplifted to .NET 10 for Windows 10 and Windows 11. A C# and PowerShell desktop utility that empowers novice and advanced users to strip Windows bloatware and telemetry.',
    highlights: [
      'Dual-mode workflow: guided "Easy Privacy" explanations for novices and selective/bulk Appx package removal for power users.',
      'Combines a native C#/.NET 10 WinForms GUI with automated PowerShell scripting to detect and remove preinstalled Windows 10/11 bloatware.',
      'Accompanying research dissertation analysing Windows privacy and bloat was retained by Swansea University as a student exemplar.',
    ],
    tech: ['C#', '.NET 10', 'PowerShell', 'Windows 10/11', 'Visual Studio / Rider'],
  },
  {
    id: 'eleven',
    title: 'Eleven',
    subtitle: 'EA Sports FC Clubs Position Randomiser',
    category: 'TypeScript Web & Gaming Utility',
    period: '2026',
    repoUrl: 'https://github.com/ethanpugh/eleven',
    image: '/images/Eleven.png',
    description:
      'A lightweight, interactive web application for deciding who plays where in EA Sports FC Clubs, featuring a tactical pitch visualiser across all 32 official club formations.',
    highlights: [
      'Strict front-to-back distribution engine (FWD → MID → DEF → GK) with attacking priority and sequential slot-machine reveal animations.',
      'Interactive pitch supporting all 32 3-back, 4-back, and 5-back FC Clubs formations with click-to-pin player position locking.',
      'Persistent localStorage club rosters and one-click shareable squad URLs (?squad=...) to pre-load lineups on any browser.',
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'GitHub Pages'],
  },
]

export const ARCHIVE_PROJECTS = [
  {
    title: 'Jailscape',
    language: 'Java • JavaFX',
    year: '2019',
    repoUrl: 'https://github.com/ethanpugh/jailscape',
    description:
      '2D turn-based game built in JavaFX featuring a custom A* pathfinding algorithm, bespoke game engine, graphics, and audio. Led a 4-person engineering team to coordinate workload and delivery.',
  },
  {
    title: 'Gomoku Solver',
    language: 'Python',
    year: '2021',
    repoUrl: 'https://github.com/ethanpugh/gomoku-solver',
    description:
      'Autonomous Python game-playing agent designed to evaluate board states and solve/win Gomoku (Five in a Row) matches.',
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
    id: 'swansea-bsc',
    featured: true,
    badge: '1st Class (Hons)',
    period: '2018 – 2021',
    title: 'Swansea University',
    subtitle: 'BSc Computer Science, First Class Honours',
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
      'Selected and retained by Swansea University as a reference exemplar for future students.',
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
    category: 'Systems & Infrastructure',
    icon: 'Server',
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
    category: 'Software & Web Development',
    icon: 'Code2',
    skills: [
      'C# & .NET',
      'JavaScript (ES6+) & Node.js',
      'React & Vite',
      'Tailwind CSS',
      'PowerShell Scripting & Automation',
      'Java & JavaFX',
      'Python',
      'SQLite & REST APIs',
    ],
  },
  {
    category: 'Cloud, DevOps & Tooling',
    icon: 'Cloud',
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
    category: 'Core Engineering Competencies',
    icon: 'ShieldCheck',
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
