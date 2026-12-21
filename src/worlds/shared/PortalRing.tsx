import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PortalRingProps {
  position?: [number, number, number];
  radius?: number;
  color?: string;
  secondaryColor?: string;
  irisOpen?: number; // 0 = closed, 1 = wide open
  speedLines?: boolean;
}

export function PortalRing({
  position = [0, 0, 0],
  radius = 3.6,
  color = '#2BB8F0',
  secondaryColor = '#6D3FE0',
  irisOpen = 1,
  speedLines = true,
}: PortalRingProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const irisRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.z += dt * 0.45;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z -= dt * 0.85;
    }
    if (irisRef.current) {
      const mat = irisRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (0.14 + Math.sin(t * 3) * 0.05) * irisOpen;
    }
  });

  return (
    <group position={position}>
      {/* Main glowing chrome-cyan portal torus */}
      <mesh ref={outerRef}>
        <torusGeometry args={[radius, 0.16, 20, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.0}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>

      {/* Secondary violet energy ring */}
      <mesh ref={innerRef} position={[0, 0, -0.25]}>
        <torusGeometry args={[radius * 0.88, 0.07, 14, 48]} />
        <meshStandardMaterial
          color={secondaryColor}
          emissive={secondaryColor}
          emissiveIntensity={2.4}
          roughness={0.2}
        />
      </mesh>

      {/* Translucent energy iris */}
      <mesh ref={irisRef} scale={Math.max(0.05, irisOpen)}>
        <circleGeometry args={[radius * 0.86, 48]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Hyperspace tunnel speed rings */}
      {speedLines &&
        [-2.5, -5.0, -7.5].map((zOffset, idx) => (
          <mesh key={idx} position={[0, 0, zOffset]}>
            <torusGeometry args={[radius * (0.94 - idx * 0.06), 0.03, 10, 40]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? color : secondaryColor}
              transparent
              opacity={0.4 - idx * 0.1}
            />
          </mesh>
        ))}
    </group>
  );
}
