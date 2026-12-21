import { useEffect, useState } from 'react';
import { useOrbiStore } from '../core/store';

export function CustomCursor() {
  const entered = useOrbiStore((s) => s.entered);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);
  const cursorInteractive = useOrbiStore((s) => s.cursorInteractive);
  const hoveredLabel = useOrbiStore((s) => s.hoveredLabel);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    setEnabled(fine);
    if (!fine) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (enabled && entered && !inLandingMode) {
      document.body.classList.add('orbi-custom-cursor');
    } else {
      document.body.classList.remove('orbi-custom-cursor');
    }
    return () => document.body.classList.remove('orbi-custom-cursor');
  }, [enabled, entered, inLandingMode]);

  if (!enabled || !entered || inLandingMode) return null;

  const size = cursorInteractive ? 36 : 20;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 999,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          border: `2px solid ${cursorInteractive ? '#85E6FF' : '#2BB8F0'}`,
          background: cursorInteractive ? 'rgba(43, 184, 240, 0.16)' : 'transparent',
          transition: 'width 0.18s ease, height 0.18s ease, background 0.18s ease',
        }}
      />
      {hoveredLabel && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '8px',
            padding: '4px 10px',
            borderRadius: '8px',
            background: 'rgba(9, 8, 23, 0.9)',
            border: '1px solid rgba(43, 184, 240, 0.4)',
            color: '#F8F6FF',
            fontSize: '11px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          {hoveredLabel}
        </div>
      )}
    </div>
  );
}
