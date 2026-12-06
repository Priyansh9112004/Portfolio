import { lazy, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChartBar, FolderOpen, GithubLogo } from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { SectionRule } from '../components/ui/SectionRule';
import { ProjectDrawer } from '../components/ui/ProjectDrawer';
import { SpatialStage } from '../components/three/SpatialStage';
import type { ProjectVisualSeries } from '../components/three/ProjectsDomainScene';
import {
  PROJECT_DOMAINS,
  PROJECTS,
  type ProjectDomain,
  type ProjectItem,
} from '../data/projects';

const ProjectsDomainScene = lazy(
  () => import('../components/three/ProjectsDomainScene')
);

const PROJECT_SERIES: Record<string, ProjectVisualSeries[]> = {
  'cricket-360': [
    { label: 'T20', pct: 62.08, value: '62.08%', accent: true },
    { label: 'ODI', pct: 13.93, value: '13.93%' },
    { label: 'MDM', pct: 9.63, value: '9.63%' },
    { label: 'ODM', pct: 8.94, value: '8.94%' },
    { label: 'Test', pct: 4.02, value: '4.02%' },
    { label: 'IT20', pct: 1.4, value: '1.40%' },
  ],
  'financial-fraud-detection': [
    { label: 'Low Risk', pct: 60.98, value: '30,489 (60.98%)' },
    { label: 'Medium Risk', pct: 29.83, value: '14,913 (29.83%)' },
    { label: 'High Risk', pct: 9.2, value: '4,598 (9.20%)', accent: true },
    { label: 'Amt Anomaly', pct: 10.17, value: '5.09K (10.17%)', accent: true },
  ],
  'ecommerce-sales-recommendation': [
    { label: 'UPI', pct: 34.01, value: '34.01%', accent: true },
    { label: 'Other Modes', pct: 29.33, value: '29.33%' },
    { label: 'Credit Card', pct: 20.01, value: '20.01%' },
    { label: 'COD', pct: 16.65, value: '16.65%' },
  ],
  'hr-analytics-dashboard': [
    { label: 'Active Staff', pct: 83.88, value: '1,233 (83.88%)' },
    { label: 'Attrition', pct: 16.12, value: '237 (16.12%)', accent: true },
  ],
  'ola-ride-performance': [
    { label: 'Success', pct: 61.92, value: '61.92%', accent: true },
    { label: 'Driver Cancel', pct: 17.74, value: '17.74%' },
    { label: 'Cust Cancel', pct: 10.35, value: '10.35%' },
    { label: 'Not Found', pct: 9.99, value: '9.99%' },
  ],
  'rohit-sharma-career-stats': [
    { label: 'Fours (4s)', pct: 75.84, value: '1,369 (75.84%)', accent: true },
    { label: 'Sixes (6s)', pct: 24.16, value: '436 (24.16%)' },
  ],
};

function Project2DPlateFallback({
  title,
  imageSrc,
  imageAlt,
  series,
}: {
  title: string;
  imageSrc: string;
  imageAlt: string;
  series: ProjectVisualSeries[];
}) {
  return (
    <div className="spatial-grid-lines flex h-full w-full flex-col justify-between gap-3 p-4">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-telemetry">
        <span>2D DASHBOARD PLATE · {title}</span>
        <span>POWER BI VIEW</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden border border-hairline bg-void">
        <img src={imageSrc} alt={imageAlt} className="h-full w-full object-contain" />
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
        {series.slice(0, 3).map((item) => (
          <div key={item.label} className="flex items-baseline justify-between font-mono text-[10px]">
            <span className="text-dim">{item.label}</span>
            <span className={item.accent ? 'font-bold text-telemetry' : 'text-luminous'}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedDomain, setSelectedDomain] = useState<ProjectDomain>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [imageIdx, setImageIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const caseId = searchParams.get('case');
    if (caseId) {
      const match = PROJECTS.find((p) => p.id === caseId);
      if (match) {
        setSelectedProjectId(match.id);
        setImageIdx(0);
        setDrawerProject(match);
      }
    } else {
      setDrawerProject(null);
    }
  }, [searchParams]);

  const filtered =
    selectedDomain === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.domain === selectedDomain);

  const activeProject =
    filtered.find((p) => p.id === selectedProjectId) ?? filtered[0] ?? PROJECTS[0];
  const activeSeries = PROJECT_SERIES[activeProject.id] ?? [];
  const activeImage = activeProject.images[imageIdx] ?? activeProject.images[0];
  const show2D = Boolean(prefersReducedMotion) || viewMode === '2d';

  const selectProject = (project: ProjectItem) => {
    setSelectedProjectId(project.id);
    setImageIdx(0);
  };

  const openDrawer = (project: ProjectItem) => {
    setDrawerProject(project);
    setSearchParams({ case: project.id });
  };

  const closeDrawer = () => {
    setDrawerProject(null);
    setSearchParams({});
  };

  const stepDrawer = (dir: number) => {
    if (!drawerProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === drawerProject.id);
    const next = PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length];
    selectProject(next);
    openDrawer(next);
  };

  return (
    <PageShell
      title="Projects — Priyansh Agarwal"
      description="Six verified Data Analyst and Power BI case studies in a curved 3D Spline Exhibition stage with multi-page inspection."
    >
      <SectionRule
        index="04 / CASE STUDIES"
        eyebrow="3D Spline Dashboard Exhibition"
        title="Six Power BI reports along"
        highlight="a 3D curved arc."
        description="Click any floating GLSL dashboard plate in the 3D arc—or switch domains below—to examine metrics and inspect multi-page Power BI views."
      />

      {/* Domain Filter & Project Switchboard */}
      <div className="mt-6 border-b border-hairline pb-4">
        <div
          className="flex flex-wrap items-center justify-between gap-3"
          role="group"
          aria-label="Filter projects by domain"
        >
          <div className="flex flex-wrap gap-2">
            {PROJECT_DOMAINS.map((domain) => {
              const selected = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => {
                    setSelectedDomain(domain);
                    const nextList =
                      domain === 'All'
                        ? PROJECTS
                        : PROJECTS.filter((p) => p.domain === domain);
                    if (nextList[0]) selectProject(nextList[0]);
                  }}
                  aria-pressed={selected}
                  className={`min-h-[36px] border-b-2 px-3 py-1 font-mono text-xs transition-colors ${
                    selected
                      ? 'border-crimson bg-telemetry font-bold text-void'
                      : 'border-hairline bg-abyss text-silver hover:border-hairline-strong hover:text-luminous'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-dim">
            {filtered.length} of {PROJECTS.length} reports
          </span>
        </div>

        <div
          className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pt-1"
          role="group"
          aria-label="Select project environment"
        >
          {filtered.map((project) => {
            const active = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectProject(project)}
                aria-pressed={active}
                className={`min-h-[40px] shrink-0 border-l-2 px-3 py-1.5 text-left font-mono text-xs transition-colors ${
                  active
                    ? 'border-telemetry bg-elevated font-bold text-telemetry'
                    : 'border-hairline bg-void/60 text-silver hover:border-crimson/60 hover:text-luminous'
                }`}
              >
                <span className="mr-2 text-[10px] text-dim">{project.code}</span>
                <span>{project.title.split('—')[0].trim()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Spline Dashboard Exhibition + Right Inspection Ledger */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="prism-chamfer min-w-0 p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
              {activeProject.code} · 3D CURVED SPLINE SHOWCASE
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {activeProject.images.length > 1 && (
                <div className="flex gap-1" role="group" aria-label="Dashboard report page">
                  {activeProject.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setImageIdx(idx)}
                      aria-pressed={imageIdx === idx}
                      className={`min-h-[30px] border px-2 font-mono text-[10px] uppercase ${
                        imageIdx === idx
                          ? 'border-crimson bg-elevated font-bold text-telemetry'
                          : 'border-hairline text-silver hover:text-luminous'
                      }`}
                    >
                      Page {idx + 1}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex gap-1" role="group" aria-label="Project scene render mode">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  aria-pressed={!show2D}
                  className={`min-h-[30px] px-2.5 font-mono text-[10px] uppercase ${
                    !show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
                  }`}
                >
                  3D
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('2d')}
                  aria-pressed={show2D}
                  className={`min-h-[30px] px-2.5 font-mono text-[10px] uppercase ${
                    show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
                  }`}
                >
                  2D
                </button>
              </div>
            </div>
          </div>

          <SpatialStage
            heightClassName="h-[260px] sm:h-[350px] lg:h-[405px]"
            forceStatic={show2D}
            className="mt-3 border-b border-hairline bg-void/75"
            onPointerMove={setPointer}
            onPointerLeave={() => setPointer({ x: 0, y: 0 })}
            fallback={
              <Project2DPlateFallback
                title={activeProject.code}
                imageSrc={activeImage.src}
                imageAlt={activeImage.alt}
                series={activeSeries}
              />
            }
          >
            <ProjectsDomainScene
              projects={filtered}
              activeProjectId={activeProject.id}
              activeImageSrc={activeImage.src}
              onSelectProject={selectProject}
              pointer={pointer}
            />
          </SpatialStage>

          <p className="mt-2 font-mono text-[11px] text-dim">{activeImage.caption}</p>
        </div>

        {/* Right: Crisp Reference View + Verified Breakdown */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-5 lg:border-l lg:border-hairline lg:pl-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-soft">
              {activeProject.domainLabel}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-luminous">
              {activeProject.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-silver">{activeProject.summary}</p>

            <div className="mt-4 aspect-[16/9] w-full overflow-hidden border border-hairline bg-abyss">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-y border-hairline py-3">
              {activeProject.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-[10px] uppercase text-dim">{m.label}</p>
                  <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-luminous">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              {activeSeries.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-silver">{item.label}</span>
                    <span className="tabular-nums text-luminous">{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-void/80">
                    <div
                      className={
                        item.accent
                          ? 'h-full bg-gradient-to-r from-telemetry to-crimson'
                          : 'h-full bg-prism/80'
                      }
                      style={{ width: `${Math.max(5, Math.min(100, item.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openDrawer(activeProject)}
              className="inline-flex min-h-[40px] items-center gap-1.5 bg-telemetry px-3.5 py-2 font-mono text-xs font-bold text-void hover:bg-luminous"
            >
              <FolderOpen size={15} aria-hidden="true" />
              <span>Full Case Study</span>
            </button>
            <a
              href={activeProject.liveDashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-hairline-strong px-3.5 py-2 font-mono text-xs font-bold text-luminous hover:border-telemetry hover:text-telemetry"
            >
              <ChartBar size={15} aria-hidden="true" />
              <span>Live Power BI</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-hairline px-3.5 py-2 font-mono text-xs text-silver hover:text-luminous"
            >
              <GithubLogo size={15} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Hairline Case Index */}
      <section className="mt-10 border-t border-hairline pt-6" aria-labelledby="directory-heading">
        <h2
          id="directory-heading"
          className="font-mono text-xs uppercase tracking-[0.2em] text-dim"
        >
          Complete Case Index ({filtered.length})
        </h2>

        <div className="mt-3 divide-y divide-hairline">
          {filtered.map((project) => {
            const isCurrent = project.id === activeProject.id;
            return (
              <div
                key={project.id}
                className={`grid gap-4 py-4 lg:grid-cols-12 lg:items-center ${
                  isCurrent ? 'border-l-2 border-crimson pl-3' : ''
                }`}
              >
                <div className="lg:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-telemetry">
                    {project.code} · {project.domainLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => selectProject(project)}
                    className="mt-0.5 text-left font-display text-lg font-bold text-luminous hover:text-telemetry"
                  >
                    {project.title}
                  </button>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-silver lg:col-span-4">
                  {project.metrics.slice(0, 3).map((m) => (
                    <span key={m.label}>
                      <span className="text-dim">{m.label}: </span>
                      <strong className="tabular-nums text-luminous">{m.value}</strong>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 lg:col-span-3 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => openDrawer(project)}
                    className="font-mono text-xs font-bold text-telemetry hover:underline"
                  >
                    Inspect
                  </button>
                  <a
                    href={project.liveDashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-silver hover:text-luminous"
                  >
                    Power BI ↗
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-silver hover:text-luminous"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProjectDrawer
        project={drawerProject}
        onClose={closeDrawer}
        onPrevProject={() => stepDrawer(-1)}
        onNextProject={() => stepDrawer(1)}
      />
    </PageShell>
  );
}
