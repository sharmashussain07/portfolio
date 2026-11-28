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
};

export const profile = {
  name: "Sarmas Hussain",
  first: "Sarmas",
  last: "Hussain",
  role: "Full-Stack Developer | AI/ML Enthusiast",
  bio: "Engineering student building practical projects with AI/ML and full-stack technologies.",
  location: "India",
  currentStatus: "Open to internships",
  portrait: "/images/profile/sarmas.jpg", // e.g. "/images/profile/sarmas.jpg" once supplied
  resume: null as string | null,   // e.g. "/resume/sarmas-hussain.pdf" once supplied
  facts: [
    { label: "Focus", value: "Full-stack development and AI/ML projects" },
    { label: "Study", value: "BE CSE (AIML), Ballari Institute of Technology and Management" },
    { label: "Now", value: "Building projects and improving development skills" },
    { label: "Status", value: "Open to internship opportunities" },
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
  { marker: "A", category: "Programming", title: "Languages", items: ["Python", "JavaScript"] },
  { marker: "B", category: "Frontend", title: "Web interfaces", items: ["React", "Next.js"] },
  { marker: "C", category: "AI & ML", title: "Machine learning", items: ["AI/ML"] },
  { marker: "D", category: "Workflow", title: "Version control", items: ["Git", "GitHub"] },
  { marker: "E", category: "Tooling", title: "Containers", items: ["Docker"] },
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
  description?: string;
  date?: string;
  image?: string;
};

export const achievements: Achievement[] = [
  {
    event: "Future U",
    result: "1st Place",
    headline: "1st",
    description: "2-Day AI Product Building Hackathon organised by SOPHYRA & BITM.",
    date: "August 2026",
    image: "/images/achievements/future-u.jpg",
  },
];

export const experience = [
  { period: "Now", title: "Open to internships", organisation: "", description: "Looking for internship opportunities in full-stack development and AI/ML." },
  { period: "Ongoing", title: "Learning & Development", organisation: "", description: "Docker fundamentals; Git and GitHub." },
  { period: "", title: "BE CSE (AIML)", organisation: "Ballari Institute of Technology and Management", description: "Computer Science and Engineering with AI/ML specialisation." },
];

export const personalProjects: Project[] = [
  { id: "bitm-bus-tracker", title: "BITM-BUS-TRACKER" },
  { id: "redbloom", title: "RedBloom" },
];
