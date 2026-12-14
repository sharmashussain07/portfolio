// Single source of truth. Empty/null fields are hidden on the site. Do not add unverified facts.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function getAssetPath(path: string | null | undefined): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("mailto:")) return path;
  if (basePath && path.startsWith(basePath)) return path;
  return `${basePath}${path.startsWith("/") ? "" : "/"}${path}`;
}

export type Project = {
  id: string;
  title: string;
  projectNumber?: string;
  year?: string;
  subtitle?: string;
  category?: string;
  status?: string;
  description?: string;
  bullets?: string[];
  role?: string;
  team?: string;
  technologies?: string[];
  image?: string;
  sourceUrl?: string;
  demoUrl?: string;
  privateLabel?: string;
  awardLabel?: string;
  badge?: string;
  featured?: boolean;
};

export const profile = {
  name: "Sarmas Hussain",
  first: "Sarmas",
  last: "Hussain",
  role: "Aspiring Software Developer | AI/ML & Full-Stack",
  bio: "BE Computer Science & Engineering (AI & ML) student at Ballari Institute of Technology and Management, building practical AI/ML systems and full-stack web applications.",
  location: "India",
  currentStatus: "Open to internships",
  portrait: "/images/profile/sarmas.jpg",
  resume: null as string | null,
  facts: [
    { label: "Focus", value: "Full-stack web apps and applied AI/ML systems" },
    { label: "Study", value: "BE CSE (AI & ML), Ballari Institute of Technology and Management" },
    { label: "Building", value: "VYRON (Supply chain risk intelligence) & RIFT" },
    { label: "Status", value: "Open to software & AI/ML internship opportunities" },
  ],
};

export const navigation = [
  { id: "about", number: "01", label: "About" },
  { id: "work", number: "02", label: "Work" },
  { id: "skills", number: "03", label: "Skills" },
  { id: "achievements", number: "04", label: "Awards" },
  { id: "experience", number: "05", label: "Experience" },
  { id: "projects", number: "06", label: "Projects" },
  { id: "contact", number: "07", label: "Contact" },
];

export const socialLinks = [
  { label: "GitHub", url: "https://github.com/sharmashussain07", enabled: true },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/sarmas-hussain-13378a36b/", enabled: true },
  { label: "Email", url: "mailto:hussainashrafi6363@gmail.com", enabled: true },
  { label: "X / Twitter", url: "", enabled: false },
];
export const email = "hussainashrafi6363@gmail.com";

export const skills = [
  {
    marker: "A",
    category: "Programming",
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript"],
  },
  {
    marker: "B",
    category: "Frontend",
    title: "Web interfaces",
    items: ["React", "Next.js", "Vite", "HTML & CSS"],
  },
  {
    marker: "C",
    category: "Backend",
    title: "APIs & Realtime",
    items: ["FastAPI", "Node.js", "Express", "Socket.IO"],
  },
  {
    marker: "D",
    category: "AI & ML",
    title: "Applied intelligence",
    items: ["RAG (ChromaDB)", "Sentence Transformers", "Groq LLM", "NetworkX"],
  },
  {
    marker: "E",
    category: "Data",
    title: "Storage & Pipelines",
    items: ["SQLite", "CSV Pipelines", "RSS / Feed Ingestion"],
  },
  {
    marker: "F",
    category: "Tooling",
    title: "Workflow & Ops",
    items: ["Git & GitHub", "Docker", "REST APIs"],
  },
];

export const featuredProjects: Project[] = [
  {
    id: "rift",
    title: "RIFT",
    projectNumber: "P-05",
    year: "2026",
    subtitle: "Service-dependency blast-radius analyzer",
    status: "In Development",
    category: "Distributed Systems & Graph Analysis",
    badge: "CURRENTLY BUILDING",
    description:
      'RIFT answers the question "if this service fails, what else breaks?" It imports Jaeger or OTLP traces and rebuilds the microservice call graph. Then it scores health and criticality and simulates failures to show the blast radius, likely root causes and mitigations.',
    bullets: [
      "Deterministic graph analysis with NetworkX, scoring criticality across five weighted factors",
      "Failure simulation to identify cascading failures and high-impact services",
      "Safe by design: never touches production services",
    ],
    team: "Team Low Cortisol",
    technologies: ["Python", "NetworkX", "TypeScript", "Vite", "Docker"],
    image: "/images/projects/rift.png",
  },
  {
    id: "nishaan",
    title: "NISHAAN",
    projectNumber: "P-01",
    year: "2026",
    status: "Featured",
    category: "AI & Forensics",
    description: "AI-powered forensic witness description and 3D facial composite system.",
    privateLabel: "Private repository",
    image: "/images/projects/nishaan.png",
    technologies: ["AI/ML", "Next.js", "Python", "Computer Vision"],
  },
];

export type Achievement = {
  event: string;
  result: string;
  headline: string;
  category?: string;
  organizer?: string;
  badge?: string;
  description?: string;
  date?: string;
  image?: string;
  imageAlt?: string;
};

export const achievements: Achievement[] = [
  {
    event: "Future U — 1st Place",
    result: "1st Place",
    headline: "1st",
    category: "Hackathon",
    organizer: "SOPHYRA & Ballari Institute of Technology and Management",
    badge: "WINNER",
    description: "2-Day AI Product Building Hackathon organised by SOPHYRA & BITM.",
    date: "August 2026",
    image: "/images/achievements/future-u.jpg",
    imageAlt: "Future U 1st Place team holding winner certificates",
  },
  {
    event: "Second Place – Competition Achievement",
    result: "2nd Place",
    headline: "2nd",
    category: "Competition · Team Achievement",
    badge: "2ND PLACE",
    description:
      "Achieved Second Place as a team, demonstrating collaboration, technical problem-solving and project development skills.",
    image: "/images/achievements/second-place.jpg",
    imageAlt: "Team standing together holding the Second Place Certificate of Excellence",
  },
];

export const experience = [
  { period: "Now", title: "Open to internships", organisation: "", description: "Looking for internship opportunities in full-stack development and AI/ML." },
  { period: "Ongoing", title: "Learning & Development", organisation: "", description: "Docker fundamentals; Git and GitHub." },
  { period: "", title: "BE CSE (AIML)", organisation: "Ballari Institute of Technology and Management", description: "Computer Science and Engineering with AI/ML specialisation." },
];

export const personalProjects: Project[] = [
  {
    id: "vyron",
    title: "VYRON",
    subtitle: "See risks before they disrupt.",
    category: "Featured · AI & Supply Chain",
    status: "Active",
    featured: true,
    description:
      "AI-powered supply chain intelligence platform for supplier monitoring, recall detection, and predictive risk intelligence. Watches news disruptions and recall notices, matches events to your supplier catalog via RAG, scores risk, and generates resolution plans with backup suppliers and ready-to-send emails.",
    bullets: [
      "Upload → Scan → Review → Resolve workflow with Ask VYRON tool-using chat assistant",
      "Local ONNX all-MiniLM-L6-v2 embeddings in ChromaDB + Groq LLM reasoning",
      "Single-origin FastAPI server serving REST APIs and plain HTML/CSS/JS SPA",
    ],
    technologies: ["FastAPI", "ChromaDB", "Groq LLM", "SQLite", "JavaScript"],
    sourceUrl: "https://github.com/sharmashussain07/VYRON",
  },
  {
    id: "nexora",
    title: "NEXORA",
    category: "AI & OSINT · Personal",
    description:
      "Local digital-footprint investigation workspace for collecting public articles and examining claim, source, author, and temporal relationships with traceable evidence and NetworkX community graphs.",
    technologies: ["Python", "FastAPI", "Sentence Transformers", "NetworkX"],
    sourceUrl: "https://github.com/sharmashussain07/NEXORA",
  },
  {
    id: "bitm-bus-tracker",
    title: "BITM-BUS-TRACKER",
    category: "Full-Stack · Campus",
    description:
      "Live college bus tracking platform for BITM with role-based Student, Driver, and Admin dashboards, digital QR bus passes, Leaflet maps, and real-time Socket.IO telemetry.",
    technologies: ["React", "TypeScript", "Express", "Socket.IO", "Leaflet"],
    sourceUrl: "https://github.com/sharmashussain07/BITM-BUS-TRACKER",
  },
  {
    id: "redbloom",
    title: "RedBloom",
    category: "Interactive Web · Personal",
    description:
      "Interactive webcam-based web experience that tracks hand gestures in real time on an HTML5 canvas to control and animate a blooming flower.",
    technologies: ["JavaScript", "HTML5 Canvas", "CSS"],
    sourceUrl: "https://github.com/sharmashussain07/RedBloom",
  },
];
