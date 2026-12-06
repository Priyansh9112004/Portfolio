import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import type { TelemetryDataset } from '../../data/telemetry';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

interface SceneProps {
  dataset: TelemetryDataset;
  pointer: { x: number; y: number };
  scrollProgress?: number;
}

const MAX_COLUMNS = 6;
const MAX_COL_HEIGHT = 2.65;

function createBarLabelTexture(label: string, valueText: string, accent: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = accent ? 'rgba(56, 189, 248, 0.92)' : 'rgba(10, 16, 31, 0.88)';
    ctx.fillRect(10, 10, 300, 92);

    ctx.strokeStyle = accent ? '#f8fafc' : 'rgba(248, 250, 252, 0.32)';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 300, 92);

    ctx.textAlign = 'center';
    ctx.font = '700 28px monospace';
    ctx.fillStyle = accent ? '#050811' : '#38bdf8';
    ctx.fillText(valueText, 160, 48);

    ctx.font = '600 22px sans-serif';
    ctx.fillStyle = accent ? '#050811' : '#f8fafc';
    ctx.fillText(label, 160, 84);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function GlassColumnBar({
  x,
  targetHeight,
  label,
  displayValue,
  accent,
  active,
}: {
  x: number;
  targetHeight: number;
  label: string;
  displayValue: string;
  accent: boolean;
  active: boolean;
}) {
  const barRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const labelRef = useRef<THREE.Sprite>(null);

  const labelTex = useMemo(
    () => (active ? createBarLabelTexture(label, displayValue, accent) : null),
    [active, label, displayValue, accent]
  );

  useEffect(() => {
    return () => {
      labelTex?.dispose();
    };
  }, [labelTex]);

  useFrame((_, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const bar = barRef.current;
    const core = coreRef.current;
    const sprite = labelRef.current;
    if (!bar || !core) return;

    const h = active ? targetHeight : 0.001;
    bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, h, dt * 6.5);
    bar.position.x = THREE.MathUtils.lerp(bar.position.x, x, dt * 6.5);
    bar.position.y = bar.scale.y / 2;
    bar.visible = active && bar.scale.y > 0.02;

    core.scale.y = Math.max(0.001, bar.scale.y - 0.06);
    core.position.x = bar.position.x;
    core.position.y = bar.scale.y / 2;
    core.visible = bar.visible;

    if (sprite) {
      sprite.position.x = bar.position.x;
      sprite.position.y = bar.scale.y + 0.34;
      sprite.visible = active && Boolean(labelTex) && bar.scale.y > 0.08;
    }
  });

  return (
    <group>
      {/* Translucent Mirror-Glass Outer Column */}
      <mesh ref={barRef} position={[x, 0.5, 0]}>
        <boxGeometry args={[0.52, 1, 0.52]} />
        <meshPhysicalMaterial
          color={accent ? '#7dd3fc' : '#94a3b8'}
          transmission={0.62}
          transparent
          opacity={0.92}
          roughness={0.08}
          metalness={0.14}
          ior={1.52}
          thickness={0.75}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>

      {/* Luminous Inner Data Core */}
      <mesh ref={coreRef} position={[x, 0.5, 0]}>
        <boxGeometry args={[0.24, 1, 0.24]} />
        <meshStandardMaterial
          color={accent ? '#38bdf8' : '#1e3a5f'}
          emissive={accent ? '#0ea5e9' : '#1d4ed8'}
          emissiveIntensity={accent ? 0.75 : 0.38}
          roughness={0.22}
          metalness={0.55}
        />
      </mesh>

      {/* Floating 3D Metric Plaque Above Bar */}
      {labelTex && (
        <sprite ref={labelRef} position={[x, 1.3, 0.06]} scale={[0.92, 0.32, 1]}>
          <spriteMaterial map={labelTex} transparent depthWrite={false} />
        </sprite>
      )}
    </group>
  );
}

function MirrorDashboardStage({
  dataset,
  pointer,
  scrollProgress = 0,
  isMobile,
  particleCount,
}: SceneProps & { isMobile: boolean; particleCount: number }) {
  const { camera } = useThree();
  const rigRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particleSeeds = useMemo(() => {
    return Array.from({ length: particleCount }, (_, i) => {
      const a = ((i * 73 + 17) % 997) / 997;
      const b = ((i * 197 + 41) % 991) / 991;
      const c = ((i * 313 + 67) % 983) / 983;
      const angle = a * Math.PI * 2;
      const radius = 2.4 + b * 2.2;
      return {
        x: Math.cos(angle) * radius,
        y: 0.12 + c * 2.1,
        z: Math.sin(angle) * radius,
        phase: a * 6.28,
      };
    });
  }, [particleCount]);

  useEffect(() => {
    const mesh = particlesRef.current;
    if (!mesh) return;
    const cyan = new THREE.Color('#38bdf8');
    const ice = new THREE.Color('#e2e8f0');
    const indigo = new THREE.Color('#818cf8');
    for (let i = 0; i < particleCount; i++) {
      mesh.setColorAt(i, i % 5 === 0 ? indigo : i % 2 === 0 ? cyan : ice);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [particleCount]);

  const slots = useMemo(() => {
    const count = dataset.columns.length;
    const spacing = 0.94;
    const width = (count - 1) * spacing;
    return Array.from({ length: MAX_COLUMNS }, (_, idx) => {
      const col = dataset.columns[idx];
      if (!col) {
        return {
          active: false,
          x: 0,
          h: 0.001,
          label: '',
          displayValue: '',
          accent: false,
        };
      }
      return {
        active: true,
        x: idx * spacing - width / 2,
        h: Math.max(0.26, (col.value / 100) * MAX_COL_HEIGHT),
        label: col.label,
        displayValue: col.displayValue,
        accent: Boolean(col.accent),
      };
    });
  }, [dataset]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.85 - scrollProgress * 0.35, dt * 3);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.25 - scrollProgress * 0.4, dt * 3);
    camera.lookAt(0, 0.45, 0);

    if (rigRef.current) {
      const targetRotY = -0.14 + pointer.x * 0.2;
      const targetRotX = 0.04 + pointer.y * 0.07;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, dt * 3);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, dt * 3);
    }

    const mesh = particlesRef.current;
    if (mesh) {
      for (let i = 0; i < particleCount; i++) {
        const s = particleSeeds[i];
        dummy.position.set(
          s.x + Math.cos(t * 0.35 + s.phase) * 0.08,
          s.y + Math.sin(t * 0.9 + s.phase) * 0.09,
          s.z + Math.sin(t * 0.35 + s.phase) * 0.08
        );
        dummy.scale.setScalar(0.85);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.rotation.y = t * 0.045;
      mesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#050811', 7, 17]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 7, 5]} intensity={1.4} color="#f8fafc" />
      <pointLight position={[-3, 3.2, 2.5]} intensity={0.8} color="#38bdf8" />
      <pointLight position={[3, 2.2, -2]} intensity={0.65} color="#818cf8" />

      {/* Procedural Studio Reflection Environment (Zero External Network Requests) */}
      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#e0f2fe"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#38bdf8"
          position={[-5, 2, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#818cf8"
          position={[5, 2, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 2, 1]}
        />
      </Environment>

      <group ref={rigRef} position={[0, -0.68, 0]}>
        {/* Real Mirror-Reflective Dark Glass Deck on Desktop; Crisp Metallic Mirror Plane on Mobile */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[14, 14]} />
          {isMobile ? (
            <meshStandardMaterial color="#070d1a" metalness={0.9} roughness={0.14} />
          ) : (
            <MeshReflectorMaterial
              blur={[240, 80]}
              resolution={512}
              mixBlur={0.9}
              mixStrength={22}
              roughness={0.32}
              depthScale={0.9}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#070d1a"
              metalness={0.75}
              mirror={0.72}
            />
          )}
        </mesh>

        {/* Subtle Precision Grid Hairlines Over Mirror Deck */}
        <gridHelper args={[10, 20, '#38bdf8', '#111b33']} position={[0, 0.01, 0]} />

        {/* Ambient Orbiting Telemetry Nodes */}
        <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]}>
          <octahedronGeometry args={[0.028, 0]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>

        {/* Glass-Mirror Data Columns */}
        {slots.map((slot, idx) => (
          <GlassColumnBar
            key={idx}
            x={slot.x}
            targetHeight={slot.h}
            label={slot.label}
            displayValue={slot.displayValue}
            accent={slot.accent}
            active={slot.active}
          />
        ))}
      </group>
    </>
  );
}

export default function HomeDatasetScene({ dataset, pointer, scrollProgress = 0 }: SceneProps) {
  const adaptive = useAdaptive3D();

  return (
    <Canvas
      camera={{ position: [0, 1.85, 6.25], fov: 39 }}
      dpr={adaptive.dpr}
      resize={{ scroll: false }}
      gl={{ antialias: !adaptive.isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <MirrorDashboardStage
        dataset={dataset}
        pointer={pointer}
        scrollProgress={scrollProgress}
        isMobile={adaptive.isMobile}
        particleCount={adaptive.isMobile ? 80 : 180}
      />
      {!adaptive.isMobile && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI * 0.47}
          minPolarAngle={Math.PI * 0.22}
          dampingFactor={0.07}
        />
      )}
    </Canvas>
  );
}
