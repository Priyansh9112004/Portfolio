/**
 * =============================================================================
 * CENTRALIZED PORTFOLIO PROJECTS CONFIGURATION
 * =============================================================================
 *
 * Ordered newest-to-oldest based on verified project creation & repository history.
 *
 * HOW TO ADD A NEW PROJECT IN THE FUTURE (2 STEPS):
 * 1. Add your project screenshot(s) into `./Assets/` (e.g., `./Assets/supply-chain-1.png`).
 * 2. Insert a new project object at the desired position in `window.PORTFOLIO_PROJECTS` below.
 *
 * SUPPORTED PROJECT FIELDS:
 * - id             (string, required, unique)
 * - tabLabel       (string, optional)
 * - dateLabel      (string, optional)          Project date displayed cleanly on card metadata
 * - title          (string, required)
 * - category       (string, optional)
 * - subtitle       (string, optional)
 * - description    (string, optional)
 * - details        (string[], optional)
 * - aiWorkflow     (string, optional)          Supported AI assistance used in project workflow
 * - verification   (string, optional)          Independent QA, SQL/DAX/data checks performed
 * - repoPrivate    (boolean, optional)         Labels GitHub link cleanly when repository is private
 * - repoAccessNote (string, optional)          Explains repository access & on-site preview availability
 * - pbixUrl          (string, optional)          Verified downloadable .pbix or .pbip archive URL
 * - pbixLabel        (string, optional)          Button text for Power BI File download
 * - pbixTitle        (string, optional)          Accessible tooltip with size / format context
 * - pbixMissingLabel (string, optional)          Clean disabled pill label if private/missing
 * - pbixMissingReason(string, optional)          Tooltip explaining private/missing file status
 * - embedUrl         (string, optional)          Public Microsoft Power BI Publish-to-Web URL (app.powerbi.com/view?r=...)
 * - tags             (string[], optional)
 * - screenshots    (string[], required)
 * - repoUrl        (string, optional)
 * - liveUrl        (string, optional)
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "ypsm-hospital",
    tabLabel: "YPSM Hospital",
    dateLabel: "Dec 2026",
    title: "YPSM Hospital Analytics — End-to-End Healthcare Intelligence",
    category: "Healthcare Analytics • Full-Stack BI",
    subtitle: "18 tables · 565,257 rows · 53 verified DAX measures · 7 pages",
    description:
      "Built an end-to-end synthetic hospital analytics pipeline uniting Python data auditing and cleaning, a normalized 18-table MySQL database (23 foreign keys and 25 SQL queries), Excel KPI analysis workbooks, and a 7-page Power BI (PBIP/TMDL) Command Centre covering clinical operations, billing/collections, patient experience, department proxy revenue, doctor workload, and bed inventory.",
    details: [
      "Audited and repaired 18 synthetic CSV tables (565,257 rows) in Python with 0 duplicate rows, 17/17 primary key passes, and 23/23 foreign key passes enforced in MySQL.",
      "Constructed 53 live-verified DAX measures (0 errors in VertiPaq evaluation) and 38 model relationships, keeping 3 ambiguous paths inactive and resolved via USERELATIONSHIP across 7 pages: Executive Overview, Clinical Operations, Financial Performance, Patient Experience, Department Analytics, Doctor Performance, and Bed Management.",
      "Upheld analytical accuracy by reporting Department Proxy Revenue (OPD consultation + IPD estimated cost) and static 25-bed master capacity rather than attributing departmentless billing rows or inventing live occupancy."
    ],
    aiWorkflow:
      "Used AI-assisted workflows via Antigravity to scaffold modular Python audit/ETL scripts, inspect 18-table MySQL schema DDL, and troubleshoot multi-path USERELATIONSHIP DAX patterns.",
    verification:
      "Independently verified row counts (565,257), PK/FK integrity in MySQL (17/17 PK, 23/23 FK), payment-to-bill reconciliation (90,000 invoices, 0 variance), live ADOMD execution of all 53 DAX measures, and visual inspection across all 7 exported screenshots.",
    repoPrivate: true,
    repoAccessNote:
      "Private Repository — code and raw files stay private while the verified architecture and all 7 high-resolution dashboard pages are inspectable directly in this portfolio.",
    pbixStatus: "private",
    pbixMissingLabel: "PBIX Protected (Private) 🔒",
    pbixMissingReason:
      "Intentionally private healthcare PBIX (18 synthetic hospital tables, 565,257 rows). Withheld from public download to protect patient schema privacy — inspect all 7 verified dashboard pages on-site.",
    embedUrl: "",
    tags: ["Python", "Pandas", "MySQL", "SQL", "Excel", "Power BI", "DAX", "TMDL / PBIP"],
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
  },
  {
    id: "ypsm-college",
    tabLabel: "YPSM College",
    dateLabel: "Dec 2026",
    title: "YPSM College — Student & Academic Intelligence Dashboard",
    category: "Academic Intelligence • Star-Schema BI",
    subtitle: "9 pages · 61 verified DAX measures · 21 tables · Synthetic portfolio data",
    description:
      "Engineered a 9-page Power BI (PBIP/PBIR/TMDL) institutional analytics suite combining Python dataset auditing, cleaned Excel workbooks, MySQL staging tables, custom Deneb Vega-Lite telemetry charts, and a refactored 21-table star schema across attendance, examinations, admissions, fee collections, scholarships, campus services, and faculty scheduling.",
    details: [
      "Refactored a legacy semantic model into an unambiguous star schema (21 tables, 31 relationships including an official 2022–2026 Calendar dimension + 10 inactive paths, and 61 verified DAX measures) across 9 pages.",
      "Tracked 320 synthetic students, 34,258 attendance logs (85.8% effective attendance), 2,368 exam results (88.6% pass rate), 450 admissions applications (54.7% conversion), 1,156 fee transactions, and 80 timetable slots.",
      "Enforced strict reporting governance: kept fee collections strictly isolated from published annual fee schedules (zero cross-table arrears calculation), filtered scholarships to Approved status, and excluded Students15[religion] from all visuals."
    ],
    aiWorkflow:
      "Applied Antigravity-assisted semantic auditing and PBIR/TMDL scripting to streamline 236 visual layouts, iterate Deneb Vega-Lite specs, and document star-schema refinements.",
    verification:
      "Independently validated all 61 DAX measures against live Power BI Desktop VertiPaq across 7 cross-filter test matrices (including USERELATIONSHIP + CROSSFILTER on faculty schedules), schema checks, and visual review of all 9 report pages.",
    repoAccessNote:
      "Audit Hold — beyond religion and date-of-birth exclusions, full model review found synthetic student, applicant, and faculty names, categories, receipt IDs, hostel room/bed numbers, and support-case links inside the DataModel. Interactive Publish-to-Web and public PBIX download are paused pending owner approval.",
    pbixStatus: "audit-hold",
    pbixMissingLabel: "PBIX Audit Hold 🔒",
    pbixMissingReason:
      "Full PBIX audit found remaining synthetic person-level & case-link fields (student names, applicant names, faculty names, admission category, receipt IDs, hostel room/bed numbers, and Disciplinary Review links) beyond religion and DOB. Held pending owner approval or complete anonymization.",
    embedUrl: "",
    tags: ["Power BI", "DAX", "TMDL / PBIP", "Power Query", "SQL (MySQL)", "Python", "Excel", "Deneb"],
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
    id: "cricket-360",
    tabLabel: "CRICKET 360",
    dateLabel: "Sep 2026",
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
    pbixUrl: "https://github.com/Priyansh9112004/CRICKET-360/releases/download/v1.0-pbix/CRICKET_360.pbix",
    pbixLabel: "Power BI File (.pbix) ↓",
    pbixTitle: "Download CRICKET_360.pbix (271.74 MB, 9 pages, GitHub Release v1.0-pbix)",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZmEzY2E5YjAtOTBkNy00ODY5LWI5OTMtY2M4OWI0NWQ0MDdmIiwidCI6IjI4NjRmOWVhLTBjN2ItNDJkZC05OTYzLWViZWExODY0YTQ0ZCJ9",
    repoUrl: "https://github.com/Priyansh9112004/CRICKET-360",
    liveUrl:
      "https://app.powerbi.com/links/blC_2mVsZQ?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=9c1eec19-64aa-481c-a6de-88965ba7e0e2"
  },
  {
    id: "fraud-detection",
    tabLabel: "Financial Fraud / Risk Analytics",
    dateLabel: "Jun 2026",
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
    pbixUrl: "https://github.com/Priyansh9112004/Financial-Fraud-Detection-Risk-Analytics/raw/main/Financial%20fraud%20detection.pbix",
    pbixLabel: "Power BI File (.pbix) ↓",
    pbixTitle: "Download Financial fraud detection.pbix (7.20 MB)",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZTJjNDgzYTgtODdjMS00MTFkLWE4ZTMtMmJhMWVhOGY3MTRmIiwidCI6IjI4NjRmOWVhLTBjN2ItNDJkZC05OTYzLWViZWExODY0YTQ0ZCJ9",
    repoUrl: "https://github.com/Priyansh9112004/Financial-Fraud-Detection-Risk-Analytics",
    liveUrl: "https://app.powerbi.com/links/F0ROzT_O5i?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  },
  {
    id: "hr-analytics",
    tabLabel: "HR Analytics",
    dateLabel: "Jun 2026",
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
    tags: ["Power BI", "Power Query", "Excel"],
    screenshots: ["./Assets/HR.png"],
    repoAccessNote:
      "Audit Hold — visuals bind aggregate workforce demographics only and rows use synthetic IBM STAFF-# IDs (0 real names/emails/phones), while the underlying DataModel contains salary/rate columns (Monthly Income, Daily/Hourly Rate, Percent Salary Hike). Paused pending owner release confirmation.",
    pbixStatus: "audit-hold",
    pbixMissingLabel: "PBIX Audit Hold 🔒",
    pbixMissingReason:
      "HR.pbix visuals show aggregate attrition metrics only (synthetic IBM STAFF-1..STAFF-1470 rows, 0 names/emails), but the cached DataModel contains sample salary columns (Monthly Income, Daily/Hourly Rate, Percent Salary Hike). Public embed and download are held pending owner approval.",
    embedUrl: "",
    repoUrl: "https://github.com/Priyansh9112004/HR-Analytics-Dashboard"
  },
  {
    id: "ecommerce-sales",
    tabLabel: "Sales Dashboard",
    dateLabel: "Jun 2026",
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
    pbixUrl: "https://github.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/releases/download/v1.0-pbix/E_Commerce_Sales_Dashboard.pbix",
    pbixLabel: "Power BI File (.pbix) ↓",
    pbixTitle: "Download E_Commerce_Sales_Dashboard.pbix (4.16 MB, 3 pages, GitHub Release v1.0-pbix)",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiNGUwMjdlZTAtMjg0NS00NzQxLTg1ZDUtYWRjNTQyNjA3NTQ3IiwidCI6IjI4NjRmOWVhLTBjN2ItNDJkZC05OTYzLWViZWExODY0YTQ0ZCJ9",
    repoUrl: "https://github.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis",
    liveUrl: "https://app.powerbi.com/links/g_q9DTRXTU?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  },
  {
    id: "ola-rides",
    tabLabel: "OLA Analytics",
    dateLabel: "Jun 2026",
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
    tags: ["Power BI", "Power Query", "Excel"],
    screenshots: [
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20overall.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20Revenue.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20Cancellation.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/OLA%20Vehicle%20Type.png",
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/main/ola%20rating.png"
    ],
    pbixUrl: "https://github.com/Priyansh9112004/ola-sales-performance-dashboard/releases/download/v1.0-pbix/OLA_Sales_Performance_Dashboard.pbix",
    pbixLabel: "Power BI File (.pbix) ↓",
    pbixTitle: "Download OLA_Sales_Performance_Dashboard.pbix (4.89 MB, 5 pages, GitHub Release v1.0-pbix)",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiN2Q1M2ExMjUtODNiNy00Y2MyLTliYTItMTBiN2JiMzg1Zjc2IiwidCI6IjI4NjRmOWVhLTBjN2ItNDJkZC05OTYzLWViZWExODY0YTQ0ZCJ9",
    repoUrl: "https://github.com/Priyansh9112004/ola-sales-performance-dashboard",
    liveUrl:
      "https://app.powerbi.com/links/k4mMMzrhPT?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=272a5b8f-41e4-4774-b90e-0eb16a6d41c9"
  },
  {
    id: "rohit-sharma",
    tabLabel: "Rohit Sharma Career Stats",
    dateLabel: "Jun 2026",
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
    tags: ["Power BI", "Power Query", "Excel", "Data Visualization"],
    screenshots: ["./Assets/RS.png"],
    pbixUrl: "https://github.com/Priyansh9112004/rohit-sharma-career-analysis-dashboard/releases/download/v1.0-pbix/Rohit_Sharma_Career_Stats.pbix",
    pbixLabel: "Power BI File (.pbix) ↓",
    pbixTitle: "Download Rohit_Sharma_Career_Stats.pbix (0.05 MB, GitHub Release v1.0-pbix)",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiMWFiMDRkMDktMTgzMS00YjlkLWI0ODktN2I4OGJiNDdlYWEyIiwidCI6IjI4NjRmOWVhLTBjN2ItNDJkZC05OTYzLWViZWExODY0YTQ0ZCJ9",
    repoUrl: "https://github.com/Priyansh9112004/rohit-sharma-career-analysis-dashboard",
    liveUrl: "https://app.powerbi.com/links/UJBdZJVT5d?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
  }
];
