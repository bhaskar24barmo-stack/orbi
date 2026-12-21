export const TOOLS_DISCLAIMER =
  "Tool availability and pricing can change, so always check the provider's official site.";

export interface ToolDestination {
  id: string;
  name: string;
  helpsWith: string;
  description: string;
  useCases: string[];
  color: string;
}

export const AI_TOOLS: ToolDestination[] = [
  {
    id: 'assistants',
    name: 'AI assistants',
    helpsWith: 'Brainstorming, explaining concepts, and drafting outlines',
    description:
      'Conversational AI companions that help you break down hard topics, test ideas, and iterate on prompts.',
    useCases: [
      'Ask for step-by-step explanations in plain language',
      'Brainstorm project angles and outlines',
      'Practice interview or presentation questions',
    ],
    color: '#2BB8F0',
  },
  {
    id: 'images',
    name: 'Image generators',
    helpsWith: 'Creating original illustrations, posters, and concept art',
    description:
      'Text-to-image tools that turn descriptive prompts into custom visuals for stories, slides, and portfolios.',
    useCases: [
      'Generate moodboards and storyboard keyframes',
      'Create custom hero illustrations for class projects',
      'Explore color palettes and lighting styles',
    ],
    color: '#E98BC4',
  },
  {
    id: 'video',
    name: 'Video creators',
    helpsWith: 'Turning scripts and images into short motion clips',
    description:
      'AI video workflows that animate still frames, assist with scene transitions, and speed up editing.',
    useCases: [
      'Animate storyboard frames into 4-second shots',
      'Generate visual B-roll for explainer videos',
      'Auto-generate captions for accessibility',
    ],
    color: '#EC4899',
  },
  {
    id: 'voice',
    name: 'Voice & audio',
    helpsWith: 'Narration, soundscapes, and clear audio cleanup',
    description:
      'Audio tools for recording clean voiceovers, generating background ambience, and transcribing interviews.',
    useCases: [
      'Clean up background noise in student recordings',
      'Transcribe study notes or project interviews',
      'Prototype narration timing for video edits',
    ],
    color: '#A78BFA',
  },
  {
    id: 'coding',
    name: 'Coding assistants',
    helpsWith: 'Writing, debugging, and understanding app and web code',
    description:
      'Developer helpers that explain errors, scaffold components, and help you build interactive prototypes faster.',
    useCases: [
      'Build a responsive HTML/CSS/JS landing page',
      'Debug layout or logic issues step by step',
      'Learn what each line of code does as you build',
    ],
    color: '#10B981',
  },
  {
    id: 'study',
    name: 'Study helpers',
    helpsWith: 'Summarizing notes, flashcards, and exam practice',
    description:
      'Learning-focused tools designed to turn reading material into active-recall quizzes and structured study plans.',
    useCases: [
      'Create practice quizzes from lecture notes',
      'Break long chapters into key takeaways',
      'Build a balanced weekly revision schedule',
    ],
    color: '#F59E0B',
  },
  {
    id: 'productivity',
    name: 'Productivity',
    helpsWith: 'Organizing tasks, notes, and slide presentations',
    description:
      'Everyday workflow tools that keep group projects, deadlines, and presentation decks clear and organized.',
    useCases: [
      'Turn messy meeting notes into action items',
      'Structure a 5-slide project presentation',
      'Plan milestones for a weekend build',
    ],
    color: '#38BDF8',
  },
  {
    id: 'design',
    name: 'Design tools',
    helpsWith: 'Layouts, typography, color systems, and prototypes',
    description:
      'Visual design environments with smart layout helpers for posters, app screens, and portfolio sites.',
    useCases: [
      'Wireframe mobile app screens before coding',
      'Check color contrast and typography hierarchy',
      'Package graphics for web and social sharing',
    ],
    color: '#6D3FE0',
  },
];
