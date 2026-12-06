import type { TelemetryDataset } from '../../data/telemetry';

interface Props {
  dataset: TelemetryDataset;
  label?: string;
}

export function HomeDataset2DFallback({ dataset, label = '2D BARS' }: Props) {
  return (
    <div
      className="spatial-grid-lines flex h-full w-full flex-col justify-between p-4 sm:p-6"
      role="img"
      aria-label={`${dataset.title} — ${dataset.subtitle}`}
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-dim">
        <span>{dataset.metricUnit}</span>
        <span className="text-telemetry">{label}</span>
      </div>

      <div className="my-auto space-y-2.5 sm:space-y-3">
        {dataset.columns.map((col) => (
          <div key={col.label} className="grid grid-cols-12 items-center gap-2 sm:gap-3">
            <span className="col-span-3 truncate font-mono text-[11px] font-medium text-silver sm:col-span-2 sm:text-xs">
              {col.label}
            </span>
            <div className="col-span-6 h-2.5 bg-abyss sm:col-span-8">
              <div
                className={
                  col.accent
                    ? 'h-full bg-telemetry transition-all duration-300'
                    : 'h-full bg-prism/85 transition-all duration-300'
                }
                style={{ width: `${Math.max(4, Math.min(100, col.value))}%` }}
              />
            </div>
            <span className="col-span-3 text-right font-mono text-[11px] font-bold tabular-nums text-luminous sm:col-span-2 sm:text-xs">
              {col.displayValue}
            </span>
          </div>
        ))}
      </div>

      <p className="font-mono text-[10px] text-dim">{dataset.sourceNote}</p>
    </div>
  );
}
