# 03. The Scroll Journey (creative bible)

The page is one pinned full-screen canvas. A tall invisible scroll container (about 900vh desktop, 1100vh mobile)
produces `progress` from 0 to 1. ONE master GSAP ScrollTrigger timeline (scrub: 1.2 for smooth inertia) maps
progress to everything: camera, Orbi, lights, fog, planets, portals, UI overlays, narration chapter.
Between worlds the camera ALWAYS flies through a glowing portal ring (hyperspace tunnel, fog colour crossfade),
so there are never hard cuts.

## Progress map
| Range | World | Fog / key colour |
|---|---|---|
| intro (before scroll) | World 01 Portal: loading + reveal | black to #090817, cyan |
| 0.00 - 0.12 | World 01 Portal (scrolling begins) | deep navy + cyan rim |
| 0.12 - 0.40 | World 02 Learning Galaxy | violet nebula |
| 0.40 - 0.55 | World 03 Creation Lab | cool white-cyan, clean |
| 0.55 - 0.70 | World 04 Project Galaxy | warm magenta-violet |
| 0.70 - 0.85 | World 05 AI Tool Galaxy | teal-cyan with colour accents |
| 0.85 - 1.00 | World 06 The Future | dawn gradient: violet to pink to gold, bright |

## World 01: THE PORTAL (intro + 0.00-0.12)
Intro (no scroll needed): black screen, particles gather; the metallic chrome "O" ring spins in, environment sweep,
fills cyan, "Orbi" wordmark resolves. Real loading progress ring around it. When assets are ready a pulsing
"Enter the universe" button appears (this click also unlocks audio).
After click: the ring becomes a giant portal; it opens (iris + shockwave + bloom). Orbi floats out from the portal,
does `wave`, then `thumbsup`. Subtitle + chapter 1 plays.
Scroll 0.00-0.12: camera pushes forward, Orbi turns and flies ahead of the camera, we dive through the portal.
Narration: chapter 1 "portal".

## World 02: LEARNING GALAXY (0.12-0.40)
Emerge into a violet nebula with six distinct floating planets arranged along a gentle S-curve in 3D depth.
Planets (each unique material, ring/moon, own colour, orbiting particles, slow self-rotation):
1 AI Fundamentals: glowing crystal brain-planet, cyan veins.
2 AI Tools & Productivity: metallic orange-gold gear-planet with orbiting tool icons.
3 Build Apps with AI: glass planet showing small floating app tiles.
4 Build Websites: green-teal wireframe/grid planet with browser windows.
5 AI Video Creation: red-magenta planet with a film-strip ring.
6 AI Images & Design: rainbow gradient paint-swirl planet.
Camera flies in a curve visiting each planet in order (about 0.12-0.40, roughly 0.047 per planet). At each planet the
camera slows (ease), Orbi hovers beside it and `point`s at it, the planet name + level + lesson count appears as a
floating label, and the chapter line for that planet plays.
Interaction: hover = planet scales 1.08, glows, Orbi `react`; click = camera eases into the planet, LessonModal opens
with the real lessons; closing returns the camera to the exact scroll position. Scrolling resumes without a jump.
Narration: chapter 2 "learning" (intro + one line per planet).

## World 03: CREATION LAB (0.40-0.55)
Through a portal into a bright futuristic lab: glossy floor with reflections, glass walls looking onto space,
holographic screens. Four creation stations in an arc: APP, WEBSITE, VIDEO, DESIGN.
Orbi lands on the floor and `walk`s (tentacle glide) from station to station as scroll advances.
Each station plays a short looping demo hologram:
APP: a phone prototype assembling tiles. WEBSITE: a layout building itself into a responsive page.
VIDEO: storyboard frames sliding into a timeline. DESIGN: a prompt typing then an image materialising.
Click a station: hologram enlarges to a panel with the matching guided steps and a button to the learning path.
The "Learn through creation" bullets float as holo text. CTA "Choose a project" scrolls/flies to World 04.
Narration: chapter 3 "lab".

## World 04: PROJECT GALAXY (0.55-0.70)
Warm magenta-violet space. Three large floating project showcases (cards as 3D glass monoliths with live preview
screens): first app concept, short AI video, personal portfolio. Camera arcs around each in turn; Orbi presents
each with `point`. Hover = tilt toward cursor with parallax; click = detail panel (outcome, steps overview,
tools you will use, button "Learn how to build" opening the linked path in the LessonModal).
Narration: chapter 4 "projects".

## World 05: AI TOOL GALAXY (0.70-0.85)
Eight small destinations (islands/satellites) orbiting a central glowing core in a ring formation: AI assistants,
image generators, video creators, voice & audio, coding assistants, study helpers, productivity, design tools.
Each has its own icon-form and colour. Camera performs a slow orbital sweep around the ring while Orbi circles with it.
Hover = destination pulses and a chip shows "what it helps you do". Click = panel with description, example
use cases for students, and the pricing disclaimer. No fake product claims; keep descriptions category-level.
Narration: chapter 5 "tools".

## World 06: THE FUTURE (0.85-1.00)
Brightest world, a dawn horizon. Four glowing stepping-stone platforms rise in sequence: DISCOVER, EXPLORE, CREATE,
GROW. As scroll advances Orbi hops across them, each lighting up. Then the camera pulls up to a big "About ORBI"
panel ("Curiosity is your superpower.") and finally Contact: a working mailto button (hello@orbi.learn) plus a
"Back to start" portal that smooth-scrolls to progress 0. Orbi waves goodbye with `thumbsup`.
Narration: chapter 6 "future".

## Persistent UI layer (HTML over the canvas)
Top-left logo (click = back to start). Top-right: Sound on/off, Subtitles on/off, Pause/Resume, Menu (fallback nav to
all six worlds). Left edge: vertical progress rail with six dots (click = camera glides to that world, never jumps).
Bottom centre: subtitles. Custom cursor on desktop: small cyan ring that grows over interactive objects.
Mobile: bottom thumb bar (Prev world, Play/Pause, Next world) and tap-to-advance; swipe scrolls.

## Smoothness rules
- No camera cuts; world changes happen inside portal tunnels.
- Lerp/damp all camera and Orbi motion (critically damped, never snap).
- Closing any modal restores camera and progress exactly.
- Anchored scroll: clicking the rail animates progress with an eased tween (about 1.6 s).
- Idle (no scroll for 4 s): gentle camera drift and Orbi idle so the scene never feels frozen.
