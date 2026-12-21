import { useOrbiStore } from '../core/store';

export function Subtitles() {
  const entered = useOrbiStore((s) => s.entered);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const subtitlesOn = useOrbiStore((s) => s.subtitlesOn);
  const currentSubtitle = useOrbiStore((s) => s.currentSubtitle);

  if (!entered || inLandingMode || !subtitlesOn || !currentSubtitle) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: '18px',
        transform: 'translateX(-50%)',
        zIndex: 25,
        width: 'min(660px, calc(100vw - 32px))',
        padding: '9px 16px',
        borderRadius: '14px',
        background: 'rgba(9, 8, 23, 0.88)',
        border: '1px solid rgba(43, 184, 240, 0.35)',
        color: '#F8F6FF',
        fontSize: '14px',
        lineHeight: 1.4,
        textAlign: 'center',
        userSelect: 'text',
        pointerEvents: 'auto',
      }}
    >
      {currentSubtitle}
    </div>
  );
}
