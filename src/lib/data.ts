import type { NavItem, Experience, Project, Skill, Achievement, Education } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const TYPING_ROLES = [
  "Software Engineer",
  "Full Stack Developer",
  "Spring Boot Developer",
  "AI Enthusiast",
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Amdocs",
    role: "Software Engineering Intern",
    period: "Jan 2026 – Jun 2026",
    location: "Pune, Maharashtra",
    description: [
      "Built AI-powered certification platform using FastAPI, React, LangGraph, and PostgreSQL with PDF/Markdown/Bitbucket ingestion and pgvector RAG pipelines on AWS EKS.",
      "Orchestrated LangGraph and AutoX agents (planner, verifier, critic, doc editor) with HITL workflows and PDF/HTML output on K8s/Helm clusters.",
      "Resolved 50+ high-severity vulnerabilities in Spring Boot microservices using Maven BOM, dependencyManagement, validated via SBOM analysis.",
      "Increased unit test coverage across Java/Spring microservices from 20% to 80%+ with JUnit/Mockito tests.",
      "Implemented ECS-compliant structured logging across Spring Boot services using SLF4J/Logback, packaged via Helm on AWS EKS.",
      "Removed hardcoded JWTs and API keys using Mockito mocks, runtime token generation, and Kubernetes secrets.",
    ],
    tech: ["FastAPI", "React", "LangGraph", "PostgreSQL", "pgvector", "K8s", "Helm", "AWS EKS", "Spring Boot", "JUnit", "Mockito"],
    link: "https://www.amdocs.com",
  },
  {
    company: "National Informatics Centre (NIC), Tripura",
    role: "Software Engineering Intern",
    period: "Jun 2025 – Jul 2025",
    location: "Agartala, Tripura",
    description: [
      "Engineered the Tripura VAT Officer Module System using React.js and Vite, boosting performance by 35% and reducing load time.",
      "Standardized 20+ UI components per NIC accessibility norms, improving UX consistency for 1,000+ government staff.",
      "Built fully responsive government-facing applications ensuring 100% responsiveness across devices.",
    ],
    tech: ["React.js", "Vite", "Spring Boot", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    link: "https://nic.in",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Face Recognition Based Attendance System",
    description:
      "Full-stack attendance tracking system with real-time facial recognition, role-based dashboards (Admin, Faculty, Student), and multi-session management across multiple camera feeds.",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "OpenCV", "InsightFace", "Python", "SQLAlchemy", "JWT"],
    github: "https://github.com/iamsagar2510/FACE-RECOGNITION-BASED-ATTENDANCE-SYSTEM",
    category: ["All", "AI", "Backend", "Frontend"],
    featured: true,
  },
  {
    title: "AI Disease Predictor",
    description:
      "ML-powered disease prediction platform achieving 85%+ accuracy on 100+ anonymized patient records. Features interactive analytics dashboards for trend visualization across demographics and risk factors.",
    tech: ["Python", "Streamlit", "scikit-learn", "pandas", "Plotly", "Power BI"],
    github: "https://github.com/iamsagar2510/AI-Desease-Predictor",
    live: "https://iamsagar2510-ai-desease-predictor-app-cjywb8.streamlit.app/",
    category: ["All", "AI", "ML"],
    featured: true,
  },
  {
    title: "Real-Time Chat Application",
    description:
      "Full-stack real-time messaging platform with instant bi-directional communication via Socket.io, user authentication, private and group chat rooms, and message persistence.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "Socket.io", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/iamsagar2510/chat-app",
    category: ["All", "Frontend", "Backend"],
    featured: false,
  },
  {
    title: "Weather Forecast App",
    description:
      "Clean and responsive weather dashboard that fetches real-time forecasts, hourly and weekly trends, and uses the Geolocation API for automatic location detection.",
    tech: ["React", "TypeScript", "JavaScript", "OpenWeatherMap API", "Tailwind CSS"],
    github: "https://github.com/iamsagar2510/weather-app",
    category: ["All", "Frontend"],
    featured: false,
  },
];

export const SKILLS: Skill[] = [
  {
    category: "Programming",
    icon: "Code2",
    items: ["Java", "C++", "Python", "JavaScript (ES6+)"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    category: "Frontend",
    icon: "Layout",
    items: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "HTML", "CSS"],
    color: "from-purple-500 to-pink-500",
  },
  {
    category: "Backend",
    icon: "Server",
    items: ["Spring Boot", "FastAPI", "Node.js", "Express.js", "REST APIs", "JWT Auth"],
    color: "from-green-500 to-emerald-500",
  },
  {
    category: "Database",
    icon: "Database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "pgvector", "Data Modeling"],
    color: "from-orange-500 to-yellow-500",
  },
  {
    category: "DevOps & Cloud",
    icon: "Cloud",
    items: ["Docker", "Kubernetes", "AWS EKS", "Helm", "Jenkins", "CI/CD", "Bitbucket"],
    color: "from-sky-500 to-blue-500",
  },
  {
    category: "AI & ML",
    icon: "Brain",
    items: ["RAG", "LangChain", "LangGraph", "LLM Agents", "AutoX", "ETL Pipelines"],
    color: "from-violet-500 to-purple-500",
  },
  {
    category: "Testing",
    icon: "TestTube",
    items: ["JUnit", "Mockito", "JaCoCo", "Pytest", "SBOM Analysis"],
    color: "from-red-500 to-rose-500",
  },
  {
    category: "Core CS",
    icon: "Cpu",
    items: ["OOP", "OS", "DBMS", "Computer Networks", "Microservices", "DSA"],
    color: "from-teal-500 to-cyan-500",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    value: "200",
    suffix: "+",
    label: "LeetCode Problems",
    description: "Solved 200+ DSA problems across all difficulty levels",
    icon: "Code",
  },
  {
    value: "16.14",
    suffix: "%",
    label: "Global LeetCode Rank",
    description: "Ranked in the top 16.14% of LeetCode users worldwide",
    icon: "Trophy",
  },
  {
    value: "8.44",
    suffix: "",
    label: "CGPA at NIT Agartala",
    description: "Consistent academic performance in B.Tech CSE",
    icon: "GraduationCap",
  },
  {
    value: "50",
    suffix: "+",
    label: "Vulnerabilities Fixed",
    description: "Resolved high-severity security vulnerabilities at Amdocs",
    icon: "Shield",
  },
];

export const EDUCATION: Education[] = [
  {
    institution: "National Institute of Technology, Agartala",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2022 – 2026 (Graduated)",
    grade: "8.44",
    gradeLabel: "CGPA",
    location: "Agartala, Tripura",
  },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/iamsagar2510",
  linkedin: "https://www.linkedin.com/in/sagar-das-531695260/",
  leetcode: "https://leetcode.com/u/iamsagar2510/",
  email: "dassagar2510@gmail.com",
  phone: "+91-7628012187",
};
