import type {NavItem, ProfileData} from './types';

/**
 * Centralized Navigation Links
 * Keep labels concise (1–2 words) so desktop navigation stays on a single line.
 */
export const navItems: NavItem[] = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Skills', href: '#skills'},
  {label: 'Experience', href: '#experience'},
  {label: 'Projects', href: '#projects'},
  {label: 'Certifications', href: '#certifications'},
  {label: 'Achievements', href: '#achievements'},
  {label: 'Contact', href: '#contact'},
];

/**
 * Personal Profile & Bio
 * Edit this file to update your name, bio, photo, social links, education, or resume PDF path.
 */
export const profile: ProfileData = {
  name: 'Avishsharan S A',
  brandLabel: 'Avishsharan',
  greeting: "Hello, I'm",
  title: 'Aspiring Software Engineer',
  rotatingRoles: [
    'Java Full Stack Developer',
    'Problem Solver',
    'Tech Enthusiast',
  ],
  heroSummary:
    'Computer Science and Engineering student building dependable Java backend services, relational database systems, and clean web applications.',
  availability: 'Open to Opportunities',
  location: 'India',
  // Replace this path with your own photo (e.g., place portrait.jpg in /public/images/ and set '/images/portrait.jpg')
  profileImage: '/src/assets/images/hero_portrait_avishsharan_1798436793067.jpg',
  profileImageAlt: 'Portrait of Avishsharan S A, Aspiring Software Engineer',
  // To link a real PDF resume directly, upload it to /public/resume.pdf and set resumeUrl: '/resume.pdf'
  resumeUrl: '',
  aboutParagraphs: [
    'I am a Computer Science Engineering student passionate about software development and building practical applications. I enjoy working with Java, web technologies, databases, and backend development.',
    'I continuously explore new technologies and improve my programming and problem-solving skills by building projects. From designing clean object-oriented Java models to shipping responsive web interfaces backed by MySQL, I value clarity, reliability, and steady craftsmanship in code.',
  ],
  careerInterests: [
    'Software Engineering Roles',
    'Java Full Stack Development',
    'Backend & API Engineering',
  ],
  technicalInterests: [
    'Core Java, OOP & Streams',
    'Spring Boot, Servlets & JSP',
    'Relational Databases & SQL',
    'Responsive Web Interfaces',
  ],
  approachSummary:
    'Learn core fundamentals deeply, validate understanding by building real applications, and refine code through iteration and peer feedback.',
  highlights: [
    {
      id: 'cs-student',
      title: 'Computer Science Student',
      subtitle: 'B.E. CSE · Class of 2028',
      description:
        'Pursuing core foundations in data structures, algorithms, object-oriented design, and database management at KIOT.',
      icon: 'graduation',
    },
    {
      id: 'java-fullstack',
      title: 'Java Full Stack Developer',
      subtitle: 'Backend & Web Engineering',
      description:
        'Building practical end-to-end systems with Java, Spring Boot, Servlets, JSP, MySQL, and modern frontend technologies.',
      icon: 'code',
    },
    {
      id: 'continuous-learner',
      title: 'Continuous Learner',
      subtitle: 'Projects & Technical Events',
      description:
        'Actively strengthening problem-solving habits through hackathons, coding leagues, internships, and industry certifications.',
      icon: 'compass',
    },
  ],
  education: [
    {
      degree: 'B.E. Computer Science and Engineering',
      specialization: 'Core Computer Science, Software Engineering & Databases',
      institution: 'Knowledge Institute of Technology (KIOT)',
      shortName: 'KIOT',
      graduationYear: '2028',
      period: '2024 – 2028',
      focusAreas: [
        'Object-Oriented Programming',
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Web Technologies',
      ],
      description:
        'Undergraduate engineering program centered on software development fundamentals, collaborative technical clubs, and applied full-stack projects.',
    },
  ],
  // Update GitHub and LinkedIn URLs with your exact profile links when ready
  social: {
    github: 'https://github.com/Avishsharan',
    linkedin: 'https://www.linkedin.com/in/avishsharan-s-a',
    email: 'avishsa16@gmail.com',
  },
  footerTagline:
    'Aspiring Software Engineer & Java Full Stack Developer focused on practical, maintainable software.',
  contactCta:
    "Have an opportunity or an interesting project? Let's connect and build something meaningful.",
};
