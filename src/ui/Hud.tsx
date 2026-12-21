import { useOrbiStore, type AudioTake } from '../core/store';
import { replayJourney, scrollToLanding } from '../core/ScrollController';
import { voiceController } from '../core/VoiceController';

export function Hud() {
  const entered = useOrbiStore((s) => s.entered);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const paused = useOrbiStore((s) => s.paused);
  const muted = useOrbiStore((s) => s.muted);
  const subtitlesOn = useOrbiStore((s) => s.subtitlesOn);
  const audioTake = useOrbiStore((s) => s.audioTake);
  const subtitleLanguage = useOrbiStore((s) => s.subtitleLanguage);
  const progress = useOrbiStore((s) => s.progress);

  if (!entered || inLandingMode) return null;

  return (
    <>
      {/* Sleek 2px top progress bar across Experience A */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          zIndex: 30,
          background: 'rgba(255,255,255,0.08)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.round(progress * 100)}%`,
            background: 'linear-gradient(90deg, #2BB8F0, #6D3FE0, #E98BC4)',
            transition: 'width 0.12s linear',
          }}
        />
      </div>

      <header
      className="hud-layer"
      style={{
        bottom: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 14px',
        pointerEvents: 'none',
      }}
    >
      {/* Top-left Orbi logo */}
      <button
        type="button"
        className="glass-pill"
        onClick={() => replayJourney()}
        aria-label="Orbi home — back to start"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 14px',
          minHeight: '44px',
          fontWeight: 700,
          fontFamily: 'var(--font-display)',
          fontSize: '17px',
        }}
      >
        <span
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            border: '3.5px solid #2BB8F0',
            boxShadow: '0 0 12px rgba(43,184,240,0.7)',
          }}
        />
        <span style={{ color: '#2BB8F0' }}>ORBI</span>
      </button>

      {/* Top-right controls: clean on phone, full on desktop */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <select
          aria-label="Select voiceover narration"
          className="glass-pill desktop-only-hud"
          value={audioTake}
          onChange={(e) => {
            useOrbiStore.getState().setAudioTake(e.target.value as AudioTake);
            voiceController.replayChapter();
          }}
          style={{
            minHeight: '44px',
            padding: '0 12px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <option value="take-1" style={{ background: '#100E23' }}>Voice 1</option>
          <option value="take-2" style={{ background: '#100E23' }}>Voice 2</option>
          <option value="take-3" style={{ background: '#100E23' }}>Voice 3</option>
        </select>

        <button
          type="button"
          className="glass-pill desktop-only-hud"
          onClick={() =>
            useOrbiStore
              .getState()
              .setSubtitleLanguage(subtitleLanguage === 'en' ? 'hi' : 'en')
          }
          style={{ minHeight: '44px', padding: '0 14px', fontSize: '12px', fontWeight: 700 }}
        >
          {subtitleLanguage.toUpperCase()}
        </button>

        <button
          type="button"
          className="glass-pill"
          onClick={() => useOrbiStore.getState().toggleMuted()}
          aria-pressed={muted}
          style={{ minHeight: '44px', padding: '0 12px', fontSize: '12px', fontWeight: 600 }}
        >
          {muted ? 'Muted' : 'Sound'}
        </button>

        <button
          type="button"
          className="glass-pill desktop-only-hud"
          onClick={() => useOrbiStore.getState().toggleSubtitles()}
          aria-pressed={subtitlesOn}
          style={{ minHeight: '44px', padding: '0 14px', fontSize: '12px', fontWeight: 600 }}
        >
          {subtitlesOn ? 'CC: On' : 'CC: Off'}
        </button>

        <button
          type="button"
          className="glass-pill desktop-only-hud"
          onClick={() => useOrbiStore.getState().togglePaused()}
          aria-pressed={paused}
          style={{ minHeight: '44px', padding: '0 14px', fontSize: '12px', fontWeight: 600 }}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>

        <button
          type="button"
          className="glass-pill"
          onClick={() => scrollToLanding()}
          style={{
            minHeight: '44px',
            padding: '0 12px',
            fontSize: '12px',
            fontWeight: 700,
            borderColor: 'var(--stroke-cyan)',
            color: '#85E6FF',
          }}
        >
          Skip
        </button>

        <button
          type="button"
          className="glass-pill"
          onClick={() => useOrbiStore.getState().setMenuOpen(true)}
          style={{ minHeight: '44px', padding: '0 14px', fontSize: '12px', fontWeight: 700 }}
        >
          Menu
        </button>
      </div>
    </header>
    </>
  );
}
