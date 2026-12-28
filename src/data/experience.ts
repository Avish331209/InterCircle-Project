import type {ExperienceItem} from './types';

/**
 * Experience & Internships
 * Add new internships or roles at the top or bottom of this array.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'imagecon-academy',
    organization: 'Imagecon Academy',
    role: 'Machine Learning Intern',
    period: 'December 2025 – January 2026',
    type: 'Internship',
    description:
      'Developed a Diabetes Prediction project using Python and machine learning algorithms, applying structured data preprocessing and model evaluation workflows.',
    highlights: [
      'Prepared and analyzed clinical dataset features for supervised classification.',
      'Trained and compared machine learning models to evaluate prediction reliability.',
      'Documented the end-to-end experimentation and inference workflow cleanly.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Preprocessing'],
  },
  {
    id: 'codsoft',
    organization: 'CodSoft',
    role: 'Web Development Virtual Intern',
    period: 'December 2025 – January 2026',
    type: 'Virtual Internship',
    description:
      'Developed a responsive portfolio website with attention to layout clarity, cross-device compatibility, and clean semantic markup.',
    highlights: [
      'Built structured sections optimized for desktop, tablet, and mobile viewports.',
      'Focused on accessible typography, balanced spacing, and intuitive navigation.',
      'Delivered milestone tasks on schedule in a self-directed remote environment.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'codebind-technologies',
    organization: 'CodeBind Technologies',
    role: 'Web Development Intern',
    period: 'July 2025 – August 2025',
    type: 'Internship',
    description:
      'Worked on a Parlour Management System using HTML, CSS, JavaScript, PHP, and MySQL to streamline service listings, appointments, and operational records.',
    highlights: [
      'Designed dynamic frontend forms and interactive client-side validation.',
      'Integrated PHP backend workflows with a structured MySQL relational database.',
      'Gained hands-on exposure to full-stack web delivery and database CRUD flows.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
];
