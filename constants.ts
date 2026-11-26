import {
  Github,
  Linkedin,
  Mail,
  Terminal,
  Brain,
  Code2,
  Database,
  Wrench,
  GitBranch,
} from 'lucide-react';
import {
  Project,
  SkillGroup,
  Certification,
  SpokenLanguage,
  ExperienceItem,
  ProgrammeItem,
  EducationItem,
  ContactInfo,
  SocialLink,
  SkillCategory,
} from './types';

const BASE_URL = import.meta.env.BASE_URL;

export const RESUME_URL = `${BASE_URL}files/cv3.pdf`;
export const PROFILE_IMAGE_URL = `${BASE_URL}images/profile.jpg`;

export const HERO_PROFILE = {
  name: 'Hanine Boudour',
  location: 'Constantine, Algeria',
  badge: "1st / 118 in Software Engineering • Seeking Master's in AI",
  headline: 'Computer Science Graduate — Software Engineering & Applied AI',
  summary:
    "Computer Science graduate specialising in Software Engineering, ranked 1st among 118 students in the specialty. Experienced in developing AI-powered applications and full-stack systems through academic projects, applied AI training, and an industry internship. Interested in applied machine learning and intelligent systems, and seeking Master's-level study in Artificial Intelligence.",
};

export const CONTACT_INFO: ContactInfo = {
  email: 'hanine.boudour@univ-constantine2.dz',
  phone: '+213 559 893 379',
  address: 'Constantine, Algeria',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Email',
    url: `mailto:${CONTACT_INFO.email}`,
    icon: Mail,
    label: 'Email Me',
  },
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/hanine-boudour-9a7474397',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/HanineBDR',
    icon: Github,
    label: 'GitHub',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'AI/ML & Data',
    items: [
      'NumPy',
      'pandas',
      'Matplotlib',
      'scikit-learn',
      'XGBoost',
      'LLMs',
      'AI Agents',
      'RAG',
      'BM25',
      'Embeddings',
      'Data Analysis',
      'Statistics',
      'Probability',
    ],
  },
  {
    category: 'Software Development',
    items: [
      'React',
      'Spring Boot',
      'Spring Security',
      'FastAPI',
      'REST APIs',
      'JPA/Hibernate',
      'Flutter',
      'JavaFX',
    ],
  },
  {
    category: 'Databases',
    items: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Cassandra',
      'Neo4j (Relational & NoSQL schema design)',
    ],
  },
  {
    category: 'Tools & Other',
    items: [
      'Augmented Reality',
      '3D Visualisation',
      'Blender',
      'IoT Sensor Programming',
      'Git',
      'GitHub',
      'Linux',
      'VS Code',
      'Eclipse',
      'Figma',
    ],
  },
  {
    category: 'Methods',
    items: ['MVC', 'Role-Based Access Control (RBAC)', 'UML', 'Scrum'],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
  },
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase (Forage)',
  },
  {
    title: 'Web Development Basics',
    issuer: 'IBM SkillsBuild',
  },
];

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { language: 'Arabic', proficiency: 'Native' },
  { language: 'English', proficiency: 'Fluent' },
  { language: 'French', proficiency: 'Professional Working Proficiency' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Pharmeazor — Medication-Safety RAG Assistant for Pharmacists',
    period: 'Nov 13, 2026 – Present',
    role: 'Team Lead',
    type: 'Applied AI / RAG',
    description:
      'Leading a 4-member team building a medication-safety assistant covering 30–50 common drugs across three therapeutic classes.',
    highlights: [
      'Built a RAG pipeline using official leaflets, formularies, and interaction tables; normalises brand, INN, and ATC names and flags source disagreements by authority level.',
      'Combines BM25 and embedding-based retrieval; cites exact sources and authority levels while enforcing strict anti-hallucination guardrails for dosages.',
    ],
    technologies: ['Python', 'FastAPI', 'Pydantic', 'Cypher (Neo4j)'],
    imageUrl: `${BASE_URL}images/projects/pharmeazor.svg`,
  },
  {
    title: 'INKAD — AI Wildfire Risk Prediction and Early-Warning Platform',
    period: 'Oct 15–30, 2026',
    role: 'Thirduni Cohort 1 Project',
    badge: 'Thirduni Spotlight 2026 (26/128)',
    type: 'AI & Geospatial',
    description:
      'Co-developed with Ouissal Hadji an AI platform for forest-fire risk prediction, fire-spread simulation, and citizen reporting to Civil Protection and Forest services across Algeria.',
    highlights: [
      'Selected for Thirduni Spotlight 2026 (Top 26 of 128 projects).',
    ],
    technologies: ['XGBoost', 'Canadian Fire Weather Index', 'Open-Meteo API', 'NASA FIRMS'],
    imageUrl: `${BASE_URL}images/projects/inkad.svg`,
    showActionPlaceholders: true,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '#',
  },
  {
    title: 'AETHER — AR/AI Smart Retail E-Commerce Platform',
    period: 'March – May 2026',
    role: 'Team Lead',
    badge: 'Awarded 18/20 (Top Grade)',
    type: 'Full-Stack / AR & AI',
    description:
      'Led a 3-member team building a multi-platform smart retail solution across web, desktop, and mobile — awarded 18/20, the highest grade among all teams assigned the subject.',
    highlights: [
      'Co-architected a multi-actor system supporting 8 roles (Customer, Guest, Admin, Catalog Manager, Marketing Manager, Financial Manager, Delivery Manager, Delivery Agent).',
      'Built AI outfit generation from user photos, single-product AI try-on, interactive 3D product viewing, AR try-on, and the HARCO customer-support chatbot.',
    ],
    technologies: ['AI Try-On', '3D & AR', 'HARCO Chatbot', 'Multi-Platform', 'RBAC (8 Roles)'],
    imageUrl: `${BASE_URL}images/projects/aether.svg`,
  },
  {
    title: 'Logistic Regression and Gradient Descent from Scratch',
    period: 'Academic Project',
    type: 'Machine Learning',
    description:
      'Implemented logistic regression and gradient descent in NumPy (sigmoid activation, binary cross-entropy loss, analytical gradients, train/test evaluation), validated against central-difference numerical gradients and analysed learning-rate convergence.',
    technologies: ['Python', 'NumPy', 'Matplotlib', 'scikit-learn'],
    imageUrl: `${BASE_URL}images/projects/logistic-regression.svg`,
  },
  {
    title: 'University Management System with Machine Learning Extension',
    role: 'Sole Developer',
    type: 'Full-Stack & ML',
    description:
      'Built an academic administration, course management, and student services platform integrated with ML models to flag students at academic risk from historical performance data.',
    technologies: ['Machine Learning', 'Academic Administration', 'Risk Prediction'],
    imageUrl: `${BASE_URL}images/projects/university-ml.svg`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Intern — Telecommunications Operations',
    company: 'Direction Opérationnelle des Télécommunications',
    location: 'Constantine, Algeria',
    period: 'June 2026 – July 2026',
    details: [
      'Supported network monitoring workflows in a large-scale telecommunications environment.',
      'Assisted technical staff in diagnosing and analysing connectivity issues under supervision.',
      'Documented standard operating procedures and recorded network configuration changes.',
    ],
  },
];

export const PROGRAMMES: ProgrammeItem[] = [
  {
    title: 'Thirduni Cohort 1 — Applied AI Programme',
    organization: 'US Embassy Algiers',
    period: 'Sept 12 – Oct 31, 2026',
    badge: '400 / 28,000+ Applicants',
    details: [
      'Selected among 400 participants from 28,000+ applicants. Completed a 4-week intensive programme and AI product capstone covering LLMs, AI agents (tool use, memory, external services), product thinking, user-centred design, software security foundations, and pitching.',
      'Achievement: Team project INKAD selected for Thirduni Spotlight 2026 (Top 26 of 128 projects).',
    ],
  },
  {
    title: 'YOUNIVATE — Headstart & Job Shadow Programmes',
    organization: 'INJAZ El Djazair & Henkel Algérie',
    period: 'Nov 9–10, 2026',
    verificationId: 'IJZ-26-52LDQ6K',
    details: [
      'Completed Headstart by Henkel and Job Shadow programmes (Verification ID: IJZ-26-52LDQ6K).',
      "Toured Henkel's CHL plant in Chelghoum Laïd, exploring industrial operations, production stages, sustainability, and career paths with engineers and managers.",
    ],
  },
  {
    title: 'Aspire Leaders Program',
    organization: 'Aspire Institute',
    period: 'Sept 2026',
    badge: '40 Hours Coursework',
    details: [
      'Completed 40 hours of coursework focused on critical thinking, communication, and positive social impact.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor's Degree in Computer Science - Software Engineering",
    institution: 'Université Abdelhamid Mehri - Constantine 2 (Taught in English)',
    location: 'Constantine, Algeria',
    period: 'Sept 2023 – June 2026',
    details: [
      'Ranked 1st / 118 students in Software Engineering.',
      'Official ranking average: 15.50/20 | Final-year average: 16.32/20 | Final-semester average: 17.84/20.',
    ],
  },
  {
    degree: 'Baccalaureate in Experimental Sciences',
    institution: 'Frères Lakhal High School',
    location: 'Constantine, Algeria',
    period: '2023',
    details: ['Overall average: 14.65/20.'],
  },
];

export const CATEGORY_ICONS: Record<SkillCategory, typeof Terminal> = {
  Languages: Terminal,
  'AI/ML & Data': Brain,
  'Software Development': Code2,
  Databases: Database,
  'Tools & Other': Wrench,
  Methods: GitBranch,
};
