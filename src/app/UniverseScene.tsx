import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { useOrbiStore } from '../core/store';
import { getProgress } from '../core/ScrollController';
import { worldAtProgress } from '../data/journey';
import { CameraController } from '../core/CameraController';
import { CharacterController } from '../character/CharacterController';
import { Starfield } from '../worlds/shared/Starfield';
import { Nebula } from '../worlds/shared/Nebula';
import { PortalScene } from '../worlds/PortalScene';
import { LearningGalaxy } from '../worlds/LearningGalaxy';
import { CreationLab } from '../worlds/CreationLab';
import { ProjectGalaxy } from '../worlds/ProjectGalaxy';
import { ToolGalaxy } from '../worlds/ToolGalaxy';
import { FutureWorld } from '../worlds/FutureWorld';

function DynamicEnvironment() {
  const fogRef = useRef<THREE.FogExp2>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const targetFog = useMemo(() => new THREE.Color('#090817'), []);
  const targetKey = useMemo(() => new THREE.Color('#2BB8F0'), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = getProgress();
    const world = worldAtProgress(p);

    targetFog.set(world.fogColor);
    targetKey.set(world.keyColor);

    if (fogRef.current) {
      fogRef.current.color.lerp(targetFog, dt * 3.5);
    }
    if (state.scene.background instanceof THREE.Color) {
      state.scene.background.lerp(targetFog, dt * 3.5);
    }
    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetKey, dt * 3.5);
      keyLightRef.current.position.copy(state.camera.position).add(new THREE.Vector3(2, 3, -4));
    }
  });

  return (
    <>
      <color attach="background" args={['#090817']} />
      <fogExp2 ref={fogRef} attach="fog" args={['#090817', 0.022]} />
      <ambientLight intensity={0.65} color="#C4B5FD" />
      <directionalLight position={[6, 10, 8]} intensity={1.3} color="#FFFFFF" />
      <pointLight ref={keyLightRef} intensity={2.2} distance={32} color="#2BB8F0" />
    </>
  );
}

function WorldContent() {
  const progress = useOrbiStore((s) => s.progress);
  const qualityTier = useOrbiStore((s) => s.qualityTier);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);

  const showPortal = progress < 0.22;
  const showLearning = (progress >= 0.04 && progress < 0.50) || inLandingMode;
  const showLab = progress >= 0.30 && progress < 0.65;
  const showProjects = progress >= 0.45 && progress < 0.80;
  const showTools = progress >= 0.60 && progress < 0.94;
  const showFuture = progress >= 0.76 || inLandingMode;

  return (
    <>
      <DynamicEnvironment />
      <Starfield />
      <Nebula />

      {showPortal && <PortalScene />}
      {showLearning && <LearningGalaxy />}
      {showLab && <CreationLab />}
      {showProjects && <ProjectGalaxy />}
      {showTools && <ToolGalaxy />}
      {showFuture && <FutureWorld />}

      <CharacterController />
      <CameraController />

      {qualityTier !== 'lite' && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={qualityTier === 'high' ? 0.85 : 0.55}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.3}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.18} darkness={0.45} />
        </EffectComposer>
      )}
    </>
  );
}

export function UniverseScene() {
  const qualityTier = useOrbiStore((s) => s.qualityTier);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const activeModal = useOrbiStore((s) => s.activeModal);

  const dpr: [number, number] =
    qualityTier === 'high' ? [1, 2] : qualityTier === 'mid' ? [1, 1.5] : [1, 1];

  return (
    <div className={`universe-canvas-wrap ${inLandingMode ? 'landing-backdrop' : ''}`}>
      <Canvas
        dpr={dpr}
        frameloop={activeModal ? 'demand' : 'always'}
        gl={{
          antialias: qualityTier !== 'lite',
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        camera={{ position: [0, 0.4, 9.2], fov: 48, near: 0.1, far: 280 }}
      >
        <Suspense fallback={null}>
          <Environment preset="night" />
          <WorldContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
