# 👋 Priyansh Agarwal - Data Analyst Portfolio

Welcome to my personal portfolio website!

This portfolio showcases my skills, projects, experience, and passion for transforming raw data into meaningful business insights using Excel, SQL, Python, and Power BI.

## 🚀 Live Portfolio

🌐 https://portfolio-rust-three-m4oh4yq5ev.vercel.app/

---

# 👨‍💻 About Me

I am a Data Analyst with nearly one year of professional experience in data analysis, reporting, dashboard development, and performance tracking.

I enjoy solving business problems using data and creating interactive dashboards that help organizations make better decisions.

Currently, I am looking for opportunities as a:

- Data Analyst
- MIS Executive
- Reporting Analyst
- Business Analyst

---

# 🛠 Skills

### Programming
- Python
- SQL

### Data Analytics
- Excel
- Power BI
- Power Query
- DAX

### Python Libraries
- Pandas
- NumPy
- Matplotlib

### Database
- MySQL

### Other Skills
- Data Cleaning
- Exploratory Data Analysis (EDA)
- Dashboard Development
- KPI Reporting
- Data Visualization

---

# 📊 Featured Projects (8 End-to-End Analytics Projects)

## 🏏 CRICKET 360 — End-to-End Cricket Analytics
- Python · Pandas · Power BI · DAX · Data Engineering

Built an automated Python analytics pipeline and 9-page Power BI dashboard across 22,000+ matches, 13,000+ players, and 11.5M+ ball-by-ball records.

---

## 💳 Financial Fraud Detection & Risk Analytics
- Excel
- SQL
- Python
- Power BI

Analyzed financial transactions to identify fraudulent activities using risk profiling, anomaly detection, and interactive dashboards.

---

## 🛒 E-Commerce Recommendation & Sales Analysis

- Excel
- SQL
- Python
- Power BI

Performed Sales Analysis, Customer Analysis, RFM Analysis, and Market Basket Analysis while building an interactive Power BI dashboard.

---

## 👨‍💼 HR Analytics Dashboard

Built an HR dashboard to analyze employee attrition, workforce trends, department performance, and key HR metrics.

---

## 🚖 Ola Ride Performance Dashboard

Developed a Power BI dashboard to analyze ride bookings, revenue, cancellations, customer ratings, and operational performance.

---

## 🏏 Rohit Sharma Career Statistics Dashboard

Created an interactive sports analytics dashboard to visualize international cricket performance across all formats.

---

## 🎓 YPSM College — Student & Academic Intelligence Dashboard
- Power BI · DAX · TMDL / PBIP · MySQL · Python · Excel · Deneb

Built a 9-page medical-academic Power BI suite powered by a refactored 21-table star schema, 31 relationships, 61 verified DAX measures, and custom Deneb Vega-Lite telemetry charts on synthetic portfolio data.

---

## 🏥 YPSM Hospital Analytics — End-to-End Healthcare Intelligence
- Python · MySQL · Excel · Power BI · DAX · TMDL / PBIP

Engineered an end-to-end hospital analytics pipeline across 18 tables (565,257 synthetic rows), 23 MySQL foreign keys, 53 live-tested DAX measures, and a 7-page Power BI Command Centre.

---

# 🧩 Adding New Projects (Future-Proof Workflow)

The **Projects** showcase is 100% data-driven via [`projectsData.js`](./projectsData.js). Adding new projects requires **zero changes** to `index.htm`, `style.css`, or `script.js`, and scales cleanly to 20+ projects.

### 2-Step Workflow

1. **Add screenshots to `./Assets/`**
   - Drop one image (for a static 3D preview) or multiple images (for an automatic looping 3D slideshow) into `Assets/`.
2. **Append one entry to `window.PORTFOLIO_PROJECTS` in `projectsData.js`**
   - New entries added at the end automatically appear as the last compact selector tab while preserving existing project order.

### Schema Reference

| Field | Required | Type | Description |
| :--- | :---: | :--- | :--- |
| `id` | Yes | `string` | Unique identifier slug (auto-deduplicated safely if repeated). |
| `tabLabel` | Recommended | `string` | Compact label displayed in the project selector bar (falls back to `title`). |
| `title` | Yes | `string` | Full project heading displayed in the details panel & modal. |
| `screenshots` | Yes | `string[]` | One or more image paths (e.g. `["./Assets/new-1.png", "./Assets/new-2.png"]`). |
| `category` | Optional | `string` | Domain eyebrow badge (defaults to `"Analytics Project"`). |
| `subtitle` | Optional | `string` | Concise key metrics pill. |
| `description` | Optional | `string` | Short overview paragraph. |
| `details` | Optional | `string[]` | Optional highlight bullets. |
| `tags` | Optional | `string[]` | Technology / tool pills. |
| `repoUrl` | Optional | `string` | GitHub link (omitted cleanly if missing). |
| `liveUrl` | Optional | `string` | Live dashboard / demo link (omitted cleanly if missing). |

### Realistic Example

Append this block to the end of `window.PORTFOLIO_PROJECTS` inside `projectsData.js`:

```js
{
  id: "supply-chain-control-tower",
  tabLabel: "Supply Chain BI",
  title: "Supply Chain & Inventory Control Tower",
  category: "Operations Analytics",
  subtitle: "120K+ SKUs · Stockout alerts · Lead-time SLA",
  description:
    "Tracked warehouse inventory turnover, vendor OTIF delivery rates, and reorder thresholds across regional hubs.",
  details: [
    "Automated safety-stock calculations in SQL and Power Query.",
    "Built SKU-level stockout risk heatmaps in Power BI."
  ],
  tags: ["SQL", "Power BI", "DAX", "Excel"],
  screenshots: [
    "./Assets/supply-chain-overview.png",
    "./Assets/supply-chain-vendors.png"
  ],
  repoUrl: "https://github.com/Priyansh9112004/supply-chain-control-tower",
  liveUrl: "https://app.powerbi.com/links/example-id"
}
```

---

# 📫 Contact

📧 Email
priyanshagarwal447@gmail.com

💼 LinkedIn
https://www.linkedin.com/in/priyansh-agarwal447

💻 GitHub
https://github.com/Priyansh9112004

🌐 Portfolio
https://portfolio-rust-three-m4oh4yq5ev.vercel.app/

---

⭐ If you like my work, feel free to connect with me on LinkedIn or GitHub.
