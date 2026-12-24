// skills.js — data source for the Skills section
// Each category groups related skills so they render in organised columns

// React Icons imports — these string values map to icon component names used in Skills.jsx
// The actual icon components are imported directly in Skills.jsx

export const skillCategories = [
  {
    id: 'design',                             // Unique key for the category block
    title: 'Product Design',                  // Section heading
    icon: '🎨',                               // Emoji shown next to heading
    skills: [
      { name: 'UI Design',                level: 95 },
      { name: 'UX Research',              level: 90 },
      { name: 'Prototyping',              level: 88 },
      { name: 'Design Systems',           level: 85 },
      { name: 'Information Architecture', level: 85 },
      { name: 'User Testing',             level: 80 },
      { name: 'Wireframing',              level: 92 },
    ],
  },
  {
    id: 'design-engineering',
    title: 'Design Engineering',
    icon: '💻',
    skills: [
      { name: 'HTML',                     level: 90 },
      { name: 'CSS',                      level: 88 },
      { name: 'JavaScript',               level: 78 },
      { name: 'React',                    level: 76 },
      { name: 'Tailwind CSS',             level: 84 },
      { name: 'Design-to-Code',           level: 88 },
      { name: 'AI-Assisted Design & Dev', level: 86 },
    ],
  },
  {
    id: 'process',
    title: 'Process & Analytics',
    icon: '🧠',
    skills: [
      { name: 'Product Thinking',          level: 88 },
      { name: 'Agile / Scrum',             level: 80 },
      { name: 'Stakeholder Communication', level: 85 },
      { name: 'Design Critique',           level: 82 },
      { name: 'Competitor Analysis',       level: 78 },
      { name: 'Product Analytics',         level: 80 },
    ],
  },
]

// Tool tags displayed across About, Experience, and Resume (deduplicated)
export const tools = [
  'Figma', 'FigJam', 'Framer', 'Miro', 'Notion', 'Jitter', 'Lottie',
  'Claude Code', 'Codex', 'Antigravity', 'ChatGPT',
  'VS Code', 'Git', 'GitHub', 'Jira',
  'Microsoft Clarity', 'Google Analytics',
]
