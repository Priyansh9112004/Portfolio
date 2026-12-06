export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  category: 'Professional Experience' | 'Internship';
  summary: string;
  highlights: string[];
  clarification?: string;
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'qtn-global',
    organization: 'QTN Global Services Pvt. Ltd.',
    role: 'SEO & Website-Related Work',
    period: 'Professional Experience',
    location: 'Alwar, Rajasthan',
    category: 'Professional Experience',
    summary:
      'Working on SEO and website-related tasks in a commercial setting—supporting website operations, search visibility workflows, and structured tracking.',
    highlights: [
      'Executed website-related updates and SEO support tasks.',
      'Developed practical familiarity with how web structure, search metrics, and operational tracking inform digital performance.',
    ],
    clarification:
      'Presented honestly as SEO and website-related work without claiming dedicated Data Analyst employment tenure.',
  },
  {
    id: 'bharat-intern',
    organization: 'Bharat Intern',
    role: 'Full Stack Development Intern',
    period: 'August 2024 – September 2024',
    location: 'Virtual Internship',
    category: 'Internship',
    summary:
      'Completed a virtual Full Stack Development internship (commencing August 18, 2024 per official welcome letter), building responsive web application interfaces.',
    highlights: [
      'Built responsive frontend components using HTML, CSS, and JavaScript.',
      'Applied structured version-control and web-development practices.',
    ],
  },
];

export const ANALYTICS_DELIVERY_PILLARS = [
  {
    code: 'DEL-01',
    title: 'Six End-to-End Analytics Projects',
    detail:
      'Practical BI and data preparation capability demonstrated across Sports, Finance, E-Commerce, HR, and Mobility datasets.',
  },
  {
    code: 'DEL-02',
    title: 'Multi-Tool Execution',
    detail:
      'Hands-on integration of Python (Pandas/NumPy), SQL/MySQL, Excel, and Power BI (Power Query & DAX) from raw data to published dashboards.',
  },
  {
    code: 'DEL-03',
    title: 'Honest Scope & Verified Metrics',
    detail:
      'Every KPI and project output published in this portfolio maps directly to documented repositories and Power BI reports.',
  },
];
