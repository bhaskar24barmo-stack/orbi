import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { OrbiImageSculpt } from '../character/OrbiImageSculpt';

function OrbitingOrbs() {
  const ringRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += Math.min(delta, 0.05) * 0.45;
    }
  });

  return (
    <group ref={ringRef}>
      {[
        { pos: [1.65, 0.45, 0.3] as [number, number, number], color: '#2BB8F0', r: 0.16 },
        { pos: [-1.55, -0.35, 0.4] as [number, number, number], color: '#E98BC4', r: 0.13 },
        { pos: [0.35, 1.35, -0.6] as [number, number, number], color: '#6D3FE0', r: 0.18 },
      ].map((orb, i) => (
        <mesh key={i} position={orb.pos}>
          <sphereGeometry args={[orb.r, 20, 20]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Hero3DVisual() {
  return (
    <div
      style={{
        width: '100%',
        height: 'clamp(260px, 42vh, 420px)',
        borderRadius: '24px',
        background:
          'radial-gradient(circle at 50% 45%, rgba(43, 184, 240, 0.14), rgba(16, 14, 35, 0.72) 70%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <ambientLight intensity={0.9} color="#D8CCFF" />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFFFFF" />
        <pointLight position={[-3, 2, 3]} intensity={1.8} color="#2BB8F0" />
        <Suspense fallback={null}>
          <Environment preset="night" />
          <Float speed={2} rotationIntensity={0.18} floatIntensity={0.35}>
            <OrbiImageSculpt clip="thumbsup" scale={1.08} />
          </Float>
          <OrbitingOrbs />
        </Suspense>
      </Canvas>
      <div
        className="glass-pill"
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '5px 12px',
          fontSize: '11px',
          fontWeight: 600,
          color: '#85E6FF',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        Interactive 3D · Tap Orbi
      </div>
    </div>
  );
}
