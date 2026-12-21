# ORBI — 3D Learning Universe

Scroll-driven 3D learning universe for ORBI (**Learn AI. Build anything.**), built with React, TypeScript, Vite, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`), GSAP ScrollTrigger, and Zustand.

## Features
- **One Master Timeline**: Single GSAP `ScrollTrigger` (`scrub: 1.2`) driving camera spline, Orbi mascot, lighting, fog, and world states across all 6 worlds.
- **Six Worlds & Portal Tunnels**:
  1. **The Portal** — Chrome-to-cyan "O" ring loading reveal + "Enter the universe" portal opening.
  2. **Learning Galaxy** — Six unique interactive planets opening the `LessonModal` with all 6 paths and 31 lessons.
  3. **Creation Lab** — Glossy lab with 4 animated holographic stations (`APP`, `WEBSITE`, `VIDEO`, `DESIGN`).
  4. **Project Galaxy** — Three cursor-parallax 3D glass monolith showcases.
  5. **AI Tool Galaxy** — Eight tool category satellites orbiting a glowing core (with pricing disclaimer).
  6. **The Future** — Four stepping-stone platforms (`DISCOVER`, `EXPLORE`, `CREATE`, `GROW`), About, Contact, and the **Landing Page Finale**.
- **Tiered 3D Mascot**: Automatically uses Tier 1 (`public/models/orbi.glb`) when present and valid, otherwise Tier 2 image-sculpted 3D mascot (`public/mascot/orbi-cutout.png` + `orbi-depth-inflate.png`), with Tier 3 procedural fallback.
- **Voice & Subtitles**: Supports switching between `take-1`, `take-2`, and `take-3`, plus English (`EN`) and Hindi (`HI`) subtitles, WebAudio amplitude lip-sync (`jawOpen`), Pause/Resume, and Mute.
- **Mobile & Accessibility**: Quality tiers (`high`, `mid`, `lite`), portrait camera framing, 44px+ touch targets, keyboard navigation, and 2D fallback for `prefers-reduced-motion` or no WebGL.

## Development

```bash
npm install
npm run dev
npm run build
```

## Swapping Mascot, Voice, and Content

### 1. Replace the 3D Mascot (`public/models/orbi.glb`)
1. Export a rigged GLB (<= 60k triangles, textures <= 2048) with:
   - **Animation clips**: `idle`, `float`, `walk`, `point`, `speak`, `react`, `thumbsup`, `wave`
   - **Morph targets**: `jawOpen`, `blinkL`, `blinkR`, `wink`, `smile`
2. Place it at `public/models/orbi.glb`.
3. On load, `OrbiGLB` validates all required clips and morphs via `validateGLBContract` in `src/character/CharacterAnimation.ts`. If valid, Tier 1 activates automatically with no code changes.

### 2. Replace Voice Narration (`public/audio/`)
1. Generate cues from a full narration MP3:
   ```bash
   python tools/make_cues.py <input.mp3> orbi-universe-kit/orbi-universe-kit/voice/script-en.txt out/cues.json
   ```
2. Split into 6 chapter MP3s (`chapter-portal.mp3`, `chapter-learning.mp3`, `chapter-lab.mp3`, `chapter-projects.mp3`, `chapter-tools.mp3`, `chapter-future.mp3`) + `narration.cues.json`:
   ```bash
   python tools/split_audio.py <input.mp3> out/cues.json public/audio/take-1
   ```
3. Subtitle text (EN & HI) lives in `src/data/narration.chapters.json`.

### 3. Update Content
- Learning paths & lessons: `src/data/learningPaths.ts`
- Creation Lab stations: `src/data/creationStations.ts`
- Project showcases: `src/data/projects.ts`
- AI tool categories & disclaimer: `src/data/tools.ts`
- Worlds, Hero, Orbi Way, About & Contact: `src/data/journey.ts`
