export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface EducationEntry {
  degree: string;
  specialization: string;
  institution: string;
  shortName: string;
  graduationYear: string;
  period: string;
  focusAreas: string[];
  description: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'graduation' | 'code' | 'compass';
}

export interface ProfileData {
  name: string;
  brandLabel: string;
  greeting: string;
  title: string;
  rotatingRoles: string[];
  heroSummary: string;
  availability: string;
  location: string;
  profileImage: string;
  profileImageAlt: string;
  /**
   * Optional direct path or URL to a real PDF resume (e.g. "/resume/Avishsharan_SA_Resume.pdf").
   * Leave empty to open the interactive print-ready Resume Preview modal generated from src/data/*.
   */
  resumeUrl: string;
  aboutParagraphs: string[];
  careerInterests: string[];
  technicalInterests: string[];
  approachSummary: string;
  highlights: AboutHighlight[];
  education: EducationEntry[];
  social: SocialLinks;
  footerTagline: string;
  contactCta: string;
}

export type SkillIconKey =
  | 'java'
  | 'c'
  | 'javascript'
  | 'html'
  | 'css'
  | 'bootstrap'
  | 'spring'
  | 'servlets'
  | 'jsp'
  | 'mysql'
  | 'sql'
  | 'git'
  | 'github'
  | 'intellij'
  | 'vscode'
  | 'postman';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Java & Backend' | 'Web Applications' | 'Python & Data';
  year: string;
  shortDescription: string;
  detailedDescription: string;
  keyFeatures: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  /** Provide a real live URL to show the Live Demo button; omit or leave empty to hide it. */
  liveUrl?: string;
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialTier?: string;
  date: string;
  description: string;
  focusTopics: string[];
  /** Optional path to a real certificate image placed in /public or /src/assets/images */
  image?: string;
  /** Optional external verification link */
  credentialUrl?: string;
  accent: 'cyan' | 'violet' | 'blue';
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  category: 'Competition' | 'Presentation' | 'Leadership';
  distinction: string;
  description: string;
  icon: 'trophy' | 'award' | 'code' | 'users' | 'megaphone';
}

export interface NavItem {
  label: string;
  href: string;
}
