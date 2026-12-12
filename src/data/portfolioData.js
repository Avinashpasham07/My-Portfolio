// Shared portfolio data for SkillsSection and ProjectsSection
import Mem1 from "../assets/mem-1.png";
import Mem2 from "../assets/mem-2.png";
import Mem3 from "../assets/mem-3.png";
import Mem5 from "../assets/mem-5.png";
import Mem6 from "../assets/mem-6.png";
import Fin1 from "../assets/fin-1.png";
import Fin2 from "../assets/fin-2.png";
import Fin3 from "../assets/fin-3.png";
import Edu2 from "../assets/edu-2.png";
import Edu3 from "../assets/edu-3.png";
import Edu4 from "../assets/edu-4.png";
import Onit1 from "../assets/onit-1.png";
import Onit2 from "../assets/onit-2.png";
import Onit3 from "../assets/onit-3.png";
import Onit4 from "../assets/onit-4.png";
import EduP from "../assets/edup.png";
import vin from "../assets/vindu.png";
import aud from "../assets/aud.png";

export const projectsData = [
  {
    id: "01",
    slug: "educareerprep",
    title: "EduCareerPrep",
    category: "AI EdTech Platform",
    stack: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Mongoose", "OpenAI", "NLP"],
    description:
      "An AI-driven career development portal featuring automated path generation and mock interview simulations. Provides personalized roadmaps based on real-time market data analysis.",
    image: EduP,
    gallery: [EduP],
    link: "https://edu-careerprep-18.vercel.app/",
    caseStudy: {
      problem:
        "Students struggle to translate generic job descriptions into structured, step-by-step learning roadmaps and realistic interview practice.",
      architecture: [
        "React.js + Redux UI",
        "Express.js REST API + JWT Auth",
        "NLP Prompt Pipeline (OpenAI)",
        "MongoDB + Mongoose Schemas",
      ],
      highlights: [
        "Designed modular Mongoose schemas for user profiles, generated roadmaps, and mock interview transcripts.",
        "Built role-tailored NLP prompt workflows to evaluate answers and surface actionable skill gaps.",
        "Implemented protected JWT routes and Redux state caching to avoid redundant API calls.",
      ],
      outcome: "Automated personalized career roadmaps and interactive mock interview feedback in one unified portal.",
    },
  },
  {
    id: "02",
    slug: "vindu",
    title: "Vindu",
    category: "Reactive E-Commerce",
    stack: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT Authentication", "Cloudinary"],
    description:
      "A high-performance food delivery ecosystem with real-time merchant-to-customer synchronization. Features a reactive ordering pipeline and dynamic location-based discovery.",
    image: vin,
    gallery: [vin],
    link: "https://vindu-food-delivery.vercel.app/home",
    caseStudy: {
      problem:
        "Local food merchants need a fast, low-friction ordering pipeline with live menu media management and accurate delivery zone discovery.",
      architecture: [
        "React.js + Redux Cart State",
        "Node.js / Express REST APIs",
        "JWT Role-Based Auth",
        "MongoDB + Cloudinary Media",
      ],
      highlights: [
        "Implemented JWT authentication separating customer and merchant permissions.",
        "Integrated Cloudinary for optimized menu image uploads and fast CDN delivery.",
        "Structured Mongoose aggregation queries for location-aware restaurant and dish filtering.",
      ],
      outcome: "End-to-end ordering flow with reactive cart state, merchant controls, and media optimization.",
    },
  },
  {
    id: "03",
    slug: "memoroam",
    title: "MemoRoam",
    category: "Full-Stack MERN",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT Authentication", "Cloudinary", "Database Optimization"],
    description:
      "A high-performance travel architecture enabling seamless discovery and booking of unique global stays. Features real-time availability sync and ultra-low latency interactive maps.",
    image: Mem1,
    gallery: [Mem1, Mem2, Mem3, Mem5, Mem6],
    link: "https://memo-roam.onrender.com/listing",
    caseStudy: {
      problem:
        "Travelers browsing stay listings often hit slow search queries, unoptimized high-res images, and clunky booking availability checks.",
      architecture: [
        "React.js + Interactive Map UI",
        "Express.js REST APIs + JWT",
        "MongoDB + Indexed Mongoose Queries",
        "Cloudinary Image Pipeline",
      ],
      highlights: [
        "Applied MongoDB compound indexing and lean Mongoose queries for faster listing and filter responses.",
        "Secured booking and host management endpoints with JWT authentication and input validation.",
        "Used Cloudinary transformations to serve responsive property photos without blocking initial load.",
      ],
      outcome: "Full-stack stay discovery & booking platform with multi-image listings and optimized query latency.",
    },
  },
  {
    id: "04",
    slug: "onit-india",
    title: "OnIT India",
    category: "Real-time Mesh",
    stack: ["React.js", "Node.js", "Express.js", "REST APIs", "Socket.io", "Redis", "Docker"],
    description:
      "Hyper-local service mesh connecting urban taskers. Supports real-time tracking and automated conflict resolution via a reactive geo-distributed backend.",
    image: Onit1,
    gallery: [Onit1, Onit2, Onit3, Onit4],
    link: "https://www.onitindia.com",
    caseStudy: {
      problem:
        "Coordinating hyper-local service professionals requires real-time location updates and preventing double-booking race conditions.",
      architecture: [
        "Client App + Live Map",
        "Node.js + Socket.io Gateway",
        "Redis Locking & Pub/Sub",
        "Containerized Services (Docker)",
      ],
      highlights: [
        "Built real-time task dispatch and status streaming over Socket.io.",
        "Used Redis-backed state coordination to handle concurrent booking conflicts.",
        "Packaged backend services with Docker for consistent deployment across environments.",
      ],
      outcome: "Low-latency local service matching with live tracking and conflict-free task assignment.",
    },
  },
  {
    id: "05",
    slug: "audinix",
    title: "AudiNix",
    category: "B2B SaaS Architecture",
    stack: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Mongoose", "Web Scraping (Puppeteer, Cheerio)", "Cloudinary"],
    description:
      "A zero-inventory wholesale engine for electronic resellers. Bridges the gap between primary suppliers and distributors through automated inventory syncing and fulfillment workflows.",
    image: aud,
    gallery: [aud],
    link: "https://www.audionixresellers.com/",
    caseStudy: {
      problem:
        "Electronic resellers waste hours manually checking supplier stock and updating wholesale catalogs across spreadsheets.",
      architecture: [
        "React.js + Redux B2B Portal",
        "Puppeteer / Cheerio Sync Workers",
        "Express.js REST API + JWT",
        "MongoDB + Mongoose + Cloudinary",
      ],
      highlights: [
        "Automated supplier catalog & stock extraction using Puppeteer and Cheerio pipelines.",
        "Modeled distributor pricing tiers and order fulfillment states in MongoDB with Mongoose.",
        "Built a clean B2B dashboard with Redux for bulk order management.",
      ],
      outcome: "Zero-inventory wholesale workflow automating catalog sync from suppliers to resellers.",
    },
  },
  {
    id: "06",
    slug: "ai-finance",
    title: "AI Finance",
    category: "Neural Networks",
    stack: ["Python", "Basic ML", "React.js", "REST APIs", "Database Optimization"],
    description:
      "Predictive behavioral modeling for financial growth. Analyzes spending patterns to provide hyper-personalized investment strategies using deep learning.",
    image: Fin1,
    gallery: [Fin1, Fin2, Fin3],
    link: "https://github.com/Avinashpasham07/gdg_prj_2025.git",
    caseStudy: {
      problem:
        "Personal finance trackers show past expenses but rarely forecast spending habits or recommend tailored savings/investment actions.",
      architecture: [
        "React.js Analytics Dashboard",
        "Python ML Inference Service",
        "REST API Bridge",
        "Indexed Transaction Store",
      ],
      highlights: [
        "Trained Python ML models to classify spending categories and forecast monthly cashflow trends.",
        "Exposed model predictions via REST APIs consumed by an interactive React dashboard.",
        "Optimized transaction aggregation queries for responsive chart rendering.",
      ],
      outcome: "Predictive financial insights turning raw transaction history into actionable investment guidance.",
    },
  },
  {
    id: "07",
    slug: "edututor-ai",
    title: "EduTutor AI",
    category: "LLM Orchestration",
    stack: ["Python", "NLP", "Basic ML", "React.js", "REST APIs", "Firebase"],
    description:
      "Intelligent knowledge graph system adapting to student learning styles. Features conversational RAG and automated curriculum generation.",
    image: Edu2,
    gallery: [Edu2, Edu3, Edu4],
    link: "https://github.com/Avinashpasham07/EduTutor-AI.git",
    caseStudy: {
      problem:
        "Static online courses follow a one-size-fits-all pace and fail to adapt explanations when students get stuck.",
      architecture: [
        "React.js Learning Interface",
        "Python NLP / RAG Orchestrator",
        "Vector Retrieval + Knowledge Graph",
        "Firebase Auth & Session Sync",
      ],
      highlights: [
        "Built conversational RAG pipelines in Python to ground tutor answers in verified curriculum material.",
        "Applied NLP topic-tagging to dynamically adjust difficulty and generate follow-up quizzes.",
        "Integrated Firebase for seamless student authentication and progress persistence.",
      ],
      outcome: "Adaptive AI tutoring experience with curriculum-grounded Q&A and personalized study paths.",
    },
  },
];

export const skillProofMap = {
  "React.js": {
    summary: "Component-driven SPAs, custom hooks, Framer Motion animations, and responsive UI architecture.",
    projects: ["educareerprep", "vindu", "memoroam", "onit-india", "audinix", "ai-finance", "edututor-ai"],
  },
  Redux: {
    summary: "Predictable global state for carts, multi-step onboarding, and cached API responses.",
    projects: ["educareerprep", "vindu", "audinix"],
  },
  HTML5: {
    summary: "Semantic markup, accessible landmarks, and SEO-friendly document structure.",
    projects: ["educareerprep", "vindu", "memoroam", "audinix"],
  },
  CSS3: {
    summary: "Modern Flexbox/Grid layouts, Tailwind CSS, custom animations, and responsive design systems.",
    projects: ["educareerprep", "vindu", "memoroam", "audinix"],
  },
  "Node.js": {
    summary: "Event-driven backend services, async I/O pipelines, and real-time socket servers.",
    projects: ["educareerprep", "vindu", "memoroam", "onit-india", "audinix"],
  },
  "Express.js": {
    summary: "Modular routing, middleware chains, centralized error handling, and request validation.",
    projects: ["educareerprep", "vindu", "memoroam", "onit-india", "audinix"],
  },
  "REST APIs": {
    summary: "Clean resource-oriented endpoints, pagination, filtering, and consistent HTTP status contracts.",
    projects: ["memoroam", "onit-india", "ai-finance", "edututor-ai", "vindu"],
  },
  "JWT Authentication": {
    summary: "Stateless token auth, role-based access control (RBAC), and protected API middleware.",
    projects: ["educareerprep", "vindu", "memoroam", "audinix"],
  },
  MongoDB: {
    summary: "Document modeling, aggregation pipelines, and flexible schema design for rapid iteration.",
    projects: ["educareerprep", "vindu", "memoroam", "audinix"],
  },
  Mongoose: {
    summary: "Strict schema validation, pre/post hooks, population, and lean queries for Node.js.",
    projects: ["educareerprep", "vindu", "memoroam", "audinix"],
  },
  "Database Optimization": {
    summary: "Compound indexing, lean projections, query profiling, and reducing N+1 database round-trips.",
    projects: ["memoroam", "ai-finance"],
  },
  "JavaScript (ES6+)": {
    summary: "Async/await, closures, modular patterns, and end-to-end full-stack Type/JS fluency.",
    projects: ["educareerprep", "vindu", "memoroam", "onit-india", "audinix"],
  },
  Python: {
    summary: "ML model prototyping, NLP/RAG pipelines, data preprocessing, and automation scripts.",
    projects: ["ai-finance", "edututor-ai"],
  },
  Java: {
    summary: "Strong OOP fundamentals, data structures & algorithms, and backend problem-solving.",
    projects: [],
  },
  NLP: {
    summary: "Text processing, prompt engineering, RAG workflows, and semantic topic extraction.",
    projects: ["educareerprep", "edututor-ai"],
  },
  "Web Scraping (Puppeteer, Cheerio)": {
    summary: "Headless browser automation and fast HTML parsing for automated supplier & market data sync.",
    projects: ["audinix"],
  },
  "Basic ML": {
    summary: "Supervised classification, predictive trend modeling, and integrating inference into web apps.",
    projects: ["ai-finance", "edututor-ai"],
  },
  Git: {
    summary: "Branching workflows, clean commit history, rebasing, and collaborative version control.",
    projects: ["educareerprep", "vindu", "memoroam", "onit-india", "audinix", "ai-finance", "edututor-ai"],
  },
  GitHub: {
    summary: "Repository management, pull requests, issue tracking, and open-source project hosting.",
    projects: ["ai-finance", "edututor-ai"],
  },
  Docker: {
    summary: "Containerizing backend services for consistent local-to-production environments.",
    projects: ["onit-india"],
  },
  Firebase: {
    summary: "Rapid authentication, real-time session sync, and cloud-hosted app state.",
    projects: ["edututor-ai"],
  },
  Cloudinary: {
    summary: "Automated image upload pipelines, responsive transformations, and CDN-backed media delivery.",
    projects: ["vindu", "memoroam", "audinix"],
  },
};

