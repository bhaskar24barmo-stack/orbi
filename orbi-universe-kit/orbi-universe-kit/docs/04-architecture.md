# 04. Architecture

```
src/
  main.tsx, App.tsx
  app/UniverseScene.tsx          Canvas, Suspense, postprocessing, world visibility by progress
  core/ScrollController.ts       builds the ONE master gsap timeline + ScrollTrigger, exposes `progress`
  core/CameraController.tsx      CatmullRomCurve3 position + look-at curves, driven by progress
  core/InteractionManager.tsx    hover/click bus, raycast hits, cursor state, touch handling
  core/VoiceController.ts        chapter audio, subtitles cues, pause/resume, amplitude for lip-sync
  core/store.ts                  zustand store: progress, activeWorld, paused, muted, subtitles, modal
  character/CharacterController.tsx   position along path, look-at, gesture triggers
  character/CharacterAnimation.ts     clip state machine (idle/float/walk/point/speak/react/thumbsup/wave)
  character/OrbiPlaceholder.tsx       procedural mascot, same API as the GLB
  character/OrbiGLB.tsx               loads public/models/orbi.glb when present
  worlds/PortalScene.tsx, LearningGalaxy.tsx, CreationLab.tsx, ProjectGalaxy.tsx, ToolGalaxy.tsx, FutureWorld.tsx
  worlds/shared/{PortalRing, Planet, Hologram, Starfield, Nebula}.tsx
  ui/LoadingExperience.tsx, LessonModal.tsx, DetailPanel.tsx, Subtitles.tsx,
     FallbackNav.tsx, MobileControls.tsx, CustomCursor.tsx, ProgressRail.tsx, Hud.tsx
  data/learningPaths.ts, projects.ts, tools.ts, journey.ts, creationStations.ts
  data/narration.chapters.json   from voice/narration-chapters.json
public/models/orbi.glb (optional)   public/audio/chapter-*.mp3   public/fonts
tools/  (align + split scripts)
netlify.toml
```

## Master timeline contract
- `ScrollController` creates a single `gsap.timeline({ scrollTrigger: { trigger: '#scroll-space', start: 'top top',
  end: 'bottom bottom', scrub: 1.2 }})` whose only job is to tween a `progress` proxy 0 to 1.
- Everything else READS `progress` each frame (useFrame) and derives state with pure functions
  (`cameraAt(p)`, `orbiAt(p)`, `lightingAt(p)`, `fogAt(p)`, `worldWeights(p)`). No other ScrollTrigger timelines.
- Per-world local progress = remap(progress, worldStart, worldEnd). Worlds mount when weight > 0 (preload next world).
- Programmatic navigation (rail, fallback nav, modals) tweens the same proxy with `gsap.to(progressProxy, {...})`
  and scrolls the window to match, so there is a single source of truth.

## Rendering
Physically based materials, `Environment` HDRI (local file or drei preset), `ContactShadows`, `Sparkles`/instanced
particles, `Fog` blended per world, postprocessing: Bloom, subtle DepthOfField (focus on active object), Vignette,
ChromaticAberration only during portal tunnels. Tone mapping ACES. `dpr` = [1, 1.5] mobile, [1, 2] desktop.

## State and a11y
zustand store. All interactive 3D meshes also exist as focusable DOM equivalents in FallbackNav (keyboard + screen reader).
`prefers-reduced-motion`: disable camera flight, show FallbackNav as primary and keep the 3D as a static scene per world.
