export type WorldId = 'portal' | 'learning' | 'lab' | 'projects' | 'tools' | 'future';

export interface WorldMeta {
  id: WorldId;
  index: number;
  label: string;
  shortLabel: string;
  range: [number, number];
  anchorProgress: number;
  fogColor: string;
  keyColor: string;
}

export const WORLDS: WorldMeta[] = [
  {
    id: 'portal',
    index: 0,
    label: 'World 01 · The Portal',
    shortLabel: 'Portal',
    range: [0, 0.12],
    anchorProgress: 0.04,
    fogColor: '#090817',
    keyColor: '#2BB8F0',
  },
  {
    id: 'learning',
    index: 1,
    label: 'World 02 · Learning Galaxy',
    shortLabel: 'Learn',
    range: [0.12, 0.4],
    anchorProgress: 0.16,
    fogColor: '#120B2E',
    keyColor: '#6D3FE0',
  },
  {
    id: 'lab',
    index: 2,
    label: 'World 03 · Creation Lab',
    shortLabel: 'Lab',
    range: [0.4, 0.55],
    anchorProgress: 0.47,
    fogColor: '#0D1E2E',
    keyColor: '#85E6FF',
  },
  {
    id: 'projects',
    index: 3,
    label: 'World 04 · Project Galaxy',
    shortLabel: 'Projects',
    range: [0.55, 0.7],
    anchorProgress: 0.62,
    fogColor: '#1D0A28',
    keyColor: '#EC4899',
  },
  {
    id: 'tools',
    index: 4,
    label: 'World 05 · AI Tool Galaxy',
    shortLabel: 'Tools',
    range: [0.7, 0.85],
    anchorProgress: 0.77,
    fogColor: '#071E26',
    keyColor: '#2BB8F0',
  },
  {
    id: 'future',
    index: 5,
    label: 'World 06 · The Future',
    shortLabel: 'Future',
    range: [0.85, 1.0],
    anchorProgress: 0.9,
    fogColor: '#1E1238',
    keyColor: '#F59E0B',
  },
];

export const HERO_CONTENT = {
  eyebrow: 'YOUR AI JOURNEY STARTS HERE',
  headline: 'Learn AI. Build anything.',
  body: 'From your first AI prompt to building apps, websites and videos, explore the tools and skills that turn your ideas into reality. No experience needed. Just curiosity.',
  primaryCta: 'Explore learning paths',
  secondaryCta: 'See what you can create',
  trustPoints: ['Beginner friendly', 'Learn by creating', 'Made for students'],
  chips: [
    'Start at zero (no coding experience needed)',
    'Learn by making (build real mini projects)',
    'Your ideas matter',
  ],
};

export interface OrbiWayStep {
  number: string;
  title: string;
  description: string;
  color: string;
}

export const ORBI_WAY_STEPS: OrbiWayStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Start with the basics. Learn core ideas in simple language, one concept at a time.',
    color: '#2BB8F0',
  },
  {
    number: '02',
    title: 'EXPLORE',
    description: 'Try useful tools. See what AI tools do and when they are useful.',
    color: '#6D3FE0',
  },
  {
    number: '03',
    title: 'CREATE',
    description: 'Build a project. Apply what you learn to make something of your own.',
    color: '#EC4899',
  },
  {
    number: '04',
    title: 'GROW',
    description: 'Keep experimenting. Reflect, improve your work and take on a new challenge.',
    color: '#F59E0B',
  },
];

export const ABOUT_CONTENT = {
  headline: 'Curiosity is your superpower.',
  body: 'We believe every student should have the confidence to explore new technology. Orbi makes AI easier to understand and more exciting to use, so young creators can turn their ideas into reality.',
  email: 'hello@orbi.learn',
  footerTagline: 'Learn AI. Build Anything.',
  copyright: '© Orbi',
};

export function worldAtProgress(progress: number): WorldMeta {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = WORLDS.length - 1; i >= 0; i--) {
    if (p >= WORLDS[i].range[0]) return WORLDS[i];
  }
  return WORLDS[0];
}
