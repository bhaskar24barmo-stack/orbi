import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProgress, getLastScrollTime } from './ScrollController';
import { useOrbiStore } from './store';

const CAMERA_POINTS = [
  new THREE.Vector3(0, -0.35, 9.6),     // 0.00 Low-angle hero start looking up at portal
  new THREE.Vector3(0.4, 0.25, 2.2),    // 0.05 Portal approach
  new THREE.Vector3(0, 0.15, -9.8),     // 0.11 Hyperspace portal dive

  new THREE.Vector3(-1.1, 1.8, -12.6),  // 0.14 Planet 1: AI Fundamentals (high 3/4)
  new THREE.Vector3(1.4, -0.9, -20.8),  // 0.19 Planet 2: AI Tools (low orbit)
  new THREE.Vector3(-1.6, -1.0, -28.6), // 0.24 Planet 3: Build Apps
  new THREE.Vector3(1.8, 1.9, -36.6),   // 0.29 Planet 4: Build Websites
  new THREE.Vector3(-1.5, 1.4, -44.6),  // 0.34 Planet 5: AI Video
  new THREE.Vector3(1.3, -0.6, -52.6),  // 0.39 Planet 6: AI Design

  new THREE.Vector3(0, 1.2, -65.5),     // 0.42 Tunnel to Lab
  new THREE.Vector3(-4.2, 2.7, -71.0),  // 0.46 Lab sweeping left arc
  new THREE.Vector3(0, 2.5, -72.2),     // 0.50 Lab elevated center
  new THREE.Vector3(4.2, 2.7, -71.0),   // 0.54 Lab sweeping right arc

  new THREE.Vector3(0, 1.1, -89.0),     // 0.57 Tunnel to Projects
  new THREE.Vector3(-4.2, 1.2, -94.8),  // 0.61 Project 1 orbit
  new THREE.Vector3(0.5, 1.6, -100.6),  // 0.65 Project 2 orbit
  new THREE.Vector3(4.2, 1.1, -106.8),  // 0.69 Project 3 orbit

  new THREE.Vector3(0, 1.6, -123.0),    // 0.72 Tunnel to Tool Galaxy
  new THREE.Vector3(6.8, 3.0, -133.5),  // 0.77 Tool ring 180-deg orbit A
  new THREE.Vector3(-6.8, 2.6, -142.5), // 0.83 Tool ring 180-deg orbit B

  new THREE.Vector3(0, 1.5, -153.0),    // 0.86 Tunnel to Future
  new THREE.Vector3(-1.2, 2.6, -161.5), // 0.91 Ascending stepping stones
  new THREE.Vector3(1.0, 2.3, -170.5),  // 0.96 Dawn horizon orbit
  new THREE.Vector3(0, 1.8, -183.5),    // 1.00 Final portal entry
];

const LOOKAT_POINTS = [
  new THREE.Vector3(0, 0.25, 0),
  new THREE.Vector3(0, 0.15, -6),
  new THREE.Vector3(0, 0.1, -16),

  new THREE.Vector3(-4.2, 1.1, -18),
  new THREE.Vector3(4.6, -0.8, -26),
  new THREE.Vector3(-4.5, -1.2, -34),
  new THREE.Vector3(4.4, 1.3, -42),
  new THREE.Vector3(-4.0, 0.9, -50),
  new THREE.Vector3(4.2, -0.7, -58),

  new THREE.Vector3(0, 0.8, -76),
  new THREE.Vector3(-3.8, 0.9, -76.5),
  new THREE.Vector3(0, 1.0, -79),
  new THREE.Vector3(3.8, 0.9, -76.5),

  new THREE.Vector3(0, 0.6, -100),
  new THREE.Vector3(-4.5, 0.4, -101),
  new THREE.Vector3(0, 0.8, -107),
  new THREE.Vector3(4.5, 0.3, -113),

  new THREE.Vector3(0, 0.4, -138),
  new THREE.Vector3(0, 0.3, -138),
  new THREE.Vector3(0, 0.3, -138),

  new THREE.Vector3(0, 0.9, -163),
  new THREE.Vector3(0, 1.0, -169),
  new THREE.Vector3(0, 1.4, -178),
  new THREE.Vector3(0, 1.6, -192),
];

export const cameraCurve = new THREE.CatmullRomCurve3(CAMERA_POINTS, false, 'catmullrom', 0.45);
export const lookAtCurve = new THREE.CatmullRomCurve3(LOOKAT_POINTS, false, 'catmullrom', 0.45);

export function cameraAt(progress: number, out = new THREE.Vector3()): THREE.Vector3 {
  return cameraCurve.getPointAt(THREE.MathUtils.clamp(progress, 0, 1), out);
}

export function lookAtProgress(progress: number, out = new THREE.Vector3()): THREE.Vector3 {
  return lookAtCurve.getPointAt(THREE.MathUtils.clamp(progress, 0, 1), out);
}

export function CameraController() {
  const { camera, size, pointer } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const backwardDir = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useOrbiStore.getState();
    const p = getProgress();

    cameraAt(p, targetPos);
    lookAtProgress(p, targetLook);

    const isPortrait = size.width < size.height;
    if (camera instanceof THREE.PerspectiveCamera) {
      const desiredFov = isPortrait ? 58 : 48;
      if (Math.abs(camera.fov - desiredFov) > 0.1) {
        camera.fov = THREE.MathUtils.damp(camera.fov, desiredFov, 4, dt);
        camera.updateProjectionMatrix();
      }
    }

    // Pull back along the actual view vector on portrait phones so orbits stay centered
    if (isPortrait) {
      backwardDir.copy(targetPos).sub(targetLook).normalize();
      targetPos.addScaledVector(backwardDir, 2.4);
      targetPos.y += 0.25;
    }

    // Subtle cursor parallax on desktop
    if (!isPortrait && !store.reducedMotion) {
      targetPos.x += pointer.x * 0.35;
      targetPos.y += pointer.y * 0.22;
    }

    // Gentle orbital breathing when idle for 4s (unless paused)
    const idleSec = (performance.now() - getLastScrollTime()) / 1000;
    if (idleSec > 4 && !store.paused && !store.reducedMotion && store.entered) {
      const t = state.clock.elapsedTime;
      targetPos.x += Math.sin(t * 0.5) * 0.28;
      targetPos.y += Math.cos(t * 0.38) * 0.16;
    }

    const dampSpeed = store.reducedMotion ? 16 : 6;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.x, dampSpeed, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.y, dampSpeed, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.z, dampSpeed, dt);

    currentLook.current.x = THREE.MathUtils.damp(currentLook.current.x, targetLook.x, dampSpeed, dt);
    currentLook.current.y = THREE.MathUtils.damp(currentLook.current.y, targetLook.y, dampSpeed, dt);
    currentLook.current.z = THREE.MathUtils.damp(currentLook.current.z, targetLook.z, dampSpeed, dt);

    camera.lookAt(currentLook.current);
  });

  return null;
}
