import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { TelemetryDataset } from '../../data/telemetry';

interface SceneProps {
  dataset: TelemetryDataset;
  pointer: { x: number; y: number };
}

const MAX_SLOTS = 6;
const MAX_BAR_HEIGHT = 2.6;

function TelemetryMonolithGroup({ dataset, pointer }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);
  const capRefs = useRef<(THREE.Mesh | null)[]>([]);

  const slotTargets = useMemo(() => {
    const count = dataset.columns.length;
    const spacing = 0.72;
    const totalWidth = (count - 1) * spacing;

    return Array.from({ length: MAX_SLOTS }, (_, index) => {
      const col = dataset.columns[index];
      if (!col) {
        return {
          active: false,
          x: 0,
          height: 0.001,
          accent: false,
        };
      }
      const normalized = Math.max(0.06, col.value / 100);
      return {
        active: true,
        x: index * spacing - totalWidth / 2,
        height: normalized * MAX_BAR_HEIGHT,
        accent: Boolean(col.accent),
      };
    });
  }, [dataset]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      const targetRotY = -0.35 + pointer.x * 0.24 + Math.sin(t * 0.35) * 0.06;
      const targetRotX = 0.14 + pointer.y * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 4
      );
    }

    slotTargets.forEach((slot, idx) => {
      const bar = barRefs.current[idx];
      const cap = capRefs.current[idx];
      if (!bar || !cap) return;

      const targetScaleY = slot.active ? slot.height : 0.001;
      bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, targetScaleY, delta * 7);
      bar.position.x = THREE.MathUtils.lerp(bar.position.x, slot.x, delta * 7);
      bar.position.y = bar.scale.y / 2;
      bar.visible = bar.scale.y > 0.015;

      cap.position.x = bar.position.x;
      cap.position.y = bar.scale.y + 0.04;
      cap.visible = slot.active && bar.scale.y > 0.03;
    });
  });

  return (
    <group ref={groupRef} position={[0, -0.95, 0]}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[-4, 3, -3]} intensity={0.45} color="#f59e0b" />

      {slotTargets.map((slot, idx) => (
        <group key={idx}>
          <mesh
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            position={[slot.x, 0.5, 0]}
          >
            <boxGeometry args={[0.42, 1, 0.42]} />
            <meshStandardMaterial
              color={slot.accent ? '#f59e0b' : '#4a5568'}
              roughness={0.35}
              metalness={0.25}
            />
          </mesh>
          <mesh
            ref={(el) => {
              capRefs.current[idx] = el;
            }}
            position={[slot.x, 1, 0]}
          >
            <boxGeometry args={[0.44, 0.035, 0.44]} />
            <meshBasicMaterial color={slot.accent ? '#fbbf24' : '#f1f3f5'} />
          </mesh>
        </group>
      ))}

      <gridHelper args={[5.4, 12, '#3d4554', '#262b35']} position={[0, 0, 0]} />
    </group>
  );
}

export default function TelemetryColumnsScene({ dataset, pointer }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 1.55, 5.1], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <TelemetryMonolithGroup dataset={dataset} pointer={pointer} />
    </Canvas>
  );
}
