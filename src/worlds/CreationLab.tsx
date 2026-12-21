import { CREATION_STATIONS } from '../data/creationStations';
import { useOrbiStore } from '../core/store';
import { Hologram } from './shared/Hologram';
import { PortalRing } from './shared/PortalRing';

export function CreationLab() {
  const openModal = useOrbiStore((s) => s.openModal);

  return (
    <group>
      {/* Glossy futuristic lab floor */}
      <mesh position={[0, -0.05, -77.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.18} />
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
