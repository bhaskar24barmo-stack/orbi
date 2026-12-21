import type { LearningPath } from './learningPaths';

export interface CreationStation {
  id: 'app' | 'website' | 'video' | 'design';
  label: string;
  title: string;
  summary: string;
  steps: string[];
  pathId: LearningPath['id'];
  color: string;
  position: [number, number, number];
}

export const CREATION_SECTION_COPY = {
  eyebrow: 'LEARN THROUGH CREATION',
  headline: "Don't just learn about AI. Make things with it.",
  description:
    'Understand a concept, try a tool, follow a guided workflow, make something you can show.',
  points: [
    'Step-by-step guides for first-time creators',
    'Realistic projects with clear outcomes',
    'Prompting tips and responsible AI habits',
    'Skills that grow with your curiosity',
  ],
  cta: 'Choose a project',
};

export const CREATION_STATIONS: CreationStation[] = [
  {
    id: 'app',
    label: 'APP',
    title: 'App Prototype Station',
    summary: 'Assemble a student app concept from problem brief to interactive screen tiles.',
    steps: [
      'Define the student problem in 2 clear sentences',
      'Prompt AI to outline 3 core screens and actions',
      'Test the clickable prototype and refine the flow',
    ],
    pathId: 'apps',
    color: '#6D3FE0',
    position: [-5.2, 0, -76],
  },
  {
    id: 'website',
    label: 'WEBSITE',
    title: 'Responsive Web Station',
    summary: 'Watch a layout assemble into a clean, responsive page for desktop and mobile.',
    steps: [
      'Structure hero, showcase, and contact sections',
      'Generate semantic HTML, CSS tokens, and interactivity',
      'Preview at desktop and 390px mobile widths',
    ],
    pathId: 'web',
    color: '#10B981',
    position: [-1.75, 0, -79],
  },
  {
    id: 'video',
    label: 'VIDEO',
    title: 'AI Video Timeline Station',
    summary: 'Slide storyboard frames into a paced timeline with narration and captions.',
    steps: [
      'Write a tight 4-beat script for your story',
      'Storyboard 6 consistent visual frames',
      'Sync clips, voiceover, and high-contrast subtitles',
    ],
    pathId: 'video',
    color: '#EC4899',
    position: [1.75, 0, -79],
  },
  {
    id: 'design',
    label: 'DESIGN',
    title: 'Visual Prompt & Design Station',
    summary: 'Type a structured visual prompt and see an original concept materialize.',
    steps: [
      'Combine subject, medium, composition, and lighting',
      'Generate variations and keep palette consistent',
      'Pair the artwork with clean, readable typography',
    ],
    pathId: 'design',
    color: '#2BB8F0',
    position: [5.2, 0, -76],
  },
];
