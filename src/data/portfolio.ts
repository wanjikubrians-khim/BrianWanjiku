export interface FeaturedProject {
  index: string;
  title: string;
  slug: string;
  role: string;
  year: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ArchiveProject {
  title: string;
  scope: string;
  tech: string;
  year: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  orgUrl?: string;
  period: string;
  summary: string;
}

export const SITE = {
  name: "Brian Wanjiku",
  handle: "wanjikubrians-khim",
  role: "Software Engineer & Data Scientist",
  location: "Nairobi, Kenya",
  email: "wanjikubrians11@gmail.com",
  phone: "+254 791 710 423",
  resumeUrl: "/Brian_Wanjiku_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://brianwanjiku.vercel.app",
  socials: {
    github: "https://github.com/wanjikubrians-khim",
    linkedin: "https://www.linkedin.com/in/brian-wanjiku-789048268",
    twitter: "https://twitter.com/wanjikubrians",
    whatsapp: "https://wa.me/254791710423",
    khimTech: "https://khim-tech-dev.vercel.app",
  },
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: "01",
    title: "RoamAfrica",
    slug: "roamafrica",
    role: "Full-Stack Architecture & Design",
    year: "2026",
    summary:
      "A luxury East African tours and travel platform built to convert both local and international travelers.",
    details:
      "Designed and engineered end-to-end with Next.js, TypeScript, and Supabase — covering curated safari packages, custom trip enquiries, a self-service admin CMS, Resend booking alerts, and Pesapal/M-Pesa payment architecture.",
    image: "/images/roamafrica.jpg",
    imageAlt: "RoamAfrica luxury East African travel platform interface",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Pesapal"],
    liveUrl: "https://roamafrica.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/RoamAfrica",
  },
  {
    index: "02",
    title: "Synk",
    slug: "synk",
    role: "Product Engineering & PWA",
    year: "2026",
    summary:
      "An installable mobile-first PWA for couple commitments, private availability links, and shared life ops.",
    details:
      "Built an anti-double-booking shield, privacy-protected public booking links (/book/[username]) that hide personal details, WhatsApp/Email OTP auth via Supabase SSR, and real-time supermarket restock checklists.",
    image: "/images/synk.jpg",
    imageAlt: "Synk mobile-first life and couple scheduling interface",
    tech: ["Next.js", "TypeScript", "Supabase SSR", "PWA", "Twilio"],
    liveUrl: "https://dodiva.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/synk-app",
  },
  {
    index: "03",
    title: "Mama Fua",
    slug: "mama-fua",
    role: "Founder & Lead Engineer · KHIM-TECH",
    year: "2026",
    summary:
      "A two-sided home services marketplace formalizing domestic work across Kenyan neighborhoods.",
    details:
      "Matches households with vetted nearby cleaners using PostGIS radius discovery, structured booking workflows, local M-Pesa/Pesapal payments, and transparent ratings so workers earn steady, verifiable income.",
    image: "/images/mamafua.jpg",
    imageAlt: "Mama Fua two-sided home services marketplace for Nairobi",
    tech: ["Next.js", "Supabase", "PostGIS", "Pesapal", "Tailwind CSS"],
  },
  {
    index: "04",
    title: "HumanType",
    slug: "humantype",
    role: "Systems & Python Tooling",
    year: "2026",
    summary:
      "A cross-platform keystroke rhythm simulator with zero-dependency native OS input.",
    details:
      "Models human typing cadence with Gaussian syllable variance, adjacent-key self-correcting typos, cognitive pauses, and hardware-level X11 / Win32 input — controlled through a local web dashboard or CLI.",
    image: "/images/humantype.jpg",
    imageAlt: "HumanType keystroke cadence simulator interface",
    tech: ["Python", "X11 / Win32", "Local Web UI", "CLI"],
    githubUrl: "https://github.com/wanjikubrians-khim/HumanType",
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: "KHIM-TECH.DEV",
    scope: "Company website & AI studio showcase",
    tech: "Next.js · TypeScript",
    year: "2025",
    liveUrl: "https://khim-tech-dev.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/KHIM-TECH.DEV",
  },
  {
    title: "Step Hold Electrical",
    scope: "Contractor storefront & WhatsApp quote generator",
    tech: "HTML · CSS · JavaScript",
    year: "2026",
    liveUrl: "https://stepholdelectricals.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/Step-Hold-Electrical",
  },
  {
    title: "Eagles Plan Ltd",
    scope: "Production Django e-commerce & Docker setup",
    tech: "Django · Python · Docker",
    year: "2026",
    liveUrl: "https://eagles-plan-ltd.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/Eagles-Plan-Ltd",
  },
  {
    title: "AI Data Analyst",
    scope: "Natural-language statistical modeling & reporting",
    tech: "Python · Streamlit · LLMs",
    year: "2025",
    githubUrl: "https://github.com/wanjikubrians-khim/AI-DATA-ANALYST",
  },
  {
    title: "Multi-Engine Analytics",
    scope: "Polyglot analytics platform uniting Spring, Python & R",
    tech: "Java Spring · Python · R",
    year: "2025",
    githubUrl: "https://github.com/wanjikubrians-khim/data-analysis-app",
  },
  {
    title: "NSBC Client Portal",
    scope: "Client onboarding & account status web portal",
    tech: "Web · UI Engineering",
    year: "2026",
    liveUrl: "https://nsbc-client-portal.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/NSBC-client-portal",
  },
  {
    title: "ABC Inventory Calculator",
    scope: "Pareto & ABC value classification tool for inventory",
    tech: "JavaScript · Operations",
    year: "2025",
    liveUrl: "https://abc-calculator.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/Abc-Calculator",
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    number: "01",
    title: "0 → 1 Product Engineering",
    description:
      "You have a clear product idea or Figma file and need someone who can own the schema, backend, UI, payments, and deploy without hand-holding.",
    deliverables: [
      "Next.js, TypeScript & Supabase architecture",
      "M-Pesa, Pesapal, or Stripe payment flows",
      "Admin dashboards, auth & production deployment",
    ],
  },
  {
    number: "02",
    title: "Project Takeovers & Rescue",
    description:
      "Stalled repo, fragile prototype, or a developer who disappeared mid-sprint? I audit the codebase, stabilize what works, and get you live.",
    deliverables: [
      "Codebase audit & clean refactor roadmap",
      "Performance, security & RLS hardening",
      "Predictable weekly shipping cadence",
    ],
  },
  {
    number: "03",
    title: "AI Agents & Data Systems",
    description:
      "Most models die in Jupyter notebooks. I build boring, monitored data pipelines, statistical models, and LLM workflows that survive real users.",
    deliverables: [
      "Statistical modeling & forecasting (Python / R)",
      "Conversational data & RAG workflows",
      "Interactive dashboards & automated reporting",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Founder & Lead Engineer",
    organization: "KHIM-TECH",
    orgUrl: "https://khim-tech-dev.vercel.app",
    period: "2024 — Present",
    summary:
      "Building consumer marketplaces (Mama Fua), client web platforms (RoamAfrica, Synk), and AI-driven analytics systems out of Nairobi.",
  },
  {
    role: "Independent Full-Stack & Data Consultant",
    organization: "Client Engagements",
    period: "2022 — Present",
    summary:
      "Shipped 25+ production websites, e-commerce apps, and predictive analytics workflows across Next.js, Django, Python, and R.",
  },
  {
    role: "Compliance Officer Intern",
    organization: "National Social Security Fund (NSSF)",
    period: "May — Aug 2024",
    summary:
      "Reconciled branch contribution records at 99.8% accuracy and automated penalty-sorting workflows, cutting processing time by 40%.",
  },
  {
    role: "Programming Tutor & Mentor",
    organization: "Private & Online Mentorship",
    period: "2023 — Present",
    summary:
      "Mentored 50+ students in Python, R, JavaScript, and shipping real Git-backed projects.",
  },
];

export const ENDORSEMENTS = [
  {
    quote:
      "His attention to detail and professional approach exceeded our expectations.",
    author: "Dr. Wendy Samia",
    role: "CEO, Beauticals",
  },
  {
    quote:
      "Professional, modern, and exactly what our business needed.",
    author: "Fred Mwikali",
    role: "Tuko Adventures",
  },
  {
    quote:
      "Well-documented repositories, clean code quality, and practical solutions.",
    author: "Peninah Kinoti",
    role: "Software Developer",
  },
];
