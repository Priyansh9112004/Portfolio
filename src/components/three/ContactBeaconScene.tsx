import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAdaptive3D } from '../../hooks/useAdaptive3D';

interface BeaconProps {
  pointer: { x: number; y: number };
  pulsing: boolean;
}

const WAVE_VERTEX = `
  uniform float uTime;
  uniform float uAmp;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = length(pos.xy);
    float wave = sin(dist * 3.8 - uTime * 2.4) * uAmp * exp(-dist * 0.45);
    pos.z += wave;
    vElevation = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WAVE_FRAGMENT = `
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec2 g = abs(fract(vUv * 18.0 - 0.5) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.045, min(g.x, g.y));
    float edgeFade = smoothstep(0.5, 0.1, length(vUv - 0.5));

    vec3 cyan = vec3(0.220, 0.741, 0.973);
    vec3 prism = vec3(0.506, 0.549, 0.973);
    vec3 col = mix(prism, cyan, smoothstep(-0.08, 0.14, vElevation));

    gl_FragColor = vec4(col, (line * 0.45 + 0.06) * edgeFade);
  }
`;

function ResonanceFieldRig({ pointer, pulsing }: BeaconProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: WAVE_VERTEX,
      fragmentShader: WAVE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: 0.16 },
      },
    });
  }, []);

  useEffect(() => {
    return () => {
      shaderMat.dispose();
    };
  }, [shaderMat]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const targetAmp = pulsing ? 0.34 : 0.14;

    shaderMat.uniforms.uTime.value = t;
    shaderMat.uniforms.uAmp.value = THREE.MathUtils.lerp(
      shaderMat.uniforms.uAmp.value,
      targetAmp,
      dt * 4
    );

    if (coreRef.current) {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(
        coreRef.current.rotation.y,
        pointer.x * 0.45 + t * (pulsing ? 0.8 : 0.28),
        dt * 4
      );
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        pointer.y * 0.25 + t * 0.18,
        dt * 4
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.35;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} color="#f8fafc" />
      <pointLight position={[0, 1.5, 3]} intensity={0.9} color="#38bdf8" />

      <group>
        <mesh rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -0.45, 0]}>
          <planeGeometry args={[5.5, 5.5, 48, 48]} />
          <primitive object={shaderMat} attach="material" />
        </mesh>

        <mesh ref={coreRef} position={[0, 0.3, 0]}>
          <icosahedronGeometry args={[0.48, 0]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            transmission={0.55}
            transparent
            opacity={0.92}
            roughness={0.08}
            metalness={0.2}
            clearcoat={1}
          />
        </mesh>

        <mesh ref={ringRef} position={[0, 0.3, 0]}>
          <torusGeometry args={[1.1, 0.016, 10, 56]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.65} />
        </mesh>
      </group>
    </>
  );
}

export default function ContactBeaconScene({ pointer, pulsing }: BeaconProps) {
  const adaptive = useAdaptive3D();

  return (
    <Canvas
      camera={{ position: [0, 0.65, 4.4], fov: 42 }}
      dpr={adaptive.dpr}
      resize={{ scroll: false }}
      gl={{ antialias: !adaptive.isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <ResonanceFieldRig pointer={pointer} pulsing={pulsing} />
    </Canvas>
  );
}
