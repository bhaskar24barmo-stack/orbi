import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getProgress, getLastScrollTime } from './ScrollController';
import { useOrbiStore } from './store';

const CAMERA_POINTS = [
  new THREE.Vector3(0, 0.4, 9.2),     // 0.00 Portal start
  new THREE.Vector3(0, 0.2, 1.8),     // 0.06 Portal front
  new THREE.Vector3(0, 0.1, -9.5),    // 0.11 Portal tunnel

  new THREE.Vector3(-1.4, 1.3, -13.0), // 0.14 Planet 1: AI Fundamentals
  new THREE.Vector3(1.6, -0.3, -21.0), // 0.19 Planet 2: AI Tools
  new THREE.Vector3(-1.5, -0.7, -29.0),// 0.24 Planet 3: Build Apps
  new THREE.Vector3(1.5, 1.4, -37.0),  // 0.29 Planet 4: Build Websites
  new THREE.Vector3(-1.3, 1.0, -45.0), // 0.34 Planet 5: AI Video
  new THREE.Vector3(1.4, -0.2, -53.0), // 0.39 Planet 6: AI Design

  new THREE.Vector3(0, 1.0, -66.0),    // 0.42 Tunnel to Lab
  new THREE.Vector3(-3.2, 2.0, -71.5), // 0.46 Lab left
  new THREE.Vector3(0, 2.1, -72.5),    // 0.50 Lab center
  new THREE.Vector3(3.2, 2.0, -71.5),  // 0.54 Lab right

  new THREE.Vector3(0, 0.8, -89.0),    // 0.57 Tunnel to Projects
  new THREE.Vector3(-3.6, 0.9, -95.0), // 0.61 Project 1
  new THREE.Vector3(0, 1.2, -101.0),   // 0.65 Project 2
  new THREE.Vector3(3.6, 0.8, -107.0), // 0.69 Project 3

  new THREE.Vector3(0, 1.4, -123.0),   // 0.72 Tunnel to Tools
  new THREE.Vector3(5.5, 2.4, -134.0), // 0.77 Tool ring sweep A
  new THREE.Vector3(-5.5, 2.2, -142.0),// 0.83 Tool ring sweep B

  new THREE.Vector3(0, 1.5, -153.0),   // 0.86 Tunnel to Future
  new THREE.Vector3(0, 2.2, -162.0),   // 0.91 Stepping stones
  new THREE.Vector3(0, 2.0, -171.0),   // 0.96 About / Contact
  new THREE.Vector3(0, 1.8, -184.0),   // 1.00 Final portal backdrop
];

const LOOKAT_POINTS = [
  new THREE.Vector3(0, 0.2, 0),
  new THREE.Vector3(0, 0.1, -6),
  new THREE.Vector3(0, 0.1, -16),

  new THREE.Vector3(-4.2, 1.1, -18),
  new THREE.Vector3(4.6, -0.8, -26),
  new THREE.Vector3(-4.5, -1.2, -34),
  new THREE.Vector3(4.4, 1.3, -42),
  new THREE.Vector3(-4.0, 0.9, -50),
  new THREE.Vector3(4.2, -0.7, -58),

  new THREE.Vector3(0, 0.8, -76),
  new THREE.Vector3(-4.2, 0.8, -76.5),
  new THREE.Vector3(0, 0.9, -79),
  new THREE.Vector3(4.2, 0.8, -76.5),

  new THREE.Vector3(0, 0.6, -100),
  new THREE.Vector3(-4.5, 0.4, -101),
  new THREE.Vector3(0, 0.8, -107),
  new THREE.Vector3(4.5, 0.3, -113),

  new THREE.Vector3(0, 0.5, -138),
  new THREE.Vector3(0, 0.3, -138),
  new THREE.Vector3(0, 0.3, -138),

  new THREE.Vector3(0, 0.9, -163),
  new THREE.Vector3(0, 1.0, -169),
  new THREE.Vector3(0, 1.4, -178),
  new THREE.Vector3(0, 1.2, -195),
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
  const currentLook = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useOrbiStore.getState();
    const p = getProgress();

    cameraAt(p, targetPos);
    lookAtProgress(p, targetLook);

    // Portrait mobile framing: pull back slightly & widen FOV
    const isPortrait = size.width < size.height;
    if (camera instanceof THREE.PerspectiveCamera) {
      const desiredFov = isPortrait ? 60 : 48;
      if (Math.abs(camera.fov - desiredFov) > 0.1) {
        camera.fov = THREE.MathUtils.damp(camera.fov, desiredFov, 4, dt);
        camera.updateProjectionMatrix();
      }
    }
    if (isPortrait) {
      targetPos.z += 2.2;
      targetPos.y += 0.3;
    }

    // Subtle cursor parallax on desktop
    if (!isPortrait && !store.reducedMotion) {
      targetPos.x += pointer.x * 0.35;
      targetPos.y += pointer.y * 0.22;
    }

    // Gentle idle drift after 4s of no scroll (unless paused)
    const idleSec = (performance.now() - getLastScrollTime()) / 1000;
    if (idleSec > 4 && !store.paused && !store.reducedMotion && store.entered) {
      const t = state.clock.elapsedTime;
      targetPos.x += Math.sin(t * 0.45) * 0.22;
      targetPos.y += Math.cos(t * 0.35) * 0.14;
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
