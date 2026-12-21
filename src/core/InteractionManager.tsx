import { useEffect } from 'react';
import { useOrbiStore } from './store';
import { voiceController } from './VoiceController';

/**
 * Coordinates global interaction listeners:
 * - World changes -> VoiceController chapter playback
 * - Pause/mute/take changes -> VoiceController sync
 * - Escape key -> closes active modal or menu
 * - Reduced motion & WebGL capability detection
 */
export function InteractionManager() {
  const activeWorld = useOrbiStore((s) => s.activeWorld);
  const entered = useOrbiStore((s) => s.entered);
  const paused = useOrbiStore((s) => s.paused);
  const muted = useOrbiStore((s) => s.muted);
  const audioTake = useOrbiStore((s) => s.audioTake);

  useEffect(() => {
    if (entered) {
      void voiceController.playWorldChapter(activeWorld);
    }
  }, [entered, activeWorld, audioTake]);

  useEffect(() => {
    voiceController.syncControls();
  }, [paused, muted, entered]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateRM = () => {
      useOrbiStore.getState().setReducedMotion(mq.matches);
    };
    updateRM();
    mq.addEventListener('change', updateRM);

    // Quality tier auto-detection (docs/06-mobile-and-performance.md)
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = nav.hardwareConcurrency ?? 8;
    const mem = nav.deviceMemory ?? 8;
    const isMobile = window.innerWidth <= 768;
    if (cores <= 4 || mem <= 4 || isMobile) {
      useOrbiStore.getState().setQualityTier(isMobile ? 'lite' : 'mid');
    } else {
      useOrbiStore.getState().setQualityTier('high');
    }

    // WebGL check
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      useOrbiStore.getState().setWebglSupported(Boolean(gl));
    } catch {
      useOrbiStore.getState().setWebglSupported(false);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const s = useOrbiStore.getState();
        if (s.activeModal) s.closeModal();
        else if (s.menuOpen) s.setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      mq.removeEventListener('change', updateRM);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return null;
}
