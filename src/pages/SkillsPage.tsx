import { lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check } from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { SectionRule } from '../components/ui/SectionRule';
import { SpatialStage } from '../components/three/SpatialStage';
import { InteractiveToolLabs } from '../components/skills/InteractiveToolLabs';
import { SKILLS } from '../data/skills';
import { PROJECTS } from '../data/projects';

const SkillsConstellationScene = lazy(
  () => import('../components/three/SkillsConstellationScene')
);

const FALLBACK_NODES = [
  { id: 'sql-mysql', label: 'SQL & MySQL', x: 140, y: 72, stage: 'EXTRACT' },
  { id: 'python-eda', label: 'Python & Pandas', x: 140, y: 175, stage: 'PREP & EDA' },
  { id: 'excel-sheets', label: 'Excel & Sheets', x: 420, y: 72, stage: 'VALIDATE' },
  { id: 'power-bi', label: 'Power BI & DAX', x: 420, y: 175, stage: 'MODEL & BI' },
  { id: 'git-workflow', label: 'Git & Workflow', x: 700, y: 72, stage: 'TOOLING' },
  { id: 'bi-storytelling', label: 'KPI Storytelling', x: 700, y: 175, stage: 'DECISIONS' },
];

const FALLBACK_EDGES: [string, string][] = [
  ['sql-mysql', 'power-bi'],
  ['sql-mysql', 'excel-sheets'],
  ['python-eda', 'power-bi'],
  ['excel-sheets', 'power-bi'],
  ['power-bi', 'bi-storytelling'],
  ['git-workflow', 'bi-storytelling'],
];

function Skills2DFallback({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="spatial-grid-lines flex h-full w-full items-center justify-center p-4">
      <svg viewBox="0 0 840 245" className="h-full max-h-[270px] w-full" role="img" aria-label="2D Technical Ecosystem">
        {FALLBACK_EDGES.map(([fromId, toId]) => {
          const from = FALLBACK_NODES.find((n) => n.id === fromId)!;
          const to = FALLBACK_NODES.find((n) => n.id === toId)!;
          const highlighted = fromId === selectedId || toId === selectedId;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={highlighted ? '#38BDF8' : '#818CF8'}
              strokeOpacity={highlighted ? 0.95 : 0.28}
              strokeWidth={highlighted ? 2.4 : 1.2}
              strokeDasharray={highlighted ? undefined : '4 4'}
            />
          );
        })}

        {FALLBACK_NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <g key={node.id} onClick={() => onSelect(node.id)} className="cursor-pointer">
              <rect
                x={node.x - 98}
                y={node.y - 26}
                width={196}
                height={52}
                fill={isSelected ? '#11192E' : '#05070E'}
                stroke={isSelected ? '#38BDF8' : 'rgba(148,163,184,0.28)'}
                strokeWidth={isSelected ? 2 : 1}
              />
              <text
                x={node.x}
                y={node.y - 6}
                textAnchor="middle"
                fill={isSelected ? '#38BDF8' : '#7C8BA1'}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.stage}
              </text>
              <text
                x={node.x}
                y={node.y + 13}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="13"
                fontWeight="700"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SkillsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(SKILLS[0].id);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const activeSkill = SKILLS.find((s) => s.id === selectedId) ?? SKILLS[0];
  const linkedProjects = PROJECTS.filter((p) => activeSkill.projectIds.includes(p.id));
  const show2D = Boolean(prefersReducedMotion) || viewMode === '2d';

  return (
    <PageShell
      title="Skills — Priyansh Agarwal"
      description="Interactive 3D technical pipeline, SQL/Excel/Python live workflow labs, and project coverage benchmark connecting tools to deliverables."
    >
      <SectionRule
        index="03 / TECH STACK"
        eyebrow="3D Pipeline & Live Tool Labs"
        title="Analytical stack &"
        highlight="interactive labs."
        description="Inspect the 3D node constellation, trace verified coverage bars, and switch live SQL, Excel, and Python pipelines below."
      />

      {/* Full-Width 3D Pipeline */}
      <section className="prism-chamfer mt-6 p-4 sm:p-5" aria-label="3D Technical Pipeline">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-dim">
            ACTIVE NODE: <strong className="text-telemetry">{activeSkill.name}</strong>
          </span>

          <div className="flex gap-1" role="group" aria-label="Ecosystem render mode">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              aria-pressed={!show2D}
              className={`min-h-[32px] px-3 font-mono text-[10px] uppercase ${
                !show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
              }`}
            >
              3D Constellation
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              aria-pressed={show2D}
              className={`min-h-[32px] px-3 font-mono text-[10px] uppercase ${
                show2D ? 'bg-telemetry font-bold text-void' : 'text-dim hover:text-luminous'
              }`}
            >
              2D Network
            </button>
          </div>
        </div>

        <SpatialStage
          heightClassName="h-[250px] sm:h-[320px] lg:h-[360px]"
          forceStatic={show2D}
          className="mt-3 border-b border-hairline bg-void/70"
          onPointerMove={setPointer}
          onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          fallback={<Skills2DFallback selectedId={selectedId} onSelect={setSelectedId} />}
        >
          <SkillsConstellationScene
            selectedId={selectedId}
            onSelect={setSelectedId}
            pointer={pointer}
          />
        </SpatialStage>

        <div
          className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pt-1"
          role="group"
          aria-label="Select analytical skill"
        >
          {SKILLS.map((skill) => {
            const isSelected = skill.id === selectedId;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedId(skill.id)}
                aria-pressed={isSelected}
                className={`min-h-[40px] shrink-0 border-b-2 px-3 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? 'border-crimson bg-telemetry font-bold text-void'
                    : 'border-hairline bg-void/60 text-silver hover:border-hairline-strong hover:text-luminous'
                }`}
              >
                {skill.code} · {skill.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Open Hairline Split: Capability Spec + Coverage Benchmark Chart */}
      <section className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-telemetry">
            {activeSkill.code} · {activeSkill.category}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-luminous sm:text-3xl">
            {activeSkill.name}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-silver sm:text-sm">
            {activeSkill.summary}
          </p>

          <ul className="mt-5 space-y-2 border-l-2 border-crimson pl-4">
            {activeSkill.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2.5 text-xs text-luminous sm:text-sm">
                <Check size={15} weight="bold" className="mt-0.5 shrink-0 text-telemetry" aria-hidden="true" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-hairline pt-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-dim">
              Connected Case Studies ({linkedProjects.length})
            </p>
            <div className="mt-3 divide-y divide-hairline">
              {linkedProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects?case=${project.id}`}
                  className="group flex items-center justify-between gap-3 py-2.5"
                >
                  <span className="truncate font-mono text-xs text-luminous group-hover:text-telemetry">
                    {project.code} · {project.title}
                  </span>
                  <ArrowUpRight size={14} className="shrink-0 text-dim group-hover:text-crimson" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="prism-chamfer flex flex-col justify-between p-5 lg:col-span-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-telemetry">
              BI Coverage Benchmark
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-luminous">
              Verified Project Integration by Skill
            </h2>
            <p className="mt-1 text-xs text-silver">
              Measured share across documented analytics case studies ({PROJECTS.length} active reports).
            </p>

            <div className="mt-6 space-y-4">
              {SKILLS.map((skill) => {
                const count = skill.projectIds.length;
                const pct = Math.round((count / PROJECTS.length) * 100);
                const selected = skill.id === selectedId;
                return (
                  <div
                    key={skill.id}
                    onClick={() => setSelectedId(skill.id)}
                    className="cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className={selected ? 'font-bold text-telemetry' : 'text-silver'}>
                        {skill.name}
                      </span>
                      <span className="tabular-nums text-luminous">
                        {count}/{PROJECTS.length} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-void/80">
                      <div
                        className={`h-full transition-all ${
                          selected
                            ? 'bg-gradient-to-r from-telemetry to-crimson'
                            : 'bg-gradient-to-r from-prism to-telemetry/70'
                        }`}
                        style={{ width: `${Math.max(8, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-6 border-t border-hairline pt-3 font-mono text-[10px] text-dim">
            Counts computed directly from documented repositories and Power BI reports.
          </p>
        </div>
      </section>

      {/* Ported SQL / Excel / Python Live Labs with Verified Metrics */}
      <InteractiveToolLabs />
    </PageShell>
  );
}
