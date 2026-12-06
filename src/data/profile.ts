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
    'Data Analyst with nearly one year of professional experience in Excel reporting, dashboard development, data cleaning, and business performance analysis—proficient in Excel, SQL, Power BI, and Python.',
} as const;

export const ROUTES: RouteItem[] = [
  {
    index: '01',
    path: '/',
    label: 'Home',
    summary: 'Interactive BI telemetry workspace, KPI views, and featured dashboards.',
  },
  {
    index: '02',
    path: '/about',
    label: 'About',
    summary: 'Analyst profile, reporting methodology, and operational focus.',
  },
  {
    index: '03',
    path: '/skills',
    label: 'Skills',
    summary: 'Interactive SQL, Excel, Python, and Power BI workflows and coverage.',
  },
  {
    index: '04',
    path: '/projects',
    label: 'Projects',
    summary: 'Interactive BI & data analytics case studies with live Power BI links.',
  },
  {
    index: '05',
    path: '/experience',
    label: 'Experience',
    summary: 'QTN Global Services Data Analyst & Intern track record and BI delivery.',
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
