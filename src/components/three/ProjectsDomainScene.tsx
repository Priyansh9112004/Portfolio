import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ProjectItem } from '../../data/projects';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

export interface ProjectVisualSeries {
  label: string;
  pct: number;
  value: string;
  accent?: boolean;
}

interface ProjectsSceneProps {
  projects: ProjectItem[];
  activeProjectId: string;
  activeImageSrc: string;
  onSelectProject: (project: ProjectItem) => void;
  pointer: { x: number; y: number };
}

const ASPECT_16_9 = 16 / 9;

const CARD_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CARD_FRAG = `
  uniform sampler2D uMap;
  uniform float uActive;
  uniform float uHover;
  uniform float uReady;
  varying vec2 vUv;

  float rbox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(${ASPECT_16_9.toFixed(4)}, 1.0);
    float d = rbox(p, vec2(${(ASPECT_16_9 / 2).toFixed(4)}, 0.5), 0.055);
    float mask = 1.0 - smoothstep(-0.004, 0.004, d);
    if (mask < 0.01) discard;

    vec3 tex = texture2D(uMap, uv).rgb;
    vec3 col = mix(vec3(0.05, 0.08, 0.16), tex, uReady);
    col *= 0.8 + 0.25 * max(uActive, uHover);

    float rim = smoothstep(-0.02, -0.004, d);
    vec3 cyan = vec3(0.22, 0.74, 0.97);
    vec3 crimson = vec3(0.96, 0.25, 0.37);
    vec3 rimCol = mix(vec3(0.55, 0.65, 0.8), mix(cyan, crimson, uHover * 0.45), max(uActive, uHover));
    col = mix(col, rimCol, rim * (0.45 + 0.5 * max(uActive, uHover)));

    float opacity = mix(0.62, 0.98, max(uActive, uHover));
    gl_FragColor = vec4(col, mask * opacity);
  }
`;

function SplineProjectCard({
  project,
  index,
  activeIndex,
  totalCount,
  overrideImageSrc,
  pointer,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  activeIndex: number;
  totalCount: number;
  overrideImageSrc?: string;
  pointer: { x: number; y: number };
  onSelect: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const imgSrc = overrideImageSrc || project.images[0]?.src || '';

  const fallbackTex = useMemo(() => {
    const tex = new THREE.DataTexture(new Uint8Array([14, 22, 42, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: CARD_VERT,
      fragmentShader: CARD_FRAG,
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        uMap: { value: fallbackTex },
        uActive: { value: 0 },
        uHover: { value: 0 },
        uReady: { value: 0 },
      },
    });
  }, [fallbackTex]);

  useEffect(() => {
    let cancelled = false;
    let loadedTex: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      imgSrc,
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        loadedTex = tex;
        shaderMat.uniforms.uMap.value = tex;
        shaderMat.uniforms.uReady.value = 1;
      },
      undefined,
      () => {
        shaderMat.uniforms.uReady.value = 0;
      }
    );

    return () => {
      cancelled = true;
      loadedTex?.dispose();
    };
  }, [imgSrc, shaderMat]);

  useEffect(() => {
    return () => {
      shaderMat.dispose();
      fallbackTex.dispose();
    };
  }, [shaderMat, fallbackTex]);

  useFrame((_, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const mesh = meshRef.current;
    if (!mesh) return;

    // Circular offset relative to activeIndex along Catmull-Rom depth arc
    let rel = index - activeIndex;
    const half = totalCount / 2;
    if (rel > half) rel -= totalCount;
    if (rel < -half) rel += totalCount;

    const isFocused = index === activeIndex;
    const targetX = rel * 2.15;
    const targetZ = -Math.abs(rel) * 1.25 + (isFocused ? 0.45 : -0.2);
    const targetY = isFocused ? 0.08 : -Math.abs(rel) * 0.08;
    const targetRotY = -rel * 0.28 + (isFocused ? pointer.x * 0.14 : 0);
    const targetRotX = isFocused ? pointer.y * 0.08 : 0;
    const targetScale = isFocused ? 1.52 : Math.max(0.72, 1.05 - Math.abs(rel) * 0.16);

    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, dt * 5.5);
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, dt * 5.5);
    mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetZ, dt * 5.5);
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotY, dt * 5.5);
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetRotX, dt * 5.5);

    const curS = THREE.MathUtils.lerp(mesh.scale.x, targetScale, dt * 5.5);
    mesh.scale.setScalar(curS);
    mesh.renderOrder = isFocused ? 10 : Math.round(10 - Math.abs(rel) * 2);

    shaderMat.uniforms.uActive.value = THREE.MathUtils.lerp(
      shaderMat.uniforms.uActive.value,
      isFocused ? 1 : 0,
      dt * 7
    );
    shaderMat.uniforms.uHover.value = THREE.MathUtils.lerp(
      shaderMat.uniforms.uHover.value,
      hovered ? 1 : 0,
      dt * 7
    );
  });

  return (
    <mesh
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
    >
      <planeGeometry args={[ASPECT_16_9, 1, 16, 10]} />
      <primitive object={shaderMat} attach="material" />
    </mesh>
  );
}

function CurvedSplineTrack({ totalCount }: { totalCount: number }) {
  const { line, curveGeo, lineMat } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = -3; i <= 3; i++) {
      pts.push(new THREE.Vector3(i * 1.9, -0.92, -Math.abs(i) * 1.1));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(64));
    const mat = new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.35 });
    return { line: new THREE.Line(geo, mat), curveGeo: geo, lineMat: mat };
  }, [totalCount]);

  useEffect(() => {
    return () => {
      curveGeo.dispose();
      lineMat.dispose();
    };
  }, [curveGeo, lineMat]);

  return <primitive object={line} />;
}

export default function ProjectsDomainScene({
  projects,
  activeProjectId,
  activeImageSrc,
  onSelectProject,
  pointer,
}: ProjectsSceneProps) {
  const adaptive = useAdaptive3D();
  const activeIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === activeProjectId)
  );

  return (
    <Canvas
      camera={{ position: [0, 0.15, 4.7], fov: 40 }}
      dpr={adaptive.dpr}
      resize={{ scroll: false }}
      gl={{ antialias: !adaptive.isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.75} />
      <gridHelper args={[12, 22, '#38bdf8', '#11192e']} position={[0, -0.96, -1.2]} />
      <CurvedSplineTrack totalCount={projects.length} />

      {projects.map((proj, idx) => (
        <SplineProjectCard
          key={proj.id}
          project={proj}
          index={idx}
          activeIndex={activeIndex}
          totalCount={projects.length}
          overrideImageSrc={proj.id === activeProjectId ? activeImageSrc : undefined}
          pointer={pointer}
          onSelect={() => onSelectProject(proj)}
        />
      ))}
    </Canvas>
  );
}
