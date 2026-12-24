/**
 * Site content used by both the main portfolio and the Simple version.
 */

export type ProjectCategory = "Web" | "Mobile" | "Data" | "All";

export interface ProjectMedia {
  src: string;
  alt: string;
  caption?: string;
  isPrimary?: boolean;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  categories: Exclude<ProjectCategory, "All">[];
  tagline: string;
  period: string;
  link?: string;
  sourceUrl?: string;
  linkLabel?: string;
  description: string;
  stats: string;
  statsHover: string;
  badge?: string;
  techStack: string[];
  accentColor?: string; // Sampled from the project's primary image
  engine: string; // Problem solved + hard backend/architectural/data decisions
  surface: string; // UI/UX design and interaction decisions
  logoSrc?: string;
  primaryImage: ProjectMedia;
  gallery: ProjectMedia[];
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutContent {
  portraitPath: string;
  name: string;
  role: string;
  statusBadge: string;
  bioParagraph1: string;
  bioParagraph2: string;
  skillsLine: string;
  education: string;
  stats: AboutStat[];
}

export interface LabItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  techStack: string[];
  link?: string;
  award?: string;
  image: ProjectMedia;
  gallery?: ProjectMedia[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location: string;
}

export interface ProcessStep {
  lead: string;
  body: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  highlights: string[];
}

export type CvTrackId = "general" | "backend" | "flutter" | "data";

export interface CvTrackConfig {
  id: CvTrackId;
  label: string;
  title: string;
  summary: string;
  projectFilter: "All" | "Web" | "Mobile" | "Data";
  projectIds?: string[];
  maxProjects: number;
  skills: { group: string; items: string }[];
}

export interface CvContent {
  fullName: string;
  degree: string;
  institution: string;
  graduationDate: string;
  coursework: string;
  training: {
    title: string;
    award?: string;
    period: string;
    org: string;
    bullet: string;
  }[];
  tracks: Record<CvTrackId, CvTrackConfig>;
}

/**
 * Verified portfolio projects across Software Engineering (.NET/Web),
 * Flutter Mobile, and Data Analysis.
 */
export const PROJECTS: Project[] = [
  {
    id: "first-step",
    name: "First Step",
    category: "Web",
    categories: ["Web"],
    tagline:
      "Bilingual factory website for a B2B medical & pharmaceutical plastic-packaging manufacturer, built around a 3D eye-drop bottle.",
    period: "2026",
    link: "https://first-step-pp.com",
    badge: "Client work · Live on custom domain",
    description:
      "A bilingual Arabic (RTL) / English website for a new Egyptian factory making medical plastic packaging. Instead of an ordinary landing page, the hero is the factory's main product — a 3-part eye-drop bottle modelled in 3D over about a week to match the real product — with product pages and WhatsApp quote/sample request flows. Live on its custom domain since 22 Dec 2026.",
    stats: "2 languages · 4 products · 1 custom domain",
    statsHover: "languages: AR/EN RTL · products: 4 · hosting: Cloudflare",
    techStack: ["Astro", "TypeScript", "3D Product Model", "Cloudflare", "SEO"],
    accentColor: "#1D4E78",
    engine:
      "Astro bilingual build (AR/EN with RTL, hreflang, sitemap and structured data, verified in Google Search Console), deployed on Cloudflare with the client's custom domain and HTTPS. The DNS migration was done with zero email downtime, and WhatsApp deep links carry prefilled quote/sample messages per product.",
    surface:
      "Product-first design: the eye-drop bottle 3D model is the hero, with closed/cap/exploded states, blueprint-style technical framing, and one-tap WhatsApp quote and sample requests instead of a generic contact form.",
    primaryImage: {
      src: "https://first-step-pp.com/models/dropper-closed.png",
      alt: "First Step 3-part eye-drop bottle 3D model from the live factory website",
      caption: "3D Eye-Drop Bottle Hero · Live at first-step-pp.com",
      isPrimary: true,
    },
    gallery: [
      {
        src: "https://first-step-pp.com/models/dropper-closed.png",
        alt: "First Step eye-drop bottle, closed state",
        caption: "Eye-Drop Bottle — Closed State",
      },
      {
        src: "https://first-step-pp.com/models/dropper-exploded.png",
        alt: "First Step eye-drop bottle, exploded view of its 3 parts",
        caption: "Eye-Drop Bottle — Exploded 3-Part View",
      },
    ],
  },
  {
    id: "jorati",
    name: "Jor'ati (جرعتي)",
    category: "Mobile",
    categories: ["Mobile", "Web"],
    tagline:
      "Offline-first medication reminder & caregiver companion built for older adults.",
    period: "2026",
    link: "https://jorati.runasp.net/en/",
    sourceUrl: "https://github.com/moaazali3/jorati",
    badge: "Monorepo · In final QA",
    description:
      "An Arabic-first (RTL) & English offline-first medication reminder with Android lock-screen alarms, flexible schedules, caregiver linking, and printable doctor PDF reports. Built as a full monorepo: Flutter mobile app, .NET 10 Clean Architecture API, and Next.js bilingual website.",
    stats: "80 Dart modules · 3 apps · 3 PDF templates",
    statsHover: "modules: 80 · stack: Flutter + .NET 10 + Next.js · reports: 3 PDFs",
    techStack: ["Flutter", "BLoC", "Drift SQLite", ".NET 10", "PostgreSQL", "Next.js"],
    accentColor: "#059669",
    engine:
      "Offline-first Drift (SQLite) schedule engine supporting fixed times, intervals, and cycles (e.g. 21 on / 7 off) with exact Android lock-screen alarms, paired with a .NET 10 Clean Architecture + CQRS (MediatR) + PostgreSQL sync & caregiver invite API.",
    surface:
      "Senior-friendly 'Serene Medical Care' design system with ≥56dp touch targets, verified 2.0x font scaling, full RTL/LTR Arabic & English support, dedicated Patient (4-tab) & Caregiver (2-tab) shells, and 3 printable adherence PDF templates.",
    primaryImage: {
      src: "/assets/harvest/projects/jorati/jorati_en_light.webp",
      alt: "Jor'ati Offline-First Medication Reminder & Caregiver Companion (English)",
      caption: "English Product Showcase & Lock-Screen Alarm UI",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/jorati/jorati_en_light.webp",
        alt: "Jor'ati English Showcase",
        caption: "English Showcase & Lock-Screen Alarm UI",
      },
      {
        src: "/assets/harvest/projects/jorati/jorati_ar_light.webp",
        alt: "Jor'ati Arabic RTL Showcase",
        caption: "Arabic-First (RTL) Experience for Older Adults",
      },
      {
        src: "/assets/harvest/projects/jorati/jorati_en_dark.webp",
        alt: "Jor'ati Dark Theme Showcase",
        caption: "High-Contrast Dark Mode Surface",
      },
    ],
  },
  {
    id: "fpl-scout",
    name: "FPL Scout",
    category: "Mobile",
    categories: ["Web", "Mobile", "Data"],
    tagline:
      "Predictive scouting and analytical decision engine for Fantasy Premier League.",
    period: "2026",
    link: "https://fpl-scouts.runasp.net",
    description:
      "An Android app and website for Fantasy Premier League managers. It suggests captains, plans transfers, and tracks mini-leagues using live FPL data pipelines and statistical models (xG, xA, xT, FDR). I built the .NET backend, database, auth, and bilingual Flutter app.",
    stats: "125 endpoints · 31 screens · 112 automated tests",
    statsHover: "endpoints: 125 · screens: 31 · tests: 112",
    techStack: [".NET", "Flutter", "SQL Server", "FPL API", "Data Analytics"],
    accentColor: "#19D7C1",
    engine:
      "Automated cron-based synchronization of players and weekly fixtures, parsing delta changes to compute xG/xA trends, Expected Threat (xT), and Fixture Difficulty Ranking (FDR) swing scores across 125 REST endpoints.",
    surface:
      "Data-dense scouting tables, underlying statistical radar charts, pitch flank vulnerability heatmaps, and automated bench rotation & transfer planners in Arabic and English.",
    logoSrc: "/assets/harvest/brand/fpl_scout_logo.svg",
    primaryImage: {
      src: "/assets/harvest/projects/fpl/fpl_landing_official.webp",
      alt: "FPL Scout Predictive Intelligence & Player Explorer Engine",
      caption: "Main Intelligence Platform & Fixture Explorer",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/fpl/fpl_landing_official.webp",
        alt: "FPL Scout Intelligence Dashboard",
        caption: "Main Player Intelligence Platform",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_screen_1.webp",
        alt: "Fixture Difficulty Ranking (FDR) Matrix",
        caption: "FDR Swing Engine & Fixture Difficulty Tickers",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_radar_analytics.webp",
        alt: "Player Metric Evaluation Radar",
        caption: "Underlying Statistical Radar & Form Evaluation",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_squad_planner.webp",
        alt: "Squad Planner & Roster Optimization",
        caption: "Automated Bench Rotation & Transfer Planner",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_vulnerability_heatmap.webp",
        alt: "Defensive Vulnerability Pitch Heatmap",
        caption: "Pitch Flank Vulnerability & Space Heatmap",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_tactics_en.webp",
        alt: "Tactical Formation & Expected Threat Overlay",
        caption: "Expected Threat (xT) & Tactical Lineups",
      },
    ],
  },
  {
    id: "apple-retail-depi",
    name: "Apple Retail Sales Analysis",
    category: "Data",
    categories: ["Data"],
    tagline:
      "Enterprise BI ecosystem tracking sales performance and warranty attachment rates across Apple product lines.",
    period: "2025",
    link: "https://github.com/ALI-FADLOUN/DEPI-Project",
    badge: "DEPI Best Project · Team of 5",
    description:
      "Built an enterprise-style BI decision-support system for Apple retail sales and warranty lifecycles. I served as Tableau Integration Specialist & BI Developer—building the cross-platform Tableau validation layer and owning the Overview & Portables (iPad & Apple Watch) Power BI vertical.",
    stats: "4 schema tables · 3 BI platforms · 66% faster delivery",
    statsHover: "model: Star Schema · tools: Power BI + Tableau + Excel · Git .pbip",
    techStack: ["Power BI", "Tableau", "DAX", "Excel", "Git (.pbip)"],
    accentColor: "#0066CC",
    engine:
      "Star-schema semantic model unifying Sales, Warranty, Dim Products, and Dim Date tables, managed with a .pbip Git-based Power BI DevOps workflow that enabled parallel development and cut projected delivery time by 66% (25 days down to under 10).",
    surface:
      "Cross-platform executive storytelling verified across Power BI, Tableau, and Excel—featuring drill-down product vertical dashboards (Portables, Mobile, Computers, Audio, Services) and warranty attach-rate comparisons.",
    primaryImage: {
      src: "/assets/harvest/projects/sales/sales_dashboard.webp",
      alt: "Apple Retail Sales Analysis Power BI & Tableau Dashboard (DEPI Best Project)",
      caption: "Power BI Executive Sales & Warranty Overview · DEPI Best Project",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/sales/sales_dashboard.webp",
        alt: "Apple Retail Sales Analysis Dashboard",
        caption: "Power BI Executive Sales & Warranty Overview · DEPI Best Project",
      },
    ],
  },
  {
    id: "tech-job-market-analyzer",
    name: "Tech Job Market & Salary Intelligence",
    category: "Data",
    categories: ["Data", "Web"],
    tagline:
      "Statistical analysis of 5,855 verified tech roles from 123,849 LinkedIn postings with bilingual (EN/AR) explorer.",
    period: "2026",
    link: "/job-market",
    sourceUrl: "https://github.com/moaazali3/tech-job-market-analyzer",
    badge: "Solo · Live Interactive Demo",
    description:
      "An end-to-end data analysis platform that streams 123,849 LinkedIn job postings into a 3-table SQLite star schema (5,855 verified Tech & Data roles across 2,511 companies), runs SQL window-function & co-occurrence Lift analytics plus Welch's t-test and Chi-Square tests, and serves a bilingual (EN/AR) Next.js + Recharts explorer.",
    stats: "5,855 tech roles · 1,732 salaries · 30.6% remote",
    statsHover: "scanned: 123,849 · median: $140K (P75 $168.5K) · Welch t-test + Chi2",
    techStack: ["Python", "SQLite (SQL)", "Statistics", "Next.js", "Recharts"],
    accentColor: "#059669",
    engine:
      "Streaming Python ETL loading 123,849 LinkedIn postings into fact_jobs, dim_skills, and bridge_job_skills (33 technical skills), computing SQL RANK() OVER () rankings, self-join co-occurrence Lift, Welch's t-test (Remote $141K vs On-site $138.6K, t=0.19), and Pearson Chi-Square (χ²=7.44).",
    surface:
      "Bilingual (English / Arabic RTL) static-exportable Next.js + Recharts dashboard with role-track cross-filtering, USD salary benchmarks, MENA remote career insights, skill co-occurrence lift matrix, and searchable verified postings table.",
    primaryImage: {
      src: "/assets/harvest/projects/job-market/market_overview.webp",
      alt: "Tech Job Market & Salary Intelligence Interactive Dashboard",
      caption: "5,855 LinkedIn Tech Roles · $140K Median Salary & Welch's t-test",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/job-market/market_overview.webp",
        alt: "Tech Job Market Overview & Salary Benchmarks",
        caption: "5,855 LinkedIn Tech Roles · $140K Median Salary & Welch's t-test",
      },
      {
        src: "/assets/harvest/projects/job-market/market_cooccurrence.webp",
        alt: "Skill Co-Occurrence Lift Matrix, Track Benchmarks & Verified Postings",
        caption: "Skill Co-Occurrence Lift Matrix, Track Benchmarks & Verified Salaries",
      },
      {
        src: "/assets/harvest/projects/job-market/market_ar_rtl.webp",
        alt: "Arabic RTL View — MENA Developer Guide",
        caption: "Bilingual Arabic (RTL) View for MENA Engineers",
      },
    ],
  },
  {
    id: "mediconnect",
    name: "MediConnect",
    category: "Mobile",
    categories: ["Mobile"],
    tagline:
      "Comprehensive hospital appointment, EMR, and QR check-in platform across 4 user roles.",
    period: "2026",
    link: "https://github.com/moaazali3/MediConnect-System",
    badge: "Graduation project · Team of 4",
    description:
      "A full hospital operations mobile app with role-based portals for Patients, Doctors, Receptionists, and Admins. I owned the Flutter API integration & core logic: built the 401 auto-refresh JWT interceptor, secure token storage, dynamic role routing, and QR check-in integration.",
    stats: "4 user roles · 37 screens · 11 API services",
    statsHover: "roles: 4 (RBAC) · screens: 37 · services: 11",
    techStack: ["Flutter", "Dart", "JWT Auto-Refresh", "QR Scanner", "ASP.NET Core"],
    accentColor: "#2563EB",
    engine:
      "Dual-layered authentication via a custom AuthenticatedClient interceptor that catches 401 responses, refreshes JWTs transparently via flutter_secure_storage, and replays failed requests—plus soft/hard RBAC routing and offline error handling.",
    surface:
      "Role-adaptive mobile interfaces for Patient doctor discovery, Doctor pending queues, Receptionist QR check-in ticketing (mobile_scanner & qr_flutter), and Admin live analytics with persistent Light/Dark theming.",
    primaryImage: {
      src: "/assets/harvest/projects/mediconnect/mediconnect_doctor_reception.webp",
      alt: "MediConnect Doctor Panel & Receptionist Portal Flutter UI",
      caption: "Doctor Panel & Receptionist Portal Interfaces",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/mediconnect/mediconnect_doctor_reception.webp",
        alt: "MediConnect Doctor & Receptionist Interfaces",
        caption: "Doctor Panel & Receptionist Portal Interfaces",
      },
      {
        src: "/assets/harvest/projects/mediconnect/mediconnect_patient_portal.webp",
        alt: "MediConnect Patient Portal",
        caption: "Patient Portal — Dynamic Doctor Discovery & Filtering",
      },
      {
        src: "/assets/harvest/projects/mediconnect/mediconnect_qr_checkin.webp",
        alt: "MediConnect QR Code Check-In",
        caption: "Hospital Reception Automated QR Check-In Ticketing",
      },
      {
        src: "/assets/harvest/projects/mediconnect/mediconnect_rbac_security.webp",
        alt: "MediConnect RBAC & Security Architecture",
        caption: "Hard/Soft RBAC & Resilient Offline Error Handling",
      },
      {
        src: "/assets/harvest/projects/mediconnect/mediconnect_auth_login.webp",
        alt: "MediConnect Secure Login",
        caption: "Secure Authentication & Adaptive Theming",
      },
    ],
  },
  {
    id: "tarabeza-lms",
    name: "Tarabeza (طرابيزة)",
    category: "Web",
    categories: ["Web"],
    tagline:
      "Multi-tenant SaaS LMS ('Shopify for Educators') with custom branding, isolated tenant data, and join-code groups.",
    period: "2026",
    link: "http://tarabeza.runasp.net",
    sourceUrl: "https://github.com/moaazali3/TeacherAssistant",
    badge: "Multi-Tenant SaaS",
    description:
      "An Arabic-first multi-tenant SaaS LMS allowing educators and academies to launch independent branded learning platforms in minutes. Built with a 4-layer .NET 10 Clean Architecture backend with global tenant query filters, custom rate-limiting, integration tests, and a React + TypeScript interface with 24 customizable themes.",
    stats: "8 API controllers · 24 themes · Full tenant isolation",
    statsHover: "arch: 4-Layer .NET 10 Clean Arch · isolation: Global Tenant Filters · UI: React + Vite",
    techStack: [".NET 10", "EF Core", "SQL Server", "React", "TypeScript", "Multi-Tenant"],
    accentColor: "#3730A3",
    engine:
      "4-Layer Clean Architecture (.NET 10 + EF Core + SQL Server) enforcing automatic per-tenant data isolation via ITenantEntity global query filters and X-Tenant subdomain resolution, 8-character unambiguous JoinCode group memberships with unique (StudentId, SubjectId) indexes, custom rate-limiting (Login/JoinCode/Public returning 429), and SQLite in-memory WebApplicationFactory integration tests.",
    surface:
      "Arabic-first RTL platform builder built with React 18, TypeScript, Vite, Tailwind CSS, TanStack React Query, Radix UI, Framer Motion, and dnd-kit—offering 24 instant theme presets, live teacher platform previews, and role-isolated dashboards.",
    primaryImage: {
      src: "/assets/harvest/projects/teacher-assistant/tarabeza_landing.webp",
      alt: "Tarabeza Multi-Tenant SaaS Educational Platform Builder",
      caption: "Tarabeza SaaS Landing & Live Branded Teacher Platform Preview",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/teacher-assistant/tarabeza_landing.webp",
        alt: "Tarabeza Multi-Tenant SaaS Landing",
        caption: "Tarabeza SaaS Landing & Live Branded Teacher Platform Preview",
      },
      {
        src: "/assets/harvest/projects/teacher-assistant/tarabeza_features.webp",
        alt: "Tarabeza Live Educator Platforms Showcase",
        caption: "Live Multi-Tenant Educator Platforms & Customizable Themes",
      },
    ],
  },
  {
    id: "ludova",
    name: "Ludova",
    category: "Web",
    categories: ["Web"],
    tagline:
      "Next-gen competitive esports suite, real-time LFG & Riot Games API platform.",
    period: "2026",
    link: "https://ludova.runasp.net",
    description:
      'A one-stop site for competitive gamers: live "looking for group" rooms, Riot and Steam stats, community tier lists, and shareable player cards. I built the backend, database, login and realtime layer, plus the Next.js interface in Arabic and English.',
    stats: "63 endpoints · 31 pages · 5 external integrations",
    statsHover: "endpoints: 63 · pages: 31 · integrations: 5",
    techStack: ["Next.js", ".NET", "SignalR", "SQL Server"],
    accentColor: "#F36849",
    engine:
      "Real-time SignalR matchmaking hubs (lfg-hub.ts), multi-region Riot Games API integration (LoL & Valorant) with automated rate-limiting, and Ping Radar diagnostics measuring latency across 14 global data centers.",
    surface:
      "Bilingual esports command center (AR/EN with full RTL/LTR support), interactive Gamer Card customizer (2.5x PNG export), live Crosshair editor, Canvas Aim Trainer, and tournament bracket engine.",
    logoSrc: "/assets/harvest/brand/ludova_logo.webp",
    primaryImage: {
      src: "/assets/harvest/projects/ludova/ludova_landing_official.webp",
      alt: "Ludova Social Gaming Hub & Community Analytics Platform",
      caption: "Interactive Hub Landing & Community Portal",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/ludova/ludova_landing_official.webp",
        alt: "Ludova Official Landing Portal",
        caption: "Hub Experience & Active Sessions",
      },
      {
        src: "/assets/harvest/projects/ludova/gamercard.webp",
        alt: "Dynamic Gamer Card Generator",
        caption: "Custom Shareable Player Identity Card",
      },
      {
        src: "/assets/harvest/projects/ludova/tier_list_full.webp",
        alt: "Competitive Tier List Matrix",
        caption: "Live Meta Tier List Visualizer",
      },
      {
        src: "/assets/harvest/projects/ludova/lol_guide.webp",
        alt: "Real-Time Game Guide & Itemization",
        caption: "In-Game Tactical Guide Dashboard",
      },
      {
        src: "/assets/harvest/projects/ludova/ping_tester.webp",
        alt: "Low-Latency Network Diagnostic Tool",
        caption: "Multi-Region Network Latency Tester (14 Data Centers)",
      },
      {
        src: "/assets/harvest/projects/ludova/aim_trainer.webp",
        alt: "WebGL Micro Aim Trainer",
        caption: "Canvas-Driven Micro Aim Calibration",
      },
    ],
  },
  {
    id: "qc-system",
    name: "QC.System",
    category: "Web",
    categories: ["Web"],
    tagline:
      "Enterprise multi-tenant quality control & automated executive escalation platform.",
    period: "2026",
    linkLabel: "Private repo · Demo on request",
    description:
      "A multi-tenant quality-control system for a group of four sister marketing companies. A weekly 12-point audit turns into a weighted score, open issues, and executive reports. I built the .NET Clean Architecture backend, SQL Server schema, RBAC, and real-time React interface.",
    stats: "105 endpoints · 7 roles · 25 screens",
    statsHover: "endpoints: 105 · roles: 7 · screens: 25",
    badge: "Demo screens with mock data",
    techStack: [".NET", "React", "SignalR", "SQL Server"],
    accentColor: "#2D3961",
    engine:
      "4-Layer Clean Architecture with a weighted 100-point scoring engine (IQcScoringEngine), automated role-based escalation matrix (CEO, QC Manager, Auditor), PBKDF2-HMAC-SHA512 auth, and real-time SignalR telemetry.",
    surface:
      "High-density multi-tenant command dashboard, live critical escalation banners, interactive 12-axis audit forms, and automated Arabic/English executive PDF reporting.",
    primaryImage: {
      src: "/assets/harvest/projects/qc/qc_homepage.webp",
      alt: "QC.System Real-Time Enterprise Quality Control Dashboard",
      caption: "Executive Portal & Multi-Agency Quality Telemetry",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/qc/qc_homepage.webp",
        alt: "QC.System Multi-Tenant Dashboard",
        caption: "Multi-Agency Health Index & Client Portfolio",
      },
      {
        src: "/assets/harvest/projects/qc/qc_landing.webp",
        alt: "QC.System Portal Architecture",
        caption: "Agency Switcher & Multi-Station Auditing",
      },
      {
        src: "/assets/harvest/projects/qc/qc_login.webp",
        alt: "Enterprise Authentication Interface",
        caption: "Role-Based Access Control Terminal (RBAC)",
      },
    ],
  },
  {
    id: "game-recommender",
    name: "Game Recommender",
    category: "Web",
    categories: ["Web", "Data"],
    tagline:
      "Game discovery site that blends your favorites and summarizes Steam reviews with AI.",
    period: "2026",
    link: "https://game-recommender.runasp.net",
    description:
      "A site that recommends games similar to the ones you like, blends two to four favorites into one ranked list, and summarizes Steam reviews with AI. I built the .NET API, the similarity analytics layer, and the React interface.",
    stats: "20 endpoints · 4 tables · 3 live data sources",
    statsHover: "endpoints: 20 · tables: 4 · live sources: 3",
    badge: "Team project",
    techStack: [".NET", "React", "Groq AI", "Steam API"],
    accentColor: "#DF4C66",
    engine:
      ".NET API and similarity analytics layer aggregating 3 live data sources to blend multi-game feature vectors and generate concise Groq AI sentiment summaries from Steam player reviews.",
    surface:
      "Visual discovery flow with smooth multi-game blending, instant recommendation filtering, and contextual similarity score cards.",
    primaryImage: {
      src: "/assets/harvest/projects/recommender/ai_game_recommender.webp",
      alt: "Game Recommender Discovery Interface",
      caption: "Favorite Selection & Blended Recommendations",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/recommender/ai_game_recommender.webp",
        alt: "Game Recommender Platform",
        caption: "Game Discovery & Favorite Blending Flow",
      },
      {
        src: "/assets/harvest/projects/recommender/game_rec_ai_1.webp",
        alt: "Recommendation Results & Match Scores",
        caption: "Recommended Games with Similarity Scores",
      },
      {
        src: "/assets/harvest/projects/recommender/game_rec_ai_2.webp",
        alt: "Personalized Game Recommendations",
        caption: "Personalized Discovery Recommendations",
      },
    ],
  },
  {
    id: "custom-api-mocker",
    name: "Custom API Mocker",
    category: "Web",
    categories: ["Web"],
    tagline:
      "Instant dynamic mock JSON endpoint generator for frontend & mobile testing built with ASP.NET Core & IMemoryCache.",
    period: "2026",
    link: "http://mockapi.runasp.net/",
    sourceUrl: "https://github.com/moaazali3/CustomApiMocker",
    badge: "Developer Tool · Live",
    description:
      "A lightweight developer tool that lets frontend and mobile engineers paste any JSON payload and instantly generate a live mock REST endpoint with configurable delays and HTTP status codes—powered by ASP.NET Core and in-memory caching.",
    stats: "Zero-DB in-memory · Instant REST URL · Live JSON mocking",
    statsHover: "engine: ASP.NET Core + IMemoryCache · purpose: Frontend/Mobile API mocking",
    techStack: ["ASP.NET Core", "C#", "IMemoryCache", "REST API", "Glassmorphism UI"],
    accentColor: "#7C3AED",
    engine:
      "ASP.NET Core Web API backed by IMemoryCache for sub-millisecond dynamic endpoint provisioning with sliding expiration, custom response payloads, simulated latency delays, and configurable HTTP status codes.",
    surface:
      "Focused single-screen developer console with live JSON payload editor, one-click endpoint generation, instant copyable URL, and dark glassmorphism styling.",
    primaryImage: {
      src: "/assets/harvest/projects/mockapi/mockapi_landing.webp",
      alt: "Custom API Mocker Developer Console",
      caption: "Instant JSON Payload Editor & Dynamic Endpoint Generator",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/mockapi/mockapi_landing.webp",
        alt: "Custom API Mocker Console",
        caption: "Instant JSON Payload Editor & Dynamic Endpoint Generator",
      },
    ],
  },
];


/**
 * Experience — real roles/training, separate from built Projects above.
 */
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance-software",
    role: "Freelance Software Developer",
    org: "Client work",
    period: "2026 – Present",
    summary:
      "Building and shipping production systems for clients end to end — requirements, build, deployment and handover.",
    highlights: [
      "First Step: bilingual (AR/EN) Astro factory website with a 3D product hero and WhatsApp quote/sample flows, live on the client's custom domain (first-step-pp.com) with Cloudflare hosting and a zero-email-downtime DNS migration.",
      "Multi-tenant and client-facing systems across .NET, React/Next.js and Flutter (see Projects).",
    ],
  },
  {
    id: "depi-fullstack",
    role: "Full Stack Development Track",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    period: "Jun – Dec 2026",
    summary:
      "Six-month internship track in full-stack development; track project was Tarabeza, a multi-tenant SaaS LMS.",
    highlights: [
      "ASP.NET Core (.NET 10), EF Core, SQL Server, React + TypeScript.",
      "Multi-tenant data isolation, join-code groups and integration tests.",
    ],
  },
  {
    id: "depi-data",
    role: "Data Analysis & Power BI Track",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    period: "Jun – Dec 2025",
    summary:
      "Six-month internship track in data analysis and BI; final project won Best Project.",
    highlights: [
      "SQL Server, Power Query, star-schema modelling over 2M+ rows, Power BI/DAX and Tableau.",
      "Best Project Award for the Apple Retail Sales Analysis dashboard.",
    ],
  },
  {
    id: "computer-maintenance",
    role: "Freelance Computer Maintenance Technician",
    org: "Shops & individual clients",
    period: "~6 months equivalent",
    summary:
      "On-call hardware and software support for shops and individual clients.",
    highlights: [
      "Hardware troubleshooting, Windows setup/repair, IP/networking and LAN/Wi-Fi issues.",
      "Client-facing support in Arabic and English.",
    ],
  },
];

/**
 * Configurable single source of truth for the About section portrait.
 * Replace this path with any new portrait or headshot to update across the site.
 */
export const ABOUT_PORTRAIT_PATH = "/moaaz_portrait.jpg";

/**
 * About section statistics, bio narrative, and identity statements
 */
export const ABOUT_CONTENT: AboutContent = {
  portraitPath: ABOUT_PORTRAIT_PATH,
  name: "Moaaz Ali",
  role: "Software Engineer · Flutter & Data Analytics",
  statusBadge: "Active Builder • Open for High-Impact Roles",
  bioParagraph1:
    "I engineer end-to-end software across .NET backend systems, Flutter mobile apps, and Data Analytics. On QC.System and Jor'ati, I built 4-layer Clean Architecture backends in ASP.NET Core (.NET 10), CQRS, SQL Server / PostgreSQL, and SignalR—paired with responsive React, Next.js, and offline-first Flutter clients.",
  bioParagraph2:
    "On the data & analytics side, I earned the DEPI Best Project Award on Apple Retail Sales Analysis (Power BI, Tableau, DAX, Star Schema) and engineered live sports & gaming analytics pipelines in FPL Scout (xG/xA/xT, heatmaps, 112 tests), Ludova (Riot/Steam APIs, 14-datacenter Ping Radar), and Game Recommender.",
  skillsLine:
    ".NET / C# • ASP.NET Core • EF Core • SQL Server & PostgreSQL • Flutter & Dart (BLoC, Drift) • React & Next.js • SignalR • Power BI & Tableau • DAX • Docker",
  education:
    "BSc Computer Science & Statistics · Ain Shams University · 2026",
  stats: [
    { value: "10", label: "Shipped Projects" },
    { value: "7", label: "Live Products" },
    { value: "112", label: "Automated Tests (FPL)" },
    { value: "DEPI", label: "Best Project Award" },
  ],
};

/**
 * Kept as empty array for compatibility with /simple route;
 * all verified projects now live in PROJECTS with multi-track categories.
 */
export const LAB_ITEMS: LabItem[] = [];

/**
 * Contact and profile links
 */
export const CONTACT_INFO: ContactInfo = {
  email: "moaazali3@gmail.com",
  phone: "+20 106 705 3948",
  github: "https://github.com/moaazali3",
  linkedin: "https://linkedin.com/in/moaaz-ali-ali",
  location: "10th of Ramadan City, Ash Sharqia, Egypt",
};

/**
 * How I work, in the order I do it
 */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    lead: "Foundation first.",
    body: "Before any code, I decide the architecture, language and tools for the problem, and write the decisions down.",
  },
  {
    lead: "Database next.",
    body: "I design the schema around the features and validate it with a small beta slice.",
  },
  {
    lead: "One feature at a time.",
    body: "Each one goes through data, business logic and a simple interface, with unit tests on the logic.",
  },
  {
    lead: "Interface last.",
    body: "I collect inspiration from other products, pick a direction (colors, layout, feel), then design the UI from scratch.",
  },
];

/**
 * Single Source of Truth for the dynamic Printable / PDF CV (/cv).
 * Projects, contact details, and bio are pulled directly from PROJECTS & CONTACT_INFO above.
 */
export const CV_CONTENT: CvContent = {
  fullName: "Moaaz Ali Ali",
  degree: "B.Sc. in Computer Science and Statistics",
  institution: "Faculty of Science, Ain Shams University — Cairo, Egypt",
  graduationDate: "Jun 2026",
  coursework:
    "Database Systems · Data Structures & Algorithms · Software Engineering · Mathematical Statistics · Probability Theory · Operating Systems",
  training: [
    {
      title: "Data Analysis & Power BI Track",
      award: "Best Project Award",
      period: "Jun – Dec 2025",
      org: "Digital Egypt Pioneers Initiative (DEPI) — Intensive 6-Month Offline Program",
      bullet:
        "6-month program covering SQL analytics, ETL pipelines, Power BI (DAX · Power Query), Tableau, and statistics. Formally awarded 'Best Project' across all program cohorts for Apple Retail Sales Analysis.",
    },
  ],
  tracks: {
    general: {
      id: "general",
      label: "Software Engineer",
      title: "Software Engineer — .NET, Flutter & Data Analytics",
      summary:
        "Software Engineer with a B.Sc. in Computer Science & Statistics (Ain Shams University, 2026) specializing in .NET backend architectures, Flutter mobile development, and Data Analytics. Shipped 10 end-to-end projects (7 live products)—from multi-tenant SaaS & QA platforms to offline-first Flutter apps and statistical market analytics. Awarded 'Best Project' at DEPI.",
      projectFilter: "All",
      maxProjects: 6,
      skills: [
        { group: "Backend", items: "C#, .NET 10, ASP.NET Core, 4-Layer Clean Architecture, CQRS (MediatR), EF Core, SignalR, REST APIs" },
        { group: "Mobile", items: "Flutter (Dart), BLoC, Drift (SQLite), GoRouter, Offline-First Alarms, RTL/LTR i18n, QR & Auth Interceptors" },
        { group: "Databases", items: "SQL Server, PostgreSQL, SQLite, Multi-Tenant Isolation, Star-Schema Modeling, T-SQL" },
        { group: "Frontend & Data", items: "React, Next.js, TypeScript, Tailwind CSS — Power BI, Tableau, DAX, Python, Statistical Testing" },
        { group: "Auth & Security", items: "JWT & Refresh Tokens, OAuth 2.0, PBKDF2, RBAC, Rate Limiting, Integration Testing" },
        { group: "Tools", items: "Git/GitHub, Docker, Postman, Visual Studio, VS Code, Production Hosting" },
      ],
    },
    backend: {
      id: "backend",
      label: "Backend (.NET)",
      title: "Backend Software Engineer — .NET / ASP.NET Core",
      summary:
        "Entry-level Backend Software Engineer and 2026 B.Sc. Computer Science and Statistics graduate specializing in C#, .NET 10, and ASP.NET Core Web API. Designed and built production-style REST APIs and backend services using Clean Architecture, CQRS, Entity Framework Core, SQL Server, and PostgreSQL. Project experience includes multi-tenant SaaS, authentication and authorization, real-time applications, API integrations, caching, and automated integration testing.",
      projectFilter: "Web",
      projectIds: ["tarabeza-lms", "qc-system", "ludova", "jorati", "fpl-scout", "custom-api-mocker"],
      maxProjects: 6,
      skills: [
        { group: "Programming Languages", items: "C#, SQL, T-SQL" },
        { group: "Backend Development", items: ".NET 10, .NET, ASP.NET Core, ASP.NET Core Web API, REST API, Clean Architecture, CQRS, MediatR" },
        { group: "Databases & Data Access", items: "Entity Framework Core (EF Core), SQL Server, PostgreSQL, SQLite, LINQ, Database Design, Migrations, Multi-Tenant Data Isolation" },
        { group: "API Security", items: "JWT Authentication, Refresh Tokens, OAuth 2.0, Role-Based Access Control (RBAC), Password Hashing (PBKDF2), Rate Limiting" },
        { group: "Additional Technologies", items: "SignalR, IMemoryCache, ConcurrentDictionary, Git, GitHub, Postman, Docker" },
        { group: "Testing", items: "ASP.NET Core Integration Testing, WebApplicationFactory, SQLite In-Memory Testing" },
      ],
    },
    flutter: {
      id: "flutter",
      label: "Flutter Mobile",
      title: "Flutter Mobile Developer — Cross-Platform & Offline-First",
      summary:
        "Flutter Developer (B.Sc. Computer Science & Statistics, 2026) building reliable offline-first, Arabic-first (RTL/LTR) Android & iOS applications backed by .NET REST APIs—covering BLoC state management, Drift SQLite persistence, exact Android lock-screen alarms, and resilient 401 JWT auto-refresh interceptors.",
      projectFilter: "Mobile",
      maxProjects: 5,
      skills: [
        { group: "Flutter & Dart", items: "Flutter 3.10+, Dart, BLoC, GoRouter, Freezed, Injectable, Custom Themes & Accessibility (2.0x scale)" },
        { group: "Offline & Hardware", items: "Drift (SQLite), flutter_local_notifications, Exact Lock-Screen Alarms, mobile_scanner, qr_flutter" },
        { group: "Networking & Auth", items: "REST API Integration, 401 Auto-Refresh JWT Interceptor, flutter_secure_storage, Role-Based Routing" },
        { group: "Backend Companion", items: "ASP.NET Core (.NET 10), EF Core, PostgreSQL, SQL Server, PDF Report Generation" },
      ],
    },
    data: {
      id: "data",
      label: "Data Analysis",
      title: "Data Analyst & BI Developer — SQL, Python, Power BI & Tableau",
      summary:
        "Data Analyst with a B.Sc. in Computer Science & Statistics (Ain Shams University, 2026) and formal DEPI 'Best Project' Award winner. Experienced in Star-Schema data modeling, SQL window functions & CTEs, Python ETL & hypothesis testing (Welch's t-test, Chi-Square, Lift), and cross-platform BI in Power BI (DAX, .pbip Git DevOps) and Tableau.",
      projectFilter: "Data",
      maxProjects: 5,
      skills: [
        { group: "BI & Visualization", items: "Microsoft Power BI (DAX, Power Query, .pbip Git DevOps), Tableau, Excel, Recharts / Interactive Dashboards" },
        { group: "SQL & Modeling", items: "SQL Server (T-SQL), SQLite, Star-Schema Warehouse Design, CTEs, Window Functions (RANK/OVER), Self-Joins" },
        { group: "Python & Statistics", items: "Python ETL, Hypothesis Testing (Welch's t-test, Pearson Chi-Square, Cramér's V), Association Lift, Probability" },
        { group: "Engineering Edge", items: "Automated API Data Pipelines (.NET / Python), Live Sports & Market Analytics, Git/GitHub" },
      ],
    },
  },
};
