import { AnimatePresence, motion } from 'framer-motion';
import { useOrbiStore } from '../core/store';

interface SceneCopy {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  pillars?: string[];
}

function getSceneForProgress(p: number): SceneCopy {
  if (p < 0.12) {
    return {
      id: 'scene-01',
      tag: '01 · ENTER ORBI',
      title: 'THE UNIVERSE OF POSSIBILITIES',
      subtitle: 'Scroll down to dive through the portal. Scroll up anytime to return.',
    };
  }
  if (p < 0.40) {
    return {
      id: 'scene-02',
      tag: '02 · DISCOVER',
      title: 'Six living worlds of AI',
      subtitle: 'Click any planet to explore its real lessons, or keep scrolling to fly forward.',
    };
  }
  if (p < 0.85) {
    return {
      id: 'scene-03',
      tag: '03 · EXPLORE THE VISION',
      title: 'Where curiosity becomes creation',
      subtitle: 'Click any station, project monolith, or tool satellite to inspect.',
      pillars: [
        'Learning',
        'Building',
        'Artificial Intelligence',
        'Creativity',
        'Technology',
        'Innovation',
      ],
    };
  }
  return {
    id: 'scene-04',
    tag: '04 · FINAL TRANSITION',
    title: 'Approaching the ORBI Portal',
    subtitle: 'Continue scrolling to step into the main ORBI experience.',
  };
}

export function SceneOverlay() {
  const entered = useOrbiStore((s) => s.entered);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const progress = useOrbiStore((s) => s.progress);

  if (!entered || inLandingMode) return null;

  const scene = getSceneForProgress(progress);

  return (
    <div
      className="scene-overlay-box"
      style={{
        position: 'fixed',
        left: 'clamp(46px, 5vw, 68px)',
        right: '16px',
        bottom: '92px',
        zIndex: 18,
        maxWidth: '440px',
        pointerEvents: 'none',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          style={{
            padding: '14px 16px',
            borderRadius: '18px',
            background: 'rgba(9, 8, 23, 0.58)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: '#85E6FF',
              marginBottom: '6px',
            }}
          >
            {scene.tag}
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(20px, 3vw, 30px)',
              lineHeight: 1.12,
              margin: '0 0 8px',
              color: '#F8F6FF',
            }}
          >
            {scene.title}
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: '13.5px',
              lineHeight: 1.5,
              color: '#D5D0EA',
            }}
          >
            {scene.subtitle}
          </p>

          {scene.id === 'scene-01' && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '10px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#85E6FF',
                animation: 'gentleBounce 1.8s ease-in-out infinite',
              }}
            >
              Scroll down to explore ↓
            </div>
          )}

          {scene.pillars && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
              {scene.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="glass-pill"
                  style={{
                    padding: '4px 10px',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#E0DCFA',
                    borderColor: 'rgba(133, 230, 255, 0.25)',
                  }}
                >
                  {pillar}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
