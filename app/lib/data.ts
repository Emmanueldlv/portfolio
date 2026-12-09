export type TechItem = { name: string; icon: string };

export const techStack: TechItem[] = [
  { name: "TypeScript", icon: "ts" },
  { name: "JavaScript", icon: "js" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Java", icon: "java" },
  { name: "Supabase", icon: "supabase" },
  { name: "Firebase", icon: "firebase" },
  { name: "Git", icon: "git" },
  { name: "Figma", icon: "figma" },
  { name: "GitHub", icon: "github" },
  { name: "Vite", icon: "vite" },
  { name: "PostgreSQL", icon: "postgres" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Spring Boot", icon: "spring" },
  { name: "Laravel", icon: "laravel" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Angular", icon: "angular" },
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "Sass", icon: "sass" },
  { name: "MySQL", icon: "mysql" },
  { name: "Express", icon: "express" },
  { name: "Python", icon: "py" },
];

export type Project = {
  href: string;
  image: string;
  category: string;
  title: string;
  description: string;
  statLabel: string;
};

export const projects: Project[] = [
  {
    href: "https://rm-services-chi.vercel.app/",
    image: "/rmservice.png",
    category: "SITE VITRINE ·",
    title: "RMService",
    description:"",
    statLabel: "GAIN EN VISIBILITÉ",
  },
  {
    href: "https://imsa-tau.vercel.app/",
    image: "/imsa.png",
    category: "SITE VITRINE ·",
    title: "IMSA",
    description:"",
    statLabel: "GAIN EN VISIBILITÉ",
  },
  {
    href: "https://lled.infinityfree.me/index.php",
    image: "/lled.jpg",
    category: "APPLICATION WEB ·",
    title: "LLED",
    description: "",
    statLabel: "ESPACE PRIVÉ & MÉMOIRES",
  },
  {
    href: "https://voiture-loc.infinityfree.me/?i=3",
    image: "/locacars.jpg",
    category: "APPLICATION WEB ·",
    title: "LOCACARS",
    description: "",
    statLabel: "LOCATION DE VÉHICULES",
  },
];

export type VideoItem = {
  image: string;
  title: string;
  description: string;
};

export const videos: VideoItem[] = [
  
];

export type SocialLink = {
  icon: string;
  name: string;
  href: string;
  hoverBg: string;
  hoverText: string;
  path: string;
};

export const socialLinks: SocialLink[] = [
  {
    icon:"/in.png",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/junior-yacoubah",
    hoverBg: "hover:bg-[#0077b5]",
    hoverText: "hover:text-white hover:border-[#0077b5]",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z",
  },
];