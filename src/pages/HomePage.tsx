import { lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, ChartBar, Cube } from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { Text3DMirror } from '../components/ui/Text3DMirror';
import { VenomButton } from '../components/ui/VenomButton';
import { SpatialStage } from '../components/three/SpatialStage';
import { HomeDataset2DFallback } from '../components/three/HomeDataset2DFallback';
import { BIDistributionPanel } from '../components/charts/BIDistributionPanel';
import { CORE_CAPABILITIES, PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { TELEMETRY_DATASETS, type TelemetryDatasetId } from '../data/telemetry';

gsap.registerPlugin(ScrollTrigger);

const HomeDatasetScene = lazy(() => import('../components/three/HomeDatasetScene'));

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const stageSectionRef = useRef<HTMLElement>(null);
  const [activeDatasetId, setActiveDatasetId] =
    useState<TelemetryDatasetId>('cricket-360');
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeDataset =
    TELEMETRY_DATASETS.find((d) => d.id === activeDatasetId) ?? TELEMETRY_DATASETS[0];
  const featuredProjects = PROJECTS.filter((project) => project.featured);
  const show2D = Boolean(prefersReducedMotion) || viewMode === '2d';

  useEffect(() => {
    if (prefersReducedMotion || !stageSectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stageSectionRef.current,
        start: 'top 90%',
        end: 'bottom 20%',
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, stageSectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <PageShell
      fullBleed
      title="Priyansh Agarwal — Data Analyst BI Portfolio"
      description="Priyansh Agarwal — Data Analyst with nearly one year of experience in Excel reporting, SQL, Power BI, and Python dashboards."
    >
      {/* PRISMATIC EXECUTIVE HERO: SIDE-BY-SIDE 3D CHROME NAME + CLEAN PORTRAIT (320px+) */}
      <section className="border-b border-hairline pb-7 pt-2 sm:pb-9">
        <div className="grid grid-cols-[minmax(0,1fr)_96px] items-start gap-3 min-[360px]:grid-cols-[minmax(0,1fr)_110px] min-[390px]:grid-cols-[minmax(0,1fr)_122px] sm:grid-cols-[minmax(0,1.25fr)_190px] sm:gap-6 lg:grid-cols-[minmax(0,1.35fr)_255px] lg:items-center lg:gap-9">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-telemetry sm:text-[11px]">
              <span>BI WORKSPACE</span>
              <span className="text-crimson">//</span>
              <span className="hidden text-dim sm:inline">ALWAR, RAJASTHAN · </span>
              <span>EXCEL · SQL · POWER BI · PYTHON</span>
            </div>

            <div className="mt-2 sm:mt-3">
              <Text3DMirror
                as="h1"
                className="text-[1.45rem] leading-[0.95] min-[360px]:text-[1.72rem] min-[390px]:text-[1.92rem] sm:text-5xl xl:text-[3.75rem]"
              >
                PRIYANSH AGARWAL
              </Text3DMirror>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-3">
              <span className="inline-block border-l-2 border-crimson bg-telemetry/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-telemetry sm:text-xs">
                DATA ANALYST
              </span>
              <span className="hidden font-mono text-[11px] text-dim sm:inline">
                QTN GLOBAL SERVICES · ~1 YEAR EXPERIENCE
              </span>
            </div>

            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-silver sm:text-sm lg:text-base">
              {PROFILE.intro}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6">
              <VenomButton
                to="/projects"
                label="Explore Dashboards"
                icon={<ArrowRight size={14} weight="bold" aria-hidden="true" />}
              />
              <Link
                to="/skills"
                className="inline-flex min-h-[42px] items-center border-b border-hairline-strong px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-luminous transition-colors hover:border-crimson hover:text-crimson-soft sm:text-xs"
              >
                <span>SQL &amp; Python Labs →</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Unobstructed Real Portrait */}
          <div className="min-w-0">
            <div className="portrait-rim-frame aspect-[4/5] w-full">
              <img
                src={PROFILE.portraitPath}
                alt="Portrait of Priyansh Agarwal"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-2 bottom-2 z-10 hidden sm:inset-x-3 sm:bottom-3 sm:flex sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-telemetry">
                    DATA ANALYST
                  </p>
                  <p className="font-display text-sm font-bold text-luminous">
                    {PROFILE.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL BI SLICER + OPEN KPI STRIP */}
      <section ref={stageSectionRef} className="mt-6 space-y-6" aria-labelledby="stage-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <div className="flex items-center gap-2.5">
            <Cube size={18} className="text-telemetry" aria-hidden="true" />
            <div>
              <h2
                id="stage-heading"
                className="font-display text-lg font-bold text-luminous sm:text-xl"
              >
                {activeDataset.title}
              </h2>
              <p className="font-mono text-[10px] text-dim sm:text-[11px]">
                {activeDataset.subtitle} · Specular WebGL Mirror Deck
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex border border-hairline bg-void/80" role="group" aria-label="Select dataset">
              {TELEMETRY_DATASETS.map((dataset) => {
                const selected = dataset.id === activeDataset.id;
                return (
                  <button
                    key={dataset.id}
                    type="button"
                    onClick={() => setActiveDatasetId(dataset.id)}
                    aria-pressed={selected}
                    className={`min-h-[36px] border-r border-hairline px-2.5 py-1.5 font-mono text-[10px] font-bold transition-colors last:border-r-0 sm:px-3 sm:text-[11px] ${
                      selected
                        ? 'bg-elevated text-telemetry'
                        : 'text-dim hover:text-luminous'
                    }`}
                  >
                    {dataset.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex border border-hairline bg-void/80" role="group" aria-label="Visualization mode">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                aria-pressed={!show2D}
                className={`min-h-[36px] px-2.5 py-1.5 font-mono text-[10px] uppercase transition-colors sm:text-[11px] ${
                  !show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
                }`}
              >
                3D Space
              </button>
              <button
                type="button"
                onClick={() => setViewMode('2d')}
                aria-pressed={show2D}
                className={`min-h-[36px] px-2.5 py-1.5 font-mono text-[10px] uppercase transition-colors sm:text-[11px] ${
                  show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
                }`}
              >
                2D Bars
              </button>
            </div>
          </div>
        </div>

        {/* Open Hairline KPI Ledger Strip */}
        <div className="grid grid-cols-2 gap-5 border-b border-hairline pb-5 lg:grid-cols-4">
          {activeDataset.kpis.map((kpi, idx) => (
            <div
              key={kpi.label}
              className="border-l-2 border-telemetry/60 pl-3.5 odd:border-crimson/70"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-dim">
                <span>{kpi.label}</span>
                <span className="text-telemetry">0{idx + 1}</span>
              </div>
              <p className="mt-1 font-display text-2xl font-bold tabular-nums text-luminous sm:text-3xl">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* MULTI-CHART STAGE (7-Col Chamfered 3D Mirror Graph + 5-Col Donut Chart) */}
        <div className="grid gap-6 xl:grid-cols-12">
          <div className="prism-chamfer min-w-0 p-4 xl:col-span-7">
            <div className="flex items-center justify-between border-b border-hairline pb-2.5 font-mono text-[10px] uppercase tracking-widest text-dim">
              <span>3D Mirror-Glass Column Telemetry</span>
              <span className="text-telemetry">{show2D ? '2D BARS' : 'WEBGL MIRROR'}</span>
            </div>

            <SpatialStage
              heightClassName="h-[260px] sm:h-[340px] lg:h-[365px]"
              forceStatic={show2D}
              className="mt-3 border-b border-hairline bg-void/75"
              onPointerMove={setPointer}
              onPointerLeave={() => setPointer({ x: 0, y: 0 })}
              fallback={
                <HomeDataset2DFallback
                  dataset={activeDataset}
                  label={prefersReducedMotion ? 'REDUCED MOTION' : '2D BARS'}
                />
              }
            >
              <HomeDatasetScene
                dataset={activeDataset}
                pointer={pointer}
                scrollProgress={scrollProgress}
              />
            </SpatialStage>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {activeDataset.columns.map((col) => (
                <span
                  key={col.label}
                  className={`border-b px-2.5 py-1 font-mono text-[10px] tabular-nums ${
                    col.accent
                      ? 'border-crimson bg-crimson/10 text-luminous'
                      : 'border-hairline bg-void/60 text-silver'
                  }`}
                >
                  {col.label}: {col.displayValue}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0 xl:col-span-5">
            <BIDistributionPanel dataset={activeDataset} />
          </div>
        </div>
      </section>

      {/* OPEN HAIRLINE PIPELINE & FEATURED BI ARTIFACTS */}
      <section className="mt-10 grid gap-8 border-t border-hairline pt-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-dim">
              Analytical Stack &amp; Workflow
            </h2>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1 font-mono text-xs font-bold text-telemetry hover:underline"
            >
              <span>Inspect Labs</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-hairline">
            {CORE_CAPABILITIES.map((cap) => (
              <div key={cap.id} className="py-3.5 first:pt-1">
                <p className="font-mono text-[10px] uppercase tracking-widest text-crimson-soft">
                  {cap.code}
                </p>
                <h3 className="mt-0.5 font-display text-base font-bold text-luminous">
                  {cap.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-silver">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 lg:border-l lg:border-hairline lg:pl-8">
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-dim">
              Featured Power BI Dashboards
            </h2>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs font-bold text-telemetry hover:underline"
            >
              <span>All Projects</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-hairline">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="grid gap-4 py-4 first:pt-1 last:pb-0 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-7">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
                    {project.code} · {project.domain}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-luminous">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-silver">{project.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:col-span-5 sm:justify-end">
                  <Link
                    to={`/projects?case=${project.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 bg-elevated px-3 py-1.5 font-mono text-[11px] font-bold text-luminous transition-colors hover:bg-telemetry hover:text-void"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  <a
                    href={project.liveDashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-hairline px-3 py-1.5 font-mono text-[11px] text-silver transition-colors hover:border-crimson hover:text-crimson-soft"
                  >
                    <ChartBar size={13} aria-hidden="true" />
                    <span>Power BI</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
