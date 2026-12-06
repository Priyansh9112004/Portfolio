import { useEffect, useState } from 'react';
import { ArrowUpRight, CaretLeft, CaretRight, ChartBar, GithubLogo, X } from '@phosphor-icons/react';
import type { ProjectItem } from '../../data/projects';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrevProject?: () => void;
  onNextProject?: () => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onPrevProject,
  onNextProject,
}: ProjectDrawerProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentImage = project.images[activeImageIndex] ?? project.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-void/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        className="mirror-glass relative flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-hairline-strong p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-telemetry">
              {project.code} · {project.domainLabel}
            </p>
            <h2
              id="drawer-project-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-luminous sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {onPrevProject && (
              <button
                type="button"
                onClick={onPrevProject}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center border border-hairline-strong bg-void text-luminous transition-colors hover:border-telemetry hover:text-telemetry"
              >
                <CaretLeft size={16} weight="bold" aria-hidden="true" />
              </button>
            )}
            {onNextProject && (
              <button
                type="button"
                onClick={onNextProject}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center border border-hairline-strong bg-void text-luminous transition-colors hover:border-telemetry hover:text-telemetry"
              >
                <CaretRight size={16} weight="bold" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-10 w-10 items-center justify-center border border-hairline-strong bg-void text-luminous transition-colors hover:border-crimson hover:text-crimson"
            >
              <X size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 border border-hairline bg-void/80 p-3">
          <div className="aspect-[16/9] w-full overflow-hidden bg-elevated">
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-2.5">
            <p className="font-mono text-[11px] text-dim">{currentImage.caption}</p>
            {project.images.length > 1 && (
              <div className="flex items-center gap-1.5">
                {project.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`min-h-[34px] border px-2.5 font-mono text-[11px] transition-colors ${
                      idx === activeImageIndex
                        ? 'border-telemetry bg-telemetry font-bold text-void'
                        : 'border-hairline bg-abyss text-silver hover:border-hairline-strong'
                    }`}
                  >
                    Page {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="border-l-2 border-telemetry/60 bg-void/70 px-3 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-base font-bold tabular-nums text-luminous sm:text-lg">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-dim">
              Analytical Scope
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-silver">
              {project.problemContext}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-dim">
              Execution &amp; Pipeline Notes
            </h3>
            <ul className="mt-2 space-y-2 border-l-2 border-crimson/70 pl-4 text-sm text-silver">
              {project.methodology.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-dim">
              Stack Applied
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-hairline bg-void px-3 py-1 font-mono text-xs text-silver"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-hairline pt-6">
          <a
            href={project.liveDashboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 bg-telemetry px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-void transition-colors hover:bg-luminous"
          >
            <ChartBar size={16} weight="bold" aria-hidden="true" />
            <span>Open Live Power BI</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 border border-hairline-strong px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-luminous transition-colors hover:border-telemetry hover:text-telemetry"
          >
            <GithubLogo size={16} weight="bold" aria-hidden="true" />
            <span>View GitHub Repository</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
