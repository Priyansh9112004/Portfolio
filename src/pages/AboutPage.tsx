import { lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { SectionRule } from '../components/ui/SectionRule';
import { HangingPortraitRig } from '../components/ui/HangingPortraitRig';
import { SpatialStage } from '../components/three/SpatialStage';
import { PROFILE } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

const AboutPrismScene = lazy(() => import('../components/three/AboutPrismScene'));

const CHAPTERS = [
  {
    numeral: '01',
    short: 'Data Hygiene',
    heading: 'Analytical Thinking First',
    lead: 'Every reliable dashboard begins with structured skepticism.',
    body: 'Before opening Power BI or writing a visualization, I verify schemas, isolate duplicate or malformed entries across SQL, Excel, and Python, and define clear metric denominators. Whether segmenting 50,000 transaction records or normalizing cricket formats across 22,818 matches, clarity comes from disciplined preparation.',
  },
  {
    numeral: '02',
    short: 'QTN Reporting',
    heading: 'Business Performance & Reporting',
    lead: 'Nearly one year of commercial data and KPI reporting experience.',
    body: 'Working at QTN Global Services Pvt. Ltd.—starting as a Data Analyst Intern (Sep 2025 – Dec 2025) and continuing as a Data Analyst (Jan 2026 – Present)—I build daily, weekly, and monthly Excel reports, Pivot Tables, SQL queries, and Power BI visuals to maintain reporting accuracy.',
  },
  {
    numeral: '03',
    short: 'BI Systems',
    heading: 'Business Intelligence Execution',
    lead: 'End-to-end dashboards built for real analytical interpretation.',
    body: 'Using SQL, MySQL, Excel, Power BI, DAX, and Python (Pandas, NumPy, Matplotlib), I build interactive reporting environments across Sports, Financial Risk, E-Commerce, HR Attrition, and Mobility—turning multi-table datasets into executive KPIs and actionable drill-downs.',
  },
];

function AboutGyroscopeFallback({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="spatial-grid-lines flex h-full w-full flex-col items-center justify-center p-4">
      <svg viewBox="0 0 240 200" className="h-40 w-full max-w-[240px]" role="img" aria-label="Precision armillary diagram">
        <ellipse cx="120" cy="100" rx="88" ry="38" transform={`rotate(${activeIndex * 28 - 20} 120 100)`} fill="none" stroke="#818CF8" strokeOpacity="0.65" strokeWidth="1.5" />
        <ellipse cx="120" cy="100" rx="68" ry="28" transform={`rotate(${activeIndex * -32 + 35} 120 100)`} fill="none" stroke="#38BDF8" strokeWidth="1.8" />
        <polygon points="120,62 152,100 120,138 88,100" fill="#0A0F1D" stroke="#F43F5E" strokeWidth="1.5" />
      </svg>
      <p className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
        FOCUS · {CHAPTERS[activeIndex]?.short}
      </p>
    </div>
  );
}

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();
  const narrativeRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const show2D = Boolean(prefersReducedMotion) || viewMode === '2d';

  useEffect(() => {
    if (prefersReducedMotion || !narrativeRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: narrativeRef.current,
        start: 'top 65%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const idx = Math.min(2, Math.floor(self.progress * 2.99));
          setActiveChapter(idx);
        },
      });
    }, narrativeRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <PageShell
      title="About — Priyansh Agarwal"
      description="Analyst profile of Priyansh Agarwal — Data Analyst with nearly one year of experience in Excel reporting, SQL, Power BI, and Python."
    >
      <SectionRule
        index="02 / PROFILE"
        eyebrow="Hanging Physics Rig & Stanzas"
        title="Turning raw entropy into"
        highlight="decision intelligence."
        description="Drag or brush the suspended studio portrait while scrolling through three operational principles."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Sticky Column: Hanging Spring-Pendulum Portrait + 3D Armillary */}
        <aside className="space-y-6 lg:sticky lg:top-6 lg:col-span-5">
          <div className="border-b border-hairline pb-6">
            <HangingPortraitRig
              src={PROFILE.portraitPath}
              alt="Portrait of Priyansh Agarwal"
              name={PROFILE.name}
              role={PROFILE.role}
            />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-[11px] text-silver">
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} className="text-crimson-soft" aria-hidden="true" />
                <span>Alwar, Rajasthan</span>
              </span>
              <span className="text-telemetry">QTN Global Services · ~1 Yr Exp</span>
            </div>
          </div>

          <div className="prism-chamfer p-4">
            <div className="flex items-center justify-between border-b border-hairline pb-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-dim">
                3D Glass Armillary · CH.{CHAPTERS[activeChapter]?.numeral}
              </span>
              <div className="flex gap-1" role="group" aria-label="About visualization mode">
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
              heightClassName="h-[220px] sm:h-[260px]"
              forceStatic={show2D}
              className="mt-2 border-b border-hairline bg-void/70"
              onPointerMove={setPointer}
              onPointerLeave={() => setPointer({ x: 0, y: 0 })}
              fallback={<AboutGyroscopeFallback activeIndex={activeChapter} />}
            >
              <AboutPrismScene
                activeChapter={activeChapter}
                scrollProgress={scrollProgress}
                pointer={pointer}
              />
            </SpatialStage>

            <div className="mt-2 grid grid-cols-3 border border-hairline bg-void/80" role="group" aria-label="Select analytical focus">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.numeral}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  aria-pressed={activeChapter === idx}
                  className={`min-h-[38px] border-r border-hairline px-2 py-1.5 font-mono text-[10px] uppercase transition-colors last:border-r-0 ${
                    activeChapter === idx
                      ? 'bg-elevated font-bold text-telemetry'
                      : 'text-dim hover:text-luminous'
                  }`}
                >
                  {ch.numeral} {ch.short}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Open Hairline Narrative Stanzas (Zero Box Grids) */}
        <section
          ref={narrativeRef}
          className="divide-y divide-hairline lg:col-span-7 lg:border-l lg:border-hairline lg:pl-10"
          aria-label="Working narrative"
        >
          {CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.numeral}
              onMouseEnter={() => setActiveChapter(idx)}
              className={`py-8 transition-all first:pt-2 ${
                activeChapter === idx
                  ? 'border-l-2 border-crimson pl-5'
                  : 'border-l-2 border-transparent pl-5'
              }`}
            >
              <span className="font-mono text-xs font-bold tracking-widest text-telemetry">
                CHAPTER {chapter.numeral} // {chapter.short.toUpperCase()}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-luminous sm:text-3xl">
                {chapter.heading}
              </h2>
              <p className="mt-2 font-sans text-sm font-semibold text-mint sm:text-base">
                {chapter.lead}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-silver sm:text-sm">
                {chapter.body}
              </p>
            </article>
          ))}

          <div className="flex flex-wrap gap-3 pt-8">
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 bg-telemetry px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-void transition-colors hover:bg-luminous"
            >
              <span>Inspect 3D Case Studies</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/skills"
              className="inline-flex min-h-[44px] items-center border border-hairline-strong bg-void/60 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-luminous transition-colors hover:border-crimson hover:text-crimson-soft"
            >
              <span>Open SQL &amp; Python Labs</span>
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
