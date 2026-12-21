import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useOrbiStore, type OrbiClip } from '../core/store';
import { createCharacterAnimState, stepCharacterAnim } from './CharacterAnimation';

interface OrbiImageSculptProps {
  clip?: OrbiClip;
  scale?: number;
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uDepthScale;
  uniform float uTime;
  uniform float uTentacleSway;
  uniform float uJawOpen;
  uniform float uBreath;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vNormalView;

  void main() {
    vUv = uv;
    float d = texture2D(uDepthMap, uv).r;
    vDepth = d;

    vec3 pos = position;

    // Gentle breathing expansion
    pos.xy *= 1.0 + uBreath * 0.018;

    // Tentacle sway weighted toward bottom 35% of mascot
    float bottomMask = smoothstep(0.42, 0.08, uv.y);
    pos.x += sin(uTime * 2.6 + uv.y * 10.0) * 0.045 * bottomMask * uTentacleSway;
    pos.z += cos(uTime * 2.1 + uv.x * 8.0) * 0.03 * bottomMask * uTentacleSway;

    // Subtle mouth-area squash for jawOpen lip-sync
    float mouthDist = distance(uv, vec2(0.49, 0.56));
    float mouthMask = 1.0 - smoothstep(0.0, 0.08, mouthDist);
    pos.y -= mouthMask * uJawOpen * 0.032;

    // Depth displacement
    pos.z += d * uDepthScale;

    // Approximate normal from depth gradient
    float eps = 0.006;
    float dR = texture2D(uDepthMap, uv + vec2(eps, 0.0)).r;
    float dU = texture2D(uDepthMap, uv + vec2(0.0, eps)).r;
    vec3 n = normalize(vec3((d - dR) * 3.2, (d - dU) * 3.2, 1.0));
    vNormalView = normalize(normalMatrix * n);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uColorMap;
  uniform float uTime;
  uniform float uBlink;
  uniform float uBackLayer;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vNormalView;

  void main() {
    vec4 tex = texture2D(uColorMap, vUv);
    if (tex.a < 0.08) discard;

    vec3 col = tex.rgb;

    if (uBackLayer > 0.5) {
      // Darkened back volume shell
      col *= 0.25;
      gl_FragColor = vec4(col, tex.a);
      return;
    }

    // Subtle studio key + cyan rim lighting using depth normals
    vec3 keyDir = normalize(vec3(0.4, 0.6, 0.8));
    float diff = clamp(dot(vNormalView, keyDir) * 0.35 + 0.78, 0.55, 1.15);

    // Cyan rim light on silhouette edges
    float fresnel = pow(1.0 - clamp(abs(vNormalView.z), 0.0, 1.0), 2.4);
    vec3 rim = vec3(0.17, 0.72, 0.94) * fresnel * 0.55;

    // Boost cyan details slightly for bloom
    float isCyan = smoothstep(0.35, 0.85, col.b - col.r * 0.5) * smoothstep(0.25, 0.7, col.g);
    vec3 cyanBoost = col * isCyan * 0.45;

    // Subtle blink darkening over left eye region
    float eyeDist = distance(vUv, vec2(0.41, 0.64));
    float eyeMask = 1.0 - smoothstep(0.03, 0.075, eyeDist);
    col = mix(col, vec3(0.32, 0.16, 0.62), eyeMask * uBlink * 0.85);

    vec3 finalCol = col * diff + rim + cyanBoost;
    gl_FragColor = vec4(finalCol, tex.a);
  }
`;

/**
 * Tier 2 image-sculpted 3D mascot (docs/08-image-to-3d-mascot.md).
 * Uses public/mascot/orbi-cutout.png + public/mascot/orbi-depth-inflate.png
 * to render the exact illustration with depth parallax, rim light, and procedural animation.
 */
export function OrbiImageSculpt({
  clip: propClip,
  scale = 1,
  onClick,
  onPointerOver,
  onPointerOut,
}: OrbiImageSculptProps) {
  const groupRef = useRef<THREE.Group>(null);
  const animState = useMemo(() => createCharacterAnimState(), []);

  const [colorMap, depthMap] = useTexture([
    '/mascot/orbi-cutout.png',
    '/mascot/orbi-depth-inflate.png',
  ]);

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.needsUpdate = true;
    depthMap.needsUpdate = true;
  }, [colorMap, depthMap]);

  const frontUniforms = useMemo(
    () => ({
      uColorMap: { value: colorMap },
      uDepthMap: { value: depthMap },
      uDepthScale: { value: 0.48 },
      uTime: { value: 0 },
      uTentacleSway: { value: 1.0 },
      uJawOpen: { value: 0 },
      uBreath: { value: 0 },
      uBlink: { value: 0 },
      uBackLayer: { value: 0 },
    }),
    [colorMap, depthMap]
  );

  const backUniforms = useMemo(
    () => ({
      uColorMap: { value: colorMap },
      uDepthMap: { value: depthMap },
      uDepthScale: { value: 0.25 },
      uTime: { value: 0 },
      uTentacleSway: { value: 1.0 },
      uJawOpen: { value: 0 },
      uBreath: { value: 0 },
      uBlink: { value: 0 },
      uBackLayer: { value: 1 },
    }),
    [colorMap, depthMap]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useOrbiStore.getState();
    const activeClip = propClip ?? store.orbiClip;
    stepCharacterAnim(animState, activeClip, store.jawOpen, store.paused, dt);

    const t = animState.elapsed;
    const g = groupRef.current;
    if (!g) return;

    // Update shader uniforms
    const breath = Math.sin(t * 2.0);
    const swayMult = activeClip === 'walk' ? 1.8 : activeClip === 'float' ? 1.3 : 1.0;

    for (const u of [frontUniforms, backUniforms]) {
      u.uTime.value = t;
      u.uJawOpen.value = animState.morphs.jawOpen;
      u.uBreath.value = breath;
      u.uTentacleSway.value = swayMult;
      u.uBlink.value = animState.morphs.blinkL;
    }

    // Clip motion
    const bobAmp = activeClip === 'walk' ? 0.12 : activeClip === 'float' ? 0.11 : 0.06;
    const bobFreq = activeClip === 'walk' ? 5.0 : 2.0;
    g.position.y = Math.sin(t * bobFreq) * bobAmp;

    if (activeClip === 'wave') {
      g.rotation.z = Math.sin(t * 6.5) * 0.09;
    } else if (activeClip === 'thumbsup') {
      g.rotation.z = -0.05 + Math.sin(t * 3.2) * 0.04;
    } else if (activeClip === 'point') {
      g.rotation.z = 0.07;
    } else {
      g.rotation.z = Math.sin(t * 1.4) * 0.035;
    }

    // Limit Y rotation to +-25 deg so flat back is never exposed
    g.rotation.y = Math.sin(t * 0.9) * 0.22;

    if (animState.reactTimer > 0) {
      const s = 1 + Math.sin((animState.reactTimer / 0.45) * Math.PI) * 0.14;
      g.scale.set(scale * s, scale * (2 - s), scale);
    } else {
      g.scale.setScalar(scale);
    }
  });

  // Aspect ratio of orbi-cutout.png (~0.82 width / height)
  return (
    <group
      ref={groupRef}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      {/* Front depth-sculpted layer */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.65, 2.0, 128, 160]} />
        <shaderMaterial
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={frontUniforms}
          transparent
          alphaTest={0.08}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Offset darkened back volume shell */}
      <mesh position={[0, 0, -0.08]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.65, 2.0, 64, 80]} />
        <shaderMaterial
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={backUniforms}
          transparent
          alphaTest={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
