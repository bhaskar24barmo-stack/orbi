# 08. Turning the supplied image into the 3D mascot

Supplied: `assets/mascot/orbi-reference-1.png` (original), `orbi-reference-2.jpg`, `orbi-cutout.png` (transparent
background, cropped, ready to use), `orbi-depth-inflate.png` (a first-pass puffy depth map made from the cutout).
The image IS the character. Never redesign him. Colours, cap, glasses, wink, hoodie text and thumbs-up stay exactly as drawn.

One image cannot reveal the back or sides, so any single-image 3D result invents hidden geometry and needs a quality check.
Use this ladder. Build Tier 3 first so nothing blocks, ship Tier 2 as soon as it looks great, upgrade to Tier 1 when a
validated GLB exists. All tiers expose the SAME component API (clips + morphs from docs/01), chosen at runtime:
GLB present and valid? use Tier 1 : Tier 2 available? use Tier 2 : Tier 3.

## Tier 1: real GLB generated from the image (the target)
1. Use an image-to-3D service or model on `orbi-cutout.png` (for example Meshy, Tripo, Hyper3D Rodin, or open-source
   Hunyuan3D / TripoSR run locally). Keys live only in a local `.env` that is git-ignored; never in client code,
   never committed. If no key or tool is available, SKIP to Tier 2 and tell the owner which service to use.
2. Clean in Blender (headless script is fine): fix scale, origin at the base, merge duplicate verts, remove floaters,
   retopologise or decimate to under 60k triangles, bake textures to 2048 max, keep the cap and hoodie as separate meshes.
3. Rig: a custom armature (Root, Spine, Head, Arm_L, Arm_R, four tentacle chains of 5-6 bones each, Eye_L, Eye_R), auto
   weights then manual fixes. Add shape keys `jawOpen`, `blinkL`, `blinkR`, `wink`, `smile`.
4. Author clips named exactly: idle, float, walk, point, speak, react, thumbsup, wave. Export GLB (Draco/Meshopt).
5. Validate in a dev check: all clips and morphs exist; silhouette from the front matches the cutout; no stretched faces
   when the head turns +-30 degrees. If it fails, fall back to Tier 2 and report why.

## Tier 2: image-sculpted mascot (ships immediately, uses the image itself)
Goal: the real illustration rendered as a lit, parallax, animated 3D object.
- Mesh: a high-resolution plane (about 256x320 segments) textured with `orbi-cutout.png`, alpha-cut, displaced in the
  vertex shader by a depth map. Start with `orbi-depth-inflate.png`; improve it by generating a monocular depth map
  (Depth Anything / MiDaS) if tools are available, then blend 60% model depth + 40% inflate so edges stay round.
- Fake volume: add a second slightly offset back layer with a darkened copy so rotation shows thickness; rim light via a
  fresnel term in the shader using the depth normals; soft contact shadow under him.
- Parts for animation: split by hand-drawn masks into layers sharing the same UVs: HEAD+CAP, FACE (eyes, mouth), HOODIE,
  ARM_THUMB, TENTACLES_LEFT, TENTACLES_BOTTOM. Rotation limited to about +-25 degrees so the flat back is never seen.
- Animation (shader + transforms): idle breathing (scale + vertex wave), tentacles sway (sine displacement weighted by
  distance from the body), thumbs-up arm bounce, head tilt toward the cursor/target, blink and wink overlays, mouth
  open/close (jawOpen) with a pre-cut mouth sprite or a vertex squash, hover squash-and-stretch for `react`.
  Map clip names (idle, float, walk, point, speak, react, thumbsup, wave) onto these procedural motions.
- Lighting: use MeshStandard-like shading from the depth normals so scene lights (cyan rim, violet fill) affect him,
  with bloom on the cyan details. Keep the original texture colours dominant.

## Tier 3: procedural placeholder
Spheres, tube tentacles with sucker discs, torus ring on the cap, round glasses, hoodie capsule with cyan text decal.
Same API. Only used if Tiers 1 and 2 both fail.

## Where he appears
Portal (emerges and waves), beside each planet (points), on the Lab floor (walks), presenting projects, circling the tool
ring, hopping the four Future steps, and standing beside the hero text on the landing page (docs/09).
