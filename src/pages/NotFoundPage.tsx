import { Link } from 'react-router-dom';
import { ArrowLeft } from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { Text3DMirror } from '../components/ui/Text3DMirror';

export function NotFoundPage() {
  return (
    <PageShell
      title="404 — Priyansh Agarwal | BI Workspace"
      description="The requested route could not be found."
    >
      <div className="mirror-glass mirror-glass-sheen p-8 sm:p-14">
        <p className="font-mono text-xs uppercase tracking-widest text-telemetry">
          HTTP 404 · VIEW NOT FOUND
        </p>
        <div className="mt-3">
          <Text3DMirror as="h1" className="text-3xl sm:text-5xl">
            This dashboard view does not exist.
          </Text3DMirror>
        </div>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-silver">
          Return to the Executive BI Overview or open the Case Studies workspace directly.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 bg-telemetry px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-void hover:bg-luminous"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center border border-hairline-strong bg-void px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-luminous hover:border-telemetry hover:text-telemetry"
          >
            <span>Explore Case Studies</span>
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
