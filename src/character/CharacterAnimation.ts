import type { OrbiClip } from '../core/store';

export const REQUIRED_CLIPS: OrbiClip[] = [
  'idle',
  'float',
  'walk',
  'point',
  'speak',
  'react',
  'thumbsup',
  'wave',
];

export const REQUIRED_MORPHS = ['jawOpen', 'blinkL', 'blinkR', 'wink', 'smile'] as const;
export type OrbiMorph = (typeof REQUIRED_MORPHS)[number];

export interface CharacterAnimState {
  clip: OrbiClip;
  morphs: Record<OrbiMorph, number>;
  elapsed: number;
  reactTimer: number;
  nextBlinkAt: number;
  blinkProgress: number;
}

export function createCharacterAnimState(): CharacterAnimState {
  return {
    clip: 'idle',
    morphs: {
      jawOpen: 0,
      blinkL: 0,
      blinkR: 0,
      wink: 0,
      smile: 0.4,
    },
    elapsed: 0,
    reactTimer: 0,
    nextBlinkAt: 2.8,
    blinkProgress: 0,
  };
}

export function stepCharacterAnim(
  state: CharacterAnimState,
  clip: OrbiClip,
  jawOpen: number,
  paused: boolean,
  dt: number
): CharacterAnimState {
  if (!paused) {
    state.elapsed += dt;
  }

  if (clip !== state.clip) {
    state.clip = clip;
    if (clip === 'react') {
      state.reactTimer = 0.45;
    }
  }

  if (state.reactTimer > 0) {
    state.reactTimer = Math.max(0, state.reactTimer - dt);
  }

  // Natural periodic blink
  if (!paused && state.elapsed >= state.nextBlinkAt) {
    state.blinkProgress = 1;
    state.nextBlinkAt = state.elapsed + 2.5 + Math.random() * 2.5;
  }
  if (state.blinkProgress > 0) {
    state.blinkProgress = Math.max(0, state.blinkProgress - dt * 6);
  }

  const blinkVal = Math.sin(state.blinkProgress * Math.PI);
  state.morphs.blinkL = blinkVal;
  state.morphs.blinkR = clip === 'react' || clip === 'thumbsup' ? 1 : blinkVal;
  state.morphs.wink = clip === 'react' ? 1 : 0.35;
  state.morphs.jawOpen = jawOpen;
  state.morphs.smile = clip === 'thumbsup' || clip === 'wave' ? 0.9 : 0.45;

  return state;
}

export function validateGLBContract(
  clipNames: string[],
  morphNames: string[]
): { valid: boolean; missingClips: string[]; missingMorphs: string[] } {
  const missingClips = REQUIRED_CLIPS.filter((c) => !clipNames.includes(c));
  const missingMorphs = REQUIRED_MORPHS.filter((m) => !morphNames.includes(m));
  return {
    valid: missingClips.length === 0 && missingMorphs.length === 0,
    missingClips,
    missingMorphs,
  };
}
