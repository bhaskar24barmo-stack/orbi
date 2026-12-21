import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useOrbiStore } from './store';
import { WORLDS, worldAtProgress, type WorldId } from '../data/journey';

gsap.registerPlugin(ScrollTrigger);

const progressProxy = { value: 0 };
let masterTimeline: gsap.core.Timeline | null = null;
let lenisInstance: Lenis | null = null;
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

  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }

  const reducedMotion = useOrbiStore.getState().reducedMotion;

  if (!reducedMotion) {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.4,
    });

    lenisInstance.on('scroll', () => {
      ScrollTrigger.update();
    });
  }

  const rafTick = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(rafTick);
  gsap.ticker.lagSmoothing(0);

  masterTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.1,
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
    gsap.ticker.remove(rafTick);
    lenisInstance?.destroy();
    lenisInstance = null;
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

  if (p >= 0.12 && p < 0.40) {
    const local = (p - 0.12) / (0.40 - 0.12);
    const idx = Math.min(5, Math.max(0, Math.floor(local * 6)));
    if (store.activePlanetIndex !== idx) {
      store.setActivePlanetIndex(idx);
    }
  } else if (store.activePlanetIndex !== -1) {
    store.setActivePlanetIndex(-1);
  }

  const shouldLand = p >= 0.96;
  if (store.inLandingMode !== shouldLand) {
    store.setInLandingMode(shouldLand);
    if (shouldLand) {
      sessionStorage.setItem('orbi_landed', '1');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}

export function scrollToProgress(targetProgress: number, duration = 1.6) {
  const clamped = Math.max(0, Math.min(1, targetProgress));
  const store = useOrbiStore.getState();

  if (clamped < 0.96 && store.inLandingMode) {
    store.setInLandingMode(false);
  }

  window.requestAnimationFrame(() => {
    const triggerEl = document.getElementById('scroll-space');
    if (!triggerEl) return;

    const maxScroll = Math.max(1, triggerEl.offsetHeight - window.innerHeight);
    const targetY = Math.max(0, maxScroll * clamped);

    if (store.reducedMotion) {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      progressProxy.value = clamped;
      syncStoreFromProgress(clamped);
      return;
    }

    if (lenisInstance) {
      lenisInstance.scrollTo(targetY, { duration });
    } else {
      const scrollObj = { y: window.scrollY };
      gsap.to(scrollObj, {
        y: targetY,
        duration,
        ease: 'power3.inOut',
        onUpdate: () => window.scrollTo(0, scrollObj.y),
      });
    }
  });
}

export function scrollToWorld(worldId: WorldId) {
  const meta = WORLDS.find((w) => w.id === worldId);
  if (!meta) return;
  scrollToProgress(meta.anchorProgress, 1.5);
}

export function scrollToPlanet(planetIndex: number) {
  const start = 0.12;
  const end = 0.40;
  const step = (end - start) / 6;
  const target = start + step * (planetIndex + 0.5);
  sessionStorage.removeItem('orbi_landed');
  window.scrollTo({ top: 0, behavior: 'auto' });
  useOrbiStore.getState().enterUniverse();
  useOrbiStore.getState().setInLandingMode(false);
  scrollToProgress(target, 1.6);
}

export function scrollToLanding() {
  sessionStorage.setItem('orbi_landed', '1');
  useOrbiStore.getState().enterUniverse();
  useOrbiStore.getState().setInLandingMode(true);
  progressProxy.value = 0.985;
  useOrbiStore.getState().setProgress(0.985);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function replayJourney() {
  sessionStorage.removeItem('orbi_landed');
  window.scrollTo({ top: 0, behavior: 'auto' });
  progressProxy.value = 0.01;
  useOrbiStore.getState().setProgress(0.01);
  useOrbiStore.getState().setActiveWorld('portal');
  useOrbiStore.getState().enterUniverse();
  useOrbiStore.getState().setInLandingMode(false);
  window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    ScrollTrigger.refresh();
  });
}
