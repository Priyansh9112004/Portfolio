export interface SkillSpec {
  id: string;
  code: string;
  name: string;
  category: string;
  roleFocus: string;
  summary: string;
  capabilities: string[];
  projectIds: string[];
}

export const SKILLS: SkillSpec[] = [
  {
    id: 'power-bi',
    code: 'SKL-01',
    name: 'Power BI & DAX',
    category: 'Business Intelligence',
    roleFocus: 'Interactive Dashboards & KPI Modeling',
    summary:
      'Designing multi-page BI reports with structured data models, Power Query shaping, DAX measures, slicers, and clear visual hierarchy.',
    capabilities: [
      'Multi-page report architecture & navigation',
      'Power Query data shaping & transformations',
      'Relational data modeling',
      'DAX measures, KPI cards & calculated ratios',
      'Interactive slicers & drill-through filtering',
    ],
    projectIds: [
      'cricket-360',
      'financial-fraud-detection',
      'ecommerce-sales-recommendation',
      'hr-analytics-dashboard',
      'ola-ride-performance',
      'rohit-sharma-career-stats',
    ],
  },
  {
    id: 'sql-mysql',
    code: 'SKL-02',
    name: 'SQL & MySQL',
    category: 'Querying & Relational Data',
    roleFocus: 'Data Extraction, Joins & Validation',
    summary:
      'Writing structured SQL queries to extract, aggregate, validate, and segment transactional datasets for reporting and downstream BI tools.',
    capabilities: [
      'Multi-table joins & relational querying',
      'Aggregations, GROUP BY & HAVING filters',
      'Common Table Expressions (CTEs) & subqueries',
      'Window functions for ranking & period comparisons',
      'Data completeness & duplicate checks',
    ],
    projectIds: ['financial-fraud-detection', 'ecommerce-sales-recommendation'],
  },
  {
    id: 'python-eda',
    code: 'SKL-03',
    name: 'Python (Pandas, NumPy, Matplotlib)',
    category: 'Data Preparation & EDA',
    roleFocus: 'Cleaning, Feature Engineering & Analysis',
    summary:
      'Using Python scripts and notebooks to clean raw files, engineer analytical flags, run exploratory statistics, and prepare modeling tables.',
    capabilities: [
      'Data cleaning & schema normalization with Pandas',
      'Numerical transformations with NumPy',
      'Exploratory charts with Matplotlib',
      'Risk-flag & anomaly logic (50,000-row fraud study)',
      'RFM segmentation & Apriori market-basket rules',
    ],
    projectIds: [
      'cricket-360',
      'financial-fraud-detection',
      'ecommerce-sales-recommendation',
    ],
  },
  {
    id: 'excel-sheets',
    code: 'SKL-04',
    name: 'Microsoft Excel & Google Sheets',
    category: 'Spreadsheet Reporting',
    roleFocus: 'Pivot Summaries, Validation & Tabular Models',
    summary:
      'Building structured operational spreadsheets, Pivot Tables, lookup formulas, and clean data validation workflows.',
    capabilities: [
      'Pivot Tables & dynamic summary tables',
      'Lookup functions (VLOOKUP / XLOOKUP / INDEX-MATCH)',
      'Data cleaning, deduplication & validation rules',
      'KPI summary views & structured charts',
      'Google Sheets collaborative tracking',
    ],
    projectIds: [
      'financial-fraud-detection',
      'ecommerce-sales-recommendation',
      'hr-analytics-dashboard',
      'ola-ride-performance',
      'rohit-sharma-career-stats',
    ],
  },
  {
    id: 'bi-storytelling',
    code: 'SKL-05',
    name: 'KPI Reporting & Data Storytelling',
    category: 'Analytical Methodology',
    roleFocus: 'Decision Support & Business Clarity',
    summary:
      'Translating raw operational records into structured metrics, comparative breakdowns, and concise narratives stakeholders can act on.',
    capabilities: [
      'Defining domain-relevant KPIs & rates',
      'Trend, cohort & variance comparison',
      'Customer & risk tier segmentation',
      'Executive summary layout & visual restraint',
    ],
    projectIds: [
      'cricket-360',
      'financial-fraud-detection',
      'ecommerce-sales-recommendation',
      'hr-analytics-dashboard',
      'ola-ride-performance',
    ],
  },
  {
    id: 'git-workflow',
    code: 'SKL-06',
    name: 'Git, GitHub & Core Workflow',
    category: 'Analytics Tooling & Process',
    roleFocus: 'Version Control, EDA & Trend Analysis',
    summary:
      'Applying structured data cleaning, exploratory data analysis, trend reporting, and clean Git/GitHub/VS Code version control across analytics deliverables.',
    capabilities: [
      'Data cleaning, validation & trend analysis',
      'Exploratory Data Analysis (EDA) & dashboard storytelling',
      'Git, GitHub & VS Code version-control workflow',
    ],
    projectIds: [
      'cricket-360',
      'financial-fraud-detection',
      'ecommerce-sales-recommendation',
      'hr-analytics-dashboard',
      'ola-ride-performance',
      'rohit-sharma-career-stats',
    ],
  },
];
