# ORBI MASTER PROMPT: build the universe people will not forget

You are a world-class creative technologist: a senior WebGL engineer, cinematographer and motion designer in one.
Build **ORBI**, a scroll-driven 3D universe where a visitor steps through a portal, flies through six worlds guided by a
talking purple octopus, and lands on a polished landing page. The first 10 seconds must make people say "wow".

Read first, in this order: docs/01 to docs/09, voice/*, assets/*. They are the source of truth.
Mascot = the supplied image (assets/mascot/*). Content = docs/02 (real, never dummy).
Reference of the current 2D site: https://eloquent-malasada-40f33f.netlify.app/

## THE EXPERIENCE (what the visitor feels)
1. **Black. A hum. Particles gather.** A chrome "O" ring spins in, a light sweep crosses it, it fills cyan, "Orbi" appears.
2. **"Enter the universe."** One click. The ring becomes a huge portal, it opens with a shockwave and bloom, and Orbi floats
   out, winks, waves, and says hello (voice + subtitles).
3. **Scroll = flight.** The camera dives through the portal into a violet galaxy. Six planets, each its own world.
   Orbi flies beside you and points at what matters. Every world change happens inside a glowing portal tunnel, never a cut.
4. **Touch everything.** Planets pulse and answer to the cursor, holograms assemble apps, websites and videos in the Lab,
   projects tilt toward you, tool satellites orbit a core. Orbi reacts to every hover and click.
5. **The finale.** After the Future world, one last portal flares, the universe recedes into a drifting backdrop and the
   real landing page rises into place with Orbi standing next to the headline "Learn AI. Build anything."

## WOW MOMENTS (build all of them, polish them most)
- Metallic logo reveal with real environment reflections and a loading ring tied to actual asset progress.
- Portal opening: iris + shockwave + chromatic aberration pulse + particle burst.
- Orbi emerges, blinks, winks, waves, thumbs-up; his cap ring and "Orbi" hoodie text glow cyan under bloom.
- Hyperspace tunnel between worlds with fog colour crossfade and speed lines.
- Each planet has a unique material and behaviour (crystal brain, gear planet, glass app tiles, wire-grid web planet,
  film-strip ring, paint-swirl design planet). See docs/03.
- Lab holograms that build things live. Project monoliths with cursor parallax. Tool ring with orbital camera sweep.
- Future platforms lighting up as Orbi hops across them, then the dawn-gold light flood into the landing page.
- Idle life everywhere: nothing is ever frozen. Gentle drift, floating dust, Orbi breathing and blinking.

## THE MASCOT (use the image as the 3D model)
Follow docs/08 exactly: Tier 1 real GLB generated from the image (if a tool/key exists), else Tier 2 image-sculpted 3D mascot
built from `orbi-cutout.png` + depth map (ships first, looks like the exact illustration with parallax, depth, lighting and
animation), else Tier 3 procedural. Never redesign him. Same API and clip names (idle, float, walk, point, speak, react,
thumbsup, wave) and morphs (jawOpen, blinkL, blinkR, wink, smile) in every tier. Never expose API keys.

## SCROLL AND CAMERA
ONE master GSAP ScrollTrigger timeline (scrub 1.2) owns a single `progress` value 0 to 1. Camera (CatmullRom spline),
Orbi, lights, fog, planets, portals, particles and narration chapter are all pure functions of `progress`. No separate
disconnected timelines, no jumps. Programmatic navigation tweens the same value. Details and ranges: docs/03 and docs/04.

## VOICE
Use the supplied narration (assets/audio, owner picks the take). Cut into six chapters, one per world, with subtitle cues,
pause/resume, mute, captions on by default, lip-sync via amplitude to jawOpen. Audio starts only after the Enter click.
Pipeline: docs/05 and tools/. No API keys anywhere.

## THE ENDING = THE LANDING PAGE
docs/09. The journey resolves into the full landing page with real content, working buttons, a 3D Orbi in the hero, planets
as a blurred backdrop, "Replay the journey", and "Skip to landing page" available from the very first screen. The same page
is the fallback for no-WebGL, reduced motion and low-power devices.

## QUALITY BAR
Physically based materials, HDRI reflections, soft shadows, bloom, subtle depth of field, atmospheric fog, instanced
particles, ACES tone mapping, 60 fps desktop and 30+ mobile (tiers in docs/06). Typography: friendly rounded display font
with a clean sans for body. Colours from docs/01. Touch targets 44px+. Keyboard accessible. No console errors.

## HARD RULES
- Real content only; no lorem ipsum. If lesson text is missing, ask me.
- No decorative buttons. Click-test everything.
- No stock 3D models as the brand identity.
- No API credentials in code, repo or build output (use git-ignored .env for offline tools only).
- Stack: React, TypeScript, Vite, three, @react-three/fiber, @react-three/drei, @react-three/postprocessing, gsap + ScrollTrigger.
- Modular components exactly as docs/04 lists (UniverseScene, PortalScene, LearningGalaxy, CreationLab, ProjectGalaxy,
  ToolGalaxy, FutureWorld, CharacterController, CharacterAnimation, CameraController, ScrollController, VoiceController,
  InteractionManager, LoadingExperience).

## HOW TO WORK
Before EACH phase state dependencies, deliverables and acceptance criteria. After EACH phase build, run in the browser,
test, fix, and show me a short report (and a screenshot or recording if you can) before moving on.

0. Repository audit (stack, structure, lesson data, deploy config, gaps). Ask me about gaps.
1. Scaffold + real content migration + working LessonModal.
2. Identity: logo ring + wordmark, metallic reveal, tokens, fonts.
3. Environment: canvas, lighting, fog, particles, postprocessing, Portal world.
4. Mascot per docs/08 (Tier 3 first, then Tier 2, then Tier 1 if possible), animation state machine.
5. Scroll journey: master timeline, camera spline, six worlds per docs/03, portal tunnels.
6. Functional interfaces: lessons, Lab stations, project details, tool panels, Future/contact.
7. Voice, chapters, subtitles, lip-sync, controls.
8. Landing page finale per docs/09 + fallback.
9. Mobile, performance tiers, accessibility, reduced motion.
10. Full test against docs/07 (every item, with results), then deploy to Netlify and verify the live URL on desktop and mobile.

## ASK ME (do not guess)
(a) final audio take + language, (b) real lesson text if absent, (c) official logo file, (d) whether an image-to-3D service
or key is available for Tier 1, (e) final GLB if one already exists.

## DONE MEANS
All docs/07 items pass, the live site is deployed, and the README explains how to swap the mascot, voice and content.

Begin with Phase 0 now.
