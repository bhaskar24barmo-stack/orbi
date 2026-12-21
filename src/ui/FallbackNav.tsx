import { useOrbiStore } from '../core/store';
import { WORLDS } from '../data/journey';
import { LEARNING_PATHS } from '../data/learningPaths';
import { scrollToWorld, scrollToLanding } from '../core/ScrollController';
import chaptersData from '../data/narration.chapters.json';

export function FallbackNav() {
  const menuOpen = useOrbiStore((s) => s.menuOpen);
  const setMenuOpen = useOrbiStore((s) => s.setMenuOpen);
  const openModal = useOrbiStore((s) => s.openModal);
  const subtitleLanguage = useOrbiStore((s) => s.subtitleLanguage);

  if (!menuOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universe navigation and transcript"
      onClick={(e) => {
        if (e.target === e.currentTarget) setMenuOpen(false);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(9, 8, 23, 0.82)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: 'min(440px, 100%)',
          height: '100%',
          borderRadius: 0,
          overflowY: 'auto',
          padding: '24px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>Universe Menu</h2>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            Close ×
          </button>
        </div>

        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '24px' }}>
          WORLDS
        </h3>
        <div style={{ display: 'grid', gap: '8px' }}>
          {WORLDS.map((w) => (
            <button
              key={w.id}
              type="button"
              className="btn-ghost"
              style={{ justifyContent: 'space-between' }}
              onClick={() => {
                setMenuOpen(false);
                scrollToWorld(w.id);
              }}
            >
              <span>{w.label}</span>
              <span>→</span>
            </button>
          ))}
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setMenuOpen(false);
              scrollToLanding();
            }}
          >
            Go to Landing Page
          </button>
        </div>

        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '24px' }}>
          LEARNING PATHS
        </h3>
        <div style={{ display: 'grid', gap: '8px' }}>
          {LEARNING_PATHS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="btn-ghost"
              style={{ justifyContent: 'space-between' }}
              onClick={() => {
                setMenuOpen(false);
                openModal({ type: 'lesson', path: p });
              }}
            >
              <span>{p.title}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {p.lessonCount} lessons
              </span>
            </button>
          ))}
        </div>

        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '24px' }}>
          NARRATION TRANSCRIPT ({subtitleLanguage.toUpperCase()})
        </h3>
        <div style={{ display: 'grid', gap: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
          {chaptersData.map((ch) => {
            const lines = subtitleLanguage === 'hi' ? ch.linesHi : ch.linesEn;
            return (
              <div
                key={ch.id}
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.04)',
                }}
              >
                <div style={{ fontWeight: 700, color: '#F8F6FF', marginBottom: '6px' }}>
                  {ch.world}
                </div>
                {lines.map((line, i) => (
                  <p key={i} style={{ margin: '4px 0', lineHeight: 1.45 }}>
                    {line}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
