export interface RouteItem {
  index: string;
  path: string;
  label: string;
  summary: string;
}

export interface CoreCapability {
  id: string;
  code: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  name: 'Priyansh Agarwal',
  role: 'Data Analyst',
  targetRoles: ['Data Analyst', 'BI Analyst', 'Reporting Analyst', 'MIS Executive'],
  location: 'Alwar, Rajasthan, India',
  email: 'priyanshagarwal447@gmail.com',
  phone: '+91-7568738280',
  github: 'https://github.com/Priyansh9112004',
  linkedin: 'https://www.linkedin.com/in/priyansh-agarwal447',
  portraitPath: '/assets/profile.png',
  availability: 'Available for Data Analyst & BI Roles',
  intro:
    'Data Analyst working with SQL, Excel, Power BI, and Python to transform operational datasets into clear KPI reporting and interactive decision models—grounded in professional SEO and website operations work and six documented multi-domain analytics projects.',
} as const;

export const ROUTES: RouteItem[] = [
  {
    index: '01',
    path: '/',
    label: 'Home',
    summary: 'Kinetic 3D dataset telemetry, core capabilities, and featured work.',
  },
  {
    index: '02',
    path: '/about',
    label: 'About',
    summary: 'Professional positioning, working principles, and analytical focus.',
  },
  {
    index: '03',
    path: '/skills',
    label: 'Skills',
    summary: 'Interactive tool-to-impact matrix across SQL, Power BI, Python, and Excel.',
  },
  {
    index: '04',
    path: '/projects',
    label: 'Projects',
    summary: 'Six documented BI & analytics case studies with live Power BI links.',
  },
  {
    index: '05',
    path: '/experience',
    label: 'Experience',
    summary: 'Professional SEO & website work, web internship, and BI delivery.',
  },
  {
    index: '06',
    path: '/contact',
    label: 'Contact',
    summary: 'Direct email, phone, social channels, and validated inquiry desk.',
  },
];

export const CORE_CAPABILITIES: CoreCapability[] = [
  {
    id: 'bi',
    code: 'CAP-01',
    title: 'Power BI & DAX',
    detail: 'Multi-page data models, Power Query shaping, KPI cards, and drill-through views.',
  },
  {
    id: 'sql',
    code: 'CAP-02',
    title: 'SQL & MySQL',
    detail: 'Relational joins, CTEs, subqueries, aggregations, and data validation queries.',
  },
  {
    id: 'python',
    code: 'CAP-03',
    title: 'Python & EDA',
    detail: 'Pandas cleaning, anomaly flagging, RFM segmentation, and Apriori association rules.',
  },
  {
    id: 'excel',
    code: 'CAP-04',
    title: 'Excel & Reporting',
    detail: 'Pivot Tables, lookup formulas, structured validation, and management summaries.',
  },
];
