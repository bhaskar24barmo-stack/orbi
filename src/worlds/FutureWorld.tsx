import { Html } from '@react-three/drei';
import { ORBI_WAY_STEPS, ABOUT_CONTENT } from '../data/journey';
import { useOrbiStore } from '../core/store';
import { PortalRing } from './shared/PortalRing';
import { replayJourney } from '../core/ScrollController';

export function FutureWorld() {
  const activeWorld = useOrbiStore((s) => s.activeWorld);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);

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
                emissiveIntensity={0.65}
                roughness={0.25}
                metalness={0.5}
              />
            </mesh>
            <Html position={[0, 0.75, 0]} center distanceFactor={11} style={{ pointerEvents: 'none' }}>
              <div
                className="glass-card"
                style={{
                  padding: '8px 14px',
                  minWidth: '170px',
                  textAlign: 'center',
                  borderColor: step.color,
                }}
              >
                <div style={{ fontSize: '10px', fontWeight: 700, color: step.color }}>
                  {step.number}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 700 }}>
                  {step.title}
                </div>
              </div>
            </Html>
          </group>
        );
      })}

      {/* About & Contact Panel in 3D before final portal */}
      {activeWorld === 'future' && !inLandingMode && (
        <Html position={[0, 2.3, -174]} center distanceFactor={13}>
          <div
            className="glass-card"
            style={{
              padding: '20px 26px',
              maxWidth: '400px',
              textAlign: 'center',
              borderColor: 'rgba(245, 158, 11, 0.5)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>
              {ABOUT_CONTENT.headline}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55, margin: '8px 0 14px' }}>
              {ABOUT_CONTENT.body}
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a className="btn-primary" href={`mailto:${ABOUT_CONTENT.email}`}>
                Contact Orbi ↗
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => replayJourney()}
              >
                Back to start
              </button>
            </div>
          </div>
        </Html>
      )}

      {/* Final Dawn Portal into the Landing Page */}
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
