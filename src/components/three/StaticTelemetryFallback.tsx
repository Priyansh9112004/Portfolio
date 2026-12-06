import type { TelemetryDataset } from '../../data/telemetry';

interface FallbackProps {
  dataset: TelemetryDataset;
  modeLabel?: string;
}

export function StaticTelemetryFallback({ dataset, modeLabel }: FallbackProps) {
  return (
    <div
      className="flex h-full w-full flex-col justify-between p-4 sm:p-5"
      role="img"
      aria-label={`${dataset.title} bar chart`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-steel-muted">
        <span>{dataset.metricUnit}</span>
        <span>{modeLabel ?? '2D TELEMETRY'}</span>
      </div>

      <div className="my-auto space-y-2.5 py-2">
        {dataset.columns.map((col) => (
          <div key={col.label} className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 truncate font-mono text-[11px] text-steel-secondary">
              {col.label}
            </span>
            <div className="col-span-7 h-3 bg-carbon">
              <div
                className={`h-full transition-all duration-300 ${
                  col.accent ? 'bg-amber-signal' : 'bg-steel-muted'
                }`}
                style={{ width: `${Math.max(4, Math.min(100, col.value))}%` }}
              />
            </div>
            <span className="col-span-2 text-right font-mono text-[11px] tabular-nums text-bone">
              {col.displayValue}
            </span>
          </div>
        ))}
      </div>

      <p className="border-t border-gridline pt-2 font-mono text-[10px] text-steel-muted">
        {dataset.sourceNote}
      </p>
    </div>
  );
}
