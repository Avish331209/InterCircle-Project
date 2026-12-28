import type {ProjectItem} from './types';

/**
 * Featured Projects
 * To add a new project: append a new ProjectItem object to this array.
 * To remove a project: delete its entry from the array.
 * Note: The "Live Demo" button only appears when a real `liveUrl` is provided.
 */
export const projects: ProjectItem[] = [
  {
    id: 'scholartrack',
    title: 'ScholarTrack',
    category: 'Python & Data',
    year: '2025',
    shortDescription:
      'A scholarship tracking application that collects, manages, and organizes scholarship information.',
    detailedDescription:
      'ScholarTrack simplifies scholarship discovery for students by aggregating opportunities, structuring eligibility criteria and deadlines in MySQL, and serving a clean Flask interface for browsing and tracking applications.',
    keyFeatures: [
      'Automated collection and parsing of scholarship listings with BeautifulSoup',
      'Structured relational storage in MySQL for deadlines and eligibility records',
      'Clean Flask web routes for searching, organizing, and tracking applications',
    ],
    technologies: ['Python', 'Flask', 'MySQL', 'BeautifulSoup'],
    image: '/src/assets/images/project_scholartrack_1798436794043.jpg',
    imageAlt: 'ScholarTrack scholarship tracking web application interface preview',
    githubUrl: 'https://github.com/Avishsharan',
    featured: true,
  },
  {
    id: 'used-vehicle-price-comparison',
    title: 'Used Vehicle Price Comparison System',
    category: 'Python & Data',
    year: '2025',
    shortDescription:
      'A web application that helps users compare used vehicle prices and explore market trends.',
    detailedDescription:
      'Built around a fast Python FastAPI backend paired with a crisp HTML, CSS, and JavaScript frontend, this system lets buyers compare pre-owned vehicle pricing side by side and inspect broader market trends clearly.',
    keyFeatures: [
      'RESTful API endpoints implemented using FastAPI for quick price lookups',
      'Side-by-side used vehicle comparison view across makes, models, and years',
      'Market trend exploration interface built with clean vanilla web standards',
    ],
    technologies: ['Python', 'FastAPI', 'HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_vehicle_price_1798436792543.jpg',
    imageAlt: 'Used Vehicle Price Comparison System analytics interface preview',
    githubUrl: 'https://github.com/Avishsharan',
    featured: true,
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Java & Backend',
    year: '2025',
    shortDescription:
      'A Java-based application that manages student records and provides operations such as adding, updating, searching, and deleting student information.',
    detailedDescription:
      'Engineered with clean Object-Oriented Programming principles in Java 8, this application organizes academic records using Collections and declarative Streams pipelines for fast filtering, sorting, and record management.',
    keyFeatures: [
      'Complete CRUD lifecycle: add, update, search, and delete student records',
      'Structured domain classes emphasizing encapsulation and clean OOP separation',
      'Java 8 Collections and Streams API for readable filtering and querying',
    ],
    technologies: ['Java', 'Java 8', 'OOP', 'Collections', 'Streams'],
    image: '/src/assets/images/project_student_mgmt_1798436794873.jpg',
    imageAlt: 'Student Management System Java OOP architecture visual',
    githubUrl: 'https://github.com/Avishsharan',
    featured: true,
  },
  {
    id: 'parlour-management-system',
    title: 'Parlour Management System',
    category: 'Web Applications',
    year: '2025',
    shortDescription:
      'A web-based application developed to manage parlour-related operations.',
    detailedDescription:
      'Created during the web development internship at CodeBind Technologies, this application supports everyday parlour operations including service management, customer records, and structured scheduling backed by PHP and MySQL.',
    keyFeatures: [
      'Interactive web screens built with HTML, CSS, and JavaScript validation',
      'Server-side record handling and data persistence using PHP and MySQL',
      'Organized service and appointment management workflows for daily use',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    image: '/src/assets/images/project_parlour_mgmt_1798436793404.jpg',
    imageAlt: 'Parlour Management System appointment scheduling dashboard preview',
    githubUrl: 'https://github.com/Avishsharan',
    featured: true,
  },
];

export const projectCategories = [
  'All',
  'Java & Backend',
  'Python & Data',
  'Web Applications',
] as const;
