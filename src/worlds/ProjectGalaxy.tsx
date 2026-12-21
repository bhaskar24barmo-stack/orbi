import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS, type ProjectShowcase } from '../data/projects';
import { useOrbiStore } from '../core/store';
import { PortalRing } from './shared/PortalRing';

function ProjectMonolith({
  project,
  texture,
  onSelect,
}: {
  project: ProjectShowcase;
  texture: THREE.Texture;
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
          opacity={0.88}
        />
      </mesh>
      {/* Real Image Preview Screen on Top Half of Monolith */}
      <mesh position={[0, 0.68, 0.1]}>
        <planeGeometry args={[2.1, 1.45]} />
        <meshBasicMaterial map={texture} transparent />
      </mesh>
      {/* Glowing Frame */}
      <mesh>
        <boxGeometry args={[2.58, 3.38, 0.14]} />
        <meshBasicMaterial color={project.color} wireframe transparent opacity={0.45} />
      </mesh>

      <Html position={[0, -0.78, 0.14]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            width: '215px',
            padding: '12px',
            textAlign: 'left',
            color: '#F8F6FF',
            background: 'rgba(9, 8, 23, 0.72)',
            borderRadius: '12px',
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
              fontSize: '16px',
              fontWeight: 700,
              marginTop: '3px',
            }}
          >
            {project.title}
          </div>
          <p style={{ fontSize: '11.5px', color: '#CCC6E8', lineHeight: 1.4, margin: '6px 0 8px' }}>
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
  const [cutoutTex, ref1Tex, ref2Tex] = useTexture([
    '/mascot/orbi-cutout.png',
    '/mascot/orbi-reference-1.png',
    '/mascot/orbi-reference-2.jpg',
  ]);

  cutoutTex.colorSpace = THREE.SRGBColorSpace;
  ref1Tex.colorSpace = THREE.SRGBColorSpace;
  ref2Tex.colorSpace = THREE.SRGBColorSpace;

  const textures = [cutoutTex, ref1Tex, ref2Tex];

  return (
    <group>
      {PROJECTS.map((project, idx) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          texture={textures[idx % textures.length]}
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
