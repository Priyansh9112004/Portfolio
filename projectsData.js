/**
 * =============================================================================
 * CENTRALIZED PORTFOLIO PROJECTS CONFIGURATION
 * =============================================================================
 *
 * HOW TO ADD A NEW PROJECT IN THE FUTURE (2 STEPS):
 * 1. Add your project screenshot(s) into `./Assets/` (e.g., `./Assets/supply-chain-1.png`).
 * 2. Append ONE new object to the end of `window.PORTFOLIO_PROJECTS` below.
 *
 * The showcase automatically:
 * - Renders the new selector tab at the end (preserving existing project order).
 * - Switches the 3D central preview, title, description, highlights, tags, and links.
 * - Uses static preview for 1 screenshot, or an automatic looping 3D slideshow
 *   with Prev / Next / Pause-Play controls for 2+ screenshots.
 * - Handles missing optional fields (`subtitle`, `description`, `details`, `tags`,
 *   `repoUrl`, `liveUrl`) and broken image paths without breaking the layout.
 *
 * SUPPORTED PROJECT FIELDS:
 * - id          (string, required, unique)  e.g. "supply-chain-bi"
 * - tabLabel    (string, optional)          Compact label for the bottom selector tab
 * - title       (string, required)          Full display heading
 * - category    (string, optional)          Domain eyebrow label
 * - subtitle    (string, optional)          Concise metrics summary line
 * - description (string, optional)          Short overview paragraph
 * - details     (string[], optional)        Optional key achievements / bullet list
 * - tags        (string[], optional)        Technology & tools chips
 * - screenshots (string[], required)        Array of 1 or more relative image paths
 * - repoUrl     (string, optional)          GitHub repository URL
 * - liveUrl     (string, optional)          Live dashboard / demo URL
 *
 * REALISTIC EXAMPLE ENTRY (copy, uncomment, and customize):
 * {
 *   id: "supply-chain-control-tower",
 *   tabLabel: "Supply Chain BI",
 *   title: "Supply Chain & Inventory Control Tower",
 *   category: "Operations Analytics",
 *   subtitle: "120K+ SKUs · Stockout alerts · Lead-time SLA",
 *   description: "Tracked warehouse inventory turnover, vendor OTIF delivery rates, and reorder thresholds across regional hubs.",
 *   details: [
 *     "Automated safety-stock calculations in SQL and Power Query.",
 *     "Built SKU-level stockout risk heatmaps in Power BI."
 *   ],
 *   tags: ["SQL", "Power BI", "DAX", "Excel"],
 *   screenshots: [
 *     "./Assets/supply-chain-overview.png",
 *     "./Assets/supply-chain-vendors.png"
 *   ],
 *   repoUrl: "https://github.com/Priyansh9112004/supply-chain-control-tower",
 *   liveUrl: "https://app.powerbi.com/links/example-id"
 * }
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "cricket-360",
    tabLabel: "CRICKET 360",
    title: "CRICKET 360 — End-to-End Cricket Analytics",
    category: "Sports Analytics • Data Engineering",
    subtitle: "22,000+ matches · 13,000+ players · 11.5M+ records",
    description:
      "Built an end-to-end cricket analytics platform covering 22,000+ matches, 13,000+ players, and 11.5M+ ball-by-ball records with automated Python pipelines and a 9-page Power BI dashboard.",
    details: [
      "Engineered and validated large-scale cricket datasets using Python and Pandas.",
      "Built player, batting, bowling, team, match, and record-level analytics.",
      "Designed a 9-page interactive Power BI reporting experience."
    ],
    tags: ["Python", "Pandas", "Power BI", "DAX", "Data Engineering"],
    screenshots: [
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/home.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/matches.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/players.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/batting.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/bowling.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/records.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/player-records.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/teams.png",
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/about.png"
    ],
    repoUrl: "https://github.com/Priyansh9112004/CRICKET-360",
    liveUrl:
      "https://app.powerbi.com/links/blC_2mVsZQ?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=9c1eec19-64aa-481c-a6de-88965ba7e0e2"
  },
  {
    id: "fraud-detection",
    tabLabel: "Financial Fraud / Risk Analytics",
    title: "Financial Fraud Detection & Risk Analytics",
    category: "Finance Analytics",
    subtitle: "50,000+ transactions · Risk scoring · 3-page BI",
    description:
      "Analyzed 50,000+ transactions to identify suspicious activity using transaction frequency, location mismatch, device behaviour, amount anomalies, and customer risk profiling.",
    details: [
      "Designed fraud and risk KPIs for management reporting.",
      "Performed data cleaning, EDA, and risk segmentation.",
      "Built an interactive multi-page Power BI dashboard."
    ],
    tags: ["Excel", "SQL", "Python", "Power BI"],
    screenshots: ["./Assets/fraud.png", "./Assets/Page 2.png", "./Assets/Page 3.png"],
    repoUrl: "https://github.com/Priyansh9112004/Financial-Fraud-Detection-Risk-Analytics",
    liveUrl: "https://app.powerbi.com/links/F0ROzT_O5i?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  },
  {
    id: "ecommerce-sales",
    tabLabel: "Sales Dashboard",
    title: "E-Commerce Recommendation & Sales Analysis",
    category: "Sales & Customer Analytics",
    subtitle: "7,800+ records · RFM · Apriori market-basket",
    description:
      "Analyzed 7,800+ transaction records to study sales performance, customer behaviour, RFM segments, and product relationships with an Apriori recommendation workflow.",
    details: [
      "Completed sales, customer, and RFM analysis.",
      "Applied Apriori market-basket analysis.",
      "Created a product recommendation workflow."
    ],
    tags: ["Excel", "SQL", "Python", "Power BI"],
    screenshots: [
      "https://raw.githubusercontent.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/main/customer_dashboard.png",
      "https://raw.githubusercontent.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/main/recommendation_dashboard.png",
      "https://raw.githubusercontent.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/main/sales_dashboard.png"
    ],
    repoUrl: "https://github.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis",
    liveUrl: "https://app.powerbi.com/links/g_q9DTRXTU?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  },
  {
    id: "hr-analytics",
    tabLabel: "HR Analytics",
    title: "HR Analytics Dashboard",
    category: "People Analytics",
    subtitle: "Attrition · Workforce trends · Job-role KPIs",
    description:
      "Built an interactive dashboard to analyze employee attrition, workforce distribution, departmental trends, job roles, and employee demographics.",
    details: [
      "Created attrition and workforce KPIs.",
      "Analyzed department and job-role patterns.",
      "Designed management-ready visual reports."
    ],
    tags: ["Power BI", "Excel"],
    screenshots: ["./Assets/HR.png"],
    repoUrl: "https://github.com/Priyansh9112004/HR-Analytics-Dashboard",
    liveUrl: "https://app.powerbi.com/links/6czq0Pu778?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  },
  {
    id: "ola-rides",
    tabLabel: "OLA Analytics",
    title: "Ola Ride Performance Dashboard",
    category: "Mobility Analytics",
    subtitle: "Bookings · Revenue · Cancellations · Vehicle KPIs",
    description:
      "Tracked ride bookings, revenue, cancellations, customer ratings, payment methods, and vehicle-level performance through an interactive dashboard.",
    details: [
      "Analyzed successful and cancelled bookings.",
      "Compared revenue across vehicle categories.",
      "Built filters for operational performance analysis."
    ],
    tags: ["Power BI", "Excel"],
    screenshots: [
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20overall.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20Revenue.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20Cancellation.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20Vehicle%20Type.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/ola%20rating.png"
    ],
    repoUrl: "https://github.com/Priyansh9112004/ola-sales-performance-dashboard",
    liveUrl:
      "https://app.powerbi.com/links/k4mMMzrhPT?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=272a5b8f-41e4-4774-b90e-0eb16a6d41c9"
  },
  {
    id: "rohit-sharma",
    tabLabel: "Rohit Sharma Career Stats",
    title: "Rohit Sharma Career Statistics Dashboard",
    category: "Sports Analytics",
    subtitle: "Test · ODI · T20I career milestones & trends",
    description:
      "Developed an interactive cricket analytics dashboard to evaluate career performance across formats, including runs, centuries, batting average, strike rate, and yearly trends.",
    details: [
      "Compared Test, ODI, and T20I performance.",
      "Visualized yearly scoring and milestone trends.",
      "Created clear format-level performance summaries."
    ],
    tags: ["Power BI", "Excel", "Data Visualization"],
    screenshots: ["./Assets/RS.png"],
    repoUrl: "https://github.com/Priyansh9112004/rohit-sharma-career-analysis-dashboard",
    liveUrl: "https://app.powerbi.com/links/UJBdZJVT5d?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  },
  {
    id: "ypsm-college",
    tabLabel: "YPSM College",
    title: "YPSM College — Student & Academic Intelligence Dashboard",
    category: "Academic Intelligence • Star-Schema BI",
    subtitle: "9 pages · 61 DAX measures · 21 tables · Synthetic portfolio data",
    description:
      "Designed a 9-page interactive Power BI (PBIP/TMDL) academic intelligence suite integrating Python, MySQL, Excel, and Deneb Vega-Lite visuals across student cohorts, clinical attendance, examinations, admissions, fee collections, scholarships, campus services, and faculty scheduling.",
    details: [
      "Refactored the semantic model into a governed star schema with 21 tables, 31 relationships (Calendar + USERELATIONSHIP paths), and 61 verified DAX measures.",
      "Built a 9-page dashboard tracking 320 students, 34,258 attendance logs (85.8% effective rate), 88.6% exam pass share, 54.7% admissions conversion, and 80 weekly timetable slots.",
      "Enforced strict analytics governance: isolated fee collections from published schedules, filtered scholarships by approval status, and excluded sensitive demographic attributes."
    ],
    tags: ["Power BI", "DAX", "TMDL / PBIP", "SQL (MySQL)", "Python", "Excel", "Deneb"],
    screenshots: [
      "./Assets/ypsm-college/01_College_Overview.png",
      "./Assets/ypsm-college/02_Student_Intelligence.png",
      "./Assets/ypsm-college/03_Attendance_Analytics.png",
      "./Assets/ypsm-college/04_Examination_Analytics.png",
      "./Assets/ypsm-college/05_Admissions_Analytics.png",
      "./Assets/ypsm-college/06_Finance_Analytics.png",
      "./Assets/ypsm-college/07_Scholarships.png",
      "./Assets/ypsm-college/08_Campus_Services.png",
      "./Assets/ypsm-college/09_Faculty_and_Timetable.png"
    ],
    repoUrl: "https://github.com/Priyansh9112004/YPSM-College-Student-Academic-Intelligence-Dashboard"
  },
  {
    id: "ypsm-hospital",
    tabLabel: "YPSM Hospital",
    title: "YPSM Hospital Analytics — End-to-End Healthcare Intelligence",
    category: "Healthcare Analytics • Full-Stack BI",
    subtitle: "18 tables · 565,257 rows · 53 DAX measures · 7-page BI",
    description:
      "Delivered an end-to-end hospital analytics workflow combining Python data auditing, a normalized MySQL database, Excel KPI workbooks, and a 7-page Power BI Command Centre covering clinical operations, billing/collections, patient experience, department proxy revenue, physician workload, and bed master inventory.",
    details: [
      "Audited 18 synthetic tables (565,257 rows) in Python with zero duplicate rows, 17/17 primary key passes, and 23/23 foreign key passes in MySQL.",
      "Built 53 live-tested DAX measures and 38 model relationships (preserving 3 inactive paths via USERELATIONSHIP) across 7 pages: Executive Overview, Clinical Operations, Financial Performance, Patient Experience, Department Analytics, Doctor Performance, and Bed Management.",
      "Preserved analytical integrity via Department Proxy Revenue (OPD + IPD estimated cost) and static 25-bed master inventory reporting without fabricated occupancy."
    ],
    tags: ["Python", "MySQL", "Excel", "Power BI", "DAX", "TMDL / PBIP"],
    screenshots: [
      "./Assets/ypsm-hospital/01_executive_overview.png",
      "./Assets/ypsm-hospital/02_clinical_operations.png",
      "./Assets/ypsm-hospital/03_financial_performance.png",
      "./Assets/ypsm-hospital/04_patient_experience.png",
      "./Assets/ypsm-hospital/05_department_analytics.png",
      "./Assets/ypsm-hospital/06_doctor_performance.png",
      "./Assets/ypsm-hospital/07_bed_management.png"
    ],
    repoUrl: "https://github.com/Priyansh9112004/YPSM-Hospital-Analytics"
  }
];
