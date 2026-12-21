import { WORLDS } from '../data/journey';
import { useOrbiStore } from '../core/store';
import { scrollToWorld } from '../core/ScrollController';

export function MobileControls() {
  const entered = useOrbiStore((s) => s.entered);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const activeWorld = useOrbiStore((s) => s.activeWorld);
  const paused = useOrbiStore((s) => s.paused);

  if (!entered || inLandingMode) return null;

  const idx = Math.max(
    0,
    WORLDS.findIndex((w) => w.id === activeWorld)
  );
  const prevWorld = WORLDS[Math.max(0, idx - 1)];
  const nextWorld = WORLDS[Math.min(WORLDS.length - 1, idx + 1)];

  return (
    <div
      className="mobile-thumb-bar"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: '16px',
        transform: 'translateX(-50%)',
        zIndex: 25,
        display: 'flex',
        gap: '10px',
        padding: '6px 10px',
      }}
    >
      <button
        type="button"
        className="glass-pill"
        disabled={idx === 0}
        onClick={() => scrollToWorld(prevWorld.id)}
        style={{ minHeight: '44px', padding: '0 16px', fontSize: '13px', fontWeight: 600 }}
      >
        ← Prev
      </button>
      <button
        type="button"
        className="glass-pill"
        onClick={() => useOrbiStore.getState().togglePaused()}
        style={{ minHeight: '44px', padding: '0 16px', fontSize: '13px', fontWeight: 700 }}
      >
        {paused ? 'Play' : 'Pause'}
      </button>
      <button
        type="button"
        className="glass-pill"
        disabled={idx === WORLDS.length - 1}
        onClick={() => scrollToWorld(nextWorld.id)}
        style={{ minHeight: '44px', padding: '0 16px', fontSize: '13px', fontWeight: 600 }}
      >
        Next →
      </button>
    </div>
  );
}
