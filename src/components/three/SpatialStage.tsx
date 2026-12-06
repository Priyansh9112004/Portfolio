import { Suspense, type ReactNode, useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface SpatialStageProps {
  heightClassName?: string;
  forceStatic?: boolean;
  fallback: ReactNode;
  children: ReactNode;
  className?: string;
  onPointerMove?: (coords: { x: number; y: number }) => void;
  onPointerLeave?: () => void;
}

/**
 * Bounded 3D/2D spatial container that prevents WebGL canvases from overlapping surrounding copy,
 * catches context loss cleanly, and swaps seamlessly to the 2D analytical fallback.
 */
export function SpatialStage({
  heightClassName = 'h-[300px] sm:h-[360px] lg:h-[430px]',
  forceStatic = false,
  fallback,
  children,
  className = '',
  onPointerMove,
  onPointerLeave,
}: SpatialStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  const handleContainerRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const handleLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const handleRestored = () => {
      setContextLost(false);
    };
    node.addEventListener('webglcontextlost', handleLost, true);
    node.addEventListener('webglcontextrestored', handleRestored, true);
  }, []);

  const useStatic =
    Boolean(prefersReducedMotion) || forceStatic || contextLost || !webglSupported;

  return (
    <div
      ref={handleContainerRef}
      className={`relative w-full overflow-hidden ${heightClassName} ${className}`}
      onPointerMove={(event) => {
        if (useStatic || !onPointerMove) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        onPointerMove({
          x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      }}
      onPointerLeave={() => {
        onPointerLeave?.();
      }}
    >
      {useStatic ? (
        <div className="h-full w-full">{fallback}</div>
      ) : (
        <WebGLErrorBoundary fallback={<div className="h-full w-full">{fallback}</div>}>
          <Suspense fallback={<div className="h-full w-full">{fallback}</div>}>
            <div className="h-full w-full">{children}</div>
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
