import type { LearningPath } from './learningPaths';

export interface ProjectShowcase {
  id: 'app-concept' | 'short-video' | 'portfolio';
  title: string;
  description: string;
  outcome: string;
  stepsOverview: string[];
  toolsUsed: string[];
  linkedPathId: LearningPath['id'];
  linkedPathLabel: string;
  color: string;
  position: [number, number, number];
}

export const PROJECTS: ProjectShowcase[] = [
  {
    id: 'app-concept',
    title: 'Your first app concept',
    description:
      'Plan a useful student app, describe its features, turn it into a clickable prototype.',
    outcome: 'A 3-screen interactive student app prototype ready to demo and test with classmates.',
    stepsOverview: [
      'Pick a real student workflow to simplify',
      'Write a structured app brief and feature list',
      'Generate and refine clickable UI screens with AI',
    ],
    toolsUsed: ['AI assistants', 'Coding assistants', 'Design tools'],
    linkedPathId: 'apps',
    linkedPathLabel: 'Build Apps with AI',
    color: '#6D3FE0',
    position: [-4.5, 0.4, -101],
  },
  {
    id: 'short-video',
    title: 'A short AI video',
    description:
      'Develop a story, write a script, create scenes, assemble a short video concept.',
    outcome: 'A 30–60 second story-driven video with storyboarded scenes, voiceover, and captions.',
    stepsOverview: [
      'Develop a one-sentence logline and 4-beat script',
      'Generate cohesive storyboard frames and motion clips',
      'Assemble scenes, voiceover, and captions in an edit',
    ],
    toolsUsed: ['AI assistants', 'Image generators', 'Video creators', 'Voice & audio'],
    linkedPathId: 'video',
    linkedPathLabel: 'AI Video Creation',
    color: '#EC4899',
    position: [0, 0.8, -107],
  },
  {
    id: 'portfolio',
    title: 'A personal portfolio',
    description:
      'Generate visual ideas and build a simple website to present your work.',
    outcome: 'A responsive personal portfolio webpage showcasing your projects, bio, and contact link.',
    stepsOverview: [
      'Plan your portfolio sections and personal story',
      'Create custom header visuals and project thumbnails',
      'Build and publish a responsive HTML/CSS/JS site',
    ],
    toolsUsed: ['AI assistants', 'Image generators', 'Coding assistants', 'Design tools'],
    linkedPathId: 'web',
    linkedPathLabel: 'Build Websites',
    color: '#2BB8F0',
    position: [4.5, 0.3, -113],
  },
];
