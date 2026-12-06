import { type ReactNode, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface Text3DMirrorProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'div';
  className?: string;
  interactive?: boolean;
}

/**
 * Two-plane 3D-extruded liquid-chrome typography: back Z-extrusion stack + crisp front mirror gradient.
 */
export function Text3DMirror({
  children,
  as = 'h1',
  className = '',
  interactive = true,
}: Text3DMirrorProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [tilt, setTilt] = useState({ rx: 6, ry: -5 });

  const Tag = as;

  return (
    <div
      className="text-3d-wrapper inline-block max-w-full"
      onPointerMove={(e) => {
        if (reducedMotion || !interactive) return;
        const rect = e.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
          rx: 5 - ny * 11,
          ry: -4 + nx * 13,
        });
      }}
      onPointerLeave={() => setTilt({ rx: 6, ry: -5 })}
    >
      <Tag
        style={
          reducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }
        }
        className={`text-3d-stage ${className}`}
      >
        <span aria-hidden="true" className="text-3d-extrude">
          {children}
        </span>
        <span className="text-3d-chrome-face">{children}</span>
      </Tag>
    </div>
  );
}
