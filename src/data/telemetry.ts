export type TelemetryDatasetId = 'cricket-360' | 'fraud-risk' | 'ecommerce';

export interface TelemetryColumn {
  label: string;
  value: number;
  displayValue: string;
  accent?: boolean;
}

export interface TelemetryKpi {
  label: string;
  value: string;
}

export interface TelemetryDataset {
  id: TelemetryDatasetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  metricUnit: string;
  kpis: TelemetryKpi[];
  columns: TelemetryColumn[];
  sourceNote: string;
}

export const TELEMETRY_DATASETS: TelemetryDataset[] = [
  {
    id: 'cricket-360',
    shortLabel: 'CRICKET 360',
    title: 'CRICKET 360 — Match Format Share',
    subtitle: '22,818 matches across 6 formats (Power BI Home view)',
    metricUnit: '% share of matches',
    kpis: [
      { label: 'Matches', value: '22,818' },
      { label: 'Players', value: '13,163' },
      { label: 'Teams', value: '400' },
      { label: 'Formats', value: '6' },
    ],
    columns: [
      { label: 'T20', value: 62.08, displayValue: '62.08%', accent: true },
      { label: 'ODI', value: 13.93, displayValue: '13.93%' },
      { label: 'MDM', value: 9.63, displayValue: '9.63%' },
      { label: 'ODM', value: 8.94, displayValue: '8.94%' },
      { label: 'Test', value: 4.02, displayValue: '4.02%' },
      { label: 'IT20', value: 1.4, displayValue: '1.40%' },
    ],
    sourceNote: 'Verified from CRICKET 360 Power BI dashboard (8,759K runs · 329K wickets).',
  },
  {
    id: 'fraud-risk',
    shortLabel: 'Fraud Risk',
    title: 'Financial Fraud — Risk & Signal Split',
    subtitle: '50,000 transaction dataset segmented by risk tier',
    metricUnit: '% of 50,000 transactions',
    kpis: [
      { label: 'Transactions', value: '50,000' },
      { label: 'High Risk', value: '4,598' },
      { label: 'Med Risk', value: '14,913' },
      { label: 'Avg Score', value: '36' },
    ],
    columns: [
      { label: 'Normal Amt', value: 89.83, displayValue: '89.83%' },
      { label: 'Low Risk', value: 60.98, displayValue: '60.98%' },
      { label: 'Med Risk', value: 29.83, displayValue: '29.83%' },
      { label: 'Amt Anomaly', value: 10.17, displayValue: '10.17%', accent: true },
      { label: 'High Risk', value: 9.2, displayValue: '9.20%', accent: true },
    ],
    sourceNote: 'Verified from Financial_Fraud_Processed.csv and Power BI Pages 2–3.',
  },
  {
    id: 'ecommerce',
    shortLabel: 'E-Commerce',
    title: 'E-Commerce — Payment Mode Revenue Share',
    subtitle: '₹68.08M revenue across 3,000 orders & 873 customers',
    metricUnit: '% of ₹68.08M revenue',
    kpis: [
      { label: 'Records', value: '7,854' },
      { label: 'Orders', value: '3,000' },
      { label: 'Revenue', value: '₹68.08M' },
      { label: 'AOV', value: '₹22.69K' },
    ],
    columns: [
      { label: 'UPI', value: 34.01, displayValue: '34.01%', accent: true },
      { label: 'Other Modes', value: 29.33, displayValue: '29.33%' },
      { label: 'Credit Card', value: 20.01, displayValue: '20.01%' },
      { label: 'COD', value: 16.65, displayValue: '16.65%' },
    ],
    sourceNote: 'Verified from Sales Dashboard.png (UPI ₹23.16M · Credit ₹13.62M · COD ₹11.33M).',
  },
];
