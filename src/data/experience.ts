export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  category: 'Full-Time' | 'Internship';
  summary: string;
  highlights: string[];
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'qtn-analyst',
    organization: 'QTN Global Services Pvt. Ltd.',
    role: 'Data Analyst',
    period: 'Jan 2026 – Present',
    location: 'Alwar, Rajasthan',
    category: 'Full-Time',
    summary:
      'Leading daily, weekly, and monthly Excel, SQL, and Power BI reporting workflows to track operational metrics and support management decisions.',
    highlights: [
      'Build and maintain Excel reports and dashboards for daily, weekly, and monthly business reporting.',
      'Create Pivot Tables, charts, KPI summaries, and management reports.',
      'Clean, validate, and organize business data to improve reporting accuracy.',
      'Prepare trend analysis reports and performance summaries for business review.',
      'Use SQL and Power BI for data extraction, visualization, and reporting when required.',
    ],
  },
  {
    id: 'qtn-intern',
    organization: 'QTN Global Services Pvt. Ltd.',
    role: 'Data Analyst Intern',
    period: 'Sep 2025 – Dec 2025',
    location: 'Alwar, Rajasthan',
    category: 'Internship',
    summary:
      'Executed operational data collection, cleaning, spreadsheet dashboards, and internal validation checks prior to transitioning into the Data Analyst role.',
    highlights: [
      'Collected, cleaned, and maintained business data using Excel and Google Sheets.',
      'Prepared daily and weekly performance reports.',
      'Built charts and dashboards to visualize business metrics.',
      'Assisted in data validation and reporting for internal teams.',
    ],
  },
];

export const ANALYTICS_DELIVERY_PILLARS = [
  {
    code: 'DEL-01',
    title: 'End-to-End Analytics Portfolio',
    detail:
      'Practical BI and data preparation across Sports, Finance, E-Commerce, HR, and Mobility datasets.',
  },
  {
    code: 'DEL-02',
    title: 'Multi-Tool Execution',
    detail:
      'Hands-on integration of Excel, SQL/MySQL, Python (Pandas/NumPy/Matplotlib), and Power BI (Power Query & DAX).',
  },
  {
    code: 'DEL-03',
    title: 'Verified Metrics & Live Reports',
    detail:
      'Every KPI and project output published here maps directly to GitHub repositories and interactive Power BI views.',
  },
];
