# ORBI Universe Kit

Everything an AI coding agent (Google Antigravity, Claude Code, Cursor) needs to build the
ORBI 3D learning universe. Live 2D reference: https://eloquent-malasada-40f33f.netlify.app/

## What is inside
| Path | Purpose |
|---|---|
| `MASTER_PROMPT.md` | The master prompt. Paste this into Antigravity's Agent Manager. |
| `docs/01-brand-and-mascot.md` | Mascot look, colours, animation + GLB contract |
| `docs/02-content.md` | The real website content (must be preserved) |
| `docs/03-scroll-journey.md` | **How the world moves as you scroll** (frame by frame, world by world) |
| `docs/04-architecture.md` | Folders, components, the single master timeline |
| `docs/05-voice-and-subtitles.md` | How the narration plays, is synced and is subtitled |
| `docs/06-mobile-and-performance.md` | Mobile, fallback and performance rules |
| `docs/07-acceptance-checklist.md` | Tests the agent must pass before it says "done" |
| `docs/08-image-to-3d-mascot.md` | How your mascot image becomes the 3D model (3 tiers) |
| `docs/09-landing-finale.md` | How the journey ends on the real landing page |
| `voice/script-en.txt`, `voice/script-hi.txt` | Narration scripts (English, Hindi), one line per cue |
| `voice/narration-chapters.json` | The script split into one chapter per world |
| `assets/mascot/` | Your mascot images, plus `orbi-cutout.png` (transparent) and `orbi-depth-inflate.png` (depth map) |
| `assets/audio/take-1..3.mp3` | Your three voiceover files (each about 2 min 15 s) |
| `tools/` | Helper scripts to align the audio and cut it into chapters |

## How to use (5 steps)
1. Unzip, then open the **folder** in Antigravity (File > Open Folder).
2. Open `MASTER_PROMPT.md`, copy everything, and paste it into the Agent Manager as a new task.
3. Listen to `assets/audio/take-1/2/3.mp3` and pick the best take. Tell the agent which one
   (for example: "Use take-2 as the final narration, language: Hindi"). Delete the other two if you like.
4. Let the agent work phase by phase. It will stop and ask you for: the lesson text from your
   existing repo, the final GLB (if you have one) and the logo file (if you have one).
5. When it says a phase is done, open the preview and scroll. Compare with `docs/03-scroll-journey.md`.

## Important notes
- The three MP3s are single continuous narrations. The kit cuts the chosen one into six
  chapters (one per world) so the voice follows your scroll. See `docs/05-voice-and-subtitles.md`.
- Which language each take is, and which is best, is not recorded here. Set it in step 3.
- A real rigged mascot GLB must be modelled by a 3D artist (or an image-to-3D tool plus Blender rigging).
  The agent first builds a procedural placeholder with identical animation names, so nothing
  blocks. Dropping in the final GLB later needs no code change.
- Never put an ElevenLabs or any other API key in the website code. The site only plays the static MP3s.
