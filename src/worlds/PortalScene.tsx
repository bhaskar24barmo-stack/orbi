import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PortalRing } from './shared/PortalRing';
import { useOrbiStore } from '../core/store';

export function PortalScene() {
  const entered = useOrbiStore((s) => s.entered);
  const shockRef = useRef<THREE.Mesh>(null);
  const shockScale = useRef(0.1);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (entered && shockRef.current && shockScale.current < 10) {
      shockScale.current += dt * 14;
      shockRef.current.scale.setScalar(shockScale.current);
      const mat = shockRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 1 - shockScale.current / 10);
    }
  });

  return (
    <group>
      {/* Main Entry Portal */}
      <PortalRing
        position={[0, 0.2, 0]}
        radius={entered ? 4.2 : 2.3}
        color="#2BB8F0"
        secondaryColor="#6D3FE0"
        irisOpen={entered ? 1 : 0.25}
        speedLines
      />

      {/* Portal Shockwave Ring on Enter */}
      {entered && (
        <mesh ref={shockRef} position={[0, 0.2, 0.2]}>
          <torusGeometry args={[2.2, 0.08, 12, 48]} />
          <meshBasicMaterial color="#85E6FF" transparent opacity={0.85} />
        </mesh>
      )}

      {/* Tunnel transition to World 02 */}
      <PortalRing
        position={[0, 0.2, -10.5]}
        radius={4.0}
        color="#6D3FE0"
        secondaryColor="#2BB8F0"
        irisOpen={1}
        speedLines
      />
    </group>
  );
}
