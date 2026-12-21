import { Suspense, useEffect, useState, useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useOrbiStore, type OrbiClip } from '../core/store';
import { getProgress } from '../core/ScrollController';
import { cameraAt, lookAtProgress } from '../core/CameraController';
import { OrbiImageSculpt } from './OrbiImageSculpt';
import { OrbiPlaceholder } from './OrbiPlaceholder';
import { OrbiGLB } from './OrbiGLB';
import { LEARNING_PATHS } from '../data/learningPaths';

/**
 * Places Orbi along the journey path, orients him toward camera/targets,
 * and selects Tier 1 (GLB) -> Tier 2 (Image-sculpted) -> Tier 3 (Procedural).
 */
export function CharacterController() {
  const [glbAvailable, setGlbAvailable] = useState(false);
  const [glbValid, setGlbValid] = useState(true);
  const groupRef = useRef<THREE.Group>(null);

  const camPos = useMemo(() => new THREE.Vector3(), []);
  const lookPos = useMemo(() => new THREE.Vector3(), []);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const { size } = useThree();

  // Probe optional /models/orbi.glb once on mount
  useEffect(() => {
    let mounted = true;
    fetch('/models/orbi.glb', { method: 'HEAD' })
      .then((res) => {
        if (mounted && res.ok) {
          const ct = res.headers.get('content-type') || '';
          if (!ct.includes('text/html')) {
            setGlbAvailable(true);
          }
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useOrbiStore.getState();
    const g = groupRef.current;
    if (!g) return;

    const p = getProgress();
    cameraAt(p, camPos);
    lookAtProgress(p, lookPos);

    const isPortrait = size.width < size.height;

    if (!store.entered) {
      // Waiting inside/behind the portal before Enter click
      desiredPos.set(0, -0.1, -1.8);
    } else if (store.inLandingMode) {
      // Landing finale: Orbi stands right of hero text in view
      const dir = lookPos.clone().sub(camPos).normalize();
      const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      desiredPos
        .copy(camPos)
        .addScaledVector(dir, isPortrait ? 5.2 : 4.6)
        .addScaledVector(right, isPortrait ? 0 : 1.55);
      desiredPos.y = camPos.y - (isPortrait ? 0.5 : 0.15);
    } else if (p < 0.12) {
      // World 01: emerges from portal at z=0, then leads into tunnel
      desiredPos.set(
        Math.sin(p * 20) * 0.6,
        0.05,
        THREE.MathUtils.lerp(1.2, -7.5, p / 0.12)
      );
    } else if (p >= 0.12 && p < 0.40) {
      // World 02: hovers beside the active planet
      const idx = Math.max(0, Math.min(5, store.activePlanetIndex));
      const planet = LEARNING_PATHS[idx];
      const px = planet.planetPosition[0];
      desiredPos.set(
        px > 0 ? px - 2.3 : px + 2.3,
        planet.planetPosition[1] + 0.1,
        planet.planetPosition[2] + 1.8
      );
    } else {
      // Worlds 03–06: flies alongside the camera slightly to the side
      const dir = lookPos.clone().sub(camPos).normalize();
      const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      const sideOffset = p >= 0.40 && p < 0.55 ? -1.4 : 1.45;
      desiredPos
        .copy(camPos)
        .addScaledVector(dir, 4.4)
        .addScaledVector(right, sideOffset);
      desiredPos.y = camPos.y - 0.35;
    }

    g.position.x = THREE.MathUtils.damp(g.position.x, desiredPos.x, 5.5, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, desiredPos.y, 5.5, dt);
    g.position.z = THREE.MathUtils.damp(g.position.z, desiredPos.z, 5.5, dt);

    // Orient toward camera
    const targetLook = new THREE.Vector3(camPos.x, g.position.y, camPos.z);
    g.lookAt(targetLook);

    // Automatic clip state machine based on world + speech
    let nextClip: OrbiClip = 'float';
    if (!store.entered) {
      nextClip = 'idle';
    } else if (store.portalOpening) {
      nextClip = 'wave';
    } else if (store.inLandingMode) {
      nextClip = store.isSpeaking ? 'speak' : 'thumbsup';
    } else if (p >= 0.40 && p < 0.55) {
      nextClip = 'walk';
    } else if (p >= 0.12 && p < 0.40) {
      nextClip = store.isSpeaking ? 'speak' : 'point';
    } else if (p >= 0.92) {
      nextClip = 'thumbsup';
    } else if (store.isSpeaking) {
      nextClip = 'speak';
    }

    if (store.orbiClip !== nextClip && store.orbiClip !== 'react') {
      store.setOrbiClip(nextClip);
    }
  });

  const handleReact = () => {
    const store = useOrbiStore.getState();
    store.setOrbiClip('react');
    window.setTimeout(() => {
      if (useOrbiStore.getState().orbiClip === 'react') {
        useOrbiStore.getState().setOrbiClip('idle');
      }
    }, 550);
  };

  return (
    <group ref={groupRef}>
      <Suspense fallback={<OrbiPlaceholder scale={0.9} />}>
        {glbAvailable && glbValid ? (
          <OrbiGLB
            url="/models/orbi.glb"
            scale={0.95}
            onInvalid={() => setGlbValid(false)}
            onClick={handleReact}
            onPointerOver={() => useOrbiStore.getState().setHoveredLabel('Orbi', true)}
            onPointerOut={() => useOrbiStore.getState().setHoveredLabel(null, false)}
          />
        ) : (
          <OrbiImageSculpt
            scale={0.95}
            onClick={handleReact}
            onPointerOver={() => useOrbiStore.getState().setHoveredLabel('Orbi', true)}
            onPointerOut={() => useOrbiStore.getState().setHoveredLabel(null, false)}
          />
        )}
      </Suspense>
    </group>
  );
}
