import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS, type ProjectShowcase } from '../data/projects';
import { useOrbiStore } from '../core/store';
import { PortalRing } from './shared/PortalRing';

function ProjectMonolith({
  project,
  onSelect,
}: {
  project: ProjectShowcase;
  onSelect: (p: ProjectShowcase) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.position.y =
      project.position[1] + Math.sin(t * 1.5 + project.position[0]) * 0.14;

    const targetTiltX = hovered ? -state.pointer.y * 0.18 : 0;
    const targetTiltY = hovered ? state.pointer.x * 0.22 : Math.sin(t * 0.6) * 0.08;

    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetTiltX, 6, dt);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetTiltY, 6, dt);

    const s = THREE.MathUtils.damp(groupRef.current.scale.x, hovered ? 1.07 : 1.0, 8, dt);
    groupRef.current.scale.setScalar(s);
  });

  return (
    <group
      ref={groupRef}
      position={project.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(project);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        useOrbiStore.getState().setHoveredLabel(project.title, true);
      }}
      onPointerOut={() => {
        setHovered(false);
        useOrbiStore.getState().setHoveredLabel(null, false);
      }}
    >
      {/* 3D Glass Monolith */}
      <mesh>
        <boxGeometry args={[2.5, 3.3, 0.18]} />
        <meshPhysicalMaterial
          color="#171230"
          emissive={project.color}
          emissiveIntensity={hovered ? 0.45 : 0.2}
          roughness={0.14}
          metalness={0.2}
          transparent
          opacity={0.86}
        />
      </mesh>
      {/* Glowing Frame */}
      <mesh>
        <boxGeometry args={[2.58, 3.38, 0.14]} />
        <meshBasicMaterial color={project.color} wireframe transparent opacity={0.45} />
      </mesh>

      <Html position={[0, 0, 0.14]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            width: '210px',
            padding: '14px',
            textAlign: 'left',
            color: '#F8F6FF',
          }}
        >
          <div
            style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: project.color,
              textTransform: 'uppercase',
            }}
          >
            Project Showcase
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              fontWeight: 700,
              marginTop: '4px',
            }}
          >
            {project.title}
          </div>
          <p style={{ fontSize: '12px', color: '#CCC6E8', lineHeight: 1.45, margin: '8px 0 10px' }}>
            {project.description}
          </p>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#85E6FF' }}>
            Click for details →
          </span>
        </div>
      </Html>
    </group>
  );
}

export function ProjectGalaxy() {
  const openModal = useOrbiStore((s) => s.openModal);

  return (
    <group>
      {PROJECTS.map((project) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          onSelect={(p) => openModal({ type: 'project', project: p })}
        />
      ))}

      {/* Portal tunnel to AI Tool Galaxy */}
      <PortalRing
        position={[0, 1.0, -123]}
        radius={4.2}
        color="#2BB8F0"
        secondaryColor="#EC4899"
        irisOpen={1}
        speedLines
      />
    </group>
  );
}
