// ─────────────────────────────────────────────────────────────
//  SKILLS — add, remove or reorder freely.
//  `icon` is a key from src/components/Icon.jsx; `color` is the brand color.
//  Items without a brand logo use a Lucide icon and render as compact chips.
// ─────────────────────────────────────────────────────────────

export const skillCategories = [
  {
    id: 'backend',
    title: 'Backend Development',
    blurb: 'APIs, services, and the logic that holds them together.',
    icon: 'Server',
    accent: '#E66BA7',
    tools: [
      { name: 'Python', icon: 'python', color: '#3776AB' },
      { name: 'Java', icon: 'java', color: '#ED8B00' },
      { name: 'FastAPI', icon: 'fastapi', color: '#009688' },
      { name: 'Flask', icon: 'flask', color: '#F5F0FA' },
      { name: 'Node.js', icon: 'node', color: '#5FA04E' },
      { name: 'Express.js', icon: 'express', color: '#F5F0FA' },
    ],
    concepts: [
      { name: 'REST APIs', icon: 'Network' },
      { name: 'Authentication & Authorization', icon: 'ShieldCheck' },
      { name: 'API Integration', icon: 'Plug' },
      { name: 'Backend Architecture', icon: 'Layers' },
    ],
  },
  {
    id: 'data-infra',
    title: 'Database & Infrastructure',
    blurb: 'Storing, caching, shipping and versioning it all.',
    icon: 'Database',
    accent: '#A66CDA',
    tools: [
      { name: 'PostgreSQL', icon: 'postgres', color: '#4169E1' },
      { name: 'MySQL', icon: 'mysql', color: '#4479A1' },
      { name: 'MongoDB', icon: 'mongodb', color: '#47A248' },
      { name: 'Redis', icon: 'redis', color: '#FF4438' },
      { name: 'Docker', icon: 'docker', color: '#2496ED' },
      { name: 'Git', icon: 'git', color: '#F05032' },
      { name: 'GitHub', icon: 'github', color: '#F5F0FA' },
      { name: 'Postman', icon: 'postman', color: '#FF6C37' },
      { name: 'Render', icon: 'render', color: '#F5F0FA' },
    ],
    concepts: [
      { name: 'SQL', icon: 'Terminal' },
      { name: 'Database Design', icon: 'Boxes' },
    ],
  },
];

export const aiGroups = [
  {
    title: 'Data Analysis',
    icon: 'ChartColumn',
    accent: '#628BFF',
    items: [
      { name: 'NumPy', icon: 'numpy', color: '#4DABCF' },
      { name: 'Pandas', icon: 'pandas', color: '#E70488' },
      { name: 'Matplotlib', icon: 'ChartLine', color: '#11557C' },
      { name: 'Power BI', icon: 'ChartColumn', color: '#F2C811' },
      { name: 'Data Cleaning', icon: 'Filter' },
      { name: 'Exploratory Data Analysis', icon: 'Search' },
    ],
  },
  {
    title: 'Generative AI & LLMs',
    icon: 'BrainCircuit',
    accent: '#E66BA7',
    wide: true,
    items: [
      { name: 'Hugging Face', icon: 'huggingface', color: '#FFD21E' },
      { name: 'LangChain', icon: 'langchain', color: '#3FB5A3' },
      { name: 'OpenAI API', icon: 'Sparkles', color: '#F5F0FA' },
      { name: 'Large Language Models', icon: 'MessageSquareText' },
      { name: 'Prompt Engineering', icon: 'Terminal' },
      { name: 'Embeddings', icon: 'Boxes' },
      { name: 'Vector Databases', icon: 'Database' },
      { name: 'Retrieval-Augmented Generation (RAG)', icon: 'Layers' },
      { name: 'AI Agents', icon: 'Bot' },
    ],
  },
  {
    title: 'Geospatial & Maps',
    icon: 'Map',
    accent: '#628BFF',
    items: [
      { name: 'Leaflet', icon: 'leaflet', color: '#7EBC6F' },
      { name: 'Maps Integration', icon: 'MapPin' },
      { name: 'Geospatial Visualization', icon: 'Globe' },
      { name: 'Location-based Applications', icon: 'Navigation' },
    ],
  },
];
