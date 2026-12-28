import type {CertificationItem} from './types';

/**
 * Certifications Gallery
 * Update completion dates, add `image` paths (e.g. '/certificates/nptel-java.jpg'),
 * or set `credentialUrl` to your real verification links anytime.
 */
export const certifications: CertificationItem[] = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    credentialTier: 'Elite + Gold',
    date: 'Add completion date',
    description:
      'Awarded Elite + Gold recognition for strong performance in core Java programming, OOP principles, exception handling, collections, and multithreading.',
    focusTopics: ['Core Java', 'OOP', 'Collections', 'Multithreading'],
    accent: 'cyan',
  },
  {
    id: 'oracle-java-intermediate',
    title: 'Java Programming Intermediate',
    issuer: 'Oracle Academy',
    credentialTier: 'Verified Coursework',
    date: 'Add completion date',
    description:
      'Completed intermediate Java training covering object-oriented architecture, class hierarchies, file handling, and structured application design.',
    focusTopics: ['Java SE', 'Inheritance & Interfaces', 'Design Foundations'],
    accent: 'blue',
  },
  {
    id: 'ibm-skillsbuild',
    title: 'IBM SkillsBuild Certifications',
    issuer: 'IBM SkillsBuild',
    credentialTier: 'Technical Credentials',
    date: 'Add completion date',
    description:
      'Completed curated technical learning paths spanning software fundamentals, modern development practices, and industry-aligned problem solving.',
    focusTopics: ['Software Fundamentals', 'Web Concepts', 'Career Readiness'],
    accent: 'violet',
  },
  {
    id: 'cybernaut-technical',
    title: 'Cybernaut Technical Certifications',
    issuer: 'Cybernaut',
    credentialTier: 'Technical Training',
    date: 'Add completion date',
    description:
      'Completed hands-on technical certifications reinforcing programming fluency, structured debugging, and practical project implementation.',
    focusTopics: ['Programming Fluency', 'Applied Projects', 'Problem Solving'],
    accent: 'cyan',
  },
];
