export const personalInfo = {
  name: "Ahmed Khaled",
  title: "Full Stack Developer",
  subtitle: "Angular · React · Node.js · .NET",
  location: "Cairo, Egypt",
  phone1: "+201020696230",
  phone2: "+201223269063",
  email: "ah20192344@gmail.com", // replace with real email
  linkedin: "https://www.linkedin.com/in/ahmed-khaled-018ba3233/", // replace
  github: "https://github.com/Ahmed21kh", // replace
  /** One-sentence pitch for the hero; the longer `summary` is used in About */
  tagline:
    "I build multi-tenant SaaS platforms and enterprise ERP dashboards end to end, from clean APIs to user-first interfaces.",
  summary:
    "Full Stack Developer with 4+ years of experience building enterprise ERP dashboards and multi-tenant SaaS platforms end to end. Angular and React on the frontend; Node.js / Express and ASP.NET Core with SQL Server and MongoDB on the backend. Experienced with real-time features, authentication (JWT, Keycloak SSO, RBAC), Docker-based deployment, and AI-assisted workflows with Claude Code, Cursor and Gemini.",
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["Angular", "React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Ionic", "Vue.js"],
  },
  {
    category: "State Management",
    items: ["NgRx", "RxJS", "Angular Signals", "Redux Toolkit", "Zustand"],
  },
  {
    category: "UI & Styling",
    items: ["Tailwind CSS", "Sass", "Angular Material", "NG-ZORRO", "Ant Design", "MUI", "RTL-First Design", "Accessibility (WCAG)"],
  },
  {
    category: "Architecture & Performance",
    items: ["Micro-frontends", "Module Federation", "Design Systems", "SSR / SSG", "Core Web Vitals"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Express", "ASP.NET Core", "EF Core", "Clean Architecture", "REST & Swagger", "Socket.io", "Worker Threads"],
  },
  {
    category: "Databases & Cloud",
    items: ["SQL Server", "MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "Oracle Cloud"],
  },
  {
    category: "DevOps & Testing",
    items: ["Docker", "GitHub Actions", "GitLab CI/CD", "Caddy", "Vite & Webpack", "Jest", "Cypress"],
  },
  {
    category: "Security & Integrations",
    items: ["JWT & RBAC", "Keycloak SSO", "OAuth", "XSS / CSRF", "Rate Limiting", "SignalR", "Twilio", "Tesseract OCR", "Electron"],
  },
  {
    category: "AI-Assisted Development",
    items: ["Claude Code", "Cursor", "Gemini", "Custom Agent Skills"],
  },
];

export const experiences = [
  {
    title: "Senior Frontend Developer — Angular",
    company: "ALASI Real Estate",
    type: "Hybrid",
    period: "Jan 2026 – Present",
    current: true,
    points: [
      "Building a multi-tenant SaaS platform for recruitment & labor-leasing offices in Saudi Arabia (Arabic RTL / English).",
      "Back-office with role-based access, a configurable workflow engine, real-time notifications and dashboards — plus a branded website per office (CMS, 7 templates) and an external agents portal.",
      "50+ feature modules across recruitment, labor leasing, worker housing, logistics, finance and HR.",
    ],
  },
  {
    title: "Senior Frontend Developer — Angular",
    company: "MAIDS.CC",
    type: "Remote",
    period: "Jun 2024 – Jan 2026",
    current: false,
    points: [
      "Enhanced scalable ERP dashboards and optimized architecture, state management, reusable components, and reactive forms.",
      "Integrated RESTful APIs and real-time data while collaborating with remote teams to deliver maintainable, high-performance applications.",
    ],
  },
  {
    title: "Frontend Developer — React, Angular & Node.js",
    company: "MEGA DEV",
    type: "",
    period: "Oct 2022 – Jun 2024",
    current: false,
    points: [
      "Built responsive React and Angular web applications and dashboards with scalable, reusable frontend architecture.",
      "Integrated RESTful APIs and real-time data, ensuring cross-browser compatibility and a consistent user experience.",
      "Built Node.js and Express REST APIs with MongoDB and Socket.io for client dashboards, invitation systems and admin panels.",
    ],
  },
];

/** Rows of a small layered diagram, top (clients) to bottom (data / external services) */
export type ArchitectureLayer = { label: string; nodes: string[] };

export interface Project {
  id: string;
  name: string;
  tech: string[];
  period: string;
  /** One short sentence for the gallery card (two lines max) */
  summary: string;
  description: string;
  /** 16:10 screenshot in /public. Projects without one show `architecture` instead. */
  image?: string;
  architecture?: ArchitectureLayer[];
  /** Product screenshots shown in the preview modal */
  screens?: { src: string; caption: string }[];
  link: string;
  /** Extra live URLs (e.g. frontend + admin dashboard). First entry is the default view. */
  links?: { label: string; url: string }[];
  category: string;
  /** Shown in the default "Featured" view; keep this to the strongest few */
  featured?: boolean;
  hasLiveDemo?: boolean;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "doctor-book",
    name: "DocBook — SaaS Clinic Management",
    tech: ["ASP.NET Core", "EF Core", "SQL Server", "Angular", "RxJS", "JWT"],
    period: "2022 · Rebuilt 2026",
    summary: "Subscription clinic system for bookings, patient records and billing.",
    image: "/projects/doctor-book-booking-cover.webp",
    screens: [
      { src: "/projects/screens/doctor-book-3.webp", caption: "Booking a visit for a new patient" },
      { src: "/projects/screens/doctor-book-1.webp", caption: "Patient file: lab results, radiology, diagnosis and prescriptions" },
      { src: "/projects/screens/doctor-book-2.webp", caption: "Doctor view of today’s appointments" },
      { src: "/projects/screens/doctor-book-4.webp", caption: "Payments and outstanding balances per visit" },
      { src: "/projects/screens/doctor-book-5.webp", caption: "Admin dashboard: clinic subscriptions and renewals" },
    ],
    description:
      "Subscription-based system for multiple clinics, each with its own patient data. Clean Architecture REST API, a clinic app for doctors and nurses, and an admin dashboard that manages clinics and subscriptions.",
    link: "https://docbook-user.vercel.app/",
    links: [
      { label: "Clinic App", url: "https://docbook-user.vercel.app/" },
      { label: "Dashboard", url: "https://dockbook-dashboard.vercel.app/" },
    ],
    category: "Healthcare",
    featured: true,
    hasLiveDemo: true,
    highlights: [
      "Bookings, medical history & prescriptions",
      "Lab & radiology file uploads, billing, Excel reports",
      "Access blocked automatically when a subscription expires",
    ],
  },
  {
    id: "ecommerce-saas",
    name: "Multi-Tenant SaaS E-Commerce Platform",
    tech: ["ASP.NET Core", "EF Core", "SQL Server", "Next.js", "Angular", "Redis", "Docker"],
    period: "2026",
    summary: "Store builder where merchants run their own online shops on subscription plans.",
    architecture: [
      { label: "Clients", nodes: ["Next.js storefront", "Angular dashboard"] },
      { label: "API", nodes: ["ASP.NET Core · EF Core"] },
      { label: "Data", nodes: ["SQL Server", "Redis"] },
    ],
    description:
      "Store-builder platform where merchants run their own online stores on subscription plans. Clean Architecture .NET API, a multilingual Next.js storefront with per-store theming, and an Angular merchant dashboard.",
    link: "#",
    category: "SaaS",
    featured: true,
    hasLiveDemo: false,
    highlights: [
      "Multi-tenancy, plans & billing domains",
      "Per-store theming & multilingual storefront",
      "Token encryption, rate limiting & Turnstile",
    ],
  },
  {
    id: "pdf-to-word",
    name: "Arabic PDF to Word Converter",
    tech: ["Node.js", "Worker Threads", "pdf.js", "Tesseract OCR", "React", "Tailwind"],
    period: "2024",
    summary: "Turns PDFs and scans into Word files with correct Arabic text and diacritics.",
    image: "/projects/pdf-to-word.webp",
    description:
      "Converts PDFs, images and text files to Word (.docx) with correct Arabic output: no reversed letters, preserved diacritics, and Quran verses checked against the Mushaf.",
    link: "https://pdf-to-word-converter-tool.vercel.app/",
    category: "Tools",
    featured: true,
    hasLiveDemo: true,
    highlights: [
      "Parallel pipeline: one page per worker thread",
      "OCR fallback for unreliable text layers",
      "Quran verse guard repairs letters & diacritics",
    ],
  },
  {
    id: "whatsapp-sender",
    name: "WhatsApp Bulk Campaign Sender",
    tech: ["Node.js", "Express", "whatsapp-web.js", "Socket.io", "React", "Keycloak", "Docker"],
    period: "2023 – 2026",
    summary: "Sends WhatsApp campaigns from Excel, with live progress and reports.",
    architecture: [
      { label: "Client", nodes: ["React app", "Keycloak SSO"] },
      { label: "API", nodes: ["Express · Socket.io"] },
      { label: "Delivery", nodes: ["Throttled queue", "whatsapp-web.js"] },
    ],
    description:
      "Multi-user campaign tool: each user links their own WhatsApp number by QR code and sends messages from an Excel sheet, with live progress, pause / resume / cancel and downloadable delivery reports.",
    link: "#",
    category: "Tools",
    featured: true,
    hasLiveDemo: false,
    highlights: [
      "Throttled queue that resumes after restarts",
      "Live session & progress over Socket.io",
      "Docker Compose + Keycloak + Caddy on Oracle Cloud",
    ],
  },
  {
    id: "shatib-finishes",
    name: "Shatab (شطب) — Contracting ERP",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Electron"],
    period: "2024",
    summary: "Contracting ERP for clients, invoices, payments and account statements.",
    image: "/projects/shatib-finishes-cover.webp",
    screens: [
      { src: "/projects/screens/shatib-finishes-1.webp", caption: "Client account statement with payments, costs and balance" },
      { src: "/projects/screens/shatib-finishes-2.webp", caption: "Costs and payments for a single job" },
      { src: "/projects/screens/shatib-finishes-3.webp", caption: "All client accounts with balances" },
      { src: "/projects/screens/shatib-finishes-4.webp", caption: "Theme and colour settings" },
    ],
    description:
      "ERP for a finishing and contracting company covering apartments, clients, items, invoices, payments and account statements. Ships as an offline Windows desktop app with a Next.js landing page.",
    link: "https://finishes-app.vercel.app/",
    category: "ERP",
    featured: false,
    hasLiveDemo: true,
    highlights: ["Invoices, payments & account statements", "Offline Electron desktop build", "Full RTL & responsive UI"],
  },
  {
    id: "chatcc-erp",
    name: "Chatcc — Omnichannel Support Platform",
    tech: ["Angular", "NgRx", "RxJS", "Twilio Conversations", "Firebase"],
    period: "Jun 2024 – Jan 2026",
    summary: "Real-time contact-center chat with agent and manager workspaces.",
    architecture: [
      { label: "Workspaces", nodes: ["Agent", "Manager"] },
      { label: "App", nodes: ["Angular · NgRx · RxJS"] },
      { label: "Services", nodes: ["Twilio Conversations", "Firebase"] },
    ],
    description:
      "Real-time chat platform for an enterprise contact center, with agent and manager workspaces, broadcast messaging, canned responses, conversation labels, voice notes and analytics.",
    link: "https://erp.maids.cc/chatcc",
    category: "ERP",
    featured: false,
    hasLiveDemo: true,
    highlights: ["Real-time messaging via Twilio", "Agent & manager workspaces", "Analytics toolkit"],
  },
  {
    id: "erp-admin",
    name: "Enterprise ERP Admin Module",
    tech: ["Angular", "NgRx", "Angular Material", "single-spa", "GitLab CI/CD"],
    period: "Jun 2024 – Jan 2026",
    summary: "Admin micro-frontend for roles, security rules and logs across 18+ modules.",
    architecture: [
      { label: "Shell", nodes: ["single-spa shell"] },
      { label: "Module", nodes: ["Angular · NgRx admin"] },
      { label: "Domains", nodes: ["Roles", "Security rules", "System logs"] },
    ],
    description:
      "Back-office micro-frontend for an ERP with 18+ business modules: roles, permissions, security and firewall rules, departments, picklists, notifications and system logs.",
    link: "#",
    category: "ERP",
    featured: false,
    hasLiveDemo: false,
    highlights: [
      "Micro-frontend loaded into a single-spa shell",
      "RBAC & security rule management",
      "Four-environment GitLab CI/CD releases",
    ],
  },
  {
    id: "event-invitations",
    name: "Event Invitation & Attendance System",
    tech: ["Node.js", "Express", "MongoDB", "Socket.io", "WhatsApp API", "React"],
    period: "2024 – 2026",
    summary: "WhatsApp invitations with QR codes and live RSVP and attendance tracking.",
    architecture: [
      { label: "Client", nodes: ["React dashboard"] },
      { label: "API", nodes: ["Express · Socket.io"] },
      { label: "Services", nodes: ["WhatsApp API", "MongoDB"] },
    ],
    description:
      "Sends event invitations over WhatsApp with generated QR codes and tracks guest RSVPs and attendance on a live dashboard.",
    link: "#",
    category: "Tools",
    featured: false,
    hasLiveDemo: false,
    highlights: ["WhatsApp invitations with QR codes", "Live attendance via Socket.io", "Guest & invitation management"],
  },
  {
    id: "maqraaty",
    name: "Mqraaty — Quran School Management",
    tech: ["Angular", "Node.js", "Express", "MongoDB", "Electron"],
    period: "Jan 2024 – May 2024",
    summary: "Quran school system for students, subscriptions and payments.",
    image: "/projects/maqraaty-cover.webp",
    screens: [
      { src: "/projects/screens/maqraaty-1.webp", caption: "Daily attendance with present and absent totals" },
      { src: "/projects/screens/maqraaty-2.webp", caption: "Attendance reports and charts" },
      { src: "/projects/screens/maqraaty-3.webp", caption: "Paid subscriptions by month" },
      { src: "/projects/screens/maqraaty-4.webp", caption: "Theme, font and layout settings" },
    ],
    description:
      "Student management system for a Quran school: registration, subscriptions, payments and contact records, with Excel export. Also ships as an offline Windows desktop app.",
    link: "https://maqraaty.vercel.app/",
    category: "Education",
    featured: false,
    hasLiveDemo: true,
    highlights: ["Student & payment records", "Excel export", "Offline Electron desktop build"],
  },
  {
    id: "beirutmart",
    name: "Beirutmart E-commerce",
    tech: ["React.js", "Redux Toolkit", "REST APIs", "Tailwind"],
    period: "Apr 2023 – Jun 2023",
    summary: "Shopping and delivery web app with cart, checkout and order tracking.",
    image: "/projects/beirutmart.webp",
    description:
      "Fully functional shopping and delivery web application with persistent state-managed cart, checkout systems, order tracking, and product search.",
    link: "https://beirutmart.com/",
    category: "E-commerce",
    featured: false,
    hasLiveDemo: true,
    highlights: ["Redux Toolkit state store", "Instant filter & search", "Seamless checkout flow"],
  },
  {
    id: "laporex",
    name: "Laporex — Pharmaceutical Delivery",
    tech: ["React.js", "Ant Design", "Chart.js", "REST APIs", "Vite"],
    period: "Jan 2023 – Mar 2023",
    summary: "Admin dashboard for medicine orders, drivers and delivery status.",
    image: "/projects/laporex.webp",
    description:
      "Admin dashboard for medicine distribution that manages clients, drivers, orders and delivery status, with analytics charts and validated forms.",
    link: "https://laporex.vercel.app/",
    category: "Healthcare",
    featured: false,
    hasLiveDemo: true,
    highlights: ["Orders & delivery status tracking", "Clients & drivers management", "Analytics charts"],
  },
  {
    id: "el-hamd",
    name: "El Hamd Agricultural Crops",
    tech: ["React.js", "Corporate Showcase", "Product Catalog"],
    period: "Jul 2023 – Sep 2023",
    summary: "Corporate site and bilingual product catalog for an agricultural company.",
    image: "/projects/el-hamd.webp",
    description:
      "Full corporate website and bilingual product catalog for the agricultural sector. Features modern landing animations, product showcases, and fast response times.",
    link: "https://el-hamd-front.vercel.app/home",
    category: "E-commerce",
    featured: false,
    hasLiveDemo: true,
    highlights: ["Interactive product catalog", "Responsive modern design", "Optimized image delivery"],
  },
  {
    id: "rabeh-driver",
    name: "Rabeh Driver Management",
    tech: ["React.js", "Redux", "Logistics Dashboard"],
    period: "Oct 2023 – Dec 2023",
    summary: "Internal dashboard for driver schedules, routing and fleet analytics.",
    architecture: [
      { label: "Client", nodes: ["React dashboard"] },
      { label: "State", nodes: ["Redux store"] },
      { label: "Domains", nodes: ["Schedules", "Routing", "Fleet analytics"] },
    ],
    description:
      "Specialized internal enterprise dashboard for managing driver logistics, schedules, routing, and fleet analytics using React and Redux.",
    link: "#",
    category: "Logistics",
    featured: false,
    hasLiveDemo: false,
    highlights: ["Fleet scheduling engine", "Internal driver tracking", "Enterprise dashboard UI"],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  university: "Tanta University",
  graduation: "2022",
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Advanced" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
