import { Html } from '@react-three/drei';
import { CREATION_STATIONS, CREATION_SECTION_COPY } from '../data/creationStations';
import { useOrbiStore } from '../core/store';
import { Hologram } from './shared/Hologram';
import { PortalRing } from './shared/PortalRing';
import { scrollToWorld } from '../core/ScrollController';

export function CreationLab() {
  const openModal = useOrbiStore((s) => s.openModal);
  const activeWorld = useOrbiStore((s) => s.activeWorld);

  return (
    <group>
      {/* Glossy futuristic lab floor */}
      <mesh position={[0, -0.05, -77.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial
          color="#0F172A"
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      <mesh position={[0, -0.03, -77.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[11.6, 12.0, 48]} />
        <meshBasicMaterial color="#2BB8F0" transparent opacity={0.55} />
      </mesh>

      {/* Four creation stations */}
      {CREATION_STATIONS.map((station) => (
        <Hologram
          key={station.id}
          station={station}
          onSelect={(s) => openModal({ type: 'station', station: s })}
        />
      ))}

      {/* Floating Holo Copy when in Lab */}
      {activeWorld === 'lab' && (
        <Html position={[0, 4.1, -79.5]} center distanceFactor={13}>
          <div
            className="glass-card"
            style={{
              padding: '16px 22px',
              maxWidth: '420px',
              textAlign: 'center',
              borderColor: 'rgba(133, 230, 255, 0.35)',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--orbi-cyan-glow)', letterSpacing: '0.08em' }}>
              {CREATION_SECTION_COPY.eyebrow}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700, marginTop: '4px' }}>
              {CREATION_SECTION_COPY.headline}
            </div>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: '12px', padding: '8px 16px', fontSize: '13px' }}
              onClick={() => scrollToWorld('projects')}
            >
              {CREATION_SECTION_COPY.cta} →
            </button>
          </div>
        </Html>
      )}

      {/* Portal tunnel to Project Galaxy */}
      <PortalRing
        position={[0, 0.8, -89]}
        radius={4.2}
        color="#EC4899"
        secondaryColor="#2BB8F0"
        irisOpen={1}
        speedLines
      />
    </group>
  );
}
