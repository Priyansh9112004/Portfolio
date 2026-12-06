import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

interface ExperienceSceneProps {
  activeMilestone: number;
  scrollProgress?: number;
  pointer: { x: number; y: number };
}

const MILESTONE_POSITIONS: [number, number, number][] = [
  [-1.35, -0.95, 0.25],
  [0.0, 0.05, 0.0],
  [1.35, 1.05, -0.25],
];

function HelixCorridor({
  activeMilestone,
  scrollProgress = 0,
  pointer,
}: ExperienceSceneProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  const { strandA, strandB } = useMemo(() => {
    const a: [number, number, number][] = [];
    const b: [number, number, number][] = [];
    const steps = 42;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const y = (f - 0.5) * 3.1;
      const angle = f * Math.PI * 3.2;
      const r = 0.62;
      const xBase = (f - 0.5) * 2.8;
      a.push([xBase + Math.cos(angle) * r * 0.45, y, Math.sin(angle) * r]);
      b.push([xBase + Math.cos(angle + Math.PI) * r * 0.45, y, Math.sin(angle + Math.PI) * r]);
    }
    return { strandA: a, strandB: b };
  }, []);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const activePos = MILESTONE_POSITIONS[activeMilestone] ?? MILESTONE_POSITIONS[0];
    const targetCamY = -0.35 + scrollProgress * 0.95 + activePos[1] * 0.2;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, dt * 3);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.26 + Math.sin(t * 0.25) * 0.06,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.12,
        dt * 3
      );
    }

    if (beaconRef.current) {
      beaconRef.current.position.x = THREE.MathUtils.lerp(
        beaconRef.current.position.x,
        activePos[0],
        dt * 5.5
      );
      beaconRef.current.position.y = THREE.MathUtils.lerp(
        beaconRef.current.position.y,
        activePos[1],
        dt * 5.5
      );
      beaconRef.current.position.z = THREE.MathUtils.lerp(
        beaconRef.current.position.z,
        activePos[2],
        dt * 5.5
      );
      beaconRef.current.rotation.z = t * 0.9;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#f8fafc" />
      <pointLight position={[0, 2, 3]} intensity={0.85} color="#38bdf8" />

      <group ref={groupRef}>
        <gridHelper args={[8.5, 16, '#38bdf8', '#111b33']} position={[0, -1.65, 0]} />

        <Line points={strandA} color="#818cf8" transparent opacity={0.6} lineWidth={1.5} />
        <Line points={strandB} color="#38bdf8" transparent opacity={0.7} lineWidth={1.5} />

        {MILESTONE_POSITIONS.map((pos, idx) => {
          const isSelected = idx === activeMilestone;
          return (
            <group key={idx} position={pos}>
              <mesh scale={isSelected ? 1.32 : 1}>
                <octahedronGeometry args={[0.26, 0]} />
                <meshPhysicalMaterial
                  color={isSelected ? '#38bdf8' : '#334155'}
                  emissive={isSelected ? '#0284c7' : '#1e3a8a'}
                  emissiveIntensity={isSelected ? 0.55 : 0.3}
                  transmission={0.35}
                  roughness={0.14}
                  metalness={0.45}
                  clearcoat={1}
                />
              </mesh>
            </group>
          );
        })}

        <mesh ref={beaconRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.018, 10, 32]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>
    </>
  );
}

export default function ExperienceHelixScene({
  activeMilestone,
  scrollProgress = 0,
  pointer,
}: ExperienceSceneProps) {
  const adaptive = useAdaptive3D();

  return (
    <Canvas
      camera={{ position: [0, 0.1, 4.9], fov: 40 }}
      dpr={adaptive.dpr}
      resize={{ scroll: false }}
      gl={{ antialias: !adaptive.isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <HelixCorridor
        activeMilestone={activeMilestone}
        scrollProgress={scrollProgress}
        pointer={pointer}
      />
    </Canvas>
  );
}
