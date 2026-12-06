import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface HangingPortraitRigProps {
  src: string;
  alt: string;
  name: string;
  role: string;
}

/**
 * Spring-pendulum portrait physics rig ported cleanly from the original About rig.
 * Responds to pointer brush velocity and direct grab-and-swing dragging, settling to sleep when idle.
 */
export function HangingPortraitRig({ src, alt, name, role }: HangingPortraitRigProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const rigRef = useRef<HTMLDivElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const rig = rigRef.current;
    const swing = swingRef.current;
    const shadow = shadowRef.current;
    if (!rig || !swing) return;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const Fb = 18;
    const Ib = 55;
    const Lb = 0.28;
    const Rb = 4.5e-4;
    const clampVal = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    let angle = 0;
    let angularVel = 0;
    let roll = 0;
    let targetAngle = 0;
    let isDragging = false;
    let activePointerId = -1;
    let prevPointerX = 0;
    let lastMoveTime = performance.now();
    let isIntersecting = true;
    let rafId = 0;
    let prevFrame = performance.now();

    const isSettled = () =>
      !isDragging &&
      Math.abs(angle) < 0.0005 &&
      Math.abs(angularVel) < 0.0005 &&
      Math.abs(roll) < 0.0005;

    const tick = (now: number) => {
      rafId = 0;
      const dt = Math.min((now - prevFrame) / 1000, 0.05);
      prevFrame = now;
      if ((!isIntersecting && !isDragging) || document.hidden) return;

      const stiffness = isDragging ? Ib : Fb;
      const target = isDragging ? targetAngle : 0;
      angularVel += -stiffness * (angle - target) * dt;
      angularVel *= Math.exp(-4.0 * dt);
      angle += angularVel * dt;

      if (Math.abs(angle) > Lb) {
        angle = Math.sign(angle) * Lb;
        angularVel *= -0.25;
      }

      roll += (angularVel * 0.45 - roll) * (1 - Math.exp(-5 * dt));
      const deg = (angle * 180) / Math.PI;
      swing.style.transform = `rotateZ(${deg.toFixed(3)}deg) rotateY(${(clampVal(roll, 0.35) * 24).toFixed(2)}deg)`;
      if (shadow) {
        shadow.style.transform = `translateX(${(-deg * 1.8).toFixed(2)}px) rotateZ(${(deg * 0.6).toFixed(2)}deg)`;
      }

      if (!isSettled()) {
        rafId = requestAnimationFrame(tick);
      } else {
        angle = 0;
        angularVel = 0;
        roll = 0;
        swing.style.transform = 'rotateZ(0deg) rotateY(0deg)';
        if (shadow) shadow.style.transform = 'translateX(0px) rotateZ(0deg)';
      }
    };

    const wakeTick = () => {
      if (rafId || !isIntersecting || document.hidden) return;
      prevFrame = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if ((!isIntersecting && !isDragging) || document.hidden) return;
      const now = performance.now();
      const dt = Math.max((now - lastMoveTime) / 1000, 0.008);
      const vx = (e.clientX - prevPointerX) / dt;
      prevPointerX = e.clientX;
      lastMoveTime = now;

      const rect = rig.getBoundingClientRect();
      if (isDragging && e.pointerId === activePointerId) {
        const pivotX = rect.left + rect.width / 2;
        const pivotY = rect.top + 8;
        targetAngle = clampVal(Math.atan2(-(e.clientX - pivotX), Math.max(e.clientY - pivotY, 60)), Lb);
        wakeTick();
        return;
      }
      if (isCoarse) return;
      const dist =
        Math.abs(e.clientX - (rect.left + rect.width / 2)) +
        Math.max(0, Math.abs(e.clientY - (rect.top + rect.height / 2)) - rect.height / 2);
      const influence = Math.max(0, 1 - dist / 800);
      if (influence > 0.01) {
        angularVel += clampVal(-vx * Rb * influence, 0.2);
        wakeTick();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      activePointerId = e.pointerId;
      try {
        swing.setPointerCapture(e.pointerId);
      } catch {
        // Ignore on synthetic environments
      }
      swing.style.cursor = 'grabbing';
      prevPointerX = e.clientX;
      wakeTick();
    };

    const release = (e: PointerEvent) => {
      if (e.pointerId === activePointerId) {
        isDragging = false;
        activePointerId = -1;
        targetAngle = 0;
        swing.style.cursor = 'grab';
        wakeTick();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) wakeTick();
      },
      { rootMargin: '200px' }
    );
    observer.observe(rig);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    swing.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      swing.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
    };
  }, [reducedMotion]);

  return (
    <div ref={rigRef} className="relative flex flex-col items-center pt-5">
      {/* Anchor Nail Pin */}
      <span
        aria-hidden="true"
        className="relative z-20 h-3 w-3 rounded-full border border-luminous/50 bg-telemetry shadow-[0_0_12px_rgba(56,189,248,0.65)]"
      />
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 h-[78%] w-[68%] bg-telemetry/10 blur-2xl"
      />

      <div
        ref={swingRef}
        style={{ transformOrigin: '50% -18px', cursor: reducedMotion ? 'default' : 'grab' }}
        title="Drag or brush cursor to swing"
        className="relative w-full max-w-[240px] select-none"
      >
        <svg
          className="pointer-events-none mx-auto -mt-1.5 block h-7 w-40"
          viewBox="0 0 100 32"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="50" y1="0" x2="12" y2="32" stroke="rgba(56,189,248,0.55)" strokeWidth="1.2" />
          <line x1="50" y1="0" x2="88" y2="32" stroke="rgba(244,63,94,0.45)" strokeWidth="1.2" />
        </svg>

        <div className="portrait-rim-frame aspect-[4/5] w-full">
          <img
            src={src}
            alt={alt}
            draggable={false}
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-widest text-telemetry">
                {role}
              </p>
              <p className="font-display text-sm font-bold text-luminous">{name}</p>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-wider text-dim">
              PHYSICS RIG
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
