import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

interface SkillsSceneProps {
  selectedId: string;
  onSelect: (id: string) => void;
  pointer: { x: number; y: number };
}

interface NodeConfig {
  id: string;
  label: string;
  stage: string;
  position: [number, number, number];
}

const NODE_LAYOUT: NodeConfig[] = [
  { id: 'sql-mysql', label: 'SQL & MySQL', stage: 'EXTRACT', position: [-2.35, 0.72, 0.2] },
  { id: 'python-eda', label: 'Python & Pandas', stage: 'PREP & EDA', position: [-2.15, -0.75, -0.28] },
  { id: 'excel-sheets', label: 'Excel & Sheets', stage: 'VALIDATE', position: [-0.15, 0.98, 0.38] },
  { id: 'power-bi', label: 'Power BI & DAX', stage: 'MODEL & BI', position: [0.12, -0.18, 0.05] },
  { id: 'git-workflow', label: 'Git & Workflow', stage: 'TOOLING', position: [2.2, 0.82, -0.18] },
  { id: 'bi-storytelling', label: 'KPI Storytelling', stage: 'DECISIONS', position: [2.25, -0.62, 0.32] },
];

const EDGES: [string, string][] = [
  ['sql-mysql', 'power-bi'],
  ['sql-mysql', 'excel-sheets'],
  ['python-eda', 'power-bi'],
  ['excel-sheets', 'power-bi'],
  ['power-bi', 'bi-storytelling'],
  ['git-workflow', 'bi-storytelling'],
];

function createLabelTexture(label: string, stage: string, selected: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = selected ? '#38bdf8' : 'rgba(10, 16, 31, 0.9)';
    ctx.fillRect(16, 16, 480, 96);

    ctx.strokeStyle = selected ? '#f8fafc' : 'rgba(248, 250, 252, 0.32)';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, 480, 96);

    ctx.textAlign = 'center';
    ctx.font = '600 22px monospace';
    ctx.fillStyle = selected ? '#050811' : '#818cf8';
    ctx.fillText(stage, 256, 52);

    ctx.font = '700 32px sans-serif';
    ctx.fillStyle = selected ? '#050811' : '#f8fafc';
    ctx.fillText(label, 256, 92);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function ConstellationNode({
  node,
  isSelected,
  onSelect,
}: {
  node: NodeConfig;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const labelTex = useMemo(
    () => createLabelTexture(node.label, node.stage, isSelected),
    [node.label, node.stage, isSelected]
  );

  useEffect(() => {
    return () => {
      labelTex.dispose();
    };
  }, [labelTex]);

  return (
    <group position={node.position}>
      <mesh
        scale={isSelected ? 1.32 : 1}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
      >
        <dodecahedronGeometry args={[0.25, 0]} />
        <meshPhysicalMaterial
          color={isSelected ? '#38bdf8' : '#334155'}
          emissive={isSelected ? '#0284c7' : '#1e3a8a'}
          emissiveIntensity={isSelected ? 0.55 : 0.32}
          transmission={0.35}
          roughness={0.14}
          metalness={0.4}
          clearcoat={1}
        />
      </mesh>

      {/* Pure WebGL CanvasTexture Plaque — Zero DOM Portal Race Conditions */}
      <sprite
        position={[0, -0.46, 0.08]}
        scale={[1.48, 0.37, 1]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
      >
        <spriteMaterial map={labelTex} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}

function ConstellationRig({ selectedId, onSelect, pointer }: SkillsSceneProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lookTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const edgeData = useMemo(() => {
    return EDGES.map(([fromId, toId]) => {
      const fromPos = NODE_LAYOUT.find((n) => n.id === fromId)!.position;
      const toPos = NODE_LAYOUT.find((n) => n.id === toId)!.position;
      return {
        fromId,
        toId,
        fromPos,
        toPos,
        vFrom: new THREE.Vector3(...fromPos),
        vTo: new THREE.Vector3(...toPos),
      };
    });
  }, []);

  const selectedNode = useMemo(
    () => NODE_LAYOUT.find((n) => n.id === selectedId) ?? NODE_LAYOUT[0],
    [selectedId]
  );

  useEffect(() => {
    lookTarget.set(
      selectedNode.position[0] * 0.2,
      selectedNode.position[1] * 0.16,
      0
    );
  }, [lookTarget, selectedNode]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      selectedNode.position[0] * 0.28 + pointer.x * 0.28,
      dt * 2.5
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      selectedNode.position[1] * 0.18 + pointer.y * 0.18,
      dt * 2.5
    );
    camera.lookAt(lookTarget);

    if (groupRef.current) {
      const targetY = pointer.x * 0.14 + Math.sin(t * 0.25) * 0.04;
      const targetX = pointer.y * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 3);
    }

    edgeData.forEach((edge, idx) => {
      const pulse = pulseRefs.current[idx];
      if (!pulse) return;
      const active = edge.fromId === selectedId || edge.toId === selectedId;
      pulse.visible = active;
      if (active) {
        const progress = (t * 0.65 + idx * 0.23) % 1;
        pulse.position.lerpVectors(edge.vFrom, edge.vTo, progress);
      }
    });
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.35} color="#f4efe6" />
      <pointLight position={[0, 2, 3]} intensity={0.85} color="#e05a2b" />

      <group ref={groupRef}>
        {edgeData.map((edge, idx) => {
          const active = edge.fromId === selectedId || edge.toId === selectedId;
          return (
            <group key={`${edge.fromId}-${edge.toId}`}>
              <Line
                points={[edge.fromPos, edge.toPos]}
                color={active ? '#38bdf8' : '#818cf8'}
                transparent
                opacity={active ? 0.92 : 0.28}
                lineWidth={active ? 2 : 1}
              />
              <mesh
                ref={(el) => {
                  pulseRefs.current[idx] = el;
                }}
              >
                <sphereGeometry args={[0.065, 10, 10]} />
                <meshBasicMaterial color="#e0f2fe" />
              </mesh>
            </group>
          );
        })}

        {NODE_LAYOUT.map((node) => (
          <ConstellationNode
            key={node.id}
            node={node}
            isSelected={node.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}

export default function SkillsConstellationScene({
  selectedId,
  onSelect,
  pointer,
}: SkillsSceneProps) {
  const adaptive = useAdaptive3D();

  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 40 }}
      dpr={adaptive.dpr}
      resize={{ scroll: false }}
      gl={{ antialias: !adaptive.isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <ConstellationRig selectedId={selectedId} onSelect={onSelect} pointer={pointer} />
    </Canvas>
  );
}
