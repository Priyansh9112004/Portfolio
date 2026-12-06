import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export interface Adaptive3DProfile {
  isMobile: boolean;
  isLowTier: boolean;
  reducedMotion: boolean;
  dpr: [number, number];
  particleBudget: number;
  allowPostDetail: boolean;
}

export function useAdaptive3D(): Adaptive3DProfile {
  const reducedMotion = Boolean(useReducedMotion());
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = viewportWidth < 768;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency ?? 8 : 8;
  const mem =
    typeof navigator !== 'undefined'
      ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
      : 8;
  const isLowTier = isMobile || cores <= 4 || mem <= 4;

  return {
    isMobile,
    isLowTier,
    reducedMotion,
    dpr: isMobile ? [1, 1.25] : [1, 1.65],
    particleBudget: isMobile ? 480 : isLowTier ? 900 : 1650,
    allowPostDetail: !isMobile && !isLowTier && !reducedMotion,
  };
}
