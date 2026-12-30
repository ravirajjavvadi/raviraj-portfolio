// ============================================================
// PORTFOLIO DATA — JAVVADI RAVI RAJ
// All content for the portfolio, used for seeding and display
// ============================================================

export const PERSONAL_INFO = {
  name: 'Javvadi Ravi Raj',
  nameShort: 'Ravi Raj',
  tagline: 'I don\'t just write code — I engineer intelligent solutions that define the future.',
  tagline2: 'Transforming Ideas into Intelligent Digital Solutions.',
  roles: [
    'AI Automation Engineer',
    'Agentic AI Developer',
    'Full Stack AI Engineer',
    'Builder of Intelligent Systems',
    'Founder & CTO of KEVRYN TECHNOLOGIES',
  ],
  bio: `I'm an AI Automation Engineer and Agentic AI Developer passionate about building intelligent, scalable, and high-performance digital solutions. Currently pursuing a B.Tech in Computer Science and Engineering at Ace Engineering College, Hyderabad, I specialize in transforming complex ideas into real-world applications that drive efficiency, automation, and innovation.

With a strong foundation in modern technologies such as Next.js, Node.js, and AI-driven systems, I focus on developing production-ready software that solves meaningful problems. My expertise spans full-stack development, artificial intelligence, and cloud deployment, enabling me to design robust architectures and seamless user experiences.

I am particularly passionate about local-first AI, automated systems, and high-performance architectures that shape the future of intelligent applications.`,
  email: 'ravirajjavvadi@gmail.com',
  phone: '+91 70360 86849',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/ravirajjavvadi',
  linkedin: 'https://linkedin.com/in/raviraj-javvadi512',
  college: 'Ace Engineering College',
  company: 'KEVRYN TECHNOLOGIES',
  resumeUrl: '/resume.pdf',
  profileImage: '/profile.jpg',
}

export const STATS = [
  { label: 'Flagship Projects', value: 6, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'Hackathon Podiums', value: 2, suffix: '' },
  { label: 'Startups Founded', value: 1, suffix: '' },
]

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Ace Engineering College',
    location: 'Hyderabad, Telangana',
    period: '2024 – 2028',
    score: 'CGPA: 8.87',
    description: 'Specializing in AI, Full Stack Development, and Cloud Computing. Active in hackathons and open source contributions.',
    icon: '🎓',
    current: true,
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Career Point Junior College',
    location: 'Hyderabad',
    period: '2022 – 2024',
    score: 'Score: 8.5',
    description: 'Focus on Mathematics, Physics, and Computer Science fundamentals.',
    icon: '📚',
    current: false,
  },
  {
    degree: '10th (SSC)',
    institution: 'Narayana E-Techno School',
    location: 'Hyderabad',
    period: '2021 – 2022',
    score: 'Score: 9.3',
    description: 'Foundation in sciences and mathematics with distinction.',
    icon: '🏫',
    current: false,
  },
]

export const SKILLS_DATA = [
  // Frontend
  { name: 'React.js', category: 'Frontend', proficiency: 92, color: '#61DAFB', icon: 'react' },
  { name: 'Next.js', category: 'Frontend', proficiency: 90, color: '#FFFFFF', icon: 'nextjs' },
  { name: 'TypeScript', category: 'Frontend', proficiency: 85, color: '#3178C6', icon: 'typescript' },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: 93, color: '#06B6D4', icon: 'tailwind' },
  { name: 'Framer Motion', category: 'Frontend', proficiency: 78, color: '#FF0055', icon: 'framer' },
  // Backend
  { name: 'Node.js', category: 'Backend', proficiency: 88, color: '#68A063', icon: 'nodejs' },
  { name: 'NestJS', category: 'Backend', proficiency: 80, color: '#E0234E', icon: 'nestjs' },
  { name: 'Python', category: 'Backend', proficiency: 82, color: '#FFD43B', icon: 'python' },
  { name: 'Java', category: 'Backend', proficiency: 78, color: '#ED8B00', icon: 'java' },
  { name: 'C', category: 'Backend', proficiency: 70, color: '#A8B9CC', icon: 'c' },
  // AI / ML
  { name: 'Prompt Engineering', category: 'AI/ML', proficiency: 90, color: '#00F5FF', icon: 'openai' },
  { name: 'Local LLMs (Gemma/Qwen)', category: 'AI/ML', proficiency: 85, color: '#7C3AED', icon: 'huggingface' },
  { name: 'Groq API', category: 'AI/ML', proficiency: 82, color: '#F55036', icon: 'groq' },
  { name: 'AI Integration', category: 'AI/ML', proficiency: 88, color: '#FF2E63', icon: 'ai' },
  // Databases
  { name: 'MongoDB', category: 'Databases', proficiency: 85, color: '#47A248', icon: 'mongodb' },
  { name: 'Firebase', category: 'Databases', proficiency: 82, color: '#FFCA28', icon: 'firebase' },
  { name: 'PostgreSQL', category: 'Databases', proficiency: 75, color: '#336791', icon: 'postgresql' },
  { name: 'Prisma ORM', category: 'Databases', proficiency: 80, color: '#5A67D8', icon: 'prisma' },
  // DevOps & Cloud
  { name: 'Vercel', category: 'DevOps', proficiency: 90, color: '#FFFFFF', icon: 'vercel' },
  { name: 'Railway', category: 'DevOps', proficiency: 80, color: '#0B0D0E', icon: 'railway' },
  { name: 'Netlify', category: 'DevOps', proficiency: 82, color: '#00C7B7', icon: 'netlify' },
  { name: 'Render', category: 'DevOps', proficiency: 78, color: '#46E3B7', icon: 'render' },
  { name: 'Git & GitHub', category: 'Tools', proficiency: 90, color: '#F05032', icon: 'git' },
  { name: 'Kotlin', category: 'Tools', proficiency: 75, color: '#7F52FF', icon: 'kotlin' },
  { name: 'PWA', category: 'Tools', proficiency: 85, color: '#5A0FC8', icon: 'pwa' },
]

export const PROJECTS_DATA = [
  {
    title: 'MailMind AI',
    slug: 'mailmind-ai',
    description: 'AI Email Automation Platform triggering intelligent workflows based on user behavior and events.',
    longDesc: 'Developed an AI-powered email automation platform that analyzes user behavior and business events to trigger intelligent email workflows. Implemented AI-assisted email generation, customer engagement automation, workflow orchestration, and event-driven automation pipelines. Built scalable APIs, user management systems, and dashboard interfaces for automation monitoring. Designed architecture for real-time automation and personalized communication workflows.',
    techStack: ['Python', 'OpenAI API', 'PostgreSQL', 'Next.js', 'Node.js', 'Automation Workflows'],
    category: 'ai',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 1,
  },
  {
    title: 'FileMind AI',
    slug: 'filemind-ai',
    description: 'Enterprise Knowledge Assistant built on an advanced RAG platform for intelligent document discovery.',
    longDesc: 'Built an enterprise-grade RAG platform that enables users to upload, organize, search, and retrieve information from large collections of documents. Implemented semantic search, hybrid retrieval, embeddings, metadata-based ranking, and intelligent document discovery. Designed multi-agent workflows for query understanding, retrieval optimization, ranking, and response generation. Enabled file-level navigation, contextual answering, document comparison, and source-cited knowledge retrieval.',
    techStack: ['LangGraph', 'RAG', 'OpenAI API', 'Vector Databases', 'PostgreSQL', 'FastAPI'],
    category: 'ai',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 2,
  },
  {
    title: 'AgentFlow AI',
    slug: 'agentflow-ai',
    description: 'Agentic Workflow Automation Platform for creating specialized AI agents for enterprise operations.',
    longDesc: 'Developed a multi-agent AI platform allowing organizations to create specialized agents for customer support, sales, HR, and knowledge management. Implemented agent orchestration, memory systems, tool-calling frameworks, and workflow automation pipelines. Built configurable AI agents capable of reasoning, task planning, retrieval, and action execution. Designed scalable architecture supporting agent collaboration, automation workflows, and enterprise integrations.',
    techStack: ['LangGraph', 'CrewAI', 'Multi-Agent Systems', 'RAG', 'Vector Databases', 'FastAPI', 'PostgreSQL'],
    category: 'ai',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 3,
  },
  {
    title: 'AI IDE Agent (Kevryn)',
    slug: 'ai-ide-agent-kevryn',
    description: 'AI-powered development environment automating coding workflows with real-time code suggestions and direct deployment.',
    longDesc: `An AI-powered coding platform that automates development workflows, enabling code generation and instant direct deployment. Boosted developer productivity by integrating advanced automation, real-time AI code suggestions, and full agentic AI support. Features Monaco editor integration, file management, and intelligent coding assistance all in one powerful place.`,
    techStack: ['Next.js', 'TypeScript', 'Monaco Editor', 'AI', 'Node.js'],
    category: 'ai',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: 'http://kevryn-ide.pages.dev/',
    images: [],
    order: 4,
  },
  {
    title: 'Interactive Portfolio & Resume',
    slug: 'interactive-resume',
    description: 'A highly interactive, framer-motion powered digital resume and portfolio built with Beast UI.',
    longDesc: 'This flagship portfolio project features an integrated interactive resume viewer with deep zoom and pan capabilities, dynamic theme configuration, and a seamless serverless architecture deployed on Vercel.',
    techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    category: 'web',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 5,
  },
  {
    title: 'Omni Agent',
    slug: 'omni-agent',
    description: 'Privacy-first offline AI assistant with Neural Shield for real-time threat detection.',
    longDesc: `Omni Agent is a unique, offline AI assistant built using Kotlin with integrated lightweight LLMs (Gemma) for secure, on-device processing. It features a Neural Shield System for real-time threat detection and malicious link identification. Background scanning with real-time alerts in a fully functional mobile application. Demonstrates commitment to secure and intelligent computing without compromising privacy.`,
    techStack: ['Kotlin', 'Gemma LLM', 'Android', 'Local AI', 'Neural Shield'],
    category: 'ai',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 6,
  },
  {
    title: 'Sarathi Emergency Navigation',
    slug: 'sarathi-emergency-navigation',
    description: 'High-performance emergency navigation assigning drivers within 5km and nearby hospitals instead of traditional 100/108.',
    longDesc: `Sarathi is a high-performance emergency navigation platform redefining response systems instead of relying on traditional 100/108 numbers. It provides real-time location tracking, auto-routing to nearest hospitals, and direct assignment of drivers within a 5 km range. Engineered to save lives through optimized routing algorithms and real-time tracking, complete with a fully operational Android APK application.`,
    techStack: ['NestJS', 'PWA', 'Maps API', 'Real-time', 'Android APK'],
    category: 'web',
    featured: true,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: 'http://sarathi-emergency.vercel.app/',
    apkUrl: '/sarathi-emergency.apk',
    images: [],
    order: 7,
  },
  {
    title: 'Enhanced 2048 Game',
    slug: 'enhanced-2048-game',
    description: 'A supercharged version of the classic 2048 game with AI assistance and modern animations.',
    longDesc: `An enhanced version of the iconic 2048 puzzle game, featuring smooth animations, AI-assisted move suggestions, leaderboards, and multiple game modes. Built with a focus on performance and user experience.`,
    techStack: ['JavaScript', 'Canvas API', 'AI', 'CSS Animations'],
    category: 'game',
    featured: false,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 8,
  },
  {
    title: 'E-Commerce Platform',
    slug: 'ecommerce-platform',
    description: 'Full-featured e-commerce platform with AI-powered recommendations and seamless checkout.',
    longDesc: `A complete e-commerce solution with product listings, cart management, payment integration, and AI-powered product recommendations. Built for scalability with Next.js and PostgreSQL.`,
    techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Tailwind CSS'],
    category: 'web',
    featured: false,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 9,
  },
  {
    title: 'Fast Billing — Cafeteria POS',
    slug: 'fast-billing-cafeteria',
    description: 'Lightning-fast POS and billing system for cafeterias with real-time inventory management.',
    longDesc: `A high-performance Point of Sale system designed specifically for cafeterias and food service businesses. Features real-time inventory tracking, billing generation, sales analytics, and a responsive interface for fast order processing.`,
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Print API'],
    category: 'startup',
    featured: false,
    status: 'live',
    githubUrl: 'https://github.com/ravirajjavvadi',
    liveUrl: '',
    images: [],
    order: 10,
  },
]

export const ACHIEVEMENTS_DATA = [
  {
    title: 'Top 4 — Code Sprint Hackathon 2026',
    issuer: 'VBIT (Vignana Bharathi Institute of Technology)',
    date: '2026',
    description: 'Secured Top 4 position in a competitive 24-hour hackathon among 200+ participants.',
    icon: '🏆',
    category: 'hackathon',
  },
  {
    title: 'Top 7 — KL University Hackathon',
    issuer: 'KL University',
    date: '2025',
    description: 'Ranked in the top 7 at KL University\'s inter-college technology hackathon.',
    icon: '🥈',
    category: 'hackathon',
  },
  {
    title: 'FOSS Hack Open Source 2026',
    issuer: 'FOSS United',
    date: '2026',
    description: 'Participant in India\'s premier open source hackathon, contributing to open source ecosystems.',
    icon: '🌐',
    category: 'opensource',
  },
  {
    title: 'Project Demo — KLH University',
    issuer: 'KLH University',
    date: '2026',
    description: 'Presented a working project demo to faculty and industry experts at KLH University (result awaited).',
    icon: '🎤',
    category: 'presentation',
  },
]

export const EXPERIENCE_TIMELINE = [
  {
    title: 'Founder & CTO',
    company: 'KEVRYN TECHNOLOGIES',
    period: 'Oct 2026 – Present',
    badge: 'MSME: UDYAM-TS-20-0223578',
    description:
      'Founded and leading KEVRYN TECHNOLOGIES (Incorporated Oct 2026, MSME Reg: UDYAM-TS-20-0223578), a complete software products and services company. Architecting end-to-end SaaS platforms, AI-powered automation systems, custom web & mobile applications, and scalable cloud solutions from concept to production.',
    type: 'work',
    current: true,
  },
  {
    title: 'B.Tech Computer Science & Engineering',
    company: 'Ace Engineering College',
    period: 'Aug 2024 – Present',
    description: 'Pursuing B.Tech with specialization in AI and Full Stack Development. CGPA: 8.87.',
    type: 'education',
    current: true,
  },
  {
    title: 'Open Source Contributor',
    company: 'FOSS Hack 2026',
    period: 'Mar 2026',
    description: 'Participated in FOSS Hack Open Source 2026, building and contributing to open source projects.',
    type: 'achievement',
    current: false,
  },
  {
    title: 'Hackathon Finalist',
    company: 'Code Sprint 2026 — VBIT',
    period: 'Jan 2026',
    description: 'Secured Top 4 among 200+ teams, presenting an AI-powered solution to a real-world problem.',
    type: 'achievement',
    current: false,
  },
]

export const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/ravirajjavvadi', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/raviraj-javvadi512', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:ravirajjavvadi@gmail.com', icon: 'mail' },
]

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Vision', href: '#startup' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const STARTUP_INFO = {
  name: 'KEVRYN TECHNOLOGIES',
  tagline: 'Complete Software Products & Engineering Services',
  msme: 'UDYAM-TS-20-0223578',
  mission:
    'To engineer complete, production-grade software products and services — from custom web, mobile, and SaaS platforms to AI-powered automation and cloud architecture — built for speed, scale, and real-world impact.',
  vision:
    'To establish KEVRYN TECHNOLOGIES as a trusted global software company delivering innovative digital products, enterprise engineering services, and next-generation developer tools.',
  goals: [
    'Ship flagship AI-powered SaaS & developer products under KEVRYN',
    'Deliver end-to-end custom software engineering services for businesses',
    'Scale cloud-native web, mobile & automation platforms globally',
    'Build open-source tools and intelligent systems for modern teams',
    'Expand enterprise partnerships across India and international markets',
  ],
  founded: 'Oct 2026',
  location: 'Hyderabad, Telangana, India',
}

export const TECH_CATEGORIES = ['All', 'Frontend', 'Backend', 'AI/ML', 'Databases', 'DevOps', 'Tools']
export const PROJECT_CATEGORIES = ['All', 'Web', 'AI', 'Mobile', 'Game', 'Startup']
