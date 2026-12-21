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

  if (!entered || inLandingMode) return null;

  return (
    <header
      className="hud-layer"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '16px 20px',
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
          gap: '10px',
          padding: '8px 16px',
          minHeight: '44px',
          fontWeight: 700,
          fontFamily: 'var(--font-display)',
          fontSize: '18px',
        }}
      >
        <span
          style={{
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            border: '3.5px solid #2BB8F0',
            boxShadow: '0 0 12px rgba(43,184,240,0.7)',
          }}
        />
        <span style={{ color: '#2BB8F0' }}>Orbi</span>
      </button>

      {/* Top-right controls */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <select
          aria-label="Select narration take"
          className="glass-pill"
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
          <option value="take-1" style={{ background: '#100E23' }}>Voice Take 1</option>
          <option value="take-2" style={{ background: '#100E23' }}>Voice Take 2</option>
          <option value="take-3" style={{ background: '#100E23' }}>Voice Take 3</option>
        </select>

        <button
          type="button"
          className="glass-pill"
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
          style={{ minHeight: '44px', padding: '0 14px', fontSize: '12px', fontWeight: 600 }}
        >
          {muted ? 'Sound: Off' : 'Sound: On'}
        </button>

        <button
          type="button"
          className="glass-pill"
          onClick={() => useOrbiStore.getState().toggleSubtitles()}
          aria-pressed={subtitlesOn}
          style={{ minHeight: '44px', padding: '0 14px', fontSize: '12px', fontWeight: 600 }}
        >
          {subtitlesOn ? 'CC: On' : 'CC: Off'}
        </button>

        <button
          type="button"
          className="glass-pill"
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
            padding: '0 14px',
            fontSize: '12px',
            fontWeight: 700,
            borderColor: 'var(--stroke-cyan)',
            color: '#85E6FF',
          }}
        >
          Skip to landing page
        </button>

        <button
          type="button"
          className="glass-pill"
          onClick={() => useOrbiStore.getState().setMenuOpen(true)}
          style={{ minHeight: '44px', padding: '0 16px', fontSize: '13px', fontWeight: 700 }}
        >
          Menu
        </button>
      </div>
    </header>
  );
}
