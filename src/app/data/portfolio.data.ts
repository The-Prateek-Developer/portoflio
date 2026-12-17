export interface RecruiterMetric {
  value: string;
  label: string;
  detail: string;
  icon: string;
  tone: 'cobalt' | 'cyan' | 'emerald' | 'amber';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  badge: string;
  stack: string[];
  highlights: {
    title: string;
    detail: string;
    metric?: string;
    icon: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'angular-pwa' | 'realtime' | 'fullstack';
  categoryLabel: string;
  tagline: string;
  stack: string[];
  impact: string;
  bullets: string[];
  liveUrls?: { label: string; url: string }[];
  icon: string;
  accent: 'cobalt' | 'cyan' | 'emerald';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  priority?: boolean;
  skills: { name: string; level: string }[];
}

export interface RbacRoleSimulation {
  id: 'client' | 'sub-admin' | 'admin';
  label: string;
  guardStatus: string;
  tokenScope: string;
  routes: { path: string; allowed: boolean }[];
  summary: string;
}

export const CANDIDATE_PROFILE = {
  name: 'Prateek Mishra',
  initials: 'PM',
  role: 'Frontend Software Engineer',
  headlineStack: 'Angular • TypeScript • Web Security',
  experienceYears: '3+ Years',
  location: 'Noida, India',
  phone: '+91 7668990337',
  email: 'prateek.mishra.cs@gmail.com',
  linkedin: 'https://linkedin.com/in/prateek-mishra/',
  github: 'https://github.com/The-Prateek-Developer',
  cvFile: 'Prateek_CV_Frontend_Developer.pdf',
  summary:
    'Frontend Software Engineer with 3+ years of experience building secure, accessible, production Angular and TypeScript applications. Specialises in complex user interaction flows, authentication and authorisation (JWT, OAuth 2.0, RBAC, route guards), reusable component libraries with Tailwind CSS, and browser platform APIs such as Service Workers for offline-first apps.',
  education: {
    degree: 'Bachelor of Technology, Computer Science (AI & ML Specialisation)',
    university: 'GLA University',
    location: 'Mathura, India',
    period: '08/2019 – 06/2023',
  },
};

export const RECRUITER_METRICS: RecruiterMetric[] = [
  {
    value: '3+ Yrs',
    label: 'Production Angular',
    detail: 'Enterprise TypeScript, RxJS & NgRx architecture',
    icon: 'verified',
    tone: 'cobalt',
  },
  {
    value: '3+ Apps',
    label: 'Live Healthcare Platforms',
    detail: 'Handling sensitive patient & client data at Meduhub',
    icon: 'medical_services',
    tone: 'cyan',
  },
  {
    value: '60%+',
    label: 'Faster CI/CD Releases',
    detail: 'Automated GitHub Actions & Docker pipelines on GCP',
    icon: 'rocket_launch',
    tone: 'emerald',
  },
  {
    value: '1,000+',
    label: 'Offline Leads Synced',
    detail: 'Service Worker PWA with auto-sync & duplicate guard',
    icon: 'cloud_sync',
    tone: 'amber',
  },
];

export const RBAC_SIMULATIONS: RbacRoleSimulation[] = [
  {
    id: 'client',
    label: 'Client',
    guardStatus: 'CanActivate: Scoped Access',
    tokenScope: 'role: "client" | mfa: verified',
    summary: 'Protected patient/client portal with strict JWT route isolation.',
    routes: [
      { path: '/portal/dashboard', allowed: true },
      { path: '/portal/records', allowed: true },
      { path: '/sub-admin/queue', allowed: false },
      { path: '/admin/rbac-policies', allowed: false },
    ],
  },
  {
    id: 'sub-admin',
    label: 'Sub-Admin',
    guardStatus: 'CanActivate: Operational Tier',
    tokenScope: 'role: "sub-admin" | audit: enabled',
    summary: 'Monitoring, lead verification, and scoped export without system-wide override.',
    routes: [
      { path: '/portal/dashboard', allowed: true },
      { path: '/sub-admin/queue', allowed: true },
      { path: '/sub-admin/exports', allowed: true },
      { path: '/admin/rbac-policies', allowed: false },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    guardStatus: 'CanActivate: Full Guarded Access',
    tokenScope: 'role: "admin" | scope: full',
    summary: 'Complete RBAC governance, interceptor telemetry, and zero-loss data operations.',
    routes: [
      { path: '/portal/dashboard', allowed: true },
      { path: '/sub-admin/queue', allowed: true },
      { path: '/admin/rbac-policies', allowed: true },
      { path: '/admin/audit-logs', allowed: true },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'meduhub',
    role: 'Software Development Engineer',
    company: 'Meduhub Pvt. Ltd.',
    period: '09/2023 – Present',
    location: 'Noida, India',
    badge: 'Current Role • Angular Core',
    stack: [
      'Angular',
      'TypeScript',
      'RxJS',
      'NgRx',
      'Angular Material',
      'Tailwind CSS',
      'JWT / RBAC',
      'FastAPI',
      'Docker',
      'GCP',
    ],
    highlights: [
      {
        title: 'Production Healthcare Platforms',
        detail:
          'Engineered 3+ production healthcare web applications with Angular, TypeScript, and Tailwind CSS serving live users and sensitive patient data.',
        metric: '3+ Live Apps',
        icon: 'health_and_safety',
      },
      {
        title: '3-Tier RBAC & JWT Route Guards',
        detail:
          'Designed and built a role-based access control interface for Client, Sub-Admin, and Admin roles using JWT authentication, Angular route guards, and protected routes.',
        metric: '3 Role Tiers',
        icon: 'admin_panel_settings',
      },
      {
        title: 'Reusable Component Library',
        detail:
          'Built a library of reusable, accessible UI components with Angular Material, RxJS, and NgRx, translating product specs into consistent multi-step flows.',
        metric: 'NgRx + Material',
        icon: 'widgets',
      },
      {
        title: 'Interceptor Caching & FastAPI Integration',
        detail:
          'Integrated REST and FastAPI services through Angular HttpClient interceptors with centralised error handling and strategic caching.',
        metric: 'Centralised HTTP',
        icon: 'hub',
      },
      {
        title: 'CI/CD Automation & Zero-Loss Migrations',
        detail:
          'Built GitHub Actions & Docker pipelines on GCP cutting manual deployment effort by over 60%, alongside PostgreSQL and MongoDB schema migrations with zero data loss.',
        metric: '60%+ Faster Deploys',
        icon: 'cloud_upload',
      },
    ],
  },
  {
    id: 'dysmech',
    role: 'Software Development Engineer (Python)',
    company: 'Dysmech Consultancy Services',
    period: '07/2022 – 05/2023',
    location: 'Mathura, India',
    badge: 'Data & Engineering Foundation',
    stack: ['Python', 'Data Pipelines', 'Data Modeling', 'Analytics', 'Specs'],
    highlights: [
      {
        title: 'Automated Analysis Pipelines',
        detail:
          'Built data analysis pipelines for marketing, sales, and operations, reducing manual reporting effort by about 50%.',
        metric: '~50% Effort Saved',
        icon: 'analytics',
      },
      {
        title: 'Cross-Team Data Modeling',
        detail:
          'Turned ambiguous business requirements into structured data models and specifications, improving cross-team handoffs across concurrent client projects.',
        metric: 'Multi-Project',
        icon: 'schema',
      },
    ],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'offline-pwa',
    title: 'Offline-First Lead Collection PWA',
    category: 'angular-pwa',
    categoryLabel: 'Angular & Service Workers',
    tagline:
      'Resilient field-data Progressive Web App capturing 1,000+ leads offline with automatic background sync.',
    stack: ['Angular', 'TypeScript', 'Service Workers', 'PWA', 'MySQL', 'RBAC'],
    impact: '1,000+ offline leads synced • Zero duplicate junk entries',
    icon: 'wifi_off',
    accent: 'cobalt',
    bullets: [
      'Built an offline-first PWA on Service Workers and browser storage that captured 1,000+ field leads without internet and synced automatically on reconnect.',
      'Prevented duplicate submissions with IP-based controls, eliminating junk entries.',
      'Added RBAC-protected admin and sub-admin panels for live monitoring and data export.',
    ],
  },
  {
    id: 'sobraniye',
    title: 'Sobraniye Event Registration Platform',
    category: 'realtime',
    categoryLabel: 'Real-Time RxJS & Forms',
    tagline:
      'Live event registration system for Rus Education featuring real-time seat availability and strict validation.',
    stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    impact: 'Delivered as a live production system for a real event',
    icon: 'event_available',
    accent: 'cyan',
    bullets: [
      'Built a real-time Angular registration frontend with live seat availability updates powered by RxJS.',
      'Engineered reactive forms with strict validation and an administrative dashboard for event operations.',
    ],
  },
  {
    id: 'university-sites',
    title: 'University Web Platforms (tsmu.in & pskgu.com)',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Ownership',
    tagline:
      'End-to-end architecture and deployment of two live, responsive, cross-browser university websites.',
    stack: ['Angular', 'TypeScript', 'Bootstrap', 'PHP', 'MySQL'],
    impact: 'Sole developer • 2 live production university portals',
    icon: 'school',
    accent: 'emerald',
    liveUrls: [
      { label: 'tsmu.in', url: 'https://tsmu.in' },
      { label: 'pskgu.com', url: 'https://pskgu.com' },
    ],
    bullets: [
      'Sole developer of 2 live, responsive, cross-browser university websites, owning architecture through deployment.',
      'Delivered accessible, SEO-friendly interfaces backed by structured PHP & MySQL data flows.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Angular & Frontend Core',
    subtitle: 'Primary Specialization (3+ Yrs Production)',
    icon: 'code',
    priority: true,
    skills: [
      { name: 'Angular', level: 'Primary' },
      { name: 'TypeScript', level: 'Primary' },
      { name: 'RxJS', level: 'Advanced' },
      { name: 'NgRx', level: 'Advanced' },
      { name: 'Angular Material', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'HTML5 / CSS3 / SCSS', level: 'Advanced' },
      { name: 'React.js / Next.js / Redux', level: 'Proficient' },
    ],
  },
  {
    id: 'security',
    title: 'Web Security & Quality',
    subtitle: 'Auth, Route Protection & Testing',
    icon: 'security',
    skills: [
      { name: 'JWT Authentication', level: 'Production' },
      { name: 'OAuth 2.0', level: 'Production' },
      { name: 'RBAC & Route Guards', level: 'Production' },
      { name: 'HTTP Interceptors', level: 'Production' },
      { name: 'Service Workers / PWA', level: 'Production' },
      { name: 'Playwright', level: 'Testing' },
      { name: 'ESLint & Prettier', level: 'Quality' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data Layer',
    subtitle: 'API Integration & Zero-Loss Migrations',
    icon: 'storage',
    skills: [
      { name: 'REST APIs', level: 'Integration' },
      { name: 'FastAPI', level: 'Integration' },
      { name: 'Node.js & Express.js', level: 'Full-Stack' },
      { name: 'Python', level: 'Production' },
      { name: 'PostgreSQL', level: 'Schemas' },
      { name: 'MongoDB', level: 'Schemas' },
      { name: 'MySQL', level: 'Schemas' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Workflow',
    subtitle: 'Automated Delivery & Collaboration',
    icon: 'cloud_done',
    skills: [
      { name: 'Git & GitHub Actions', level: 'CI/CD' },
      { name: 'Docker', level: 'Containers' },
      { name: 'Google Cloud (GCP)', level: 'Cloud' },
      { name: 'Linux & npm', level: 'Tooling' },
      { name: 'Figma & Jira', level: 'Product' },
    ],
  },
];
