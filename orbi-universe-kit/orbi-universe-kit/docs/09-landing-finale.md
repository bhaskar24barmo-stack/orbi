# 09. The finale: the journey lands on the real landing page

The cinematic journey is the way IN. At the end it resolves into the actual ORBI landing page, a fast, clear,
conversion-ready page that works for everyone.

## Transition (progress 0.92 to 1.00)
1. In World 06, after Contact, Orbi gives a `thumbsup` and the camera flies through one last big portal.
2. The portal flares (white-cyan bloom), then the 3D universe recedes into a softly blurred, slowly drifting
   backdrop (planets and stars visible in the distance, dimmed to about 45%).
3. The scroll container ENDS here. The canvas un-pins and stays fixed behind the page as the backdrop; from now on the
   page scrolls normally (no more camera path). Orbi stays rendered in the hero, standing right of the text.
4. The landing content fades and slides up in a staggered reveal (0.6 s, ease-out), headline first.

## Landing page layout (all real content from docs/02-content.md)
- Sticky glass nav: orbi logo | Learn | Create with AI | Projects | AI tools | About | "Start learning" button.
- HERO: eyebrow "YOUR AI JOURNEY STARTS HERE", headline "Learn AI. Build anything.", the body copy, buttons
  "Explore learning paths" and "See what you can create", the three trust points. Orbi (3D, reacts to the cursor, blinks,
  waves on first view) right of the text; floating mini planets orbit him.
- LEARNING PATHS: six cards (icon, title, level, lessons, description). Click opens the LessonModal with real lessons.
  Each card also has "Fly there" which replays the cinematic flight to that planet (smooth scroll back up).
- LEARN THROUGH CREATION: the four bullets and the "Choose a project" button.
- PROJECTS: three cards with the real descriptions, linking to the learning paths.
- AI TOOLS: eight category chips that open a panel with the pricing disclaimer.
- THE ORBI WAY: Discover, Explore, Create, Grow.
- ABOUT: "Curiosity is your superpower." plus the paragraph.
- CONTACT/FOOTER: mailto hello@orbi.learn, quick links, (c) Orbi.
- Floating "Replay the journey" button (returns to progress 0 with the portal intro skipped on repeat visits).

## Rules
- Always available: a visible "Skip to landing page" link from the very first screen and from every world.
  It animates the camera through the final portal (or jumps instantly with reduced motion).
- The same landing page is the no-WebGL / reduced-motion / low-power fallback, with a static Orbi image
  (`orbi-cutout.png`) instead of the 3D one.
- Deep link `#landing` opens it directly. SEO: real headings, text and meta tags live in the HTML, not only in canvas.
- Performance: after landing, drop to the MID tier (no depth of field, particles cut by half), `frameloop="demand"`
  while the user is reading far from the hero.
- Every button works. Lighthouse performance >= 80 mobile on the landing page.
