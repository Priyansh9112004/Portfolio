import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

interface AboutPrismProps {
  activeChapter: number;
  scrollProgress?: number;
  pointer: { x: number; y: number };
}

const CHAPTER_ANGLES = [
  { x: 0.35, y: 0.25 },
  { x: -0.28, y: 1.25 },
  { x: 0.42, y: 2.35 },
];

function PrecisionArmillary({
  activeChapter,
  scrollProgress = 0,
  pointer,
  count,
}: AboutPrismProps & { count: number }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringMidRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const swarmRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetAngle = CHAPTER_ANGLES[activeChapter] ?? CHAPTER_ANGLES[0];

  const { chaotic, ordered } = useMemo(() => {
    const ch = new Float32Array(count * 3);
    const ord = new Float32Array(count * 3);
    const side = Math.ceil(Math.cbrt(count));
    const step = 1.65 / Math.max(1, side - 1);

    for (let i = 0; i < count; i++) {
      const a = ((i * 89 + 13) % 997) / 997;
      const b = ((i * 173 + 29) % 991) / 991;
      const c = ((i * 257 + 47) % 983) / 983;

      const theta = a * Math.PI * 2;
      const phi = Math.acos(2 * b - 1);
      const r = 1.45 + c * 1.15;
      ch[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      ch[i * 3 + 1] = Math.cos(phi) * r;
      ch[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;

      const ix = i % side;
      const iy = Math.floor(i / side) % side;
      const iz = Math.floor(i / (side * side)) % side;
      ord[i * 3] = ix * step - 0.825;
      ord[i * 3 + 1] = iy * step - 0.825;
      ord[i * 3 + 2] = iz * step - 0.825;
    }
    return { chaotic: ch, ordered: ord };
  }, [count]);

  const edgesGeo = useMemo(() => new THREE.OctahedronGeometry(0.84, 0), []);

  useEffect(() => {
    const swarm = swarmRef.current;
    if (!swarm) return;
    const cyan = new THREE.Color('#38bdf8');
    const prism = new THREE.Color('#818cf8');
    for (let i = 0; i < count; i++) {
      swarm.setColorAt(i, i % 4 === 0 ? cyan : prism);
    }
    if (swarm.instanceColor) swarm.instanceColor.needsUpdate = true;

    return () => {
      edgesGeo.dispose();
    };
  }, [count, edgesGeo]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const orderFactor = Math.min(1, Math.max(0.15, scrollProgress * 0.75 + activeChapter * 0.35));

    if (coreRef.current) {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(
        coreRef.current.rotation.y,
        targetAngle.y + pointer.x * 0.35 + t * 0.16,
        dt * 3.2
      );
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        targetAngle.x + pointer.y * 0.2,
        dt * 3.2
      );
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z = t * 0.14 + scrollProgress * 1.1;
      ringOuterRef.current.rotation.x = THREE.MathUtils.lerp(
        ringOuterRef.current.rotation.x,
        0.9 + targetAngle.x * 0.5,
        dt * 3
      );
    }
    if (ringMidRef.current) {
      ringMidRef.current.rotation.y = -t * 0.2 + scrollProgress * 0.9;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.x = t * 0.24;
    }

    const swarm = swarmRef.current;
    if (swarm) {
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const x = THREE.MathUtils.lerp(chaotic[ix], ordered[ix], orderFactor);
        const y = THREE.MathUtils.lerp(chaotic[ix + 1], ordered[ix + 1], orderFactor);
        const z = THREE.MathUtils.lerp(chaotic[ix + 2], ordered[ix + 2], orderFactor);
        dummy.position.set(x, y + Math.sin(t + i * 0.1) * 0.025, z);
        dummy.scale.setScalar(0.85);
        dummy.updateMatrix();
        swarm.setMatrixAt(i, dummy.matrix);
      }
      swarm.rotation.y = t * 0.08 + pointer.x * 0.15;
      swarm.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#f4efe6" />
      <pointLight position={[-3, -2, 3]} intensity={0.85} color="#38bdf8" />
      <pointLight position={[3, 2, -2]} intensity={0.65} color="#818cf8" />

      <group>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.82, 0]} />
          <meshPhysicalMaterial color="#7dd3fc" transmission={0.62} transparent opacity={0.92} roughness={0.08} metalness={0.15} ior={1.5} clearcoat={1} />
          <lineSegments>
            <edgesGeometry args={[edgesGeo]} />
            <lineBasicMaterial color="#e2e8f0" />
          </lineSegments>
        </mesh>

        <instancedMesh ref={swarmRef} args={[undefined, undefined, count]}>
          <boxGeometry args={[0.04, 0.04, 0.04]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>

        <mesh ref={ringOuterRef}>
          <torusGeometry args={[1.95, 0.016, 10, 64]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.55} />
        </mesh>

        <mesh ref={ringMidRef}>
          <torusGeometry args={[1.55, 0.02, 10, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} />
        </mesh>

        <mesh ref={ringInnerRef}>
          <torusGeometry args={[1.18, 0.014, 10, 48]} />
          <meshBasicMaterial color="#f4efe6" transparent opacity={0.35} />
        </mesh>
      </group>
    </>
  );
}

export default function AboutPrismScene({
  activeChapter,
  scrollProgress = 0,
  pointer,
}: AboutPrismProps) {
  const adaptive = useAdaptive3D();

  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      dpr={adaptive.dpr}
      resize={{ scroll: false }}
      gl={{ antialias: !adaptive.isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <PrecisionArmillary
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
        pointer={pointer}
        count={adaptive.isMobile ? 96 : 216}
      />
    </Canvas>
  );
}
