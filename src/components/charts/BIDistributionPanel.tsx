import type { TelemetryDataset } from '../../data/telemetry';

const DONUT_PALETTE = ['#38bdf8', '#818cf8', '#34d399', '#f59e0b', '#e2e8f0', '#64748b'];

const CROSS_DOMAIN_BENCHMARKS = [
  { label: 'Fraud Risk Dataset', metric: '50,000 Rows', pct: 100 },
  { label: 'CRICKET 360 Matches', metric: '22,818 Matches', pct: 76 },
  { label: 'E-Commerce Analysis', metric: '7,854 Records', pct: 54 },
  { label: 'Ola Ride Success Rate', metric: '61.92%', pct: 62 },
  { label: 'HR Attrition Rate', metric: '16.12% (237/1,470)', pct: 38 },
];

export function BIDistributionPanel({ dataset }: { dataset: TelemetryDataset }) {
  const totalValue = dataset.columns.reduce((acc, col) => acc + col.value, 0) || 1;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;
  const segments = dataset.columns.map((col, idx) => {
    const fraction = col.value / totalValue;
    const dash = fraction * circumference;
    const offset = -cumulative * circumference;
    cumulative += fraction;
    return {
      ...col,
      dash,
      offset,
      color: col.accent ? '#38bdf8' : DONUT_PALETTE[(idx + 1) % DONUT_PALETTE.length],
    };
  });

  return (
    <div className="prism-chamfer flex h-full flex-col justify-between p-4 sm:p-5">
      <div>
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
              Distribution & Portfolio Benchmark
            </p>
            <h3 className="mt-0.5 font-display text-base font-bold text-luminous">
              {dataset.shortLabel} Composition Split
            </h3>
          </div>
          <span className="border border-hairline bg-void/70 px-2 py-0.5 font-mono text-[10px] text-silver">
            DONUT VIEW
          </span>
        </div>

        {/* SVG Analytical Donut + Precision Legend */}
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[136px_minmax(0,1fr)]">
          <div className="relative mx-auto h-[132px] w-[132px]">
            <svg viewBox="0 0 132 132" className="h-full w-full -rotate-90" role="img" aria-label={`${dataset.shortLabel} composition donut chart`}>
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="rgba(148,163,184,0.14)"
                strokeWidth="16"
              />
              {segments.map((seg) => (
                <circle
                  key={seg.label}
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="16"
                  strokeDasharray={`${Math.max(2, seg.dash - 2)} ${circumference}`}
                  strokeDashoffset={seg.offset}
                />
              ))}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[9px] uppercase text-dim">
                {dataset.kpis[0]?.label}
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-luminous">
                {dataset.kpis[0]?.value}
              </span>
            </div>
          </div>

          <ul className="space-y-1.5">
            {segments.map((seg) => (
              <li key={seg.label} className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="flex min-w-0 items-center gap-2 text-silver">
                  <span
                    className="h-2.5 w-2.5 shrink-0"
                    style={{ backgroundColor: seg.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{seg.label}</span>
                </span>
                <span className="shrink-0 font-bold tabular-nums text-luminous">
                  {seg.displayValue}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cross-Domain Project Volume Chart */}
      <div className="mt-5 border-t border-hairline pt-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-dim">
          <span>Verified Dataset Coverage</span>
          <span className="text-mint">Multi-Domain</span>
        </div>

        <div className="mt-3 space-y-2">
          {CROSS_DOMAIN_BENCHMARKS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-silver">{item.label}</span>
                <span className="font-semibold tabular-nums text-luminous">{item.metric}</span>
              </div>
              <div className="h-1.5 w-full bg-void/80">
                <div
                  className="h-full bg-gradient-to-r from-telemetry to-prism"
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
