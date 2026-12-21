# 06. Mobile and Performance

- Detect low power (hardwareConcurrency <= 4, deviceMemory <= 4, or measured FPS < 24 over 2 s): switch to "lite" tier.
- Tiers: HIGH desktop (dpr 2, DoF + bloom, 1500 particles), MID (dpr 1.5, bloom only, 600 particles),
  LITE mobile (dpr 1, no postprocessing, 150 particles, simplified planets, lower geometry detail).
- Lazy-load worlds; preload the next world only. Draco/Meshopt-compress the GLB, KTX2 textures, texture size <= 2048
  (<= 1024 on mobile). Total first load budget: under 6 MB before "Enter"; audio loads per chapter on demand.
- Touch: all hit targets >= 44px, no hover-only info (tap shows it), one-finger vertical swipe scrolls,
  tap on a planet/station selects, bottom thumb bar (Prev / Play-Pause / Next), no custom cursor.
- Orientation: portrait first; keep labels readable (min 16px), camera framing adjusted for tall aspect (wider FOV, pulled back).
- FPS targets: 60 desktop, 30+ mobile. Pause rendering when the tab is hidden. Use `frameloop="demand"` for modals
  that cover the canvas.
- Fallback: if WebGL fails or user prefers reduced motion or the lite check fails twice, show the FallbackNav page
  (clean 2D layout of all six worlds' real content, fully functional).
- Audio on mobile: starts only after the first tap on "Enter the universe". iOS requires the unlock inside the tap handler.
