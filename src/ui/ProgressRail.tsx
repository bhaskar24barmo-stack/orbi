import { WORLDS } from '../data/journey';
import { useOrbiStore } from '../core/store';
import { scrollToWorld } from '../core/ScrollController';

export function ProgressRail() {
  const entered = useOrbiStore((s) => s.entered);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const activeWorld = useOrbiStore((s) => s.activeWorld);

  if (!entered || inLandingMode) return null;

  return (
    <nav
      aria-label="Universe worlds navigation"
      className="hud-layer"
      style={{
        left: '16px',
        top: '50%',
        bottom: 'auto',
        right: 'auto',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        pointerEvents: 'none',
      }}
    >
      {WORLDS.map((w) => {
        const active = w.id === activeWorld;
        return (
          <button
            key={w.id}
            type="button"
            onClick={() => scrollToWorld(w.id)}
            aria-label={`Fly to ${w.label}`}
            title={w.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'none',
              border: 0,
              padding: '6px',
              minHeight: '44px',
              color: active ? '#85E6FF' : 'var(--text-muted)',
              fontSize: '12px',
              fontWeight: active ? 700 : 500,
              textAlign: 'left',
            }}
          >
            <span
              style={{
                width: active ? '14px' : '10px',
                height: active ? '14px' : '10px',
                borderRadius: '50%',
                background: active ? w.keyColor : 'rgba(255,255,255,0.28)',
                boxShadow: active ? `0 0 14px ${w.keyColor}` : 'none',
                transition: 'all 0.25s ease',
              }}
            />
            <span className="rail-label">{w.shortLabel}</span>
          </button>
        );
      })}
    </nav>
  );
}
