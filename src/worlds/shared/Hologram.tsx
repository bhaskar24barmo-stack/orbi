import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, useTexture } from '@react-three/drei';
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

  const [ref1Tex, ref2Tex, cutoutTex] = useTexture([
    '/mascot/orbi-reference-1.png',
    '/mascot/orbi-reference-2.jpg',
    '/mascot/orbi-cutout.png',
  ]);

  ref1Tex.colorSpace = THREE.SRGBColorSpace;
  ref2Tex.colorSpace = THREE.SRGBColorSpace;
  cutoutTex.colorSpace = THREE.SRGBColorSpace;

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

      {/* Station-specific Animated Demo Hologram with Real Image Previews */}
      <group ref={holoRef} position={[0, 1.45, 0]}>
        {station.id === 'app' && (
          <group>
            <mesh>
              <boxGeometry args={[0.88, 1.42, 0.08]} />
              <meshStandardMaterial
                color="#141129"
                emissive={station.color}
                emissiveIntensity={0.45}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, 0.26, 0.05]}>
              <planeGeometry args={[0.66, 0.62]} />
              <meshBasicMaterial map={cutoutTex} transparent />
            </mesh>
            {[-0.22, -0.46].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0.06]}>
                <boxGeometry args={[0.64, 0.16, 0.03]} />
                <meshStandardMaterial
                  color="#85E6FF"
                  emissive="#85E6FF"
                  emissiveIntensity={1.2}
                />
              </mesh>
            ))}
          </group>
        )}

        {station.id === 'website' && (
          <group>
            <mesh>
              <boxGeometry args={[1.5, 1.0, 0.06]} />
              <meshStandardMaterial
                color="#0C1B24"
                emissive={station.color}
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh position={[-0.32, 0.08, 0.04]}>
              <planeGeometry args={[0.66, 0.66]} />
              <meshBasicMaterial map={ref2Tex} />
            </mesh>
            <mesh position={[0.38, 0.22, 0.05]}>
              <boxGeometry args={[0.52, 0.22, 0.03]} />
              <meshStandardMaterial color="#85E6FF" emissive="#85E6FF" emissiveIntensity={1.2} />
            </mesh>
            <mesh position={[0.38, -0.14, 0.05]}>
              <boxGeometry args={[0.52, 0.34, 0.03]} />
              <meshStandardMaterial color="#E98BC4" emissive="#E98BC4" emissiveIntensity={1.0} />
            </mesh>
          </group>
        )}

        {station.id === 'video' && (
          <group>
            {[
              { x: -0.48, tex: ref1Tex },
              { x: 0, tex: cutoutTex },
              { x: 0.48, tex: ref2Tex },
            ].map((frame, idx) => (
              <group key={idx} position={[frame.x, 0.14, idx * 0.03]}>
                <mesh>
                  <boxGeometry args={[0.42, 0.56, 0.04]} />
                  <meshStandardMaterial color="#1A102E" emissive={station.color} emissiveIntensity={0.5} />
                </mesh>
                <mesh position={[0, 0, 0.025]}>
                  <planeGeometry args={[0.36, 0.48]} />
                  <meshBasicMaterial map={frame.tex} transparent />
                </mesh>
              </group>
            ))}
            <mesh position={[0, -0.35, 0.06]}>
              <boxGeometry args={[1.38, 0.16, 0.05]} />
              <meshStandardMaterial color="#85E6FF" emissive="#85E6FF" emissiveIntensity={1.5} />
            </mesh>
          </group>
        )}

        {station.id === 'design' && (
          <group>
            <mesh>
              <boxGeometry args={[1.15, 1.35, 0.06]} />
              <meshStandardMaterial color="#15132B" emissive={station.color} emissiveIntensity={0.45} />
            </mesh>
            <mesh position={[0, 0, 0.04]}>
              <planeGeometry args={[1.02, 1.22]} />
              <meshBasicMaterial map={ref1Tex} />
            </mesh>
            <mesh rotation={[0.35, 0.35, 0]}>
              <torusGeometry args={[0.88, 0.03, 10, 32]} />
              <meshStandardMaterial color="#E98BC4" emissive="#E98BC4" emissiveIntensity={1.5} />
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
