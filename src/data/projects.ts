export type ProjectDomain =
  | 'All'
  | 'Sports'
  | 'Finance'
  | 'E-Commerce'
  | 'People'
  | 'Mobility';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  domain: Exclude<ProjectDomain, 'All'>;
  domainLabel: string;
  featured: boolean;
  summary: string;
  problemContext: string;
  methodology: string[];
  tools: string[];
  metrics: ProjectMetric[];
  images: { src: string; alt: string; caption: string }[];
  githubUrl: string;
  liveDashboardUrl: string;
}

export const PROJECT_DOMAINS: ProjectDomain[] = [
  'All',
  'Sports',
  'Finance',
  'E-Commerce',
  'People',
  'Mobility',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cricket-360',
    code: 'PRJ-01',
    title: 'CRICKET 360 — End-to-End Cricket Analytics',
    domain: 'Sports',
    domainLabel: 'Sports Analytics & BI Modeling',
    featured: true,
    summary:
      'Nine-page Power BI analytical platform evaluating 22,818 matches, 13,163 players, 400 teams, and 6 formats across international and domestic cricket.',
    problemContext:
      'Cricket statistics span distinct formats (T20, ODI, MDM, ODM, Test, IT20), seasons, and venues. This project unifies match, team, batting, and bowling records into a single navigable analytical model.',
    methodology: [
      'Prepared and validated multi-table cricket records using Python and Pandas prior to BI modeling.',
      'Authored DAX measures tracking 8,759K runs, 329K wickets, match volume over time, and format shares.',
      'Designed 9 Power BI views: Home, Players, Batting, Bowling, Player Records, Teams, Matches, Records, and About.',
    ],
    tools: ['Python', 'Pandas', 'Power BI', 'DAX'],
    metrics: [
      { label: 'Total Matches', value: '22,818' },
      { label: 'Total Players', value: '13,163' },
      { label: 'Teams / Formats', value: '400 / 6' },
      { label: 'BI Report', value: '9 Pages' },
    ],
    images: [
      {
        src: '/assets/cricket360.png',
        alt: 'CRICKET 360 Power BI Home Dashboard showing 13,163 players, 22,818 matches, and 400 teams',
        caption: 'Home view — format distribution, top teams, venues, and matches over time.',
      },
    ],
    githubUrl: 'https://github.com/Priyansh9112004/CRICKET-360',
    liveDashboardUrl:
      'https://app.powerbi.com/links/blC_2mVsZQ?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=9c1eec19-64aa-481c-a6de-88965ba7e0e2',
  },
  {
    id: 'financial-fraud-detection',
    code: 'PRJ-02',
    title: 'Financial Fraud Detection & Risk Analytics',
    domain: 'Finance',
    domainLabel: 'Finance & Risk Analytics (Dataset Study)',
    featured: true,
    summary:
      'Behavioral risk-scoring analysis on a 50,000-transaction dataset across 10 cities and 5 payment methods, delivered as a 3-page Power BI suite.',
    problemContext:
      'Investigates how location mismatches, device changes, high-frequency bursts, and amount anomalies combine to elevate customer transaction risk.',
    methodology: [
      'Engineered binary risk indicators (Location_mismatch, Amount_anomaly, High_Frequency, Device_Change) in Python and SQL.',
      'Computed composite Risk_Score (avg 36) and segmented all 50,000 transactions into High Risk (4,598), Medium Risk (14,913), and Low Risk (30,489).',
      'Built 3 Power BI views: Transaction Monitoring, Fraud Pattern Analysis, and Customer Risk Profiling.',
    ],
    tools: ['Python', 'SQL', 'Power BI', 'Excel'],
    metrics: [
      { label: 'Transactions', value: '50,000' },
      { label: 'High Risk', value: '4,598' },
      { label: 'Medium Risk', value: '14,913' },
      { label: 'Avg Risk Score', value: '36' },
    ],
    images: [
      {
        src: '/assets/fraud.png',
        alt: 'Financial Fraud Detection Dashboard filtered to Ahmedabad showing 4,943 transactions',
        caption: 'Page 1 — Interactive location/payment slicers (filtered to Ahmedabad: 4,943 records).',
      },
      {
        src: '/assets/fraud-page-2.png',
        alt: 'Fraud Pattern Analysis and Behavioral Insights page',
        caption: 'Page 2 — Payment method split, amount anomalies (5.09K), and device/location flags.',
      },
      {
        src: '/assets/fraud-page-3.png',
        alt: 'Risk Analytics and Customer Profiling page showing 4,598 high risk, 14,913 medium risk, and 30,489 low risk transactions',
        caption: 'Page 3 — Customer risk table, top 20 high-risk customers, and city risk scores.',
      },
    ],
    githubUrl: 'https://github.com/Priyansh9112004/Financial-Fraud-Detection-Risk-Analytics',
    liveDashboardUrl:
      'https://app.powerbi.com/links/F0ROzT_O5i?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare',
  },
  {
    id: 'ecommerce-sales-recommendation',
    code: 'PRJ-03',
    title: 'E-Commerce Recommendation & Sales Analysis',
    domain: 'E-Commerce',
    domainLabel: 'Sales, RFM & Market Basket Analytics',
    featured: false,
    summary:
      'Analyzed 7,854 transaction records spanning 3,000 orders and 873 customers (₹68.08M revenue), pairing RFM segmentation and Apriori association rules with Power BI.',
    problemContext:
      'Commercial teams require visibility into category revenue concentration, customer retention tiers, and frequent product pairings for cross-selling.',
    methodology: [
      'Queried and aggregated 7,854 line-item records and 10,976 units sold using SQL and Python.',
      'Segmented 873 customers via RFM scoring and generated cross-sell rules using the Apriori algorithm.',
      'Delivered interactive Power BI reporting across ₹68.08M total revenue, ₹22.69K AOV, city demand, and payment modes.',
    ],
    tools: ['SQL', 'Python', 'Power BI', 'Excel'],
    metrics: [
      { label: 'Records / Orders', value: '7,854 / 3,000' },
      { label: 'Customers', value: '873' },
      { label: 'Total Revenue', value: '₹68.08M' },
      { label: 'Avg Order Value', value: '₹22.69K' },
    ],
    images: [
      {
        src: '/assets/ecommerce-sales.png',
        alt: 'E-Commerce Sales Analysis Power BI dashboard showing ₹68.08M revenue and 3,000 orders',
        caption: 'Sales Performance view — category revenue, city ranking, and payment mode share.',
      },
    ],
    githubUrl: 'https://github.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis',
    liveDashboardUrl:
      'https://app.powerbi.com/links/g_q9DTRXTU?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare',
  },
  {
    id: 'hr-analytics-dashboard',
    code: 'PRJ-04',
    title: 'HR Analytics & Workforce Attrition Dashboard',
    domain: 'People',
    domainLabel: 'People & Workforce Analytics',
    featured: false,
    summary:
      'Interactive Power BI workforce dashboard evaluating 1,470 employee records, 237 attrition cases (16.12% rate), departmental turnover, and job satisfaction scores.',
    problemContext:
      'Highlights how attrition varies across departments, age bands, education levels, and job roles to support targeted retention planning.',
    methodology: [
      'Structured workforce fields and age-band buckets in Excel and Power Query.',
      'Built KPI summaries for overall headcount (1,470), active staff (1,233), attrition count (237), and average age (37).',
      'Added interactive slicers and a job-role satisfaction matrix.',
    ],
    tools: ['Power BI', 'Excel', 'Power Query'],
    metrics: [
      { label: 'Employees', value: '1,470' },
      { label: 'Attrition Count', value: '237' },
      { label: 'Attrition Rate', value: '16.12%' },
      { label: 'Active Staff', value: '1,233' },
    ],
    images: [
      {
        src: '/assets/hr-analytics.png',
        alt: 'HR Analytics Dashboard showing 1,470 employees and 16.12% attrition rate',
        caption: 'Workforce attrition view across departments, age bands, and job satisfaction.',
      },
    ],
    githubUrl: 'https://github.com/Priyansh9112004/HR-Analytics-Dashboard',
    liveDashboardUrl:
      'https://app.powerbi.com/links/6czq0Pu778?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare',
  },
  {
    id: 'ola-ride-performance',
    code: 'PRJ-05',
    title: 'Ola Ride Performance & Cancellation Dashboard',
    domain: 'Mobility',
    domainLabel: 'Operations & Mobility Analytics',
    featured: false,
    summary:
      'Five-page Power BI operations report examining 19.82K ride bookings, completion rates (61.92%), cancellation drivers, vehicle categories, and rider ratings.',
    problemContext:
      'Tracks ride fulfillment bottlenecks caused by driver cancellations, customer cancellations, and unfulfilled dispatches across vehicle segments.',
    methodology: [
      'Analyzed booking status splits across 19.82K rides: 12.27K successful (61.92%), 3.52K driver canceled (17.74%), 2.05K customer canceled (10.35%), and 1.98K driver not found (9.99%).',
      'Built 5 Power BI report pages: Overall, Vehicle Type, Revenue, Cancellation, and Ratings.',
      'Compared performance across Auto, Mini, Prime Sedan, Prime SUV, Bike, and eBike segments.',
    ],
    tools: ['Power BI', 'Excel', 'Data Modeling'],
    metrics: [
      { label: 'Total Bookings', value: '19.82K' },
      { label: 'Success Rate', value: '61.92%' },
      { label: 'Driver Canceled', value: '17.74%' },
      { label: 'BI Views', value: '5 Pages' },
    ],
    images: [
      {
        src: '/assets/ola-overall.png',
        alt: 'Ola Ride Performance Dashboard overall view showing 19.82K bookings and status breakdown',
        caption: 'Overall bookings view — status distribution and daily booking trend.',
      },
    ],
    githubUrl: 'https://github.com/Priyansh9112004/ola-sales-performance-dashboard',
    liveDashboardUrl:
      'https://app.powerbi.com/links/k4mMMzrhPT?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=272a5b8f-41e4-4774-b90e-0eb16a6d41c9',
  },
  {
    id: 'rohit-sharma-career-stats',
    code: 'PRJ-06',
    title: 'Rohit Sharma Career Statistics Dashboard',
    domain: 'Sports',
    domainLabel: 'Sports Performance Visualization',
    featured: false,
    summary:
      'Interactive Power BI sports profile evaluating 388 international innings, 14,744 runs, 45.47 batting average, and 98.94 strike rate across Test, ODI, and T20I formats.',
    problemContext:
      'Compares scoring tempo, boundary mix, and annual milestone consistency across all three international cricket formats.',
    methodology: [
      'Built format slicers (ODI, T20I, Test) and year-range filters (2007–2021).',
      'Visualized boundary counts (1,369 fours vs. 436 sixes), balls faced, and yearly run totals.',
      'Tracked 50s and 100s scoring curves across international seasons.',
    ],
    tools: ['Power BI', 'Excel', 'Data Visualization'],
    metrics: [
      { label: 'Total Innings', value: '388' },
      { label: 'Total Runs', value: '14,744' },
      { label: 'Batting Avg', value: '45.47' },
      { label: 'Strike Rate', value: '98.94' },
    ],
    images: [
      {
        src: '/assets/rohit-sharma-stats.png',
        alt: 'Rohit Sharma Career Stats Analysis dashboard showing 388 innings and 14,744 runs',
        caption: 'Career overview across ODI, T20I, and Test formats (2007–2021).',
      },
    ],
    githubUrl: 'https://github.com/Priyansh9112004/rohit-sharma-career-analysis-dashboard',
    liveDashboardUrl:
      'https://app.powerbi.com/links/UJBdZJVT5d?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare',
  },
];
