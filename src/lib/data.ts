// ============================================================
// Portfolio Data for Mhaku Jose Manalili
// ============================================================

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  kind: "Capstone" | "Client Project" | "Personal Project";
  year: string;
  image: string;
  techStack: string[];
  github: string;
  liveDemo: string;
  extraLinks?: ProjectLink[];
  color: string;
  status: "done" | "in-progress" | "planned";
  featured?: boolean;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string; // e.g. "2024 – Present"
  description: string;
  techUsed: string[];
  color: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 1-5
}

export interface SkillCategory {
  title: string;
  color: string;
  skills: Skill[];
}

export interface Certification {
  issuer: string;
  name: string;
  color: string;
}

// ============================================================
// Profile — edit this block first. Every section reads from it.
// Leave a link as "" to hide it on the site (no more dead "#" links).
// ============================================================
export const profile = {
  firstName: "Mhaku Jose",
  lastName: "Manalili",
  fullName: "Mhaku Jose Manalili",
  brand: "MHAKU.DEV",
  role: "Aspiring Full-Stack Developer",
  location: "Bulakan, Bulacan, Philippines",
  school: "STI Balagtas",
  email: "manalilimhakujose@gmail.com",
  // Put your resume at public/resume.pdf, then set this to "/resume.pdf".
  resumeUrl: "",
  // Set to true when you are open to internships / OJT / freelance work.
  openToWork: true,
};

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "facebook" | "instagram";
}

// TODO: replace "" with your real profile URLs. Empty links are hidden.
export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/lilkasalananshortie", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mhaku-jose-manalili-608778457",
    icon: "linkedin",
  },
  { label: "Facebook", href: "", icon: "facebook" },
  { label: "Instagram", href: "", icon: "instagram" },
].filter((l): l is SocialLink => l.href !== "");

// ---- Projects ----
// image: optional screenshot path (e.g. "/projects/chatco.png" in public/).
// github / liveDemo: leave "" to hide the button.
// featured: shown as a large card at the top of the grid.
const GH = "https://github.com/lilkasalananshortie";

export const projects: Project[] = [
  {
    id: 1,
    title: "E-ChatCo",
    tagline: "Modern jeepney tracking & cashless fare system",
    description:
      "Capstone project for jeepneys on the McArthur Highway route in Bulacan. React Native apps for conductors and commuters, connected to a Laravel backend for live tracking, fare payments and trip data.",
    highlights: [
      "QR passenger scanning, fare recording and cashless payment by QR or GCash",
      "Live jeepney tracking with GPS telemetry and real-time event broadcasting",
      "Conductor shift lifecycle, offline cash recording with auto-sync, thermal receipt printing",
      "Admin REST endpoints for vehicles, fleet monitoring, analytics and role-based access",
    ],
    kind: "Capstone",
    year: "2026",
    image: "",
    techStack: ["React Native", "Expo", "Laravel", "Laravel Echo", "REST APIs", "Leaflet"],
    github: `${GH}/chatco-commuter-mobile`,
    liveDemo: "",
    extraLinks: [{ label: "Conductor App", href: `${GH}/chatco-conductor-mobile` }],
    color: "#FACC15",
    status: "in-progress",
    featured: true,
  },
  {
    id: 2,
    title: "Havana",
    tagline: "Online ordering & inventory system",
    description:
      "Client project for Havana Flowers: a web store, admin dashboard and mobile app for browsing products, ordering, tracking orders and leaving reviews.",
    highlights: [
      "Cart, wishlist, orders and reviews with Zustand state and Framer Motion animations",
      "Admin dashboard for products, categories, orders and reviews, protected by Next.js middleware",
      "English and Arabic with next-intl, plus light and dark themes",
    ],
    kind: "Client Project",
    year: "2025",
    image: "",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Zustand", "Tailwind CSS"],
    github: `${GH}/havana`,
    liveDemo: "",
    color: "#FF4D8D",
    status: "done",
    featured: true,
  },
  {
    id: 3,
    title: "BATODA System",
    tagline: "Management & financial system",
    description:
      "Client project for a tricycle operators and drivers association: a desktop app for members, dues, expenses and transaction history.",
    highlights: [
      "Built the complete frontend with reusable toast, button, overlay and DataGrid components",
      "Membership and finance modules as modular user-control forms",
    ],
    kind: "Client Project",
    year: "2025",
    image: "",
    techStack: ["C#", ".NET Windows Forms", "MySQL"],
    github: `${GH}/batoda-financial-and-operational-management-system`,
    liveDemo: "",
    color: "#22D3EE",
    status: "done",
    featured: true,
  },
  {
    id: 4,
    title: "Proyekto",
    tagline: "Academic research archive for PH schools",
    description:
      "A community platform where Philippine students upload, discover and discuss thesis, capstone and research papers through a searchable Reddit-style feed with profiles, reputation and university verification.",
    highlights: [],
    kind: "Personal Project",
    year: "2026",
    image: "",
    techStack: ["React", "Vite", "TypeScript", "TanStack Query", "Zustand"],
    github: `${GH}/Proyekto`,
    liveDemo: "https://proyekto-kohl.vercel.app",
    color: "#A3E635",
    status: "in-progress",
  },
  {
    id: 5,
    title: "Alwinyah",
    tagline: "Gamified flashcards & active recall",
    description:
      "A free study app using the SM-2 spaced repetition algorithm, with multiple-choice quizzes, 3D flip cards, fill-in-the-blank, streaks and XP, plus an AI scanner that turns PDFs into cards.",
    highlights: [],
    kind: "Personal Project",
    year: "2026",
    image: "",
    techStack: ["Next.js", "Tailwind CSS", "Supabase", "Gemini API"],
    github: `${GH}/anowla`,
    liveDemo: "https://anowla.vercel.app",
    color: "#F97316",
    status: "done",
  },
  {
    id: 6,
    title: "Nutch",
    tagline: "Dynamic Island-style utility for Windows",
    description:
      "A desktop widget at the top of the screen with media controls, volume, battery, quick notes, a planner with reminders, focus timers and a quick search with a calculator and unit converter.",
    highlights: [],
    kind: "Personal Project",
    year: "2026",
    image: "",
    techStack: ["Tauri", "React", "TypeScript"],
    github: `${GH}/nutch`,
    liveDemo: "",
    color: "#8B5CF6",
    status: "in-progress",
  },
];

// ---- Certifications ----
export const certifications: Certification[] = [
  { issuer: "EC-Council", name: "Ethical Hacking Essentials", color: "#FF4D8D" },
  { issuer: "AWS Academy", name: "Cloud Foundations", color: "#F97316" },
  { issuer: "Cisco", name: "Ethical Hacker", color: "#22D3EE" },
  { issuer: "Cisco", name: "Introduction to Cybersecurity", color: "#22D3EE" },
  { issuer: "Oracle", name: "Java Fundamentals", color: "#FACC15" },
];

// ---- Education / Journey ----
export const experiences: Experience[] = [
  {
    id: 1,
    role: "BS Information Technology",
    company: "STI College Balagtas",
    period: "2023 – Present",
    description:
      "Coursework in Data Structures & Algorithms, Object-Oriented Programming, Systems Integration & Architecture, Database Systems, Web & Mobile Development, and Information Assurance & Security. Building client projects and my capstone, E-ChatCo, alongside classes.",
    techUsed: ["React", "React Native", "Laravel", "TypeScript", "Java", "C#", "MySQL"],
    color: "#FACC15",
  },
  {
    id: 2,
    role: "Senior High School Graduate",
    company: "Assumpta Academy",
    period: "Completed",
    description:
      "Graduated from Assumpta Academy for both High School and Senior High School. This is where my journey in technology began — discovering a passion for programming, problem-solving, and building things from scratch.",
    techUsed: ["HTML", "CSS", "JavaScript"],
    color: "#FF4D8D",
  },
];

// ---- Skills ----
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    color: "#FACC15",
    skills: [
      { name: "React", icon: "⚛️", level: 4 },
      { name: "Next.js", icon: "▲", level: 4 },
      { name: "TypeScript", icon: "📘", level: 4 },
      { name: "JavaScript", icon: "💛", level: 4 },
      { name: "Tailwind CSS", icon: "🎨", level: 4 },
      { name: "Vite", icon: "⚡", level: 4 },
      { name: "HTML / CSS", icon: "🌐", level: 5 },
    ],
  },
  {
    title: "Backend",
    color: "#FF4D8D",
    skills: [
      { name: "Laravel", icon: "🔴", level: 3 },
      { name: "PHP", icon: "🐘", level: 3 },
      { name: "REST APIs", icon: "🔗", level: 4 },
      { name: "Laravel Echo", icon: "📡", level: 3 },
      { name: "Python", icon: "🐍", level: 3 },
      { name: "Java", icon: "☕", level: 3 },
      { name: "C# / .NET WinForms", icon: "🔷", level: 3 },
    ],
  },
  {
    title: "Mobile & Data",
    color: "#22D3EE",
    skills: [
      { name: "React Native / Expo", icon: "📱", level: 4 },
      { name: "Android (Java)", icon: "🤖", level: 3 },
      { name: "MySQL", icon: "🐬", level: 4 },
      { name: "PostgreSQL", icon: "🗄️", level: 3 },
      { name: "SQLite", icon: "🪶", level: 3 },
      { name: "Supabase", icon: "⚡", level: 3 },
      { name: "Leaflet maps", icon: "🗺️", level: 3 },
    ],
  },
  {
    title: "Tools & Services",
    color: "#A3E635",
    skills: [
      { name: "Git / GitHub", icon: "📦", level: 4 },
      { name: "Hostinger", icon: "🌍", level: 3 },
      { name: "Cloudflare", icon: "☁️", level: 3 },
      { name: "PayMongo", icon: "💳", level: 3 },
      { name: "OpenAI / Claude APIs", icon: "🤖", level: 3 },
      { name: "Unit & Feature Testing", icon: "✅", level: 3 },
    ],
  },
];

// ---- Navigation Links ----
export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// ---- About stats (keep these honest — recruiters check) ----
export const stats = [
  {
    label: "Technologies",
    value: `${skillCategories.reduce((n, c) => n + c.skills.length, 0)}`,
    color: "bg-brutal-pink",
  },
  {
    label: "Projects",
    value: `${projects.filter((p) => p.status !== "planned").length}`,
    color: "bg-brutal-yellow",
  },
  { label: "Currently Learning", value: "∞", color: "bg-brutal-cyan" },
  {
    label: "Certifications",
    value: `${certifications.length}`,
    color: "bg-brutal-lime",
  },
];
