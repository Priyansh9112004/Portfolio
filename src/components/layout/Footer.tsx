import { Link } from 'react-router-dom';
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { PROFILE, ROUTES } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-abyss/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-4 py-9 sm:px-7">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 bg-telemetry" />
              <p className="font-display text-lg font-bold tracking-tight text-luminous">
                {PROFILE.name}
              </p>
            </div>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-silver sm:text-sm">
              Data Analyst converting multi-table datasets into SQL, Python, Excel, and Power BI
              intelligence.
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-dim">
              {PROFILE.location}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-dim">
              Workspace Views
            </p>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
              {ROUTES.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-telemetry"
                  >
                    <span className="text-[10px] text-dim">{route.index}</span>
                    <span>{route.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-dim">Channels</p>
            <ul className="mt-2.5 space-y-2 font-mono text-xs">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-silver transition-colors hover:text-telemetry"
                >
                  <EnvelopeSimple size={14} aria-hidden="true" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-silver transition-colors hover:text-telemetry"
                >
                  <GithubLogo size={14} aria-hidden="true" />
                  <span>GitHub · Priyansh9112004</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-silver transition-colors hover:text-telemetry"
                >
                  <LinkedinLogo size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-hairline pt-4 font-mono text-[11px] text-dim sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>BI Mirror Workspace · React · Three.js · GLSL · Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
