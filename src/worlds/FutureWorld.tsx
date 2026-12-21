import { Html } from '@react-three/drei';
import { ORBI_WAY_STEPS } from '../data/journey';
import { PortalRing } from './shared/PortalRing';

export function FutureWorld() {
  return (
    <group>
      {/* Four Stepping Stone Platforms: DISCOVER, EXPLORE, CREATE, GROW */}
      {ORBI_WAY_STEPS.map((step, idx) => {
        const z = -159 - idx * 3.6;
        const x = (idx % 2 === 0 ? -1 : 1) * 1.4;
        const y = 0.2 + idx * 0.25;
        return (
          <group key={step.number} position={[x, y, z]}>
            <mesh>
              <cylinderGeometry args={[1.35, 1.5, 0.28, 28]} />
              <meshStandardMaterial
                color="#1E143B"
                emissive={step.color}
                emissiveIntensity={0.75}
                roughness={0.25}
                metalness={0.5}
              />
            </mesh>
            <Html position={[0, 0.8, 0]} center distanceFactor={11} style={{ pointerEvents: 'none' }}>
              <div
                className="glass-card"
                style={{
                  padding: '6px 12px',
                  minWidth: '130px',
                  textAlign: 'center',
                  borderColor: step.color,
                }}
              >
                <div style={{ fontSize: '10px', fontWeight: 700, color: step.color }}>
                  {step.number}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 700 }}>
                  {step.title}
                </div>
              </div>
            </Html>
          </group>
        );
      })}

      {/* Final Dawn Portal into Experience B */}
      <PortalRing
        position={[0, 1.8, -182]}
        radius={4.8}
        color="#F59E0B"
        secondaryColor="#2BB8F0"
        irisOpen={1}
        speedLines
      />
    </group>
  );
}
