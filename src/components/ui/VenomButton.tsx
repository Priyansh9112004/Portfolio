import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';

interface VenomButtonProps {
  label: string;
  icon?: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision mediump float;
in vec2 vUv;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uHover;
uniform float uTime;
out vec4 fragColor;

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * uRes;
  vec2 halfSize = uRes * 0.42;
  float box = sdBox(p, halfSize, 4.0);

  vec2 ptr = (uPointer - 0.5) * uRes;
  float drop = length(p - ptr) - (10.0 + sin(uTime * 4.0) * 1.5);
  float d = mix(box, smin(box, drop, 16.0), uHover);

  float alpha = 1.0 - smoothstep(-1.5, 1.5, d);
  if (alpha < 0.01) discard;

  float edge = smoothstep(-5.0, -0.4, d);
  vec3 cyan = vec3(0.22, 0.74, 0.97);
  vec3 crimson = vec3(0.96, 0.25, 0.37);
  vec3 rim = mix(cyan, crimson, 0.5 + 0.5 * sin(vUv.x * 3.14 + uTime * 1.5));
  vec3 fill = mix(vec3(0.06, 0.1, 0.19), cyan * 0.24, uHover * 0.65);
  vec3 col = mix(fill, rim, edge * (0.55 + uHover * 0.45));

  fragColor = vec4(col, alpha * 0.92);
}`;

/**
 * Raymarched/SDF Magnetic Liquid CTA inspired by venomEngine.js,
 * pausing offscreen via IntersectionObserver and falling back cleanly when reduced-motion/no WebGL2.
 */
export function VenomButton({
  label,
  icon,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
}: VenomButtonProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, hover: 0, targetHover: 0 });
  const wakeRef = useRef<() => void>(() => {});
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    if (reducedMotion || !hostRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
    if (!gl) {
      setWebglOk(false);
      return;
    }

    const compile = (t: number, src: string) => {
      const s = gl.createShader(t);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglOk(false);
      return;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebglOk(false);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uPointer = gl.getUniformLocation(prog, 'uPointer');
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    let visible = true;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const p = pointerRef.current;
      p.hover += (p.targetHover - p.hover) * 0.14;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform2f(uRes, host.clientWidth || 180, host.clientHeight || 44);
      gl.uniform2f(uPointer, p.x, 1 - p.y);
      gl.uniform1f(uHover, p.hover);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (p.hover > 0.01 || p.targetHover > 0) {
        raf = requestAnimationFrame(loop);
      }
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    wakeRef.current = wake;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        resize();
        wake();
      }
    });
    io.observe(host);

    const onRo = new ResizeObserver(resize);
    onRo.observe(host);

    // Draw idle clean border once on mount
    wake();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      onRo.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion]);

  const innerContent = (
    <span className="relative z-10 inline-flex items-center gap-2">
      <span>{label}</span>
      {icon}
    </span>
  );

  const sharedClasses = `relative inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
    reducedMotion || !webglOk
      ? 'border border-telemetry bg-telemetry text-void hover:bg-luminous'
      : 'text-luminous hover:text-white'
  } ${className}`;

  const wrap = (element: ReactNode) => (
    <div
      ref={hostRef}
      className="relative inline-block"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerRef.current.x = (e.clientX - rect.left) / rect.width;
        pointerRef.current.y = (e.clientY - rect.top) / rect.height;
        pointerRef.current.targetHover = 1;
        wakeRef.current();
      }}
      onPointerLeave={() => {
        pointerRef.current.targetHover = 0;
        wakeRef.current();
      }}
    >
      {!reducedMotion && webglOk && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)]"
        />
      )}
      {element}
    </div>
  );

  if (to) {
    return wrap(
      <Link to={to} className={sharedClasses}>
        {innerContent}
      </Link>
    );
  }
  if (href) {
    return wrap(
      <a href={href} className={sharedClasses}>
        {innerContent}
      </a>
    );
  }
  return wrap(
    <button type={type} onClick={onClick} className={sharedClasses}>
      {innerContent}
    </button>
  );
}
