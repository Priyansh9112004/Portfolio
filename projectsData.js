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
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/home.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/matches.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/players.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/batting.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/bowling.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/records.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/player-records.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/teams.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/CRICKET-360/main/dashboard/about.png".replace("Priyansh","Priyansh")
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
      "https://raw.githubusercontent.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/HEAD/customer_dashboard.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/HEAD/recommendation_dashboard.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis/HEAD/sales_dashboard.png".replace("Priyansh","Priyansh")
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
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/HEAD/OLA%20overall.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/HEAD/OLA%20Revenue.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/HEAD/OLA%20Cancellation.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/HEAD/OLA%20Vehicle%20Type.png".replace("Priyansh","Priyansh"),
      "https://raw.githubusercontent.com/Priyansh9112004/ola-sales-performance-dashboard/HEAD/ola%20rating.png".replace("Priyansh","Priyansh")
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
  }
];
