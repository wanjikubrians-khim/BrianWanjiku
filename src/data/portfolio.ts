export type ProjectCategory = "Full-Stack" | "AI & Data" | "Client & Web";

export interface Project {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: "Live" | "In Progress" | "Open Source" | "Venture";
  featured?: boolean;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  year: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  orgUrl?: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const SITE = {
  name: "Brian Wanjiku",
  handle: "wanjikubrians-khim",
  role: "Software Engineer, Data Scientist & AI Builder",
  headline: "Building intelligent systems & full-stack products for real-world markets.",
  bio: "Founder of KHIM-TECH. I combine statistical rigor, machine learning, and modern full-stack engineering to ship scalable web platforms, AI agents, and data products — with a focus on African markets.",
  quote: "Build for the people around you first.",
  location: "Nairobi, Kenya",
  timezone: "Africa/Nairobi",
  email: "wanjikubrians11@gmail.com",
  phone: "+254 791 710 423",
  whatsappUrl: "https://wa.me/254791710423",
  resumeUrl: "/Brian_Wanjiku_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://brianwanjiku.vercel.app",
  availability: "Available for select projects & collaborations",
  socials: {
    github: "https://github.com/wanjikubrians-khim",
    linkedin: "https://www.linkedin.com/in/brian-wanjiku-789048268",
    twitter: "https://twitter.com/wanjikubrians",
    whatsapp: "https://wa.me/254791710423",
    khimTech: "https://khim-tech-dev.vercel.app",
  },
} as const;

export const SKILL_GROUPS = [
  {
    label: "Frontend & Web",
    items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "PWA", "HTML5 / CSS3"],
  },
  {
    label: "Backend & Data Stores",
    items: ["Python", "Django", "Node.js", "PostgreSQL", "Supabase", "PostGIS", "Java Spring"],
  },
  {
    label: "AI, ML & Statistics",
    items: ["R", "Scikit-learn", "TensorFlow", "Pandas / NumPy", "LLMs & RAG", "AI Agents", "Streamlit", "SPSS / Stata"],
  },
  {
    label: "Infrastructure & Ops",
    items: ["Docker", "Linux", "Vercel", "Git & CI/CD", "Pesapal / M-Pesa APIs"],
  },
] as const;

export const PROJECTS: Project[] = [
  {
    title: "RoamAfrica",
    slug: "roamafrica",
    tagline: "Editorial luxury tours & travel platform for East Africa",
    description:
      "Full-featured tours and travel platform connecting Kenyan and international travelers with curated destinations, custom trip planning, booking workflows, a travel guide CMS, and Pesapal/M-Pesa payment architecture.",
    category: "Full-Stack",
    status: "Live",
    featured: true,
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Resend", "Pesapal"],
    liveUrl: "https://roamafrica.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/RoamAfrica",
    year: "2026",
  },
  {
    title: "Synk",
    slug: "synk",
    tagline: "Mobile-first PWA for couple commitments, availability & life ops",
    description:
      "Installable PWA featuring an anti-double-booking commitment shield, privacy-protected public booking links (/book/[username]), multi-space architecture, supermarket restock sync, and WhatsApp OTP verification.",
    category: "Full-Stack",
    status: "Live",
    featured: true,
    tech: ["Next.js", "TypeScript", "Supabase SSR", "PWA", "Tailwind CSS", "Twilio"],
    liveUrl: "https://dodiva.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/synk-app",
    year: "2026",
  },
  {
    title: "Mama Fua / Gleamm",
    slug: "mama-fua",
    tagline: "Two-sided home services marketplace formalizing domestic work in Kenya",
    description:
      "Venture built under KHIM-TECH matching Kenyan households with vetted cleaners nearby. Handles geolocation discovery, booking workflows, local payments, job tracking, and ratings.",
    category: "Full-Stack",
    status: "Venture",
    featured: true,
    tech: ["Next.js", "Supabase", "PostGIS", "Tailwind CSS", "Pesapal"],
    year: "2026",
  },
  {
    title: "HumanType",
    slug: "humantype",
    tagline: "Cross-platform hardware-level keystroke & document simulator",
    description:
      "Python desktop & web tool simulating natural human motor typing with Gaussian rhythm variance, adjacent-key self-correcting typos, cognitive pauses, and zero-dependency native OS input (X11 / Win32).",
    category: "AI & Data",
    status: "Open Source",
    featured: true,
    tech: ["Python", "X11 / Win32 API", "CLI", "Web UI"],
    githubUrl: "https://github.com/wanjikubrians-khim/HumanType",
    year: "2026",
  },
  {
    title: "KHIM-TECH.DEV",
    slug: "khim-tech",
    tagline: "Official engineering & AI studio platform for KHIM-TECH",
    description:
      "Company website and technical showcase for KHIM-TECH — presenting enterprise AI solutions, statistical consulting, and full-stack product engineering.",
    category: "Client & Web",
    status: "Live",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://khim-tech-dev.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/KHIM-TECH.DEV",
    year: "2025",
  },
  {
    title: "AI Data Analyst",
    slug: "ai-data-analyst",
    tagline: "Natural-language statistical modeling & automated reporting",
    description:
      "Conversational data analysis platform enabling users to upload tabular datasets, run statistical modeling, and generate automated analytical summaries through natural language.",
    category: "AI & Data",
    status: "Open Source",
    tech: ["Python", "Streamlit", "Pandas", "LLMs"],
    githubUrl: "https://github.com/wanjikubrians-khim/AI-DATA-ANALYST",
    year: "2025",
  },
  {
    title: "Multi-Engine Data Platform",
    slug: "multi-engine-data-platform",
    tagline: "Polyglot analytics backend uniting Python, R, and Java Spring",
    description:
      "Enterprise analytics platform integrating Java Spring Boot, Python, and R for statistical inference, machine learning pipelines, and interactive browser visualizations.",
    category: "AI & Data",
    status: "Open Source",
    tech: ["Python", "R", "Java Spring", "Machine Learning"],
    githubUrl: "https://github.com/wanjikubrians-khim/data-analysis-app",
    year: "2025",
  },
  {
    title: "Step Hold Electrical",
    slug: "step-hold-electrical",
    tagline: "High-converting contractor storefront & WhatsApp quote engine",
    description:
      "Production web portfolio for a certified electrical engineering contractor in Murang'a, featuring filterable project galleries, lightbox evidence viewer, and an instant WhatsApp quote generator.",
    category: "Client & Web",
    status: "Live",
    tech: ["HTML5", "CSS3", "JavaScript", "WhatsApp API"],
    liveUrl: "https://stepholdelectricals.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/Step-Hold-Electrical",
    year: "2026",
  },
  {
    title: "Eagles Plan Ltd",
    slug: "eagles-plan-ltd",
    tagline: "Production e-commerce platform with Dockerized deployment",
    description:
      "Full-featured e-commerce application with product catalog management, shopping cart, order processing, customer accounts, and containerized deployment.",
    category: "Client & Web",
    status: "Live",
    tech: ["Django", "Python", "Docker", "Vercel"],
    liveUrl: "https://eagles-plan-ltd.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/Eagles-Plan-Ltd",
    year: "2026",
  },
  {
    title: "NSBC Client Portal",
    slug: "nsbc-client-portal",
    tagline: "Streamlined client onboarding and account management portal",
    description:
      "Lightweight web portal designed for seamless client service access, document workflows, and account status tracking.",
    category: "Client & Web",
    status: "Live",
    tech: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    liveUrl: "https://nsbc-client-portal.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/NSBC-client-portal",
    year: "2026",
  },
  {
    title: "ABC Inventory Calculator",
    slug: "abc-calculator",
    tagline: "Pareto & ABC inventory classification tool for operations teams",
    description:
      "Business analytics utility that classifies inventory SKUs by value contribution using ABC/Pareto analysis to guide stocking and procurement priorities.",
    category: "AI & Data",
    status: "Live",
    tech: ["JavaScript", "Data Analysis", "Operations Research"],
    liveUrl: "https://abc-calculator.vercel.app",
    githubUrl: "https://github.com/wanjikubrians-khim/Abc-Calculator",
    year: "2025",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Founder & Lead Engineer",
    organization: "KHIM-TECH",
    orgUrl: "https://khim-tech-dev.vercel.app",
    period: "2024 — Present",
    location: "Nairobi, Kenya",
    summary:
      "Leading product engineering, AI agent systems, and full-stack delivery for African startups and SMEs.",
    highlights: [
      "Architecting and shipping production web platforms in Next.js, TypeScript, and Supabase (RoamAfrica, Synk, Mama Fua / Gleamm).",
      "Building AI-assisted analytics tools and payment integrations tailored for East African markets (Pesapal & M-Pesa).",
      "Driving technical architecture from PRD & database schema design to production deployment.",
    ],
  },
  {
    role: "Full-Stack Developer & Data Scientist",
    organization: "Independent / Freelance",
    period: "2022 — Present",
    location: "Remote · Kenya",
    summary:
      "Delivering end-to-end web applications, predictive models, and business intelligence platforms for clients.",
    highlights: [
      "Shipped 25+ web applications and client portals across e-commerce, travel, services, and analytics.",
      "Built AI-powered data analysis workflows handling 100K+ record datasets with automated reporting.",
      "Bridged statistical rigor with production software engineering across Python, Django, React, and Next.js.",
    ],
  },
  {
    role: "Data Analyst & Statistical Consultant",
    organization: "Research & Advisory Projects",
    period: "2021 — Present",
    location: "Kenya",
    summary:
      "Statistical modeling, hypothesis testing, and predictive analytics for academic and business stakeholders.",
    highlights: [
      "Conducted regression, correlation, and predictive modeling studies in R, Python, SPSS, and Stata.",
      "Built interactive analytics dashboards using Streamlit and Plotly for non-technical decision makers.",
    ],
  },
  {
    role: "Compliance Officer Intern",
    organization: "National Social Security Fund (NSSF)",
    period: "May — Aug 2024",
    location: "Murang'a Branch, Kenya",
    summary:
      "Data reconciliation, compliance analytics, and workflow automation for branch operations.",
    highlights: [
      "Reconciled member contribution records with 99.8% accuracy across compliance inspection reports.",
      "Built automated penalty-sorting workflows that improved processing efficiency by 40%.",
    ],
  },
  {
    role: "Programming Tutor & Technical Mentor",
    organization: "Private & Online Mentorship",
    period: "2023 — Present",
    location: "Remote",
    summary:
      "Mentoring aspiring developers and data analysts in Python, R, JavaScript, and practical software engineering.",
    highlights: [
      "Mentored 50+ students in statistical computing, web development fundamentals, and Git workflows.",
      "Designed hands-on coding exercises and open-source starter guides with a 95% completion rate.",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Brian did an amazing job creating our company website. His attention to detail and professional approach exceeded our expectations.",
    author: "Dr. Wendy Samia",
    role: "CEO, Beauticals",
  },
  {
    quote:
      "The website you created for our company is absolutely fire — professional, modern, and exactly what we needed.",
    author: "Fred Mwikali",
    role: "Tuko Adventures",
  },
  {
    quote:
      "Your project repositories on GitHub are incredibly helpful and well-documented. Your code quality and technical solutions are impressive.",
    author: "Peninah Kinoti",
    role: "Software Developer",
  },
];
