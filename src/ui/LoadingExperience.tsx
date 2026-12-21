import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOrbiStore } from '../core/store';
import { voiceController } from '../core/VoiceController';
import { scrollToLanding } from '../core/ScrollController';

const PRELOAD_URLS = [
  '/mascot/orbi-cutout.png',
  '/mascot/orbi-depth-inflate.png',
  '/audio/take-1/narration.cues.json',
];

export function LoadingExperience() {
  const entered = useOrbiStore((s) => s.entered);
  const loadProgress = useOrbiStore((s) => s.loadProgress);
  const assetsLoaded = useOrbiStore((s) => s.assetsLoaded);

  useEffect(() => {
    let loaded = 0;
    let cancelled = false;

    const bump = () => {
      if (cancelled) return;
      loaded++;
      const pct = Math.round((loaded / PRELOAD_URLS.length) * 100);
      useOrbiStore.getState().setLoadProgress(pct);
      if (loaded >= PRELOAD_URLS.length) {
        window.setTimeout(() => {
          if (!cancelled) useOrbiStore.getState().setAssetsLoaded(true);
        }, 300);
      }
    };

    PRELOAD_URLS.forEach((url) => {
      fetch(url)
        .then(() => bump())
        .catch(() => bump());
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (entered) return null;

  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference * (1 - loadProgress / 100);

  const handleEnter = () => {
    voiceController.unlock();
    const store = useOrbiStore.getState();
    store.enterUniverse();
    store.setOrbiClip('wave');
    void voiceController.playWorldChapter('portal', true);

    window.setTimeout(() => {
      useOrbiStore.getState().setOrbiClip('thumbsup');
    }, 1500);
    window.setTimeout(() => {
      useOrbiStore.getState().setPortalOpening(false);
    }, 2600);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        display: 'grid',
        placeItems: 'center',
        background:
          'radial-gradient(circle at 50% 42%, rgba(43, 184, 240, 0.16), rgba(9, 8, 23, 0.94) 64%)',
        padding: '24px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ textAlign: 'center', maxWidth: '620px' }}
      >
        {/* Metallic-to-cyan O ring + progress ring */}
        <div
          style={{
            position: 'relative',
            width: '128px',
            height: '128px',
            margin: '0 auto 24px',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <svg
            width="128"
            height="128"
            viewBox="0 0 132 132"
            style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
          >
            <circle
              cx="66"
              cy="66"
              r="52"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="4"
            />
            <circle
              cx="66"
              cy="66"
              r="52"
              fill="none"
              stroke="#2BB8F0"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 0.35s ease' }}
            />
          </svg>

          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              border: '10px solid',
              borderColor: assetsLoaded ? '#2BB8F0' : '#94A3B8',
              boxShadow: assetsLoaded
                ? '0 0 34px rgba(43, 184, 240, 0.65), inset 0 0 16px rgba(43, 184, 240, 0.35)'
                : '0 0 18px rgba(255, 255, 255, 0.25)',
              transition: 'all 0.6s ease',
            }}
          />
        </div>

        <div
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.2em',
            color: '#85E6FF',
            marginBottom: '10px',
          }}
        >
          SCENE 01 · ENTER ORBI
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(34px, 5vw, 54px)',
            fontWeight: 700,
            lineHeight: 1.05,
            margin: '0 0 12px',
            letterSpacing: '-0.02em',
            color: '#F8F6FF',
          }}
        >
          THE UNIVERSE OF POSSIBILITIES
        </h1>

        <p
          style={{
            margin: '0 0 30px',
            color: '#C7C2E0',
            fontSize: '18px',
            fontWeight: 500,
          }}
        >
          Learn AI. Build Anything.
        </p>

        {assetsLoaded ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={handleEnter}
              style={{
                padding: '16px 32px',
                fontSize: '15px',
                letterSpacing: '0.06em',
                animation: 'pulseRing 2.2s infinite',
              }}
            >
              ENTER THE UNIVERSE
            </button>
            <button
              type="button"
              onClick={() => {
                voiceController.unlock();
                scrollToLanding();
              }}
              style={{
                background: 'none',
                border: 0,
                color: 'var(--text-muted)',
                fontSize: '13px',
                textDecoration: 'underline',
                minHeight: '44px',
                padding: '8px 14px',
              }}
            >
              Skip to ORBI platform
            </button>
          </div>
        ) : (
          <div style={{ fontSize: '13px', color: 'var(--orbi-cyan-glow)', fontWeight: 600 }}>
            Initializing 3D universe… {loadProgress}%
          </div>
        )}
      </motion.div>
    </div>
  );
}
