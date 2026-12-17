// ─────────────────────────────────────────────────────────────
//  PROJECTS — fill in `github` and `demo` when ready.
//  Empty links render as a disabled "Coming soon" state, never a dead link.
//  `visual` picks a built-in illustration: 'booking' | 'shortener' | 'chat' | 'flights'.
//  To use a screenshot instead, set `image: './projects/bookmyslot.png'` (put it in /public/projects/).
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    id: 'url-shortener',
    name: 'URL Shortener',
    category: 'Backend Engineering',
    description:
      'A backend-focused URL shortening service designed to generate compact URLs and efficiently redirect users to their original destinations.',
    features: [
      'URL shortening',
      'Custom short URLs',
      'Redirect handling',
      'PostgreSQL persistence',
      'Redis caching',
      'Containerized deployment',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    github: '',
    demo: '',
    image: '',
    visual: 'shortener',
    accent: '#628BFF',
  },
  {
    id: 'devwrite-chat',
    name: 'DevWrite Chat',
    category: 'Generative AI',
    description:
      'An AI-powered application that allows users to interact with an LLM through a conversational interface.',
    features: ['LLM integration', 'Prompt-based interactions', 'FastAPI backend', 'API-driven communication'],
    stack: ['Python', 'FastAPI', 'OpenAI API'],
    github: '',
    demo: '',
    image: '',
    visual: 'chat',
    accent: '#A66CDA',
  },
  {
    id: 'airlytics',
    name: 'Airlytics',
    category: 'Data Analysis / Application Development',
    description:
      'A flight price exploration and comparison platform designed to help users explore flight options and understand pricing information.',
    features: ['Flight search', 'Price comparison', 'Dashboard', 'Data visualization'],
    stack: ['Python', 'Data Analysis', 'APIs'],
    github: '',
    demo: '',
    image: '',
    visual: 'flights',
    accent: '#E66BA7',
  },
];
