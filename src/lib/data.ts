// ============================================================
// Portfolio Data for Mhaku Jose Manaliil
// ============================================================

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  github: string;
  liveDemo: string;
  color: string;
  status: "done" | "in-progress" | "planned";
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

// ============================================================
// Profile — edit this block first. Every section reads from it.
// Leave a link as "" to hide it on the site (no more dead "#" links).
// ============================================================
export const profile = {
  firstName: "Mhaku Jose",
  lastName: "Manaliil",
  fullName: "Mhaku Jose Manaliil",
  brand: "MHAKU.DEV",
  role: "Aspiring Full-Stack Developer",
  location: "Philippines",
  school: "STI Balagtas",
  email: "mhakujosemanalili@gmail.com",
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
  { label: "LinkedIn", href: "", icon: "linkedin" },
  { label: "Facebook", href: "", icon: "facebook" },
  { label: "Instagram", href: "", icon: "instagram" },
].filter((l): l is SocialLink => l.href !== "");

// ---- Projects ----
// image: optional screenshot path (e.g. "/projects/portfolio.png" in public/).
// github / liveDemo: leave "" to hide the button.
// status: "done" | "in-progress" | "planned"
export const projects: Project[] = [
  {
    id: 1,
    title: "Personal Portfolio",
    description:
      "This site. A single-page portfolio built with Next.js, TypeScript and Tailwind CSS in a neo-brutalist style, with dark mode, scroll animations and a project carousel.",
    image: "",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/lilkasalananshortie/portfolio",
    liveDemo: "",
    color: "#FACC15",
    status: "in-progress",
  },
  {
    id: 2,
    title: "Next Project",
    description:
      "A new project is in the works. Replace this card with a school project, a capstone, or something you built to learn a new tool.",
    image: "",
    techStack: ["React", "Node.js", "MySQL"],
    github: "",
    liveDemo: "",
    color: "#FF4D8D",
    status: "planned",
  },
  {
    id: 3,
    title: "Next Project",
    description:
      "Another slot for real work. Even a small project with a clear problem, screenshots and a live link beats a long list of placeholders.",
    image: "",
    techStack: ["Python", "Java", "C#"],
    github: "",
    liveDemo: "",
    color: "#22D3EE",
    status: "planned",
  },
];

// ---- Education / Journey ----
export const experiences: Experience[] = [
  {
    id: 1,
    role: "College Student",
    company: "STI Balagtas",
    period: "Present",
    description:
      "Currently pursuing my college degree at STI Balagtas, deepening my knowledge in computer science and software development. Actively building projects, learning new technologies, and growing as a full-stack developer every single day.",
    techUsed: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "Java",
      "C#",
    ],
    color: "#FACC15",
  },
  {
    id: 2,
    role: "Senior High School Graduate",
    company: "Assumpta Academy",
    period: "Completed",
    description:
      "Graduated from Assumpta Academy for both High School and Senior High School. This is where my journey in technology began — discovering a passion for programming, problem-solving, and building things from scratch that sparked my interest in software development.",
    techUsed: ["HTML", "CSS", "JavaScript", "Basic Programming"],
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
      { name: "Tailwind CSS", icon: "🎨", level: 4 },
      { name: "Vite", icon: "⚡", level: 4 },
      { name: "HTML / CSS", icon: "🌐", level: 5 },
    ],
  },
  {
    title: "Backend",
    color: "#FF4D8D",
    skills: [
      { name: "Node.js", icon: "🟢", level: 4 },
      { name: "Python", icon: "🐍", level: 3 },
      { name: "Java", icon: "☕", level: 3 },
      { name: "C#", icon: "🔷", level: 3 },
      { name: "JavaScript", icon: "💛", level: 5 },
      { name: "REST APIs", icon: "🔗", level: 4 },
      { name: "Laravel", icon: "🔴", level: 3 },
    ],
  },
  {
    title: "Database",
    color: "#22D3EE",
    skills: [
      { name: "MySQL", icon: "🐬", level: 4 },
      { name: "PostgreSQL", icon: "🐘", level: 3 },
      { name: "MongoDB", icon: "🍃", level: 3 },
      { name: "Supabase", icon: "⚡", level: 3 },
    ],
  },
  {
    title: "Tools",
    color: "#A3E635",
    skills: [
      { name: "Git", icon: "📦", level: 4 },
      { name: "Linux", icon: "🐧", level: 3 },
      { name: "Figma", icon: "🎯", level: 3 },
      { name: "CI/CD", icon: "🔄", level: 3 },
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
  { label: "Cups of Coffee", value: "999+", color: "bg-brutal-lime" },
];
