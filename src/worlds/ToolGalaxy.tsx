import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { AI_TOOLS, type ToolDestination } from '../data/tools';
import { useOrbiStore } from '../core/store';
import { PortalRing } from './shared/PortalRing';

function ToolSatellite({
  tool,
  index,
  total,
  onSelect,
}: {
  tool: ToolDestination;
  index: number;
  total: number;
  onSelect: (t: ToolDestination) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const angle = (index / total) * Math.PI * 2;
  const radius = 5.4;
  const pos: [number, number, number] = [
    Math.cos(angle) * radius,
    Math.sin(angle * 2) * 0.7,
    Math.sin(angle) * radius,
  ];

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.8;
      meshRef.current.rotation.x += dt * 0.35;
      const s = THREE.MathUtils.damp(meshRef.current.scale.x, hovered ? 1.28 : 1.0, 8, dt);
      meshRef.current.scale.setScalar(s);
    }
  });

  return (
    <group
      position={pos}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(tool);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        useOrbiStore.getState().setHoveredLabel(`${tool.name}: ${tool.helpsWith}`, true);
      }}
      onPointerOut={() => {
        setHovered(false);
        useOrbiStore.getState().setHoveredLabel(null, false);
      }}
    >
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial
          color={tool.color}
          emissive={tool.color}
          emissiveIntensity={hovered ? 1.4 : 0.6}
          roughness={0.25}
          metalness={0.45}
        />
      </mesh>
      <Html position={[0, 1.1, 0]} center distanceFactor={11} style={{ pointerEvents: 'none' }}>
        <div
          className="glass-pill"
          style={{
            padding: '5px 12px',
            fontSize: '11px',
            fontWeight: 700,
            borderColor: hovered ? tool.color : 'var(--stroke)',
            whiteSpace: 'nowrap',
          }}
        >
          {tool.name}
        </div>
      </Html>
    </group>
  );
}

export function ToolGalaxy() {
  const ringRef = useRef<THREE.Group>(null);
  const openModal = useOrbiStore((s) => s.openModal);
  const paused = useOrbiStore((s) => s.paused);

  useFrame((_, delta) => {
    if (!paused && ringRef.current) {
      ringRef.current.rotation.y += Math.min(delta, 0.05) * 0.12;
    }
  });

  return (
    <group>
      <group position={[0, 0.4, -138]}>
        {/* Central Glowing Core */}
        <mesh>
          <sphereGeometry args={[1.15, 28, 28]} />
          <meshStandardMaterial
            color="#2BB8F0"
            emissive="#2BB8F0"
            emissiveIntensity={1.6}
            roughness={0.15}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[5.4, 0.03, 10, 64]} />
          <meshBasicMaterial color="#85E6FF" transparent opacity={0.35} />
        </mesh>

        <group ref={ringRef}>
          {AI_TOOLS.map((tool, i) => (
            <ToolSatellite
              key={tool.id}
              tool={tool}
              index={i}
              total={AI_TOOLS.length}
              onSelect={(t) => openModal({ type: 'tool', tool: t })}
            />
          ))}
        </group>
      </group>

      {/* Portal tunnel to The Future */}
      <PortalRing
        position={[0, 1.2, -153]}
        radius={4.2}
        color="#F59E0B"
        secondaryColor="#2BB8F0"
        irisOpen={1}
        speedLines
      />
    </group>
  );
}
