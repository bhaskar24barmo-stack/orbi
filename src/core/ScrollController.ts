import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOrbiStore } from './store';
import { WORLDS, worldAtProgress, type WorldId } from '../data/journey';

gsap.registerPlugin(ScrollTrigger);

const progressProxy = { value: 0 };
let masterTimeline: gsap.core.Timeline | null = null;
let lastScrollTime = performance.now();

export function getProgress(): number {
  return progressProxy.value;
}

export function getLastScrollTime(): number {
  return lastScrollTime;
}

export function initScrollController(): () => void {
  const triggerEl = document.getElementById('scroll-space');
  if (!triggerEl) return () => {};

  if (masterTimeline) {
    masterTimeline.scrollTrigger?.kill();
    masterTimeline.kill();
    masterTimeline = null;
  }

  masterTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        const p = self.progress;
        progressProxy.value = p;
        lastScrollTime = performance.now();
        syncStoreFromProgress(p);
      },
    },
  });

  masterTimeline.to(progressProxy, {
    value: 1,
    ease: 'none',
    duration: 1,
  });

  return () => {
    masterTimeline?.scrollTrigger?.kill();
    masterTimeline?.kill();
    masterTimeline = null;
  };
}

function syncStoreFromProgress(p: number) {
  const store = useOrbiStore.getState();
  const world = worldAtProgress(p);

  if (Math.abs(store.progress - p) > 0.0005) {
    store.setProgress(p);
  }
  if (store.activeWorld !== world.id) {
    store.setActiveWorld(world.id);
  }

  // Planet index in Learning Galaxy (0.12 - 0.40)
  if (p >= 0.12 && p < 0.40) {
    const local = (p - 0.12) / (0.40 - 0.12);
    const idx = Math.min(5, Math.max(0, Math.floor(local * 6)));
    if (store.activePlanetIndex !== idx) {
      store.setActivePlanetIndex(idx);
    }
  } else if (store.activePlanetIndex !== -1) {
    store.setActivePlanetIndex(-1);
  }

  // Landing finale triggers at >= 0.96
  const shouldLand = p >= 0.96;
  if (store.inLandingMode !== shouldLand) {
    store.setInLandingMode(shouldLand);
  }
}

export function scrollToProgress(targetProgress: number, duration = 1.6) {
  const clamped = Math.max(0, Math.min(1, targetProgress));
  const triggerEl = document.getElementById('scroll-space');
  if (!triggerEl) return;

  const maxScroll = triggerEl.offsetHeight - window.innerHeight;
  const targetY = Math.max(0, maxScroll * clamped);
  const scrollObj = { y: window.scrollY };

  if (useOrbiStore.getState().reducedMotion) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    progressProxy.value = clamped;
    syncStoreFromProgress(clamped);
    return;
  }

  gsap.to(scrollObj, {
    y: targetY,
    duration,
    ease: 'power3.inOut',
    onUpdate: () => {
      window.scrollTo(0, scrollObj.y);
    },
  });
}

export function scrollToWorld(worldId: WorldId) {
  const meta = WORLDS.find((w) => w.id === worldId);
  if (!meta) return;
  scrollToProgress(meta.anchorProgress, 1.6);
}

export function scrollToPlanet(planetIndex: number) {
  const start = 0.12;
  const end = 0.40;
  const step = (end - start) / 6;
  const target = start + step * (planetIndex + 0.5);
  scrollToProgress(target, 1.6);
}

export function scrollToLanding() {
  useOrbiStore.getState().enterUniverse();
  scrollToProgress(0.985, 1.8);
}

export function replayJourney() {
  useOrbiStore.getState().setInLandingMode(false);
  scrollToProgress(0.01, 1.6);
}
