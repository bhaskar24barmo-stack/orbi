import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { LearningPath } from '../../data/learningPaths';
import { useOrbiStore } from '../../core/store';

interface PlanetProps {
  path: LearningPath;
  index: number;
  isActive: boolean;
  onSelect: (path: LearningPath) => void;
}

export function Planet({ path, index, isActive, onSelect }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const tier = useOrbiStore((s) => s.qualityTier);
  const segs = tier === 'lite' ? 18 : 32;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetScale = hovered ? 1.08 : isActive ? 1.04 : 1.0;

    if (groupRef.current) {
      const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, dt);
      groupRef.current.scale.setScalar(s);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y += dt * 0.7;
      orbitRef.current.rotation.z += dt * 0.18;
    }
  });

  const handleOver = () => {
    setHovered(true);
    const store = useOrbiStore.getState();
    store.setHoveredLabel(`${path.title} · Click to open`, true);
    store.setOrbiClip('react');
  };

  const handleOut = () => {
    setHovered(false);
    const store = useOrbiStore.getState();
    store.setHoveredLabel(null, false);
  };

  return (
    <group
      ref={groupRef}
      position={path.planetPosition}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(path);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        handleOver();
      }}
      onPointerOut={handleOut}
    >
      {/* Core planet unique by index */}
      {index === 0 && (
        // 1. AI Fundamentals: crystal brain-planet with cyan veins
        <group ref={coreRef as unknown as React.RefObject<THREE.Group>}>
          <mesh>
            <icosahedronGeometry args={[1.45, 2]} />
            <meshStandardMaterial
              color="#1A1542"
              emissive={path.color}
              emissiveIntensity={hovered ? 0.9 : 0.45}
              roughness={0.2}
              metalness={0.5}
              flatShading
            />
          </mesh>
          <mesh scale={1.03}>
            <icosahedronGeometry args={[1.45, 2]} />
            <meshBasicMaterial color={path.accent} wireframe transparent opacity={0.45} />
          </mesh>
        </group>
      )}

      {index === 1 && (
        // 2. AI Tools: metallic orange-gold gear planet
        <group>
          <mesh ref={coreRef}>
            <sphereGeometry args={[1.38, segs, segs]} />
            <meshStandardMaterial
              color={path.color}
              emissive="#B45309"
              emissiveIntensity={hovered ? 0.7 : 0.35}
              metalness={0.82}
              roughness={0.25}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
            <torusGeometry args={[2.0, 0.14, 8, 12]} />
            <meshStandardMaterial color={path.accent} metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      )}

      {index === 2 && (
        // 3. Build Apps: glass planet with floating app tiles
        <group>
          <mesh ref={coreRef}>
            <sphereGeometry args={[1.4, segs, segs]} />
            <meshPhysicalMaterial
              color={path.color}
              emissive={path.color}
              emissiveIntensity={hovered ? 0.75 : 0.38}
              roughness={0.12}
              metalness={0.15}
              transmission={0.35}
              thickness={1.2}
            />
          </mesh>
        </group>
      )}

      {index === 3 && (
        // 4. Build Websites: green-teal wireframe grid planet
        <group>
          <mesh ref={coreRef}>
            <sphereGeometry args={[1.38, segs, segs]} />
            <meshStandardMaterial
              color="#064E3B"
              emissive={path.color}
              emissiveIntensity={hovered ? 0.8 : 0.4}
              roughness={0.3}
            />
          </mesh>
          <mesh scale={1.06}>
            <sphereGeometry args={[1.38, 14, 14]} />
            <meshBasicMaterial color={path.accent} wireframe transparent opacity={0.55} />
          </mesh>
        </group>
      )}

      {index === 4 && (
        // 5. AI Video: red-magenta planet with film-strip ring
        <group>
          <mesh ref={coreRef}>
            <sphereGeometry args={[1.38, segs, segs]} />
            <meshStandardMaterial
              color={path.color}
              emissive="#9D174D"
              emissiveIntensity={hovered ? 0.85 : 0.4}
              roughness={0.28}
              metalness={0.3}
            />
          </mesh>
          <mesh rotation={[1.15, 0.35, 0]}>
            <torusGeometry args={[2.1, 0.22, 6, 32]} />
            <meshStandardMaterial
              color="#1F102E"
              emissive={path.accent}
              emissiveIntensity={0.6}
              roughness={0.3}
            />
          </mesh>
        </group>
      )}

      {index === 5 && (
        // 6. AI Images & Design: paint-swirl planet
        <group>
          <mesh ref={coreRef}>
            <torusKnotGeometry args={[0.92, 0.36, 96, 18]} />
            <meshStandardMaterial
              color={path.color}
              emissive={path.accent}
              emissiveIntensity={hovered ? 0.95 : 0.5}
              roughness={0.18}
              metalness={0.45}
            />
          </mesh>
        </group>
      )}

      {/* Orbiting satellites */}
      <group ref={orbitRef}>
        {[0, 1, 2].map((sat) => {
          const angle = (sat / 3) * Math.PI * 2;
          return (
            <mesh
              key={sat}
              position={[Math.cos(angle) * 2.35, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 2.35]}
            >
              {index === 2 || index === 3 ? (
                <boxGeometry args={[0.28, 0.2, 0.06]} />
              ) : (
                <sphereGeometry args={[0.14, 12, 12]} />
              )}
              <meshStandardMaterial
                color={path.accent}
                emissive={path.accent}
                emissiveIntensity={1.5}
              />
            </mesh>
          );
        })}
      </group>

      {/* Floating planet label when active or hovered */}
      {(isActive || hovered) && (
        <Html position={[0, 2.25, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}>
          <div
            className="glass-card"
            style={{
              padding: '10px 16px',
              minWidth: '210px',
              textAlign: 'center',
              borderColor: path.color,
              boxShadow: `0 10px 30px ${path.color}44`,
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: path.accent,
                textTransform: 'uppercase',
              }}
            >
              {path.level} · {path.lessonCount} lessons
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 700,
                marginTop: '2px',
              }}
            >
              {path.title}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Click to open lessons
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
