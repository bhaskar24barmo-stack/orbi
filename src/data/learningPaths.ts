export interface LessonItem {
  id: string;
  title: string;
  duration: string;
  summary: string;
  activity: string;
  takeaway: string;
}

export interface LearningPath {
  id: 'fundamentals' | 'tools' | 'apps' | 'web' | 'video' | 'design';
  title: string;
  level: 'Beginner' | 'Creative';
  lessonCount: number;
  description: string;
  modalDescription: string;
  color: string;
  accent: string;
  planetPosition: [number, number, number];
  lessons: LessonItem[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'fundamentals',
    title: 'AI Fundamentals',
    level: 'Beginner',
    lessonCount: 6,
    description:
      'Understand AI, machine learning, generative AI, prompts and responsible use, explained simply.',
    modalDescription:
      'Build a strong foundation. These starter lessons introduce the most important AI ideas in plain English.',
    color: '#2BB8F0',
    accent: '#85E6FF',
    planetPosition: [-4.2, 1.1, -18],
    lessons: [
      {
        id: 'what-is-ai',
        title: 'What is Artificial Intelligence?',
        duration: '5 min',
        summary:
          'Discover how software recognizes patterns, makes predictions, and assists with everyday tasks—without magic or jargon.',
        activity: 'Spot 5 AI-powered features you already use on your phone or laptop.',
        takeaway: 'AI is a pattern-finding tool built by humans to solve specific problems.',
      },
      {
        id: 'how-ai-learns',
        title: 'How does AI learn from data?',
        duration: '6 min',
        summary:
          'Explore how machine learning models improve by studying examples, testing predictions, and adjusting from feedback.',
        activity: 'Compare rule-based code with a simple image-sorting model.',
        takeaway: 'Better, fairer training examples lead to more reliable AI behavior.',
      },
      {
        id: 'generative-ai',
        title: 'Generative AI: text, images and more',
        duration: '6 min',
        summary:
          'Learn how modern models create new text, code, images, audio, and video from the patterns they have learned.',
        activity: 'Turn one creative idea into three formats: a summary, a visual concept, and a short script.',
        takeaway: 'Generative AI creates plausible outputs—your direction makes them original.',
      },
      {
        id: 'what-is-a-prompt',
        title: 'What is a prompt?',
        duration: '5 min',
        summary:
          'Master the four building blocks of a clear prompt: role, goal, context, and output format.',
        activity: 'Rewrite a vague one-line request into a structured prompt and compare results.',
        takeaway: 'Clear instructions save time and give you much higher-quality answers.',
      },
      {
        id: 'check-ai-answers',
        title: 'How to check AI answers',
        duration: '5 min',
        summary:
          'Understand why AI can sound confident even when wrong, and learn a quick 3-step verification habit.',
        activity: 'Fact-check three AI-generated statements against primary sources.',
        takeaway: 'Always verify facts, dates, quotes, and math before using AI output.',
      },
      {
        id: 'responsible-ai',
        title: 'Using AI safely and responsibly',
        duration: '6 min',
        summary:
          'Protect your privacy, credit your own thinking, and avoid bias or plagiarism when learning with AI.',
        activity: 'Create your personal 4-rule checklist for school and creative projects.',
        takeaway: 'Use AI as a creative co-pilot while keeping your voice and judgment in charge.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'AI Tools & Productivity',
    level: 'Beginner',
    lessonCount: 5,
    description:
      'Tools for studying, research, writing, planning, presentations and everyday tasks.',
    modalDescription:
      'Understand how to choose and use AI tools for everyday learning and creative work.',
    color: '#F59E0B',
    accent: '#FCD34D',
    planetPosition: [4.6, -0.8, -26],
    lessons: [
      {
        id: 'choose-assistant',
        title: 'Choosing the right AI assistant',
        duration: '5 min',
        summary:
          'Match the task to the tool—when to use conversational assistants, search companions, or specialized study helpers.',
        activity: 'Pick one study goal and test which assistant workflow fits it best.',
        takeaway: 'Knowing what a tool is built for beats trying one tool for everything.',
      },
      {
        id: 'research-study',
        title: 'Research and study workflows',
        duration: '6 min',
        summary:
          'Turn dense articles or lecture notes into clear study guides, flashcards, and practice quizzes.',
        activity: 'Summarize a class topic and generate 5 self-test questions.',
        takeaway: 'Active recall with AI quizzes helps you remember far more than passive reading.',
      },
      {
        id: 'writing-brainstorming',
        title: 'Writing and brainstorming with AI',
        duration: '6 min',
        summary:
          'Beat blank-page syndrome by outlining ideas, exploring angles, and refining clarity without losing your own voice.',
        activity: 'Draft an outline for a school essay or project pitch in 3 iterations.',
        takeaway: 'Use AI to spark options and tighten structure, then write in your own words.',
      },
      {
        id: 'presentations',
        title: 'Presentations and productivity',
        duration: '5 min',
        summary:
          'Organize talking points, slide flow, and weekly study schedules in minutes.',
        activity: 'Convert a 1-page project note into a 5-slide presentation outline.',
        takeaway: 'Great slides tell a clear story—one idea per slide.',
      },
      {
        id: 'personal-toolkit',
        title: 'Build your personal AI toolkit',
        duration: '5 min',
        summary:
          'Curate a lightweight set of go-to prompts and workflows you can reuse across subjects.',
        activity: 'Save 3 reusable prompt templates for study, writing, and planning.',
        takeaway: 'A small, well-tested toolkit beats dozens of unused bookmarks.',
      },
    ],
  },
  {
    id: 'apps',
    title: 'Build Apps with AI',
    level: 'Beginner',
    lessonCount: 5,
    description:
      'Turn an idea into an app: planning, prompting, prototyping, testing and iteration.',
    modalDescription:
      'Go from an idea to an app plan and learn the building blocks of an AI-assisted workflow.',
    color: '#6D3FE0',
    accent: '#A78BFA',
    planetPosition: [-4.5, -1.2, -34],
    lessons: [
      {
        id: 'find-problem',
        title: 'Find a problem worth solving',
        duration: '5 min',
        summary:
          'Identify a real everyday frustration for students—like tracking homework, splitting study time, or organizing club events.',
        activity: 'Write a 2-sentence problem statement for a student app idea.',
        takeaway: 'The best apps solve one clear problem simply.',
      },
      {
        id: 'app-brief',
        title: 'Write an app brief',
        duration: '6 min',
        summary:
          'Define who your app is for, its 3 must-have features, and what success looks like before writing any code.',
        activity: 'Draft a mini app brief with target user, core loop, and 3 features.',
        takeaway: 'A clear brief makes AI coding assistants dramatically more accurate.',
      },
      {
        id: 'screens-journeys',
        title: 'Plan screens and user journeys',
        duration: '6 min',
        summary:
          'Sketch the main screens and trace how a user moves from opening the app to completing their goal.',
        activity: 'Map a 3-screen flow: Home, Action, and Result.',
        takeaway: 'Good user journeys remove extra clicks and confusion.',
      },
      {
        id: 'first-prototype',
        title: 'Build a first prototype with AI',
        duration: '7 min',
        summary:
          'Prompt an AI assistant step by step to generate a clickable prototype you can test right in the browser.',
        activity: 'Build and preview your first interactive screen layout.',
        takeaway: 'Build in small, testable slices instead of asking for everything at once.',
      },
      {
        id: 'test-improve',
        title: 'Test, improve and present your app',
        duration: '5 min',
        summary:
          'Spot broken edge cases, gather feedback from a friend, and polish your demo story.',
        activity: 'Run a 5-point click test and fix one usability issue.',
        takeaway: 'Iteration turns a rough prototype into something people love using.',
      },
    ],
  },
  {
    id: 'web',
    title: 'Build Websites',
    level: 'Beginner',
    lessonCount: 5,
    description:
      'Learn how websites work and create your first responsive website with AI as your assistant.',
    modalDescription:
      'Learn the foundations of websites and create a first page with AI as your assistant.',
    color: '#10B981',
    accent: '#6EE7B7',
    planetPosition: [4.4, 1.3, -42],
    lessons: [
      {
        id: 'how-websites-work',
        title: 'How websites work',
        duration: '5 min',
        summary:
          'See how browsers, URLs, HTML, CSS, and JavaScript work together to show a page on any screen.',
        activity: 'Inspect a live webpage to see its structure and styles.',
        takeaway: 'Every website is just structured content, styling, and interactivity.',
      },
      {
        id: 'website-structure',
        title: 'Plan your website structure',
        duration: '5 min',
        summary:
          'Organize a page into clear sections: hero, value points, showcase, and contact.',
        activity: 'Outline the 5 sections for your personal or club site.',
        takeaway: 'Visitors scan pages fast—clear hierarchy guides their eyes.',
      },
      {
        id: 'html-css-js',
        title: 'Understand HTML, CSS and JavaScript',
        duration: '6 min',
        summary:
          'Learn what each language does so you can read, tweak, and guide AI-generated code with confidence.',
        activity: 'Change a headline, color token, and button click action.',
        takeaway: 'HTML is structure, CSS is style, JavaScript is behavior.',
      },
      {
        id: 'responsive-landing',
        title: 'Create a responsive landing page',
        duration: '7 min',
        summary:
          'Make your layout adapt cleanly from desktop monitors to 390px mobile screens.',
        activity: 'Test your page in both desktop and mobile viewports.',
        takeaway: 'Responsive design ensures every visitor gets a great experience.',
      },
      {
        id: 'test-publish',
        title: 'Test and publish your work',
        duration: '5 min',
        summary:
          'Check links, contrast, and loading speed, then deploy your site to a live URL you can share.',
        activity: 'Run a pre-launch checklist and share your live link.',
        takeaway: 'Shipping a real URL is the fastest way to learn web development.',
      },
    ],
  },
  {
    id: 'video',
    title: 'AI Video Creation',
    level: 'Creative',
    lessonCount: 5,
    description:
      'Scripts, storyboards, image generation, video workflows, editing and storytelling.',
    modalDescription:
      'Learn the creative process behind making a short video with AI tools.',
    color: '#EC4899',
    accent: '#F9A8D4',
    planetPosition: [-4.0, 0.9, -50],
    lessons: [
      {
        id: 'idea-audience',
        title: 'Choose an idea and audience',
        duration: '5 min',
        summary:
          'Pick a clear 30-to-60 second concept and decide who you are making it for and how it should feel.',
        activity: 'Write a one-sentence logline for your short video.',
        takeaway: 'Strong stories start with one clear emotion or takeaway.',
      },
      {
        id: 'short-script',
        title: 'Write a short script',
        duration: '6 min',
        summary:
          'Structure a punchy hook, visual middle, and memorable ending using AI as your co-writer.',
        activity: 'Draft a 4-beat voiceover script under 120 words.',
        takeaway: 'Keep narration tight so the visuals have room to breathe.',
      },
      {
        id: 'storyboard',
        title: 'Create a storyboard',
        duration: '6 min',
        summary:
          'Break your script into shots with framing, camera movement, and mood notes before generating media.',
        activity: 'Plan 6 shot cards matching your 4-beat script.',
        takeaway: 'Storyboarding prevents random clips and keeps visual flow consistent.',
      },
      {
        id: 'visuals-clips',
        title: 'Generate visuals and video clips',
        duration: '7 min',
        summary:
          'Use consistent style prompts to generate keyframes and turn them into smooth motion clips.',
        activity: 'Create 3 matching scene prompts with shared lighting and palette.',
        takeaway: 'Consistent style keywords keep every shot in the same world.',
      },
      {
        id: 'edit-review',
        title: 'Edit and review your final video',
        duration: '5 min',
        summary:
          'Time your cuts to voiceover and music, add readable captions, and review pacing.',
        activity: 'Check audio levels, subtitle timing, and opening 3-second hook.',
        takeaway: 'Great editing is what turns clips into a story.',
      },
    ],
  },
  {
    id: 'design',
    title: 'AI Images & Design',
    level: 'Creative',
    lessonCount: 5,
    description:
      'Write image prompts, create original visuals and learn the foundations of good design.',
    modalDescription:
      'Explore image prompting and visual design while learning to make original creative work.',
    color: '#8B5CF6',
    accent: '#E98BC4',
    planetPosition: [4.2, -0.7, -58],
    lessons: [
      {
        id: 'how-images-work',
        title: 'How AI image generation works',
        duration: '5 min',
        summary:
          'Understand how diffusion models turn noise into detailed images guided by your text description.',
        activity: 'Compare how changing one adjective transforms an entire scene.',
        takeaway: 'Every word in a visual prompt steers composition, texture, and mood.',
      },
      {
        id: 'clear-visual-prompts',
        title: 'Write clear visual prompts',
        duration: '6 min',
        summary:
          'Combine subject, action, setting, medium, and color palette into crisp, repeatable prompts.',
        activity: 'Build a 5-part visual prompt for an original character or poster.',
        takeaway: 'Specific visual nouns and lighting words beat vague "cool" adjectives.',
      },
      {
        id: 'style-composition',
        title: 'Choose style, composition and lighting',
        duration: '6 min',
        summary:
          'Use framing (wide, close-up, isometric), rim lighting, and contrast to make visuals feel intentional.',
        activity: 'Test 3 lighting setups on the same subject.',
        takeaway: 'Lighting and framing create depth and focus.',
      },
      {
        id: 'consistent-set',
        title: 'Create a consistent visual set',
        duration: '6 min',
        summary:
          'Keep characters, icons, and backgrounds cohesive across a project using shared style anchors.',
        activity: 'Design a matching 3-image series for a presentation or app.',
        takeaway: 'Cohesion makes student projects look studio-grade.',
      },
      {
        id: 'review-refine',
        title: 'Review and refine your designs',
        duration: '5 min',
        summary:
          'Spot visual artifacts, check readability, and pair generated art with clean typography.',
        activity: 'Critique and iterate on one hero graphic for your portfolio.',
        takeaway: 'Taste and editing are your creative superpower.',
      },
    ],
  },
];

export function getLearningPathById(id: string): LearningPath | undefined {
  return LEARNING_PATHS.find((p) => p.id === id);
}
