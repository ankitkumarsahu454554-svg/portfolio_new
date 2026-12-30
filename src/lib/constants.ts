export interface NavItem {
  title: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Projects', href: '/projects' },
  { title: 'Experience', href: '/experience' },
  { title: 'CV', href: '/cv' },
  { title: 'Contact', href: '/contact' },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/ankitkumarsahu454554-svg', handle: 'ankitkumarsahu454554-svg' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ankit-kumar-sahu-b9117a35b/', handle: 'ankit-kumar-sahu' },
  { label: 'Email', href: 'mailto:ankitkumarsahu488526@gmail.com', handle: 'ankitkumarsahu488526@gmail.com' },
];

export const SITE_CONFIG = {
  name: 'Ankit Kumar Sahu',
  role: 'Computer Science & Engineering Student',
  subRole: 'Data Science | AI & Machine Learning | Software Systems',
  university: 'NIST University',
  degree: 'B-Tech in Computer Science Engineering (Data Science)',
  cgpa: '8.75 / 10',
  duration: '2024 — 2028',
  status: 'Open for Software & ML Opportunities',
  location: 'Berhampur, Odisha, India',
  email: 'ankitkumarsahu488526@gmail.com',
  phone: '+91 7847950588',
  resumePath: '/documents/my-resume.pdf',
  profileImagePath: '/images/profile.jpg',
  github: 'https://github.com/ankitkumarsahu454554-svg',
  linkedin: 'https://linkedin.com/in/ankit-kumar-sahu-b9117a35b/',
};

export interface EngineeringProject {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: 'AI / Machine Learning' | 'Data Science' | 'Systems & Security' | 'Disaster Response & AI';
  categories?: string[];
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  metrics?: string;
  prototypeNotice?: string;
  detailHref?: string;
  accent?: 'sahyog';
  researchPaper?: {
    title: string;
    status: string;
  };
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  folderPath: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export type Project = EngineeringProject;

export const PROJECTS: EngineeringProject[] = [
  {
    id: '01',
    slug: 'rare-disease-prediction-ai',
    title: 'Rare Disease Prediction AI',
    category: 'AI / Machine Learning',
    summary:
      'Phenotype-driven candidate disease ranking network utilizing deep learning, genetic evidence integration, and Human Phenotype Ontology (HPO) embeddings.',
    problem:
      'Diagnosing rare genetic diseases is notoriously protracted because symptoms are heterogeneous and overlap across thousands of rare disorders, often leading to years of diagnostic delay.',
    solution:
      'Engineered an end-to-end deep learning architecture utilizing HPO ontological representations to compute semantic similarity between patient symptoms and rare disease profiles, ranking high-probability candidate diagnoses.',
    technologies: ['Python', 'PyTorch', 'HPO Phenotype Ontology', 'Scikit-learn', 'NumPy', 'Pandas'],
    metrics: 'Evaluated with Top-K accuracy & Mean Reciprocal Rank (MRR) benchmarks', // TODO: Candidate to provide published benchmark %
    researchPaper: {
      title:
        'Beyond Neural Ranking: An Integrated Phenotype and Genetic Evidence Framework for Rare Disease Candidate Prioritization',
      status: 'WORKING TO BE PUBLISHED',
    },
    githubUrl: 'https://github.com/ankitkumarsahu454554-svg',
    featured: true,
    folderPath: '/projects/rare-disease-prediction-ai/',
    images: [
      {
        src: '/images/projects/rare-disease-ai/rare-disease-prediction-interface.jpg',
        alt: 'Rare Disease Prediction interface for entering clinical phenotypes (HPO IDs)',
        caption: 'Rare Disease Prediction interface for entering clinical phenotypes (HPO IDs) and ranking candidate diseases.',
      },
      {
        src: '/projects/rare-disease-prediction-ai/architecture.svg',
        alt: 'Model Pipeline Flowchart',
        caption: 'Hierarchical symptom-to-disease vector distance mapping.',
      },
      {
        src: '/projects/rare-disease-prediction-ai/evaluation.svg',
        alt: 'Top-K & MRR Validation Metrics',
        caption: 'Cross-validation benchmarks across candidate genetic cohorts.',
      },
    ],
  },
  {
    id: '02',
    slug: 'medikiosk-patient-case-taking',
    title: 'MediKiosk — Patient Case Taking Platform',
    category: 'Data Science',
    summary:
      'Autonomous patient case-taking platform integrating voice-based symptom collection, medical document OCR, red-flag detection, and physician triage dashboard.',
    problem:
      'Hospital outpatient departments face severe congestion, long registration queues, and regional language barriers that delay clinical intake and degrade triage efficiency.',
    solution:
      'Developed a full-stack automated kiosk enabling patient symptom intake, automated clinical paperwork extraction via Optical Character Recognition (OCR), and real-time priority scoring for clinical staff.',
    technologies: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'Tesseract OCR', 'Tailwind CSS'],
    metrics: 'End-to-end automated clinical triage with priority case flagging',
    githubUrl: 'https://github.com/ankitkumarsahu454554-svg',
    featured: true,
    folderPath: '/projects/medikiosk-patient-case-taking/',
    images: [
      {
        src: '/images/projects/medikiosk/doctor-dashboard-queue.png',
        alt: 'MediKiosk doctor dashboard and patient queue interface',
        caption: 'Doctor dashboard and patient queue.',
      },
      {
        src: '/images/projects/medikiosk/patient-opd-token.png',
        alt: 'MediKiosk patient OPD completion and token confirmation interface',
        caption: 'Patient OPD completion and token confirmation.',
      },
      {
        src: '/images/projects/medikiosk/clinical-portal-login.jpg',
        alt: 'MediKiosk clinical portal login interface',
        caption: 'Clinical portal login.',
      },
    ],
    screenshots: [
      {
        src: '/images/projects/medikiosk/patient-opd-token.png',
        alt: 'MediKiosk patient OPD completion and token confirmation interface',
        caption: 'Patient OPD completion and token confirmation.',
      },
      {
        src: '/images/projects/medikiosk/clinical-portal-login.jpg',
        alt: 'MediKiosk clinical portal login interface',
        caption: 'Clinical portal login.',
      },
      {
        src: '/images/projects/medikiosk/doctor-dashboard-queue.png',
        alt: 'MediKiosk doctor dashboard and patient queue interface',
        caption: 'Doctor dashboard and patient queue.',
      },
    ],
  },
  {
    id: '03',
    slug: 'securewipe-enterprise',
    title: 'SecureWipe Enterprise v2.0 | Data Sanitization',
    category: 'Systems & Security',
    summary:
      'High-throughput storage device sanitization platform compliant with NIST SP 800-88 enterprise media sanitization guidelines.',
    problem:
      'Decommissioned enterprise storage media often retain recoverable confidential data when wiped with standard formatting, posing data leakage and non-compliance vulnerabilities.',
    solution:
      'Architected a native disk sanitization utility implementing NIST SP 800-88 Clear and Purge overwrite patterns, with multi-device concurrent wiping, cryptographic verification, and tamper-evident audit logs.',
    technologies: ['Go', 'Rust', 'Electron', 'TypeScript', 'NIST SP 800-88 Guidelines'],
    metrics: 'Compliant with NIST SP 800-88 sanitization verification standards',
    githubUrl: 'https://github.com/ankitkumarsahu454554-svg',
    featured: true,
    folderPath: '/projects/securewipe-enterprise/',
    images: [
      {
        src: '/projects/securewipe-enterprise/hero.svg',
        alt: 'SecureWipe Enterprise Console',
        caption: 'Drive discovery and multi-device sanitization monitor.',
      },
      {
        src: '/projects/securewipe-enterprise/sanitization-engine.svg',
        alt: 'NIST SP 800-88 Overwrite Engine',
        caption: 'Low-level block write patterns with cryptographic hash checks.',
      },
      {
        src: '/projects/securewipe-enterprise/audit-certificate.svg',
        alt: 'Tamper-Evident Audit Certificate',
        caption: 'Cryptographically signed audit certificate log for compliance.',
      },
    ],
  },
  {
    id: '04',
    slug: 'sahyog-ai',
    title: 'SahyogAI',
    subtitle: 'AI-Assisted Disaster Response & Emergency Coordination',
    category: 'Disaster Response & AI',
    categories: [
      'Artificial Intelligence',
      'Disaster Management',
      'Emergency Response',
      'Full-Stack Development',
    ],
    summary:
      'A bilingual, offline-first emergency assistance platform designed for disaster-response scenarios in Visakhapatnam.',
    problem:
      'During coastal cyclones, storm surges, and flash floods in Visakhapatnam, affected citizens often face language barriers, congested emergency intake, unclear proximity to hospitals, and intermittent cellular connectivity.',
    solution:
      'Built a bilingual (Telugu and English), offline-first Progressive Web App integrating voice-assisted triage with rule-based fallback, GPS-based Haversine hospital discovery on Leaflet maps, IndexedDB offline queuing, SMS fallback, and disaster survival guides.',
    technologies: [
      'HTML5',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB / Mongoose',
      'Python',
      'Gemini API',
      'Hugging Face Whisper',
      'Leaflet',
      'Chart.js',
      'IndexedDB',
      'Progressive Web App',
      'Service Workers',
      'Web Audio API',
      'Web Speech API',
    ],
    prototypeNotice:
      'Prototype built for Visakhapatnam disaster-response scenarios. Not officially endorsed or deployed by government authorities — always dial 112 or 108 in life-threatening emergencies.',
    detailHref: '/projects/sahyog-ai',
    accent: 'sahyog',
    githubUrl: 'https://github.com/ankitkumarsahu454554-svg/Sahyog_vizag',
    liveUrl: 'https://sahyog-vizag.vercel.app/',
    featured: true,
    folderPath: '/projects/sahyog-ai/',
    images: [
      {
        src: '/images/projects/sahyog-ai/sahyog-vizag-portal.jpg',
        alt: 'SahyogAI Vizag bilingual disaster response and emergency coordination interface',
        caption:
          'SahyogAI Vizag main portal with emergency speed-dial strip, Telugu/English toggle, Voice SOS, emergency form, and GPS hospital locator.',
      },
    ],
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: ['Python', 'C++', 'TypeScript', 'JavaScript', 'Go', 'SQL'],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Neural Networks',
      'Supervised Learning',
      'Model Evaluation & Tuning',
    ],
  },
  {
    title: 'Data Science & Analytics',
    skills: [
      'Pandas',
      'NumPy',
      'Data Preprocessing',
      'Exploratory Data Analysis (EDA)',
      'Statistical Modeling',
      'Matplotlib / Seaborn',
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Next.js', 'FastAPI', 'Node.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Databases & Storage',
    skills: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    title: 'Developer Tools & Platforms',
    skills: ['Git', 'GitHub', 'Linux / Bash', 'Docker (Basics)', 'Postman', 'VS Code', 'Vercel'],
  },
];

export const EDUCATION_DATA = [
  {
    degree: 'B-Tech in Computer Science Engineering (Data Science)',
    institution: 'NIST University',
    location: 'Berhampur, Odisha, India',
    duration: '2024 — 2028',
    grade: 'CGPA: 8.75 / 10',
    description:
      'Rigorous academic curriculum covering Data Structures and Algorithms, Object-Oriented Programming (C++), Database Management Systems, Machine Learning Foundations, Probability and Statistics, and Linear Algebra.',
  },
];

export const EXPERIENCE_DATA = [
  {
    role: 'Data Science Intern',
    organization: 'Unified Mentor Pvt. Ltd',
    duration: 'Oct 2026 — Dec 2026',
    location: 'Remote, India',
    highlights: [
      'Gained practical experience in end-to-end data analysis, preprocessing, and supervised machine learning.',
      'Applied Python and data science techniques to solve real-world dataset challenges through hands-on projects.',
      'Designed preprocessing pipelines for outlier handling, missing value imputation, and feature scaling.',
    ],
  },
  {
    role: 'Space Technology & Systems Trainee',
    organization: 'India Space Lab',
    duration: 'Jun 2026 — Jul 2026',
    location: 'India',
    highlights: [
      'Completed a Summer Internship & Technical Training Program at India Space Lab.',
      'Hands-on exposure to drone technology, CanSat/CubeSat micro-payload architecture, and atmospheric sensor telemetry.',
      'Studied remote sensing (GIS) satellite datasets, rocketry principles, and recovery systems for aerospace hardware.',
    ],
  },
];

export interface AchievementItem {
  title: string;
  organization: string;
  description: string;
  certificateUrl?: string;
  badgeImageUrl?: string;
  certificatePreviewUrl?: string;
  badgeLabel?: string;
  institution?: string;
  ambassadorId?: string;
  appointmentDate?: string;
  featured?: boolean;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Prompt to Product (GDG Vizag & RTIH) — 1st Rank Champion',
    organization: 'Google Developer Groups Vizag & Ratan Tata Innovation Hub',
    description:
      'Ranked 1st in the team product competition developing working software prototypes from prompts using Google AI tools.',
  },
  {
    title: 'Official CampusCrew Ambassador',
    organization: 'CampusCrew',
    institution: 'NIST University',
    ambassadorId: '111863',
    appointmentDate: 'December 2026',
    badgeLabel: 'Official Ambassador',
    description:
      'Officially appointed as a CampusCrew Ambassador representing NIST University under the CampusCrew Ambassador Program.',
    certificateUrl: '/certificates/campuscrew-ambassador.jpg',
    certificatePreviewUrl: '/certificates/campuscrew-ambassador.jpg',
    featured: true,
  },
  {
    title: 'Prompt Wars: Bengaluru (AI Hackathon) — Finalist',
    organization: 'Google for Developers',
    description:
      'Recognized at Google RMZ Infinity Bengaluru (13 Jul 2026) for prompt engineering and deploying a working AI prototype (ID: 2026H2S07PWBLR-P00064).',
    certificateUrl: '/certificates/google-prompt-wars.pdf',
  },
  {
    title: 'Project Viksit Bharat 2026 | National Innovation Hackathon',
    organization: 'Frontend Arena · Unstop',
    description:
      'Completed Stage 1 — Ideation & Solution Design (48 Hours) as Team The Kaizen Krew representing NIST University.',
    certificateUrl: '/certificates/project-viksit-bharat-2026.pdf',
  },
  {
    title: 'International Space Science Olympiad — Pinnacle Excellence 2026',
    organization: 'SRMIST Chennai · Unstop',
    description:
      'Participated in the International Space Science Olympiad during Pinnacle Excellence Conclave 2026 organized by SRM Institute of Science and Technology.',
    certificateUrl: '/certificates/srmist-space-science-olympiad-2026.jpg',
  },
  {
    title: 'Artificial Intelligence & Machine Learning Certification',
    organization: 'Internshala Trainings',
    description:
      'Completed a 6-week certified training program on AI & ML blocks, tools, frameworks, and neural models (Apr 26, 2026 · ID: g13zdpids0y).',
    certificateUrl: '/certificates/internshala-ai-ml.pdf',
  },
  {
    title: 'Data Science Essentials with Python',
    organization: 'Cisco Networking Academy',
    description:
      'Earned student-level verified credential in Python DataFrames, cleaning, Matplotlib visualization, linear regression, and hypothesis testing (Jun 23, 2026 · ID: cd98a4ce-c870-4bfb-a299-63ae1b87bbfb).',
    certificateUrl: '/certificates/cisco-data-science-python.pdf',
    badgeImageUrl: '/certificates/cisco-data-science-badge.png',
  },
  {
    title: 'Academic Excellence (CGPA: 8.75 / 10)',
    organization: 'NIST University',
    description:
      'Consistently maintained top academic ranking in Computer Science & Engineering (Data Science).',
    certificateUrl: '/certificates/nist-academic-results.pdf',
  },
  {
    title: 'Data Analytics using Python with Power BI and Tableau',
    organization: 'NIST University',
    description:
      'Applied business intelligence, data storytelling, and analytical visualization across enterprise datasets.',
  },
  {
    title: 'Object Oriented Programming with C++',
    organization: 'NIST University',
    description:
      'Foundational software engineering training in C++, memory management, algorithms, and design patterns.',
  },
];
