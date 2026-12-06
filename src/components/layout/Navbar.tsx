import { useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  ChartBar,
  ClockCounterClockwise,
  EnvelopeSimple,
  Graph,
  SquaresFour,
  UserCircle,
} from '@phosphor-icons/react';
import { PROFILE, ROUTES } from '../../data/profile';

const ROUTE_ICONS = {
  '/': ChartBar,
  '/about': UserCircle,
  '/skills': Graph,
  '/projects': SquaresFour,
  '/experience': ClockCounterClockwise,
  '/contact': EnvelopeSimple,
} as const;

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentIndex = ROUTES.findIndex((r) => r.path === pathname);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (currentIndex < 0) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigate(ROUTES[(currentIndex + 1) % ROUTES.length].path);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate(ROUTES[(currentIndex - 1 + ROUTES.length) % ROUTES.length].path);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, navigate]);

  return (
    <>
      {/* MOBILE / TABLET PERMANENT TOP BAR + HORIZONTAL VIEW STRIP (< 1024px) */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-void/90 backdrop-blur-xl lg:hidden">
        <div className="flex h-12 items-center justify-between gap-3 px-4">
          <NavLink
            to="/"
            className="flex shrink-0 items-center gap-2 text-luminous no-underline"
            aria-label="Priyansh Agarwal — Home"
          >
            <span className="h-2.5 w-2.5 bg-gradient-to-tr from-telemetry to-crimson" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em]">
              PRIYANSH AGARWAL
            </span>
          </NavLink>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-silver hover:text-telemetry"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-signal" aria-hidden="true" />
            <span>Hire</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="no-scrollbar flex items-center overflow-x-auto border-t border-hairline bg-abyss/95 px-2.5"
        >
          <ul className="flex min-w-max items-center">
            {ROUTES.map((route, idx) => (
              <li key={route.path} className="flex items-center">
                {idx > 0 && (
                  <span aria-hidden="true" className="select-none px-0.5 font-mono text-[9px] text-dim/40">
                    /
                  </span>
                )}
                <NavLink
                  to={route.path}
                  end={route.path === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-[40px] items-center whitespace-nowrap px-1.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.06em] transition-colors sm:px-3 sm:text-[11px] sm:tracking-[0.12em] ${
                      isActive ? 'font-bold text-telemetry' : 'text-silver hover:text-luminous'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{route.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-1.5 bottom-0 h-[2px] bg-gradient-to-r from-telemetry to-crimson"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* DESKTOP FIXED LEFT PRISMATIC BI SIDEBAR RAIL (>= 1024px) */}
      <aside className="mirror-glass mirror-glass-sheen hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:border-y-0 lg:border-l-0 lg:p-5">
        <div className="space-y-6">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 border-b border-hairline pb-4 text-luminous no-underline"
            aria-label="Priyansh Agarwal — Prismatic BI Home"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-telemetry/60 bg-gradient-to-br from-telemetry/25 to-crimson/20 font-mono text-xs font-bold text-luminous">
              P.
            </span>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-luminous">
                PRIYANSH AGARWAL
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-dim">
                PRISMATIC BI CONSOLE
              </p>
            </div>
          </NavLink>

          {/* Compact Chamfered Analyst Telemetry Strip */}
          <div className="prism-chamfer p-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 overflow-hidden border border-telemetry/50">
                <img
                  src={PROFILE.portraitPath}
                  alt="Priyansh Agarwal thumbnail"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate font-sans text-xs font-semibold text-luminous">
                  {PROFILE.role}
                </p>
                <p className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-signal">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-signal" aria-hidden="true" />
                  <span>Available to Join</span>
                </p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-hairline pt-2.5 font-mono text-[10px]">
              <div>
                <span className="text-dim">BI Reports</span>
                <p className="font-bold text-luminous">6 Projects</p>
              </div>
              <div>
                <span className="text-dim">Max Scope</span>
                <p className="font-bold text-telemetry">50,000 Rows</p>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2.5 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              Workspace Views
            </p>
            <nav aria-label="Primary navigation">
              <ul className="space-y-1">
                {ROUTES.map((route) => {
                  const Icon = ROUTE_ICONS[route.path as keyof typeof ROUTE_ICONS] ?? ChartBar;
                  return (
                    <li key={route.path}>
                      <NavLink
                        to={route.path}
                        end={route.path === '/'}
                        className={({ isActive }) =>
                          `group flex min-h-[40px] items-center justify-between border-l-2 px-3 py-2 font-mono text-xs transition-all ${
                            isActive
                              ? 'border-telemetry bg-telemetry/10 font-bold text-luminous'
                              : 'border-transparent text-silver hover:border-crimson/50 hover:bg-void/40 hover:text-luminous'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex items-center gap-2.5">
                              <Icon
                                size={15}
                                weight={isActive ? 'fill' : 'regular'}
                                className={isActive ? 'text-telemetry' : 'text-dim group-hover:text-silver'}
                                aria-hidden="true"
                              />
                              <span>{route.label}</span>
                            </span>
                            <span
                              className={`text-[10px] ${
                                isActive ? 'text-crimson-soft' : 'text-dim'
                              }`}
                            >
                              {route.index}
                            </span>
                          </>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        <div className="space-y-3 border-t border-hairline pt-4">
          <div className="flex flex-wrap gap-1">
            {['SQL', 'Power BI', 'Python', 'Excel'].map((tool) => (
              <span
                key={tool}
                className="border-b border-hairline px-2 py-0.5 font-mono text-[10px] text-silver"
              >
                {tool}
              </span>
            ))}
          </div>

          <a
            href={`mailto:${PROFILE.email}`}
            className="flex min-h-[40px] items-center justify-between bg-gradient-to-r from-telemetry to-prism px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-void transition-opacity hover:opacity-90"
          >
            <span>Direct Email</span>
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}
