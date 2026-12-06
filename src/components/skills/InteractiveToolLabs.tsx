import { useState } from 'react';

type SqlTab = 'cte' | 'joins' | 'agg';
type ExcelTab = 'pivot' | 'lookup' | 'cadence';
type PyTab = 'clean' | 'eda' | 'model';

const SQL_SNIPPETS: Record<SqlTab, string> = {
  cte: `WITH customer_risk AS (
  SELECT
    customer_id,
    COUNT(*) AS tx_count,
    SUM(amount) AS total_amount,
    DENSE_RANK() OVER (ORDER BY SUM(risk_score) DESC) AS risk_rank
  FROM transactions -- 50,000-row Fraud study
  GROUP BY customer_id
)
SELECT * FROM customer_risk WHERE risk_rank <= 20;`,
  joins: `SELECT
  t.transaction_id,
  c.customer_id,
  c.city,
  t.payment_method,
  t.amount
FROM transactions t
INNER JOIN customers c
  ON t.customer_id = c.customer_id
WHERE t.location_mismatch = 1
  AND t.device_change = 1;`,
  agg: `SELECT
  customer_id,
  DATEDIFF(MAX(order_date), MIN(order_date)) AS span_days,
  COUNT(DISTINCT order_id) AS frequency,
  ROUND(SUM(revenue), 2) AS monetary_value
FROM ecommerce_orders -- 7,854 records / 3,000 orders
GROUP BY customer_id
ORDER BY monetary_value DESC;`,
};

const EXCEL_VIEWS: Record<ExcelTab, [string, string, string, string][]> = {
  pivot: [
    ['KPI Aggregation', 'Pivot Tables', 'Daily / Weekly / Monthly', 'VALIDATED'],
    ['Cross-Sheet Mapping', 'Lookup Functions', 'Unified Reference Keys', 'MATCHED'],
    ['Quality Control', 'Data Validation', 'Duplicate & Null Checks', 'VERIFIED'],
    ['Trend Visuals', 'Charts & Slicers', 'Management Dashboards', 'PUBLISHED'],
  ],
  lookup: [
    ['Customer Mapping', 'VLOOKUP / XLOOKUP', 'Master Table Sync', 'MATCHED'],
    ['Conditional Checks', 'IF / COUNTIFS / SUMIFS', 'Exception Flagging', 'AUDITED'],
    ['Date Standardization', 'TEXT / DATEVALUE', 'Uniform Reporting Periods', 'CLEANED'],
    ['Google Sheets Sync', 'Shared Workbooks', 'Team QA Tracking', 'LIVE'],
  ],
  cadence: [
    ['Daily Tracking', 'Operational Sheets', 'Volume & Status Logs', 'ON TIME'],
    ['Weekly Summaries', 'Pivot + Trend Charts', 'KPI Performance Review', 'DELIVERED'],
    ['Monthly Reports', 'Comparative Analysis', 'Executive Business Deck', 'APPROVED'],
    ['Ad-Hoc Extraction', 'Cleaned CSV / XLSX', 'Power BI Ingestion Prep', 'READY'],
  ],
};

const PY_SNIPPETS: Record<PyTab, string> = {
  clean: `import pandas as pd
import numpy as np

# Automated schema cleaning (CRICKET 360: 22,818 matches / Fraud: 50,000 rows)
df = pd.read_csv("dataset.csv")
df = df.drop_duplicates().dropna(subset=["id"])
df["amount_z"] = (df["amount"] - df["amount"].mean()) / df["amount"].std()`,
  eda: `import matplotlib.pyplot as plt

# Exploratory payment channel & anomaly distribution (₹68.08M E-Commerce)
summary = df.groupby("payment_method")["amount"].agg(["count", "mean", "sum"])
ax = summary["count"].plot(kind="bar", title="Channel Distribution")
plt.tight_layout()`,
  model: `# Customer RFM & Apriori association rules workflow
rfm = orders.groupby("customer_id").agg(
    recency=("order_date", "max"),
    frequency=("order_id", "nunique"),
    monetary=("revenue", "sum")
)
# Applied for product recommendation rules across 3,000 orders`,
};

export function InteractiveToolLabs() {
  const [sqlTab, setSqlTab] = useState<SqlTab>('cte');
  const [excelTab, setExcelTab] = useState<ExcelTab>('pivot');
  const [pyTab, setPyTab] = useState<PyTab>('clean');

  return (
    <section className="mt-10 space-y-8 border-t border-hairline pt-8" aria-label="Interactive analytical labs">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-telemetry">
            Interactive Engineering Workbench
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-luminous sm:text-3xl">
            Live SQL, Excel &amp; Python Workflow Inspectors
          </h2>
        </div>
        <span className="font-mono text-[11px] text-dim">
          Patterns drawn from verified repositories
        </span>
      </div>

      {/* 1. SQL Workflow Inspector + Schema Flow */}
      <div className="grid gap-6 border-b border-hairline pb-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-crimson-soft">
            01 // Structured Query Language
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-luminous">
            SQL &amp; Relational Extraction
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-silver sm:text-sm">
            MySQL queries for multi-table extraction, CTE risk ranking across 50,000 transactions,
            and RFM grouping across 7,854 e-commerce records.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
            {['MySQL', 'CTEs', 'Window Functions', 'Inner Joins', 'RFM Grouping'].map((tag) => (
              <span key={tag} className="border-b border-hairline bg-abyss/80 px-2 py-1 text-silver">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="prism-chamfer p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
              SQL WORKFLOW INSPECTOR
            </span>
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="SQL query patterns">
              {([
                ['cte', 'CTEs & Window'],
                ['joins', 'Joins & Filter'],
                ['agg', 'Risk & RFM'],
              ] as [SqlTab, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={sqlTab === key}
                  onClick={() => setSqlTab(key)}
                  className={`min-h-[30px] px-2.5 font-mono text-[10px] transition-colors ${
                    sqlTab === key
                      ? 'bg-telemetry font-bold text-void'
                      : 'bg-void/60 text-silver hover:text-luminous'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <pre className="no-scrollbar mt-3 overflow-x-auto bg-void/85 p-3 font-mono text-[11px] leading-relaxed text-luminous">
            <code>{SQL_SNIPPETS[sqlTab]}</code>
          </pre>

          <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
            {[
              ['transactions', 'PK tx_id · amount', sqlTab === 'cte'],
              ['customers', 'PK customer_id · city', sqlTab === 'joins'],
              ['bi_kpi_layer', 'Risk & RFM Output', sqlTab === 'agg'],
            ].map(([table, desc, active]) => (
              <div
                key={String(table)}
                className={`border-l-2 px-2 py-1.5 ${
                  active ? 'border-telemetry bg-telemetry/10 text-luminous' : 'border-hairline bg-void/50 text-dim'
                }`}
              >
                <p className="font-bold">{table}</p>
                <p className="truncate text-[9px]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Excel Reporting & Validation Matrix */}
      <div className="grid gap-6 border-b border-hairline pb-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:order-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-mint">
            02 // Spreadsheet Intelligence
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-luminous">
            Excel QA &amp; Operational Cadence
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-silver sm:text-sm">
            Pivot Table summaries, lookup reconciliation, duplicate checks, and structured charts
            anchoring HR, Ola, Fraud, and E-Commerce data preparation.
          </p>
        </div>

        <div className="prism-chamfer p-4 lg:col-span-7 lg:order-1">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-mint">
              REPORTING &amp; VALIDATION MATRIX
            </span>
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Excel workflow views">
              {([
                ['pivot', 'Pivot Summaries'],
                ['lookup', 'Lookup & QA'],
                ['cadence', 'Cadence'],
              ] as [ExcelTab, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={excelTab === key}
                  onClick={() => setExcelTab(key)}
                  className={`min-h-[30px] px-2.5 font-mono text-[10px] transition-colors ${
                    excelTab === key
                      ? 'bg-mint font-bold text-void'
                      : 'bg-void/60 text-silver hover:text-luminous'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 divide-y divide-hairline font-mono text-[11px]">
            {EXCEL_VIEWS[excelTab].map(([dim, formula, output, status]) => (
              <div key={dim} className="grid grid-cols-12 items-center gap-2 py-2">
                <span className="col-span-4 truncate text-luminous">{dim}</span>
                <code className="col-span-3 truncate text-telemetry">{formula}</code>
                <span className="col-span-3 truncate text-silver">{output}</span>
                <span className="col-span-2 text-right text-[9px] font-bold text-mint">{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Python & EDA Pipeline Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-prism">
            03 // Programmatic Analytics
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-luminous">
            Python, Pandas &amp; Apriori Pipelines
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-silver sm:text-sm">
            Scripted preprocessing across 22,818 cricket matches, anomaly z-score profiling on
            50,000 transactions, and market-basket rules on 3,000 e-commerce orders.
          </p>
        </div>

        <div className="prism-chamfer p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-prism">
              PYTHON PIPELINE INSPECTOR
            </span>
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Python pipeline stages">
              {([
                ['clean', '01 Clean'],
                ['eda', '02 EDA'],
                ['model', '03 Logic'],
              ] as [PyTab, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={pyTab === key}
                  onClick={() => setPyTab(key)}
                  className={`min-h-[30px] px-2.5 font-mono text-[10px] transition-colors ${
                    pyTab === key
                      ? 'bg-prism font-bold text-void'
                      : 'bg-void/60 text-silver hover:text-luminous'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <pre className="no-scrollbar mt-3 overflow-x-auto bg-void/85 p-3 font-mono text-[11px] leading-relaxed text-luminous">
            <code>{PY_SNIPPETS[pyTab]}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
