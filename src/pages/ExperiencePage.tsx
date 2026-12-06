import { lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Info } from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { SectionRule } from '../components/ui/SectionRule';
import { SpatialStage } from '../components/three/SpatialStage';
import {
  ANALYTICS_DELIVERY_PILLARS,
  EXPERIENCE_ENTRIES,
} from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

const ExperienceHelixScene = lazy(
  () => import('../components/three/ExperienceHelixScene')
);

const MILESTONE_LABELS = [
  '01 · QTN Global Services',
  '02 · Bharat Intern',
  '03 · 6 Analytics Systems',
];

function Experience2DFallback({ activeMilestone }: { activeMilestone: number }) {
  return (
    <div className="spatial-grid-lines flex h-full w-full flex-col justify-center px-6">
      <div className="relative flex items-center justify-between">
        <div className="absolute inset-x-4 top-1/2 h-px bg-prism/45" aria-hidden="true" />
        {MILESTONE_LABELS.map((label, idx) => (
          <div key={label} className="relative z-10 flex flex-col items-center gap-2 bg-void px-2">
            <span
              className={`h-4 w-4 border-2 ${
                idx === activeMilestone
                  ? 'border-crimson bg-telemetry'
                  : 'border-prism bg-abyss'
              }`}
            />
            <span className="font-mono text-[10px] text-silver">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperiencePage() {
  const prefersReducedMotion = useReducedMotion();
  const spineRef = useRef<HTMLElement>(null);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const show2D = Boolean(prefersReducedMotion) || viewMode === '2d';

  useEffect(() => {
    if (prefersReducedMotion || !spineRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: spineRef.current,
        start: 'top 65%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const idx = Math.min(2, Math.floor(self.progress * 2.99));
          setActiveMilestone(idx);
        },
      });
    }, spineRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <PageShell
      title="Experience — Priyansh Agarwal"
      description="Chronological BI track record of Priyansh Agarwal: SEO and website-related work at QTN Global Services, Bharat Intern Full Stack internship, and six analytics deliverables."
    >
      <SectionRule
        index="05 / TRACK RECORD"
        eyebrow="3D Helix Progression"
        title="Commercial operations &"
        highlight="BI execution."
        description="Honest record of SEO/website work, virtual Full Stack internship, and documented analytics deliverables."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <aside className="prism-chamfer space-y-3 p-4 lg:sticky lg:top-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-hairline pb-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
              HELIX · {MILESTONE_LABELS[activeMilestone]}
            </span>
            <div className="flex gap-1" role="group" aria-label="Trajectory render mode">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                aria-pressed={!show2D}
                className={`px-2 py-1 font-mono text-[10px] uppercase ${
                  !show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
                }`}
              >
                3D
              </button>
              <button
                type="button"
                onClick={() => setViewMode('2d')}
                aria-pressed={show2D}
                className={`px-2 py-1 font-mono text-[10px] uppercase ${
                  show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
                }`}
              >
                2D
              </button>
            </div>
          </div>

          <SpatialStage
            heightClassName="h-[220px] sm:h-[290px]"
            forceStatic={show2D}
            className="border-b border-hairline bg-void/70"
            onPointerMove={setPointer}
            onPointerLeave={() => setPointer({ x: 0, y: 0 })}
            fallback={<Experience2DFallback activeMilestone={activeMilestone} />}
          >
            <ExperienceHelixScene
              activeMilestone={activeMilestone}
              scrollProgress={scrollProgress}
              pointer={pointer}
            />
          </SpatialStage>

          <div className="grid grid-cols-3 border border-hairline bg-void/80" role="group" aria-label="Focus experience milestone">
            {MILESTONE_LABELS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveMilestone(idx)}
                aria-pressed={activeMilestone === idx}
                className={`min-h-[38px] border-r border-hairline px-2 py-1.5 font-mono text-[10px] transition-colors last:border-r-0 ${
                  activeMilestone === idx
                    ? 'bg-elevated font-bold text-telemetry'
                    : 'text-dim hover:text-luminous'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </aside>

        {/* Open Hairline Vertical Progression Spine */}
        <section ref={spineRef} className="relative pl-6 sm:pl-10 lg:col-span-7" aria-label="Role details">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-crimson via-telemetry to-transparent sm:left-3"
          />

          <div className="divide-y divide-hairline">
            {EXPERIENCE_ENTRIES.map((entry, idx) => (
              <article
                key={entry.id}
                onMouseEnter={() => setActiveMilestone(idx)}
                className="relative py-8 first:pt-2"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-9 h-3 w-3 border-2 border-void sm:-left-[34px] ${
                    activeMilestone === idx ? 'bg-crimson' : 'bg-telemetry'
                  }`}
                />

                <p className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
                  0{idx + 1} · {entry.category}
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-luminous sm:text-3xl">
                  {entry.organization}
                </h2>
                <div className="mt-1 flex flex-wrap gap-x-4 font-mono text-xs text-silver">
                  <span>{entry.period}</span>
                  <span className="text-dim">{entry.location}</span>
                </div>

                <h3 className="mt-3 font-sans text-base font-bold text-mint">{entry.role}</h3>
                <p className="mt-2 text-xs leading-relaxed text-silver sm:text-sm">{entry.summary}</p>

                <ul className="mt-4 space-y-1.5 border-l-2 border-crimson pl-4 text-xs text-luminous sm:text-sm">
                  {entry.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {entry.clarification && (
                  <p className="mt-4 flex items-start gap-2 font-mono text-[11px] text-dim">
                    <Info size={14} className="mt-0.5 shrink-0 text-telemetry" aria-hidden="true" />
                    <span>{entry.clarification}</span>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div
            className="mt-6 border-t border-hairline pt-8"
            onMouseEnter={() => setActiveMilestone(2)}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
                  03 · Applied Analytics Delivery
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-luminous">
                  Practical BI &amp; Data Engineering Output
                </h2>
              </div>

              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-telemetry hover:underline"
              >
                <span>Explore 6 Projects</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {ANALYTICS_DELIVERY_PILLARS.map((pillar) => (
                <div key={pillar.code} className="border-l border-crimson/60 pl-3">
                  <p className="font-mono text-[10px] text-mint">{pillar.code}</p>
                  <h3 className="mt-1 font-sans text-sm font-bold text-luminous">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-silver">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
