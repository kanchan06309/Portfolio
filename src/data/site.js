// ─────────────────────────────────────────────────────────────
//  SITE CONFIG — edit this file to update personal info & links.
//  Anything set to '' is hidden automatically (no broken links).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Kanchan Uikey',
  shortName: 'KU',
  role: 'Software Developer | Backend Developer',
  tagline:
    'I build scalable backend systems, design efficient database architectures, and explore intelligent applications powered by AI and Generative AI.',
  intro:
    'B.Tech CSE (Data Science) student focused on APIs, databases, and the systems behind the screen — with a growing toolkit in LLMs and RAG.',
  footerLine: 'Building systems, exploring ideas, and turning code into solutions.',

  // Availability badge in the hero. Set `show: false` to hide it.
  availability: {
    show: true,
    text: 'Open to internships',
  },

  // Put your resume at /public/resume.pdf (or change this path).
  resumePath: './resume.pdf',
  resumeFileName: 'Kanchan_Uikey_Resume.pdf',

  // ── Fill these in. Empty values are hidden, never rendered as dead links.
  email: '', // e.g. 'kanchan@example.com'
  socials: {
    github: '', // e.g. 'https://github.com/your-username'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    leetcode: '', // e.g. 'https://leetcode.com/u/your-handle'
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const aboutCards = [
  { icon: 'GraduationCap', label: 'Education', value: 'B.Tech in Computer Science & Engineering (Data Science)' },
  { icon: 'Server', label: 'Focus', value: 'Software Engineering & Backend Development' },
  { icon: 'Compass', label: 'Interests', value: 'AI Systems, Problem Solving, Research' },
  { icon: 'Telescope', label: 'Currently Exploring', value: 'LLMs and AI Agents' },
];
