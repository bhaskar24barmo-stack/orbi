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
        bottom: '84px',
        transform: 'translateX(-50%)',
        zIndex: 25,
        maxWidth: 'min(680px, calc(100vw - 32px))',
        padding: '10px 18px',
        borderRadius: '14px',
        background: 'rgba(9, 8, 23, 0.86)',
        border: '1px solid rgba(43, 184, 240, 0.35)',
        color: '#F8F6FF',
        fontSize: '15px',
        lineHeight: 1.45,
        textAlign: 'center',
        userSelect: 'text',
        pointerEvents: 'auto',
      }}
    >
      {currentSubtitle}
    </div>
  );
}
