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
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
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

// ---- Projects (placeholders — waiting for themes) ----
export const projects: Project[] = [
  {
    id: 1,
    title: "Coming Soon",
    description:
      "A new project is on the way. Stay tuned for something exciting — currently working on the design and theme.",
    image: "https://picsum.photos/seed/project1/800/500",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    github: "#",
    liveDemo: "#",
    color: "#FACC15",
  },
  {
    id: 2,
    title: "Coming Soon",
    description:
      "Another project in the pipeline. Exploring modern technologies and creative ideas to build something meaningful.",
    image: "https://picsum.photos/seed/project2/800/500",
    techStack: ["Next.js", "Node.js", "PostgreSQL"],
    github: "#",
    liveDemo: "#",
    color: "#FF4D8D",
  },
  {
    id: 3,
    title: "Coming Soon",
    description:
      "Cooking up something special. This project will showcase full-stack skills and attention to detail.",
    image: "https://picsum.photos/seed/project3/800/500",
    techStack: ["Python", "MongoDB", "Vite"],
    github: "#",
    liveDemo: "#",
    color: "#22D3EE",
  },
  {
    id: 4,
    title: "Coming Soon",
    description:
      "A passion project combining design and development. Watch this space for updates.",
    image: "https://picsum.photos/seed/project4/800/500",
    techStack: ["Java", "MySQL", "C#"],
    github: "#",
    liveDemo: "#",
    color: "#A3E635",
  },
  {
    id: 5,
    title: "Coming Soon",
    description:
      "Experimenting with new tools and frameworks. This project will push the boundaries of what I can build.",
    image: "https://picsum.photos/seed/project5/800/500",
    techStack: ["Supabase", "Tailwind CSS", "TypeScript"],
    github: "#",
    liveDemo: "#",
    color: "#F97316",
  },
  {
    id: 6,
    title: "Coming Soon",
    description:
      "Building with purpose and passion. More details coming soon as the theme takes shape.",
    image: "https://picsum.photos/seed/project6/800/500",
    techStack: ["Laravel", "React", "MySQL"],
    github: "#",
    liveDemo: "#",
    color: "#8B5CF6",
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
      { name: "Laravel", icon: "🔴", level: 3 },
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

// ---- Social Links ----
export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
];
