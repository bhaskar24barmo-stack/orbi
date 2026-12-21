import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { CreationStation } from '../../data/creationStations';
import { useOrbiStore } from '../../core/store';

interface HologramProps {
  station: CreationStation;
  onSelect: (station: CreationStation) => void;
}

export function Hologram({ station, onSelect }: HologramProps) {
  const holoRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!holoRef.current) return;

    holoRef.current.position.y = 1.45 + Math.sin(t * 2.2 + station.position[0]) * 0.1;
    holoRef.current.rotation.y = Math.sin(t * 0.8) * 0.25;
    const s = THREE.MathUtils.damp(holoRef.current.scale.x, hovered ? 1.12 : 1.0, 8, dt);
    holoRef.current.scale.setScalar(s);
  });

  return (
    <group
      position={station.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(station);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        useOrbiStore.getState().setHoveredLabel(`${station.label} Station`, true);
      }}
      onPointerOut={() => {
        setHovered(false);
        useOrbiStore.getState().setHoveredLabel(null, false);
      }}
    >
      {/* Glowing Pedestal */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.44, 24]} />
        <meshStandardMaterial color="#15132B" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.88, 0.04, 12, 32]} />
        <meshStandardMaterial
          color={station.color}
          emissive={station.color}
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Station-specific Animated Demo Hologram */}
      <group ref={holoRef} position={[0, 1.45, 0]}>
        {station.id === 'app' && (
          // Phone prototype assembling tiles
          <group>
            <mesh>
              <boxGeometry args={[0.82, 1.35, 0.08]} />
              <meshStandardMaterial
                color={station.color}
                emissive={station.color}
                emissiveIntensity={0.85}
                transparent
                opacity={0.7}
              />
            </mesh>
            {[-0.3, 0.05, 0.38].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0.08]}>
                <boxGeometry args={[0.62, 0.22, 0.04]} />
                <meshStandardMaterial
                  color="#85E6FF"
                  emissive="#85E6FF"
                  emissiveIntensity={1.4}
                />
              </mesh>
            ))}
          </group>
        )}

        {station.id === 'website' && (
          // Responsive browser layout assembling itself
          <group>
            <mesh>
              <boxGeometry args={[1.45, 0.96, 0.06]} />
              <meshStandardMaterial
                color={station.color}
                emissive={station.color}
                emissiveIntensity={0.75}
                transparent
                opacity={0.68}
              />
            </mesh>
            <mesh position={[0, 0.24, 0.06]}>
              <boxGeometry args={[1.22, 0.28, 0.04]} />
              <meshStandardMaterial color="#85E6FF" emissive="#85E6FF" emissiveIntensity={1.2} />
            </mesh>
            {[-0.4, 0, 0.4].map((x, idx) => (
              <mesh key={idx} position={[x, -0.18, 0.06]}>
                <boxGeometry args={[0.32, 0.36, 0.04]} />
                <meshStandardMaterial color="#E98BC4" emissive="#E98BC4" emissiveIntensity={1.1} />
              </mesh>
            ))}
          </group>
        )}

        {station.id === 'video' && (
          // Storyboard frames sliding into a timeline
          <group>
            {[-0.45, 0, 0.45].map((x, idx) => (
              <mesh key={idx} position={[x, 0.12, idx * 0.04]}>
                <boxGeometry args={[0.38, 0.5, 0.05]} />
                <meshStandardMaterial
                  color={station.color}
                  emissive={station.color}
                  emissiveIntensity={1.1}
                  transparent
                  opacity={0.8}
                />
              </mesh>
            ))}
            <mesh position={[0, -0.35, 0.06]}>
              <boxGeometry args={[1.35, 0.16, 0.05]} />
              <meshStandardMaterial color="#85E6FF" emissive="#85E6FF" emissiveIntensity={1.5} />
            </mesh>
          </group>
        )}

        {station.id === 'design' && (
          // Visual art crystal & frame materialising
          <group>
            <mesh>
              <octahedronGeometry args={[0.55, 0]} />
              <meshStandardMaterial
                color={station.color}
                emissive={station.color}
                emissiveIntensity={1.4}
                wireframe={false}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh rotation={[0.4, 0.4, 0]}>
              <torusGeometry args={[0.8, 0.035, 10, 32]} />
              <meshStandardMaterial color="#E98BC4" emissive="#E98BC4" emissiveIntensity={1.6} />
            </mesh>
          </group>
        )}
      </group>

      <Html position={[0, 2.55, 0]} center distanceFactor={11} style={{ pointerEvents: 'none' }}>
        <div
          className="glass-pill"
          style={{
            padding: '6px 14px',
            fontSize: '12px',
            fontWeight: 700,
            borderColor: hovered ? station.color : 'var(--stroke)',
            whiteSpace: 'nowrap',
          }}
        >
          {station.label}
        </div>
      </Html>
    </group>
  );
}
