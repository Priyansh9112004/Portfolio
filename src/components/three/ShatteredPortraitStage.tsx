import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

interface ShatteredPortraitStageProps {
  src: string;
  alt: string;
  name: string;
  role: string;
}

const SHARD_SHAPES: [number, number][][] = [
  [
    [-1.0, 1.25],
    [-0.25, 1.25],
    [0.05, 0.25],
    [-0.45, -0.35],
    [-1.0, -1.25],
  ],
  [
    [-0.25, 1.25],
    [0.45, 1.25],
    [0.6, 0.1],
    [0.05, 0.25],
  ],
  [
    [0.45, 1.25],
    [1.0, 1.25],
    [1.0, -1.25],
    [0.7, -1.25],
    [0.6, 0.1],
  ],
  [
    [-0.45, -0.35],
    [0.05, 0.25],
    [0.6, 0.1],
    [0.7, -1.25],
    [-1.0, -1.25],
  ],
];

function GlassShardsOverlay({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRefs = useRef<(THREE.Mesh | null)[]>([]);

  const shardGeometries = useMemo(() => {
    return SHARD_SHAPES.map((pts) => {
      const shape = new THREE.Shape();
      pts.forEach(([px, py], i) => {
        if (i === 0) shape.moveTo(px, py);
        else shape.lineTo(px, py);
      });
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      geo.center();
      return geo;
    });
  }, []);

  const edgesGeometries = useMemo(
    () => shardGeometries.map((g) => new THREE.EdgesGeometry(g)),
    [shardGeometries]
  );

  const shardCenters = useMemo(
    () =>
      SHARD_SHAPES.map((pts) => {
        const sx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
        const sy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
        return [sx, sy] as const;
      }),
    []
  );

  useEffect(() => {
    return () => {
      shardGeometries.forEach((g) => g.dispose());
      edgesGeometries.forEach((e) => e.dispose());
    };
  }, [shardGeometries, edgesGeometries]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    shardCenters.forEach(([cx, cy], idx) => {
      const mesh = groupRefs.current[idx];
      if (!mesh) return;
      const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
      const energy = Math.max(0, 1 - dist / 1.85);
      const pushX = cx * (0.62 + energy * 0.14);
      const pushY = cy * (0.62 + energy * 0.14);
      const targetZ = energy * 0.18 + Math.sin(t * 1.4 + idx) * 0.02;

      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, pushX, dt * 6);
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, pushY, dt * 6);
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetZ, dt * 6);
      mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, pointer.x * 0.25 + cx * energy * 0.18, dt * 5);
      mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, -pointer.y * 0.18 + cy * energy * 0.12, dt * 5);
    });
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[-3, 4, 5]} intensity={1.4} color="#7dd3fc" />
      <directionalLight position={[4, -3, 3]} intensity={1.1} color="#fb7185" />
      <group scale={[0.92, 0.92, 1]}>
        {shardGeometries.map((geo, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              groupRefs.current[idx] = el;
            }}
            geometry={geo}
          >
            <meshPhysicalMaterial
              color="#0f172a"
              transmission={0.85}
              transparent
              opacity={0.28}
              roughness={0.08}
              metalness={0.12}
              iridescence={0.85}
              iridescenceIOR={1.55}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
            <lineSegments geometry={edgesGeometries[idx]}>
              <lineBasicMaterial
                color={idx % 2 === 0 ? '#38bdf8' : '#f43f5e'}
                transparent
                opacity={0.42}
              />
            </lineSegments>
          </mesh>
        ))}
      </group>
    </>
  );
}

/**
 * Combines the pixel-authentic portrait with desktop iridescent glass shard facets
 * inspired by the original heroShards.js, while keeping mobile/reduced-motion 100% crisp.
 */
export function ShatteredPortraitStage({
  src,
  alt,
  name,
  role,
}: ShatteredPortraitStageProps) {
  const adaptive = useAdaptive3D();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const enableShards = !adaptive.isMobile && !adaptive.reducedMotion;

  return (
    <div
      className="portrait-rim-frame relative aspect-[4/5] w-full"
      onPointerMove={(e) => {
        if (!enableShards) return;
        const rect = e.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        setPointer({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: -((e.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
    >
      {/* Base Real Studio Portrait — Unaltered Identity */}
      <img src={src} alt={alt} className="h-full w-full object-cover object-top" />

      {/* Desktop Tactile Glass Facet Rim Overlay */}
      {enableShards && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] opacity-90"
        >
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 3.6], fov: 42 }}
              dpr={[1, 1.4]}
              resize={{ scroll: false }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <GlassShardsOverlay pointer={pointer} />
            </Canvas>
          </Suspense>
        </div>
      )}

      {/* Portrait Telemetry Caption */}
      <div className="pointer-events-none absolute inset-x-2 bottom-2 z-10 hidden sm:inset-x-3 sm:bottom-3 sm:flex sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-widest text-telemetry">
            {role}
          </p>
          <p className="font-display text-sm font-bold text-luminous">{name}</p>
        </div>
      </div>
    </div>
  );
}
