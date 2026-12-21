import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { useOrbiStore, type OrbiClip } from '../core/store';
import {
  createCharacterAnimState,
  stepCharacterAnim,
  validateGLBContract,
} from './CharacterAnimation';

interface OrbiGLBProps {
  url: string;
  clip?: OrbiClip;
  scale?: number;
  onInvalid?: () => void;
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

export function OrbiGLB({
  url,
  clip: propClip,
  scale = 1,
  onInvalid,
  onClick,
  onPointerOver,
  onPointerOut,
}: OrbiGLBProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions, names } = useAnimations(animations, groupRef);
  const animState = useMemo(() => createCharacterAnimState(), []);
  const currentActionRef = useRef<string | null>(null);

  // Collect morph targets & validate GLB contract
  const morphMeshes = useMemo(() => {
    const meshes: THREE.Mesh[] = [];
    const morphNames = new Set<string>();
    scene.traverse((obj: THREE.Object3D) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        if (m.morphTargetDictionary) {
          meshes.push(m);
          Object.keys(m.morphTargetDictionary).forEach((k) => morphNames.add(k));
        }
      }
    });
    const check = validateGLBContract(names, Array.from(morphNames));
    if (!check.valid) {
      console.warn('[OrbiGLB] Contract check failed, falling back to Tier 2:', check);
      onInvalid?.();
    }
    return meshes;
  }, [scene, names, onInvalid]);

  useEffect(() => {
    const activeClip = propClip ?? 'idle';
    if (actions[activeClip] && currentActionRef.current !== activeClip) {
      if (currentActionRef.current && actions[currentActionRef.current]) {
        actions[currentActionRef.current]?.fadeOut(0.25);
      }
      actions[activeClip]?.reset().fadeIn(0.25).play();
      currentActionRef.current = activeClip;
    }
  }, [actions, propClip]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useOrbiStore.getState();
    const activeClip = propClip ?? store.orbiClip;
    stepCharacterAnim(animState, activeClip, store.jawOpen, store.paused, dt);

    if (actions[activeClip] && currentActionRef.current !== activeClip) {
      if (currentActionRef.current && actions[currentActionRef.current]) {
        actions[currentActionRef.current]?.fadeOut(0.25);
      }
      actions[activeClip]?.reset().fadeIn(0.25).play();
      currentActionRef.current = activeClip;
    }

    for (const mesh of morphMeshes) {
      const dict = mesh.morphTargetDictionary;
      const infl = mesh.morphTargetInfluences;
      if (!dict || !infl) continue;
      for (const [k, v] of Object.entries(animState.morphs)) {
        const idx = dict[k];
        if (idx !== undefined) infl[idx] = v;
      }
    }
  });

  return (
    <group
      ref={groupRef}
      scale={scale}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      <primitive object={scene} />
    </group>
  );
}
