import { Text3DMirror } from './Text3DMirror';

interface SectionRuleProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function SectionRule({
  index,
  eyebrow,
  title,
  highlight,
  description,
}: SectionRuleProps) {
  return (
    <div className="border-b border-hairline pb-6 pt-2">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
        <span className="font-bold text-telemetry">{index}</span>
        <span className="text-crimson">/</span>
        <span>{eyebrow}</span>
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-8">
          <Text3DMirror
            as="h1"
            className="text-2xl leading-[1.06] sm:text-4xl lg:text-5xl"
          >
            {title} {highlight ?? ''}
          </Text3DMirror>
        </div>
        {description && (
          <p className="border-l border-crimson/50 pl-4 text-xs leading-relaxed text-silver sm:text-sm lg:col-span-4">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
