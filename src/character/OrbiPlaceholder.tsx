import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useOrbiStore, type OrbiClip } from '../core/store';
import { createCharacterAnimState, stepCharacterAnim } from './CharacterAnimation';

interface OrbiMascotProps {
  clip?: OrbiClip;
  scale?: number;
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

/**
 * Tier 3 procedural placeholder mascot (docs/01 & docs/08).
 * Exposes the exact same clip & morph contract as Tier 1/2.
 */
export function OrbiPlaceholder({
  clip: propClip,
  scale = 1,
  onClick,
  onPointerOver,
  onPointerOut,
}: OrbiMascotProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const armRRef = useRef<THREE.Group>(null);
  const armLRef = useRef<THREE.Group>(null);
  const jawRef = useRef<THREE.Mesh>(null);
  const eyeLRef = useRef<THREE.Group>(null);
  const tentaclesRef = useRef<THREE.Group>(null);

  const animState = useMemo(() => createCharacterAnimState(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useOrbiStore.getState();
    const activeClip = propClip ?? store.orbiClip;
    stepCharacterAnim(animState, activeClip, store.jawOpen, store.paused, dt);

    const t = animState.elapsed;
    const root = rootRef.current;
    if (!root) return;

    // Clip-driven body motion
    const bobAmp = activeClip === 'walk' ? 0.12 : activeClip === 'float' ? 0.1 : 0.05;
    const bobFreq = activeClip === 'walk' ? 5.2 : 2.1;
    root.position.y = Math.sin(t * bobFreq) * bobAmp;

    if (animState.reactTimer > 0) {
      const s = 1 + Math.sin((animState.reactTimer / 0.45) * Math.PI) * 0.14;
      root.scale.set(scale * s, scale * (2 - s), scale * s);
    } else {
      root.scale.setScalar(scale);
    }

    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * 1.4) * 0.05;
      headRef.current.rotation.x = activeClip === 'speak' ? Math.sin(t * 6) * 0.04 : 0;
    }

    if (armRRef.current) {
      if (activeClip === 'wave') {
        armRRef.current.rotation.z = 0.6 + Math.sin(t * 8) * 0.35;
      } else if (activeClip === 'thumbsup') {
        armRRef.current.rotation.z = 0.8 + Math.sin(t * 3) * 0.08;
      } else {
        armRRef.current.rotation.z = 0.45 + Math.sin(t * 2) * 0.06;
      }
    }

    if (armLRef.current) {
      if (activeClip === 'point') {
        armLRef.current.rotation.z = -1.1;
        armLRef.current.rotation.x = -0.35;
      } else {
        armLRef.current.rotation.z = -0.35 + Math.cos(t * 2) * 0.08;
        armLRef.current.rotation.x = 0;
      }
    }

    if (jawRef.current) {
      jawRef.current.scale.y = 0.45 + animState.morphs.jawOpen * 1.1;
    }

    if (eyeLRef.current) {
      eyeLRef.current.scale.y = Math.max(0.08, 1 - animState.morphs.blinkL * 0.92);
    }

    if (tentaclesRef.current) {
      tentaclesRef.current.children.forEach((child, idx) => {
        const phase = t * (activeClip === 'walk' ? 5.5 : 2.2) + idx * 1.3;
        child.rotation.z = Math.sin(phase) * 0.14;
        child.rotation.x = Math.cos(phase * 0.8) * 0.1;
      });
    }
  });

  return (
    <group
      ref={rootRef}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      {/* Head + Cap + Face */}
      <group ref={headRef} position={[0, 0.55, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshStandardMaterial color="#6D3FE0" roughness={0.28} metalness={0.08} />
        </mesh>

        {/* Big Left Eye */}
        <group ref={eyeLRef} position={[-0.18, 0.05, 0.45]}>
          <mesh>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <sphereGeometry args={[0.08, 20, 20]} />
            <meshStandardMaterial color="#1E88E5" roughness={0.15} />
          </mesh>
          <mesh position={[0.02, 0.02, 0.13]}>
            <sphereGeometry args={[0.035, 16, 16]} />
            <meshStandardMaterial color="#090817" />
          </mesh>
        </group>

        {/* Winking Right Eye */}
        <mesh position={[0.18, 0.05, 0.47]} rotation={[0, 0, -0.15]}>
          <torusGeometry args={[0.08, 0.022, 12, 24, Math.PI]} />
          <meshStandardMaterial color="#1A1035" />
        </mesh>

        {/* Thin Grey-Metal Round Glasses */}
        <group position={[0, 0.05, 0.5]}>
          <mesh position={[-0.18, 0, 0]}>
            <torusGeometry args={[0.16, 0.015, 12, 32]} />
            <meshStandardMaterial color="#A0A8B8" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.18, 0, 0]}>
            <torusGeometry args={[0.16, 0.015, 12, 32]} />
            <meshStandardMaterial color="#A0A8B8" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.01, 0.01, 0.08, 8]} />
            <meshStandardMaterial color="#A0A8B8" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>

        {/* Smiling Mouth */}
        <mesh ref={jawRef} position={[0, -0.18, 0.47]}>
          <sphereGeometry args={[0.12, 18, 18]} />
          <meshStandardMaterial color="#D9465F" roughness={0.4} />
        </mesh>

        {/* Backwards Black Baseball Cap + Glowing Cyan O Ring */}
        <group position={[0, 0.24, -0.04]} rotation={[-0.18, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.51, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color="#0B0B12" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.02, -0.45]} rotation={[0.2, 0, 0]} scale={[1.1, 0.22, 1.1]}>
            <cylinderGeometry args={[0.32, 0.36, 0.14, 24]} />
            <meshStandardMaterial color="#0B0B12" roughness={0.75} />
          </mesh>
          {/* Glowing Cyan O Ring */}
          <mesh position={[0, 0.22, 0.44]}>
            <torusGeometry args={[0.11, 0.028, 14, 32]} />
            <meshStandardMaterial
              color="#2BB8F0"
              emissive="#2BB8F0"
              emissiveIntensity={2.2}
              roughness={0.2}
            />
          </mesh>
        </group>
      </group>

      {/* Black Hoodie Torso + Cyan Drawstrings */}
      <group position={[0, -0.08, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.38, 0.32, 16, 24]} />
          <meshStandardMaterial color="#0B0B12" roughness={0.8} />
        </mesh>
        {/* Cyan Orbi Chest Emblem */}
        <mesh position={[0, 0.08, 0.38]}>
          <torusGeometry args={[0.09, 0.02, 12, 28]} />
          <meshStandardMaterial
            color="#2BB8F0"
            emissive="#2BB8F0"
            emissiveIntensity={1.6}
          />
        </mesh>
        {/* Drawstrings */}
        <mesh position={[-0.09, 0.05, 0.39]}>
          <cylinderGeometry args={[0.014, 0.014, 0.24, 8]} />
          <meshStandardMaterial color="#2BB8F0" emissive="#2BB8F0" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.09, 0.05, 0.39]}>
          <cylinderGeometry args={[0.014, 0.014, 0.24, 8]} />
          <meshStandardMaterial color="#2BB8F0" emissive="#2BB8F0" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Right Arm (Thumbs-up / Wave) */}
      <group ref={armRRef} position={[0.45, 0.04, 0.08]}>
        <mesh position={[0.14, 0.08, 0]} rotation={[0, 0, -0.6]}>
          <capsuleGeometry args={[0.09, 0.26, 10, 16]} />
          <meshStandardMaterial color="#0B0B12" roughness={0.8} />
        </mesh>
        <mesh position={[0.26, 0.2, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color="#6D3FE0" roughness={0.3} />
        </mesh>
      </group>

      {/* Left Arm (Point) */}
      <group ref={armLRef} position={[-0.45, 0.02, 0.08]}>
        <mesh position={[-0.14, -0.04, 0]} rotation={[0, 0, 0.5]}>
          <capsuleGeometry args={[0.09, 0.24, 10, 16]} />
          <meshStandardMaterial color="#0B0B12" roughness={0.8} />
        </mesh>
        <mesh position={[-0.25, -0.12, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#6D3FE0" roughness={0.3} />
        </mesh>
      </group>

      {/* Four Lower Tentacles with Pink Suckers */}
      <group ref={tentaclesRef} position={[0, -0.45, 0]}>
        {[
          [-0.28, -0.12, 0.12],
          [-0.1, -0.16, -0.08],
          [0.1, -0.16, 0.1],
          [0.28, -0.12, -0.06],
        ].map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <capsuleGeometry args={[0.09, 0.34, 10, 16]} />
              <meshStandardMaterial color="#6D3FE0" roughness={0.3} />
            </mesh>
            <mesh position={[0, -0.08, 0.08]}>
              <sphereGeometry args={[0.036, 10, 10]} />
              <meshStandardMaterial color="#E98BC4" roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.2, 0.07]}>
              <sphereGeometry args={[0.03, 10, 10]} />
              <meshStandardMaterial color="#E98BC4" roughness={0.25} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
