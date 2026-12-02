export type ProjectCategory = "Backend & Systems" | "Frontend & Web";

export interface Project {
  slug: string;
  index: string;
  repoName: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  developmentProcess: string[];
  visualCaption: string;
  githubUrl: string;
  liveDemoUrl: string | null;
  deploymentNote: string;
  primaryLanguage: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: "Paven S.",
  monogram: "PS.",
  role: "Information Technology Student | Developer",
  institution: "Kongu Engineering College",
  degree: "B.Tech in Information Technology",
  location: "Perundurai, Erode, India",
  email: "pavens.25it@kongu.edu",
  github: "https://github.com/paven13",
  githubHandle: "@paven13",
  linkedin: "https://www.linkedin.com/in/paven-s/",
  portfolioRepo: "https://github.com/paven13/paven13.github.io",
  headline: "Engineering structured software for real-world problems.",
  intro:
    "Information Technology undergraduate focused on practical application development—ranging from multithreaded Java systems and relational database architectures to responsive TypeScript web interfaces.",
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Programming Languages",
    description:
      "Core languages used across academic systems, database utilities, and web applications.",
    items: ["Java", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    index: "02",
    title: "Frontend Development",
    description:
      "Component-driven interfaces, App Router architectures, and responsive web experiences.",
    items: [
      "Next.js (App Router)",
      "React",
      "Tailwind CSS",
      "Vite",
      "Responsive Design",
    ],
  },
  {
    index: "03",
    title: "Backend Development",
    description:
      "Application engines, JDBC data layers, multithreaded processing, and structured CLI tooling.",
    items: [
      "Java SE (17 / 21)",
      "JDBC",
      "Multithreading",
      "DAO Architecture",
      "Console & CLI Systems",
    ],
  },
  {
    index: "04",
    title: "Databases",
    description:
      "Relational modeling, schema constraints, and parameterized queries for academic & placement data.",
    items: [
      "MySQL 8.0",
      "PostgreSQL",
      "Relational Schema Design",
      "PreparedStatement",
    ],
  },
  {
    index: "05",
    title: "Tools & Technologies",
    description:
      "Build pipelines, automated unit testing, cloud virtual machines, and web deployment workflows.",
    items: [
      "Git & GitHub",
      "Apache Maven",
      "JUnit 5",
      "Oracle Cloud Infrastructure (OCI)",
      "Vercel",
      "Linux",
      "Windows Batch",
      "ESLint & Oxlint",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "ap-dental-care-demo",
    index: "01",
    repoName: "ap-dental-clinic",
    title: "AP Dental Care",
    subtitle: "Config-Driven Dental Clinic Website in Next.js & TypeScript",
    category: "Frontend & Web",
    year: "2026",
    featured: true,
    shortDescription:
      "Responsive healthcare website built with Next.js App Router, React, TypeScript, and Tailwind CSS, structured around modular clinic sections and centralized data configuration.",
    overview:
      "A production-deployed clinic website demo for AP Dental Care built with Next.js App Router and TypeScript. Every content block—from treatments and patient experience to appointment and contact details—is driven from a centralized configuration module for straightforward maintenance.",
    problemStatement:
      "Local clinics often rely on fragmented static pages that are difficult to update when treatments, clinic notices, or appointment details change, while still needing clear structure and mobile responsiveness for patients.",
    solution:
      "Architected a clean modular React component tree paired with a single source-of-truth config file (src/config/clinicData), semantic SEO metadata, smooth section scrolling, and Tailwind CSS v4 styling deployed on Vercel.",
    keyFeatures: [
      "Centralized clinic data layer (clinicData) powering metadata, services, and page content.",
      "Dedicated modular sections: Navbar, NoticeBanner, Hero, AboutClinic, Treatments, PatientExperience, AppointmentSection, ContactSection, and Footer.",
      "Structured coverage of treatments including Teeth Cleaning, Root Canal Treatment, Clear Aligners, Teeth Whitening, and Dental Implants.",
      "Responsive mobile-first layout with Next.js metadata & viewport configuration.",
      "Live production deployment hosted on Vercel.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
      "Vercel",
    ],
    developmentProcess: [
      "Structured clinic content into a typed src/config/clinicData module to decouple UI from copy.",
      "Designed and built independent, reusable section components under src/components.",
      "Configured Next.js App Router SEO metadata, smooth scroll behavior, and responsive typography.",
      "Linted with ESLint and deployed live on Vercel.",
    ],
    visualCaption:
      "Component architecture: Centralized clinicData configuration driving nine modular Next.js clinic sections.",
    githubUrl: "https://github.com/paven13/ap-dental-clinic",
    liveDemoUrl: "https://ap-dental-care-demo.vercel.app",
    deploymentNote: "Live deployment hosted on Vercel.",
    primaryLanguage: "TypeScript",
  },
  {
    slug: "pawfect-pet-shop-demo",
    index: "02",
    repoName: "demo-petshop",
    title: "Pawfect — Pet Shop Storefront",
    subtitle: "Modular Retail Web Interface Built with React, TypeScript & Vite",
    category: "Frontend & Web",
    year: "2026",
    featured: true,
    shortDescription:
      "Interactive pet shop storefront featuring category filtering, modular product and service sections, testimonials, and smooth section navigation built with React and Vite.",
    overview:
      "A storefront web application ('Pawfect — Premium Pet Shop') engineered with React 19, TypeScript, and Vite. Organized into clean domain components covering product browsing, category selection, pet services, location info, and customer inquiry flows.",
    problemStatement:
      "Retail storefronts require clear product discoverability across categories alongside store services, location details, and quick contact paths without overwhelming shoppers.",
    solution:
      "Built a fast Vite + React TypeScript application with state-driven category filtering connecting CategoryGrid and ProductGrid, complemented by smooth offset section scrolling and reusable UI components.",
    keyFeatures: [
      "Interactive category selection linking CategoryGrid directly to ProductGrid filtering.",
      "Reusable ProductCard architecture alongside dedicated Services, WhyChooseUs, About, Testimonials, and Location sections.",
      "ContactSection, ContactForm, and FloatingWhatsAppButton for accessible store inquiries.",
      "Smooth header-offset scroll navigation across storefront sections.",
      "Typed project architecture organized across components, config, types, and utils with Oxlint verification.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
      "Lucide React",
      "Oxlint",
    ],
    developmentProcess: [
      "Bootstrapped a lightweight React + TypeScript workspace using Vite.",
      "Separated storefront concerns into typed data configs, utilities, and 15 focused UI components.",
      "Wired interactive category state and smooth offset scrolling in App.tsx.",
      "Verified TypeScript compilation (tsc -b) and linting with Oxlint.",
    ],
    visualCaption:
      "Storefront structure: Category state filtering connected across modular Vite + React retail components.",
    githubUrl: "https://github.com/paven13/demo-petshop",
    liveDemoUrl: null,
    deploymentNote: "Source repository built with Vite (npm run dev / npm run build).",
    primaryLanguage: "TypeScript",
  },
];

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Backend & Systems",
  "Frontend & Web",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
