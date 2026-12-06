import { type FormEvent, lazy, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  Phone,
} from '@phosphor-icons/react';
import { PageShell } from '../components/layout/PageShell';
import { SectionRule } from '../components/ui/SectionRule';
import { VenomButton } from '../components/ui/VenomButton';
import { SpatialStage } from '../components/three/SpatialStage';
import { PROFILE } from '../data/profile';

const ContactBeaconScene = lazy(() => import('../components/three/ContactBeaconScene'));

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function Contact2DFallback() {
  return (
    <div className="spatial-grid-lines flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 220 180" className="h-36 w-full max-w-[220px]" role="img" aria-label="Signal resonance diagram">
        <circle cx="110" cy="90" r="72" fill="none" stroke="#F8FAFC" strokeOpacity="0.18" strokeWidth="1" />
        <circle cx="110" cy="90" r="50" fill="none" stroke="#818CF8" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="110" cy="90" r="28" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="110" cy="90" r="9" fill="#F43F5E" />
      </svg>
    </div>
  );
}

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Data Analyst Role',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const show2D = Boolean(prefersReducedMotion) || viewMode === '2d';
  const isPulsing = copied || submittedNotice || form.message.trim().length > 0;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio] ${form.topic} — from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.topic}\n\n${form.message.trim()}`
    );
    setSubmittedNotice(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <PageShell
      title="Contact — Priyansh Agarwal"
      description="Contact Priyansh Agarwal for Data Analyst, BI Analyst, Reporting Analyst, or MIS Executive roles."
    >
      <SectionRule
        index="06 / DIRECT CONTACT"
        eyebrow="Resonance Desk"
        title="Ready to turn operational data"
        highlight="into clear decisions."
        description="Available for Data Analyst, BI Analyst, Reporting Analyst, and MIS Executive roles."
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="prism-chamfer p-4">
            <div className="flex items-center justify-between border-b border-hairline pb-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">
                3D GLSL WAVE · {isPulsing ? 'ACTIVE' : 'STANDBY'}
              </span>
              <div className="flex gap-1" role="group" aria-label="Beacon render mode">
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
              heightClassName="h-[195px] sm:h-[220px]"
              forceStatic={show2D}
              className="mt-2 border-b border-hairline bg-void/70"
              onPointerMove={setPointer}
              onPointerLeave={() => setPointer({ x: 0, y: 0 })}
              fallback={<Contact2DFallback />}
            >
              <ContactBeaconScene pointer={pointer} pulsing={isPulsing} />
            </SpatialStage>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-crimson-soft">
              Primary Email
            </p>
            <p className="mt-1.5 font-mono text-sm font-bold text-luminous sm:text-base">
              {PROFILE.email}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <VenomButton
                href={`mailto:${PROFILE.email}`}
                label="Email Priyansh"
                icon={<EnvelopeSimple size={15} aria-hidden="true" />}
              />
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] items-center gap-2 border-b border-hairline-strong bg-void/60 px-4 py-2 font-mono text-xs font-bold text-luminous hover:border-telemetry hover:text-telemetry"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-emerald-signal" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            <div className="flex items-center gap-3 py-3">
              <Phone size={16} className="text-telemetry" aria-hidden="true" />
              <a href={`tel:${PROFILE.phone}`} className="font-mono text-xs text-luminous hover:text-telemetry">
                {PROFILE.phone}
              </a>
            </div>
            <div className="flex items-center gap-3 py-3">
              <MapPin size={16} className="text-crimson-soft" aria-hidden="true" />
              <span className="text-xs text-silver">{PROFILE.location}</span>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3 font-mono text-xs text-silver hover:text-telemetry"
            >
              <span className="inline-flex items-center gap-3">
                <GithubLogo size={16} aria-hidden="true" />
                <span>github.com/Priyansh9112004</span>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3 font-mono text-xs text-silver hover:text-telemetry"
            >
              <span className="inline-flex items-center gap-3">
                <LinkedinLogo size={16} className="text-mint" aria-hidden="true" />
                <span>in/priyansh-agarwal447</span>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 lg:border-l lg:border-hairline lg:pl-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-dim">
            Direct Inquiry
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-luminous sm:text-3xl">
            Compose Message
          </h2>
          <p className="mt-1.5 text-xs text-silver">
            Validates inputs and prepares an email draft addressed to{' '}
            <span className="font-mono text-telemetry">{PROFILE.email}</span>.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-silver"
                >
                  Your Name <span className="text-crimson-soft">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-2 w-full border-b border-hairline-strong bg-transparent py-2.5 text-sm text-luminous placeholder:text-dim focus:border-telemetry"
                  placeholder="Hiring manager or recruiter"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 font-mono text-xs text-crimson-soft">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-silver"
                >
                  Email Address <span className="text-crimson-soft">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-2 w-full border-b border-hairline-strong bg-transparent py-2.5 text-sm text-luminous placeholder:text-dim focus:border-telemetry"
                  placeholder="name@company.com"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 font-mono text-xs text-crimson-soft">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block font-mono text-xs uppercase tracking-wider text-silver"
              >
                Inquiry Type
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="mt-2 w-full border-b border-hairline-strong bg-void py-2.5 text-sm text-luminous focus:border-telemetry"
              >
                <option value="Data Analyst Role">Data Analyst Role</option>
                <option value="BI / Reporting Analyst Role">BI / Reporting Analyst Role</option>
                <option value="MIS Executive Role">MIS Executive Role</option>
                <option value="Analytics Project Discussion">Analytics Project Discussion</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-silver"
              >
                Message <span className="text-crimson-soft">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="mt-2 w-full border-b border-hairline-strong bg-transparent py-2.5 text-sm text-luminous placeholder:text-dim focus:border-telemetry"
                placeholder="Share role scope, interview availability, or project questions..."
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 font-mono text-xs text-crimson-soft">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 bg-telemetry px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-void transition-colors hover:bg-luminous"
              >
                <EnvelopeSimple size={16} aria-hidden="true" />
                <span>Open in Email Client</span>
              </button>

              {submittedNotice && (
                <p className="font-mono text-xs text-emerald-signal" role="status">
                  Email draft prepared for {PROFILE.email}.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
