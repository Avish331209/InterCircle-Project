import type {SkillCategory} from './types';

/**
 * Technical Skills
 * Organized by domain without artificial percentage bars or proficiency numbers.
 * Add, remove, or reorder items inside any category to update the Skills section.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core languages used for problem solving, OOP design, and scripting.',
    skills: [
      {name: 'Java', icon: 'java', note: 'Primary language'},
      {name: 'C', icon: 'c', note: 'Procedural fundamentals'},
      {name: 'JavaScript', icon: 'javascript', note: 'Interactive web logic'},
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Clean, responsive interfaces structured for usability across viewports.',
    skills: [
      {name: 'HTML', icon: 'html', note: 'Semantic markup'},
      {name: 'CSS', icon: 'css', note: 'Layout & responsive design'},
      {name: 'Bootstrap', icon: 'bootstrap', note: 'Component grid system'},
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Server-side application architecture and Java web development.',
    skills: [
      {name: 'Java', icon: 'java', note: 'OOP, Collections & Streams'},
      {name: 'Spring Boot', icon: 'spring', note: 'REST services'},
      {name: 'Servlets', icon: 'servlets', note: 'Request lifecycle'},
      {name: 'JSP', icon: 'jsp', note: 'Server-rendered views'},
    ],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Relational schema modeling, structured querying, and data integrity.',
    skills: [
      {name: 'MySQL', icon: 'mysql', note: 'Relational storage'},
      {name: 'SQL', icon: 'sql', note: 'Queries, joins & indexing'},
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Technologies',
    summary: 'Daily development workflow, version control, and API testing.',
    skills: [
      {name: 'Git', icon: 'git', note: 'Version control'},
      {name: 'GitHub', icon: 'github', note: 'Collaboration & hosting'},
      {name: 'IntelliJ IDEA', icon: 'intellij', note: 'Java development'},
      {name: 'VS Code', icon: 'vscode', note: 'Web & scripting'},
      {name: 'Postman', icon: 'postman', note: 'API testing'},
    ],
  },
];
