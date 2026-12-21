import { LEARNING_PATHS } from '../data/learningPaths';
import { useOrbiStore } from '../core/store';
import { Planet } from './shared/Planet';
import { PortalRing } from './shared/PortalRing';

export function LearningGalaxy() {
  const activePlanetIndex = useOrbiStore((s) => s.activePlanetIndex);
  const openModal = useOrbiStore((s) => s.openModal);

  return (
    <group>
      {LEARNING_PATHS.map((path, idx) => (
        <Planet
          key={path.id}
          path={path}
          index={idx}
          isActive={activePlanetIndex === idx}
          onSelect={(selected) => openModal({ type: 'lesson', path: selected })}
        />
      ))}

      {/* Portal tunnel exiting Learning Galaxy into Creation Lab */}
      <PortalRing
        position={[0, 0.8, -65]}
        radius={4.2}
        color="#85E6FF"
        secondaryColor="#6D3FE0"
        irisOpen={1}
        speedLines
      />
    </group>
  );
}
