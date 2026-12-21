# 07. Acceptance Checklist (the agent must test each item in a real browser and report pass/fail)

## Journey and scroll
- [ ] Loading experience shows real progress; logo reveal plays; "Enter the universe" appears only when ready.
- [ ] Click Enter: portal opens, Orbi appears, audio chapter 1 + subtitles start.
- [ ] Slow scroll from 0 to 1: no camera jump, no frozen frame, no overlapping worlds, fog/lighting change smoothly.
- [ ] Fast scroll / Page End / Home key: no breakage; world and chapter end up correct.
- [ ] Scroll back up: worlds, Orbi position and audio chapter match the position.
- [ ] Progress rail dots glide to each world; fallback nav items glide to each world.
- [ ] Only ONE master timeline exists (no extra ScrollTriggers driving scene state).

## Worlds
- [ ] World 02: six distinct planets; hover reacts; click opens LessonModal with the REAL lessons; closing restores the camera.
- [ ] World 03: four stations with working demo holograms and detail panels; Orbi walks between them.
- [ ] World 04: three project showcases, previews, detail panels, links open the right learning path.
- [ ] World 05: eight destinations, each with a panel and the pricing disclaimer.
- [ ] World 06: Discover/Explore/Create/Grow, About, Contact (mailto works), Back-to-start works.

## Mascot
- [ ] Matches assets/mascot (colours, cap, glasses, hoodie text, thumbs-up).
- [ ] Clips idle/float/walk/point/speak/react/thumbsup/wave all play; jaw follows audio.
- [ ] Replacing public/models/orbi.glb with a valid GLB works with no code change (document + validator).

## Voice
- [ ] One chapter per world, boundaries fall in pauses; subtitles in sync within 0.3 s.
- [ ] Pause/Resume, Sound, Subtitles toggles work; no audio before the Enter click.
- [ ] No API keys anywhere (grep the repo and build output).

## Mobile and a11y
- [ ] 390x844 viewport: usable, touch bar works, labels readable, 30+ fps (report measured fps).
- [ ] Reduced-motion and WebGL-off both show the functional 2D fallback with all real content.
- [ ] Keyboard-only navigation reaches every interactive item; focus visible.
- [ ] Lighthouse accessibility >= 90 on the fallback; no console errors.

## Content integrity
- [ ] Every string in docs/02-content.md appears in the app. No lorem ipsum. No dead buttons (click-test all).

## Deploy
- [ ] Netlify build passes; live URL tested on desktop and mobile viewport; README explains replacing GLB, audio, content.
