import { useOrbiStore, type AudioTake } from '../core/store';
import { WORLDS } from '../data/journey';
import { LEARNING_PATHS } from '../data/learningPaths';
import { scrollToWorld, scrollToLanding } from '../core/ScrollController';
import { voiceController } from '../core/VoiceController';
import chaptersData from '../data/narration.chapters.json';

export function FallbackNav() {
  const menuOpen = useOrbiStore((s) => s.menuOpen);
  const setMenuOpen = useOrbiStore((s) => s.setMenuOpen);
  const openModal = useOrbiStore((s) => s.openModal);
  const audioTake = useOrbiStore((s) => s.audioTake);
  const subtitleLanguage = useOrbiStore((s) => s.subtitleLanguage);
  const subtitlesOn = useOrbiStore((s) => s.subtitlesOn);
  const paused = useOrbiStore((s) => s.paused);

  if (!menuOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universe navigation, voiceover settings, and transcript"
      onClick={(e) => {
        if (e.target === e.currentTarget) setMenuOpen(false);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(9, 8, 23, 0.84)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: 'min(420px, 100%)',
          height: '100%',
          borderRadius: 0,
          overflowY: 'auto',
          padding: '22px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>ORBI Menu</h2>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            Close ×
          </button>
        </div>

        {/* Structured Voiceover & Language Controls */}
        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '22px' }}>
          VOICEOVER & SUBTITLES
        </h3>
        <div
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--stroke)',
            display: 'grid',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>
              VOICE NARRATION
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {(['take-1', 'take-2', 'take-3'] as AudioTake[]).map((take, idx) => (
                <button
                  key={take}
                  type="button"
                  className={audioTake === take ? 'btn-primary' : 'btn-ghost'}
                  style={{ padding: '8px', fontSize: '12px' }}
                  onClick={() => {
                    useOrbiStore.getState().setAudioTake(take);
                    voiceController.replayChapter();
                  }}
                >
                  Voice {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>
              SUBTITLE LANGUAGE
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                className={subtitleLanguage === 'en' ? 'btn-primary' : 'btn-ghost'}
                style={{ padding: '8px', fontSize: '12px' }}
                onClick={() => useOrbiStore.getState().setSubtitleLanguage('en')}
              >
                English (EN)
              </button>
              <button
                type="button"
                className={subtitleLanguage === 'hi' ? 'btn-primary' : 'btn-ghost'}
                style={{ padding: '8px', fontSize: '12px' }}
                onClick={() => useOrbiStore.getState().setSubtitleLanguage('hi')}
              >
                Hindi (HI)
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '8px', fontSize: '12px' }}
              onClick={() => useOrbiStore.getState().toggleSubtitles()}
            >
              {subtitlesOn ? 'Subtitles: On' : 'Subtitles: Off'}
            </button>
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '8px', fontSize: '12px' }}
              onClick={() => useOrbiStore.getState().togglePaused()}
            >
              {paused ? 'Resume Audio' : 'Pause Audio'}
            </button>
          </div>
        </div>

        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '22px' }}>
          3D WORLDS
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
            Go to ORBI Landing Page
          </button>
        </div>

        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '22px' }}>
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

        <h3 style={{ fontSize: '12px', color: '#85E6FF', letterSpacing: '0.08em', marginTop: '22px' }}>
          TRANSCRIPT ({subtitleLanguage.toUpperCase()})
        </h3>
        <div style={{ display: 'grid', gap: '10px', fontSize: '13px', color: 'var(--text-muted)' }}>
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
