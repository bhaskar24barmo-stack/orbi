import { useEffect } from 'react';
import { useOrbiStore } from './core/store';
import { initScrollController, scrollToLanding } from './core/ScrollController';
import { InteractionManager } from './core/InteractionManager';
import { UniverseScene } from './app/UniverseScene';
import { LoadingExperience } from './ui/LoadingExperience';
import { Hud } from './ui/Hud';
import { ProgressRail } from './ui/ProgressRail';
import { Subtitles } from './ui/Subtitles';
import { MobileControls } from './ui/MobileControls';
import { CustomCursor } from './ui/CustomCursor';
import { LessonModal } from './ui/LessonModal';
import { DetailPanel } from './ui/DetailPanel';
import { FallbackNav } from './ui/FallbackNav';
import { LandingFinale } from './ui/LandingFinale';

export function App() {
  const reducedMotion = useOrbiStore((s) => s.reducedMotion);
  const webglSupported = useOrbiStore((s) => s.webglSupported);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);

  useEffect(() => {
    const cleanup = initScrollController();
    if (window.location.hash === '#landing') {
      scrollToLanding();
    }
    return cleanup;
  }, []);

  const show2DFallback = reducedMotion || !webglSupported;

  return (
    <>
      <InteractionManager />

      {show2DFallback ? (
        <LandingFinale isFallback />
      ) : (
        <>
          <UniverseScene />
          <LoadingExperience />
          <Hud />
          <ProgressRail />
          <Subtitles />
          <MobileControls />
          <CustomCursor />

          {/* Tall scroll container for ONE master GSAP ScrollTrigger */}
          <div
            id="scroll-space"
            style={{ display: inLandingMode ? 'none' : 'block' }}
            aria-hidden="true"
          />

          <LandingFinale />
        </>
      )}

      <LessonModal />
      <DetailPanel />
      <FallbackNav />
    </>
  );
}

export default App;
