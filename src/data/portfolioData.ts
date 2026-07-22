import { Project, SkillCategory, ExperienceItem, AchievementItem, CertificationItem, CreditMemoSample } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Dhruv Anil Gharat',
  title: 'AI/ML Engineer & Data Scientist',
  subtitles: [
    'Building Enterprise AI Systems',
    'Machine Learning Pipelines',
    'Financial Intelligence & Credit Analytics',
    'Multi-Agent LangGraph Architectures',
    'Production LLM Applications'
  ],
  bioSummary: `I am an Information Technology undergraduate passionate about Artificial Intelligence, Machine Learning, and Financial Technology. I specialize in engineering production-grade AI systems using LangGraph, LangChain, FastAPI, and Python.`,
  longSummary: `AI/ML Engineer and Data Science enthusiast with hands-on experience designing production-grade Machine Learning and Generative AI systems. Experienced in building LLM-powered data pipelines, predictive ML models, and multi-agent AI workflows using LangChain and LangGraph. Strong foundation in Python, SQL, Data Science, and scalable backend development with a passion for applying AI to financial and enterprise applications.`,
  location: 'Mumbai, Maharashtra, India',
  email: 'dhruvgharat06@gmail.com',
  phone: '+91 8010410991',
  linkedin: 'https://linkedin.com/in/dhruv-gharat',
  github: 'https://github.com/dhruvgharat06',
  cgpa: '8.82 / 10.0',
  college: 'Xavier Institute of Engineering, Mumbai',
  degree: 'Bachelor of Engineering (Information Technology)',
  duration: 'Aug 2023 – May 2027',
  interests: [
    'Enterprise AI',
    'Agentic AI',
    'Financial AI',
    'LLMs & RAG',
    'Credit Risk Analytics',
    'Machine Learning',
    'Data Science',
    'Backend Development'
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming',
    badge: 'CORE LANGUAGES',
    iconName: 'Code2',
    skills: ['Python', 'SQL', 'Java', 'JavaScript']
  },
  {
    category: 'AI / GenAI',
    badge: 'AGENTIC FRAMEWORKS',
    iconName: 'Cpu',
    skills: ['LangChain', 'LangGraph', 'RAG', 'Prompt Engineering', 'Pydantic', 'LLM Pipelines']
  },
  {
    category: 'Machine Learning',
    badge: 'PREDICTIVE MODELING',
    iconName: 'BrainCircuit',
    skills: ['Scikit-Learn', 'Random Forest', 'Regression', 'Classification', 'Feature Engineering', 'EDA', 'Statistics']
  },
  {
    category: 'Data Science',
    badge: 'ANALYTICS & PROCESSING',
    iconName: 'BarChart3',
    skills: ['Pandas', 'NumPy', 'Data Cleaning', 'Visualization', 'Statistical Analysis']
  },
  {
    category: 'Backend & APIs',
    badge: 'ENTERPRISE SERVICES',
    iconName: 'Server',
    skills: ['FastAPI', 'Flask', 'REST APIs', 'OpenPyXL']
  },
  {
    category: 'Databases',
    badge: 'DATA PERSISTENCE',
    iconName: 'Database',
    skills: ['MySQL', 'SQLite', 'SQLAlchemy']
  },
  {
    category: 'Developer Tools',
    badge: 'WORKFLOW & INFRA',
    iconName: 'Wrench',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'Linux']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'credit-analyst-agent',
    title: 'Credit Analyst Agent',
    subtitle: 'Verified AI Credit Memo Generation System',
    featured: true,
    hasSimulator: true,
    tags: ['Enterprise AI', 'Financial AI', 'LangGraph', 'FastAPI'],
    bannerGradient: 'from-[#00C2A8]/20 via-[#0D1117] to-[#4F8EF7]/20',
    description: 'A production-grade multi-agent AI system that transforms raw financial statements (CSV, Excel, PDF) into institution-standard credit memos for commercial lending and credit risk analysis.',
    detailedDescription: `Developing a production-grade multi-agent AI system that converts financial statements into institution-standard credit memos. 

    The system solves the critical financial AI reliability problem by separating math from language: deterministic Python engines compute leverage, liquidity, coverage, and profitability ratios with zero floating-point error, while LLM agents handle narrative analysis under deterministic schema boundaries enforced by Pydantic.`,
    techStack: ['LangGraph', 'LangChain', 'FastAPI', 'Python', 'Pydantic', 'SQLite', 'SQLAlchemy', 'Pandas'],
    features: [
      'Four-Node LangGraph Directed Graph: Router → Writer → Grounding Verifier → Assembler',
      'Deterministic Financial Ratio Engine (Leverage, Liquidity, Coverage, Profitability, Growth)',
      'Zero-Hallucination Grounding Verification: Strict comparison of numbers in LLM text against exact Python outputs',
      'SQL-backed immutable audit trails for regulatory compliance',
      'Automated PDF & Credit Memo report generation for underwriting committees'
    ],
    architecture: [
      'Node 1: Financial Data Router & Ingestion (Parses raw CSV/PDF statements)',
      'Node 2: Ratio Calculation Engine (Pure Python/NumPy ratio calculation with Pydantic validation)',
      'Node 3: Narrative Synthesis Agent (LangChain LLM narrative generation constrained to calculated metrics)',
      'Node 4: Grounding Verifier & Assembler (Cross-checks figures, locks audit trail, renders final memo)'
    ],
    metrics: [
      { label: 'Hallucination Rate', value: '0.00%' },
      { label: 'Ratio Precision', value: '100% Deterministic' },
      { label: 'Audit Trail', value: 'SQL Logged' },
      { label: 'Memo Generation Time', value: '< 2.4s' }
    ],
    githubUrl: 'https://github.com/dhruvgharat06/Credit-Analyst-Agent',
    liveUrl: '#simulator'
  },
  {
    id: 'tattva-agri-ml',
    title: 'Tattva',
    subtitle: 'AI Powered Crop and Groundwater Prediction System',
    featured: false,
    tags: ['Machine Learning', 'Random Forest', 'Flask', 'Smart Agri'],
    bannerGradient: 'from-[#4F8EF7]/20 via-[#0D1117] to-[#00E5FF]/20',
    description: 'An end-to-end Machine Learning advisory platform predicting optimal crops, soil NPK values, and groundwater depth directly from GPS coordinates.',
    detailedDescription: `Built an end-to-end Machine Learning advisory platform that eliminates manual inputs by resolving soil composition, NPK levels, and groundwater depth from GPS coordinates.

    Trained on 67K regional agricultural records across 25 crop types in Maharashtra, alongside 97,701 CGWB government hydrogeological records with cyclic month encoding and seasonal feature engineering.`,
    techStack: ['Python', 'Flask', 'Scikit-Learn', 'Random Forest', 'JavaScript', 'Pandas', 'NumPy'],
    features: [
      'GPS-based automatic location resolution for zero-friction farmer experience',
      'Three Random Forest Crop Prediction Models achieving 99.31%, 99.87%, and 99.82% accuracy',
      'Groundwater Forecasting Model with R² = 0.78 & MAE = 1.44m using 97.7K CGWB government records',
      'Cyclic month & seasonal feature engineering for accurate water table fluctuation analysis',
      'Multilingual interactive frontend with visual analytics and soil advisory reports'
    ],
    metrics: [
      { label: 'Top ML Model Accuracy', value: '99.87%' },
      { label: 'Dataset Records', value: '164,700+' },
      { label: 'Groundwater R²', value: '0.78' },
      { label: 'MAE Groundwater', value: '1.44 meters' }
    ],
    githubUrl: 'https://github.com/dhruvgharat06/Tattva-Agri-Predictor',
    liveUrl: 'https://github.com/dhruvgharat06/Tattva-Agri-Predictor'
  },
  {
    id: 'xie-erp-attinement',
    title: 'XIE ERP',
    subtitle: 'CO-PO Attainment Management System',
    featured: false,
    tags: ['Enterprise System', 'Django', 'Pandas', 'NBA Automation'],
    bannerGradient: 'from-[#00C2A8]/15 via-[#0D1117] to-[#161B22]',
    description: 'A production-ready academic ERP platform automating Outcome-Based Education (OBE) calculations, CO-PO mapping, and NBA report generation.',
    detailedDescription: `Developing a production-ready ERP platform for Xavier Institute of Engineering to automate Outcome-Based Education (OBE) workflows including faculty authentication, subject management, and centralized academic administration.

    Engineered an automated Excel processing pipeline using Pandas and OpenPyXL to calculate Course Outcome (CO) attainment, Direct & Indirect Attainment, PO/PSO mapping, and generate NBA-compliant audit reports.`,
    techStack: ['Django', 'Python', 'Pandas', 'OpenPyXL', 'SQLite', 'HTML5/CSS3', 'JavaScript'],
    features: [
      'Automated Excel parsing & processing pipeline for faculty marks sheets',
      'Instant calculation of CO Attainment, Direct/Indirect Attainment & PO/PSO Mapping',
      'NBA (National Board of Accreditation) compliant PDF & Excel report generation',
      'Role-based access control (RBAC) for Faculty, HODs, and Academic Administrators',
      'Interactive visual dashboards tracking longitudinal department performance'
    ],
    metrics: [
      { label: 'Computation Time Saved', value: '95%' },
      { label: 'NBA Report Accuracy', value: '100%' },
      { label: 'User Base', value: 'Faculty & Admin' },
      { label: 'Calculation Engine', value: 'Pandas & OpenPyXL' }
    ],
    githubUrl: 'https://github.com/dhruvgharat06/XIE-ERP-CO-PO',
    liveUrl: 'https://github.com/dhruvgharat06/XIE-ERP-CO-PO'
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'neosoft-internship',
    company: 'NeoSOFT Technologies',
    role: 'Data Science Intern',
    location: 'Mumbai, Maharashtra',
    period: 'Dec 2025 – Jan 2026',
    isCurrent: false,
    highlights: [
      'Built scalable Python pipelines for data extraction, preprocessing, and high-quality dataset generation supporting LLM training and evaluation workflows.',
      'Automated ETL and data transformation pipelines, improving dataset consistency and reducing manual preprocessing time across machine learning workflows.',
      'Collaborated with senior Data Scientists to prepare production-ready datasets for Generative AI applications while ensuring data quality, schema enforcement, and scalability.'
    ],
    techPills: ['Python', 'LLM Data Pipelines', 'ETL Automation', 'Dataset Generation', 'Data Preprocessing', 'Generative AI', 'Pandas']
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'ml-1st-rank',
    title: '1st Rank',
    subtitle: 'Machine Learning Project',
    badge: 'SEMESTER VI TOP ACADEMIC AWARD',
    stat: '#1 Rank',
    description: 'Secured 1st Rank in the Machine Learning Mini Project evaluation across the Information Technology department at Xavier Institute of Engineering.'
  },
  {
    id: 'django-top-3',
    title: 'Top 3 Projects',
    subtitle: 'Python & Django Coursework',
    badge: 'EXCELLENCE IN SOFTWARE ENG',
    stat: 'Top 3',
    description: 'Ranked among the Top 3 project implementations in advanced Python & Django coursework (Semester III).'
  },
  {
    id: 'code-sprint-3rd',
    title: '3rd Place',
    subtitle: 'Code Sprint Hackathon',
    badge: 'HACKATHON WINNER',
    stat: '3rd Place',
    description: 'Achieved 3rd Place in the Code Sprint Hackathon for rapid software prototyping and algorithmic problem solving under tight time constraints.'
  },
  {
    id: 'sprintnova-5th',
    title: '5th Place',
    subtitle: 'SprintNova Hackathon',
    badge: '24-HOUR MVP CHALLENGE',
    stat: '5th Place',
    description: 'Secured 5th Place in the SprintNova Hackathon by engineering a fully functional full-stack solution within a 24-hour hackathon window.'
  }
];

export const EDUCATION_DATA = [
  {
    degree: 'Bachelor of Engineering (Information Technology)',
    institution: 'Xavier Institute of Engineering, Mumbai',
    period: 'Aug 2023 – May 2027',
    grade: 'CGPA: 8.82 / 10.0',
    details: 'Focus on Artificial Intelligence, Machine Learning, Data Structures, Database Management, and Enterprise Systems.'
  },
  {
    degree: 'Higher Secondary Certificate (Science - PCM)',
    institution: 'Annasaheb Vartak College of Science, Vasai',
    period: 'Sep 2021 – May 2023',
    grade: 'First Division',
    details: 'Physics, Chemistry, Mathematics background building analytical rigor.'
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'ml-az',
    title: 'Machine Learning A-Z: AI, Python & R',
    issuer: 'Udemy',
    year: '2024',
    skills: ['Supervised Learning', 'Unsupervised Learning', 'Regression', 'Classification', 'Feature Engineering']
  },
  {
    id: 'full-stack-bootcamp',
    title: 'Full Stack Web Development Bootcamp',
    issuer: 'Udemy',
    year: '2024',
    skills: ['Frontend Architecture', 'REST APIs', 'Node.js', 'Databases', 'Web Performance']
  }
];

export const CREDIT_MEMO_SAMPLES: CreditMemoSample[] = [
  {
    companyName: 'Apex Financial Technologies LLC',
    sector: 'Enterprise Software / SaaS',
    revenue: '$45,200,000',
    ebitda: '$14,800,000',
    debt: '$18,500,000',
    interestExpense: '$1,200,000',
    currentAssets: '$12,400,000',
    currentLiabilities: '$6,100,000'
  },
  {
    companyName: 'Vanguard BioLogistics Corp',
    sector: 'Cold Chain Supply & Biotech',
    revenue: '$92,100,000',
    ebitda: '$19,400,000',
    debt: '$48,000,000',
    interestExpense: '$4,100,000',
    currentAssets: '$22,500,000',
    currentLiabilities: '$18,200,000'
  },
  {
    companyName: 'Maharashtra Agri-Genetics Ltd',
    sector: 'Agritech & Grain Storage',
    revenue: '$28,600,000',
    ebitda: '$6,900,000',
    debt: '$8,200,000',
    interestExpense: '$550,000',
    currentAssets: '$9,800,000',
    currentLiabilities: '$3,400,000'
  }
];
