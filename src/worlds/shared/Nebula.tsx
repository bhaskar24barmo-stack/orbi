import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CLOUDS: Array<{ pos: [number, number, number]; scale: number; color: string }> = [
  { pos: [-14, 5, -24], scale: 10, color: '#3B1D8F' },
  { pos: [16, -4, -38], scale: 12, color: '#6D3FE0' },
  { pos: [-15, -3, -55], scale: 11, color: '#2BB8F0' },
  { pos: [14, 6, -98], scale: 13, color: '#EC4899' },
  { pos: [-12, -5, -135], scale: 12, color: '#0E7490' },
  { pos: [0, 8, -172], scale: 16, color: '#F59E0B' },
];

export function Nebula() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.z = t * 0.03 * (i % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={groupRef}>
      {CLOUDS.map((c, idx) => (
        <mesh key={idx} position={c.pos} scale={c.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial
            color={c.color}
            transparent
            opacity={0.075}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
