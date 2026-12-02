export type ProficiencyLevel = 'Intermediate' | 'Moderate';

export type SkillCategoryId = 'languages' | 'web' | 'core';

export interface SkillItem {
  name: string;
  proficiency: ProficiencyLevel;
  summary: string;
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imagePath: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl: string;
  architectureNote: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  status: 'Currently Pursuing' | 'Completed';
  timeframe: string;
  details: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Resume', href: '#resume', id: 'resume' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const PROFILE = {
  name: 'Mohammed Zahid',
  shortName: 'Mohammed Zahid',
  headline: 'B.Tech AIML Student | Aspiring Software & Web Developer',
  sectionTag: 'B.Tech AIML · Section C',
  bio: 'Hi, I’m Zahid, a B.Tech student specializing in Artificial Intelligence & Machine Learning (Section C). I enjoy logic building, database-driven web applications, and turning ideas into functional code. Currently focused on strengthening my core programming skills in C and Python while building full-stack web applications and contributing to collaborative projects.',
  heroImage: '/src/assets/images/hero_developer_workspace_1796191993337.jpg',
  heroImageAlt: 'Minimalist dark software developer workspace displaying neural network geometry',
  email: 'zahidzx45@gmail.com',
  linkedinLabel: 'Mohammed Zahid',
  linkedinUrl: 'https://www.linkedin.com/in/mohammed-zahid',
  githubLabel: 'GitHub Profile (Add Repository URL)',
  githubUrl: '#',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational problem solving, memory models, and scripting',
    items: [
      {
        name: 'C',
        proficiency: 'Intermediate',
        summary: 'Procedural programming, pointers, arrays, and algorithmic logic building.',
      },
      {
        name: 'Python',
        proficiency: 'Intermediate',
        summary: 'Clean scripting, data handling, and backend logic for academic and web tools.',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Responsive interfaces and typed component architecture',
    items: [
      {
        name: 'HTML5',
        proficiency: 'Intermediate',
        summary: 'Semantic document structure, accessible forms, and clean markup.',
      },
      {
        name: 'CSS3',
        proficiency: 'Intermediate',
        summary: 'Responsive Grid and Flexbox layouts, Tailwind CSS, and print stylesheets.',
      },
      {
        name: 'JavaScript (ES6+)',
        proficiency: 'Intermediate',
        summary: 'Asynchronous flows, DOM state management, and client-side validation.',
      },
      {
        name: 'React / TypeScript',
        proficiency: 'Moderate',
        summary: 'Reusable UI components, hooks, and type-safe state modeling.',
      },
    ],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    subtitle: 'Engineering fundamentals behind reliable software',
    items: [
      {
        name: 'Database Management',
        proficiency: 'Intermediate',
        summary: 'Relational schema design, SQL CRUD operations, and record integrity.',
      },
      {
        name: 'Logic Building',
        proficiency: 'Intermediate',
        summary: 'Breaking down real-world workflows into deterministic, testable steps.',
      },
      {
        name: 'Data Structures',
        proficiency: 'Moderate',
        summary: 'Arrays, linked structures, stacks, queues, and algorithmic complexity.',
      },
    ],
  },
];

export const LEARNING_GOALS: string[] = [
  'Strengthening problem-solving and logic building in C and Python.',
  'Building dynamic web pages with full backend integration.',
  'Contributing to collaborative open-source and team software projects.',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking System',
    description:
      'A web application built to streamline IPL match ticket reservations and manage backend booking records and seat availability efficiently.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React', 'Database Management'],
    imagePath: '/src/assets/images/project_ipl_ticketing_1796191994685.jpg',
    imageAlt: 'Night photograph of a floodlit cricket stadium representing the IPL Ticket Booking System',
    githubUrl: '#',
    demoUrl: '#',
    architectureNote: 'Focuses on structured seat inventory state, match filtering, and booking record persistence.',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    description:
      'A database-centric web platform designed to organize, update, and manage student academic records, enrollment details, and administrative data.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Python / SQL'],
    imagePath: '/src/assets/images/project_student_system_1796191994509.jpg',
    imageAlt: 'Isometric architectural render of modular database blocks representing the Student Management System',
    githubUrl: '#',
    demoUrl: '#',
    architectureNote: 'Built around normalized relational tables for enrollment lookup, record updates, and structured reporting.',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech-aiml',
    degree: 'Bachelor of Technology (B.Tech) – Artificial Intelligence & Machine Learning (AIML)',
    status: 'Currently Pursuing',
    timeframe: 'Ongoing · Section C',
    details:
      'Focusing on core programming in C and Python, Data Structures, Database Management Systems, and applied web development.',
  },
  {
    id: 'class-12',
    degree: 'Higher Secondary Education (Class 12th)',
    status: 'Completed',
    timeframe: 'Senior Secondary',
    details:
      'Completed higher secondary coursework with emphasis on mathematics, analytical reasoning, and foundational computing.',
  },
  {
    id: 'class-10',
    degree: 'Secondary School Education (Class 10th)',
    status: 'Completed',
    timeframe: 'Secondary School',
    details:
      'Completed secondary education with a strong grounding in mathematics, science, and logical problem solving.',
  },
];
