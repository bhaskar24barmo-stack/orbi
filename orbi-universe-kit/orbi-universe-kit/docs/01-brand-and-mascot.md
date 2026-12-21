# 01. Brand and Mascot

## Identity
Name: ORBI. Tagline: "Learn AI. Build anything." Audience: students. Tone: curious, friendly, premium.
Theme colour / space background: #090817.

## Palette
| Token | Value | Use |
|---|---|---|
| --orbi-violet | ~#6D3FE0 | mascot body, planets, hero glow |
| --orbi-violet-deep | ~#3B1D8F | shadows, nebula |
| --orbi-cyan | ~#2BB8F0 | logo ring, UI accents, holograms, rim light |
| --orbi-pink | ~#E98BC4 | tentacle suckers, small highlights |
| --orbi-black | #0B0B12 | cap, hoodie |
| --space | #090817 | background, fog base |

## Logo
Mark = the cyan "O" ring from the cap (thick, glossy, slightly bevelled). Wordmark = "Orbi" in a rounded
friendly bold sans in cyan. If an official logo file is provided, use it instead.
Loading reveal: the ring is drawn as a metallic chrome torus that spins, catches an environment-map
sweep, then fills cyan, and the wordmark resolves beside it.

## Mascot (see assets/mascot/*)
Purple octopus. One big round eye with blue iris and a white highlight; the other eye is winking behind
thin round grey-metal glasses. Open smiling mouth with red tongue. Black backwards baseball cap with a
cyan "O" ring logo and cyan trim band. Black hoodie with cyan "Orbi" text, cyan drawstrings with tips,
cyan cuffs. One arm raised in a thumbs-up. Four lower tentacles with pink suckers, no legs.
Material: smooth glossy plastic/silicone with soft subsurface feel; fabric for hoodie and cap.

## Technical contract
File: public/models/orbi.glb (single model, real skeleton, about 40-70k triangles max, textures <= 2048).
Animation clips (exact names): `idle`, `float`, `walk`, `point`, `speak`, `react`, `thumbsup`, `wave`.
Because he has no legs, `walk` = tentacle crawl / glide with body bob.
Morph targets: `jawOpen` (lip-sync), `blinkL`, `blinkR`, `wink`, `smile`.
Bones the code may target: Root, Spine, Head, Eye_L, Eye_R, Arm_R (thumbs-up arm), Arm_L, Tentacle_1..4 (chains).

## Placeholder (build first)
Procedural R3F version: sphere head, capsule/tube tentacles with sucker discs, torus ring on cap, round glasses
(torus), hoodie as a lathe/capsule shape with a cyan text decal. It must expose the SAME clip names and morph
names through CharacterAnimation, so swapping to the real GLB changes no other code.

## Swap steps (document in README)
1. Export GLB with the clips and morph targets above. 2. Put it at public/models/orbi.glb.
3. Run the clip/morph validator (tools or a dev-only console check). 4. Done.

## Behaviours
idle: breathing + slow tentacle sway + blink. float: gentle vertical bob while camera travels.
walk: tentacle crawl on platforms (Lab). point: arm toward hovered planet/station/project.
speak: jawOpen driven by audio amplitude. react: quick squash and wink on hover/click. thumbsup: success moments.
Orbi always keeps his head/eye oriented toward the camera or the thing he points at.
