/**
 * Site content used by both the 3D portfolio and the Simple version.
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
  tagline: string;
  period: string;
  link: string;
  description: string;
  stats: string;
  statsHover: string;
  badge?: string;
  techStack: string[];
  accentColor?: string; // Sampled from the project's primary image
  engine: string;  // Problem solved + hard backend/architectural decisions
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

/**
 * Featured flagship projects
 */
export const PROJECTS: Project[] = [
  {
    id: "fpl-scout",
    name: "FPL Scout",
    category: "Mobile",
    tagline: "Predictive scouting and analytical decision engine for Fantasy Premier League.",
    period: "2026",
    link: "https://fpl-scouts.runasp.net",
    description:
      "An Android app and website for Fantasy Premier League managers. It suggests captains, plans transfers and tracks mini-leagues, using live data from FPL. I built the whole thing: the .NET backend, the database, login, and the Flutter app in Arabic and English.",
    stats: "125 endpoints · 31 screens · 112 automated tests",
    statsHover: "endpoints: 125 · screens: 31 · tests: 112",
    techStack: [".NET", "Flutter", "SQL Server", "FPL API"],
    accentColor: "#19D7C1",
    engine:
      "Automated cron-based synchronization of players and weekly fixtures, parsing delta changes to compute xG/xA trends.",
    surface:
      "Compact data-dense table with sorting filters, color-coded fixture difficulty indicators, and instant player comparison overlays.",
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
    id: "ludova",
    name: "Ludova",
    category: "Web",
    tagline: "Next-gen competitive esports suite, real-time LFG & Riot Games API platform.",
    period: "Jun 2026 - Present",
    link: "https://ludova.runasp.net",
    description:
      "A one-stop site for competitive gamers: live \"looking for group\" rooms, Riot and Steam stats, community tier lists, and shareable player cards. I built the backend, database, login and realtime layer, plus the Next.js interface in Arabic and English.",
    stats: "63 endpoints · 31 pages · 5 external integrations",
    statsHover: "endpoints: 63 · pages: 31 · integrations: 5",
    techStack: ["Next.js", ".NET", "SignalR", "SQL Server"],
    accentColor: "#F36849",
    engine:
      "Real-time SignalR matchmaking hubs (lfg-hub.ts), multi-region Riot Games API integration (LoL & Valorant) with automated rate-limiting, and Ping Radar diagnostics showing latency to 14 data centers.",
    surface:
      "Bilingual esports command center (AR/EN with full RTL/LTR support), interactive Gamer Card customizer (2.5x high-res PNG export), live Crosshair editor, and single-elimination tournament bracket engine.",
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
        caption: "Multi-Region Network Latency Tester",
      },
      {
        src: "/assets/harvest/projects/ludova/aim_trainer.webp",
        alt: "WebGL Micro Aim Trainer",
        caption: "Canvas-Driven Micro Aim Calibration",
      },
    ],
  },
  {
    id: "game-recommender",
    name: "Game Recommender",
    category: "Web",
    tagline: "Game discovery site that blends your favorites and summarizes Steam reviews with AI.",
    period: "2026",
    link: "https://game-recommender.runasp.net",
    description:
      "A site that recommends games similar to the ones you like, blends two to four favorites into one list, and summarizes Steam reviews with AI. I built the .NET API, the analytics layer and the React interface.",
    stats: "20 endpoints · 4 tables · 3 live data sources",
    statsHover: "endpoints: 20 · tables: 4 · live sources: 3",
    badge: "Team project",
    techStack: [".NET", "React", "Groq AI"],
    accentColor: "#DF4C66",
    engine:
      "The .NET API and analytics layer aggregate Steam data and review summaries.",
    surface:
      "Visual discovery flow with smooth tag selection, instant recommendation filtering, and contextual similarity score cards.",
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
    id: "qc-system",
    name: "QC.System",
    category: "Web",
    tagline: "Enterprise multi-tenant quality control & automated executive escalation platform.",
    period: "Sep 2026 - Present",
    link: "https://github.com/moaazali3",
    description:
      "A quality-control system for a group of marketing companies. A weekly 12-point audit turns into a score, open issues and reports. I built the backend, database, role-based access, and a React interface that updates in real time.",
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
  role: "Software Engineer & Systems Builder",
  statusBadge: "Active Builder • Open for High-Impact Roles",
  bioParagraph1:
    "I engineer full-stack systems with a focus on structured backend architecture, clean domain boundaries, and real-time data flows. On QC.System, I developed an Arabic-first, multi-tenant enterprise platform for four sister companies using demo data and a 4-layer Clean Architecture in ASP.NET Core and EF Core, incorporating SQL Server, SignalR for live updates, and role-based access control (RBAC).",
  bioParagraph2:
    "Across platforms and data tools, I built Ludova as a gaming hub and LFG platform integrating Steam and Riot APIs alongside a suite of in-browser tools, and FPL Scout as an AI advisor that syncs live FPL data into player and fixture analytics. On Game Recommender, I built the .NET API, the analytics layer and the React interface.",
  skillsLine:
    ".NET / C# • ASP.NET Core • EF Core • SQL Server • React + TypeScript • Flutter • SignalR • Power BI • Docker",
  education:
    "BSc Computer Science & Statistics · Ain Shams University · 2026",
  stats: [
    { value: "6", label: "projects" },
    { value: "3", label: "live products" },
    { value: "14", label: "data centers (Ludova Ping Radar)" },
    { value: "112", label: "automated tests (FPL Scout)" },
  ],
};

/**
 * Lab experiments and side projects
 */
export const LAB_ITEMS: LabItem[] = [
  {
    id: "cognodb",
    title: "CognoDB",
    category: "All",
    tagline: "Interactive capability dependency graph and skill-gap tracer.",
    description:
      "Graph traversal system mapping multi-node capability trees, dependency precedence, and market alignment vectors.",
    techStack: ["TypeScript", "Next.js", "D3.js", "Neo4j / Graph", "Tailwind CSS"],
    image: {
      src: "/assets/harvest/projects/cognodb/01-graph-roadmap.webp",
      alt: "CognoDB Knowledge Graph Roadmap",
      caption: "Interactive Dependency Graph Roadmap",
    },
    gallery: [
      {
        src: "/assets/harvest/projects/cognodb/01-graph-roadmap.webp",
        alt: "Graph Roadmap",
        caption: "Capability Tree & Node Traversal",
      },
      {
        src: "/assets/harvest/projects/cognodb/02-node-dependency-inspection.webp",
        alt: "Node Dependency Inspector",
        caption: "Precedence Inspection",
      },
      {
        src: "/assets/harvest/projects/cognodb/03-role-path-tracing.webp",
        alt: "Role Path Tracer",
        caption: "Path Tracing Engine",
      },
      {
        src: "/assets/harvest/projects/cognodb/04-skill-gap-analyzer.webp",
        alt: "Skill Gap Matrix",
        caption: "Market Alignment Radar",
      },
    ],
  },
  {
    id: "atelier",
    title: "Atelier",
    category: "All",
    tagline: "Luxury commerce interface with sub-100ms micro-state transitions.",
    description:
      "High-end product showcase built around fluid motion physics, dynamic product dissection, and zero-layout-shift catalog transitions.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Stripe"],
    image: {
      src: "/assets/harvest/projects/atelier/atelier_main.webp",
      alt: "Atelier Luxury Commerce Experience",
      caption: "Precision Luxury Product Architecture",
    },
    gallery: [
      {
        src: "/assets/harvest/projects/atelier/atelier_main.webp",
        alt: "Main Experience",
        caption: "Catalog Surface",
      },
      {
        src: "/assets/harvest/projects/atelier/atelier_detail.webp",
        alt: "Detail Anatomy",
        caption: "Product Anatomy Inspector",
      },
    ],
  },
  {
    id: "factory",
    title: "Factory OS",
    category: "All",
    tagline: "Real-time plant telemetry and sensor monitoring dashboard.",
    description:
      "Machinery telemetry client receiving dense OPC-UA sensor streams with threshold alerts and deterministic canvas rendering.",
    techStack: ["React", "TypeScript", "WebSocket", "Canvas API", "Tailwind CSS"],
    image: {
      src: "/assets/harvest/projects/factory/factory_system_ui.webp",
      alt: "Factory OS Real-Time Machinery UI",
      caption: "Plant Line Telemetry & Machine Gauges",
    },
    gallery: [
      {
        src: "/assets/harvest/projects/factory/factory_system_ui.webp",
        alt: "Machine UI",
        caption: "Line Gauges & Status",
      },
      {
        src: "/assets/harvest/projects/factory/factory_system_ops.webp",
        alt: "Operations Dashboard",
        caption: "Operations Telemetry",
      },
    ],
  },
  {
    id: "sales-analytics-dashboard",
    title: "Sales Intelligence",
    category: "Data",
    tagline: "Interactive executive sales intelligence dashboard.",
    description:
      "End-to-end sales analytics pipeline with KPI tracking, revenue forecasting, and customer cohort analysis. Awarded 'Best Project' from DEPI (Digital Egypt Pioneers Initiative).",
    techStack: ["Power BI", "DAX", "SQL", "Excel"],
    award: "Best Project Award - DEPI",
    image: {
      src: "/assets/harvest/projects/sales/sales_dashboard.webp",
      alt: "Sales Data Analytics Dashboard · Power BI",
      caption: "Power BI · DEPI Best Project award",
    },
    gallery: [
      {
        src: "/assets/harvest/projects/sales/sales_dashboard.webp",
        alt: "Sales Data Analytics Dashboard · Power BI",
        caption: "Power BI · DEPI Best Project award",
      },
    ],
  },
  {
    id: "gamer-cards",
    title: "Gamer Cards",
    category: "Web",
    tagline: "Player statistics visualizer and dynamic shareable stat cards.",
    description:
      "Generates shareable custom visual stat cards based on live gaming API data, competitive ranks, and combat scores.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
    image: {
      src: "/assets/harvest/projects/ludova/gamercard.webp",
      alt: "Dynamic Gamer Card Generator",
      caption: "Custom Shareable Player Identity Card",
    },
  },
  {
    id: "mediconnect",
    title: "MediConnect",
    category: "Mobile",
    tagline: "Hospital management system for scheduling, patient records, and clinical workflows.",
    description:
      "Graduation project, team of four. I built the Flutter app's API integration and core logic, including login with automatic token refresh. UI was shared with two teammates; the ASP.NET Core backend was built by Youssef Ahmed.",
    techStack: [".NET", "ASP.NET Core", "Flutter", "C#", "Dart"],
    image: {
      src: "/assets/harvest/projects/qc/qc_landing.webp",
      alt: "MediConnect Healthcare Platform",
      caption: "Clinical Portal & Telehealth Interface",
    },
  },
  {
    id: "medication-reminder",
    title: "Medication Reminder App",
    category: "Mobile",
    tagline: "Cross-platform mobile dosage scheduler and adherence tracker.",
    description:
      "Mobile utility providing localized push notifications, prescription schedule tracking, and medication inventory management.",
    techStack: ["Flutter", "Dart", "SQLite", "Local Notifications"],
    image: {
      src: "/assets/harvest/projects/fpl/fpl_screen_1.webp",
      alt: "Medication Reminder Mobile App",
      caption: "Mobile Dosage Scheduling Interface",
    },
  },
];

/**
 * Contact and profile links
 */
export const CONTACT_INFO: ContactInfo = {
  email: "moaazali3@gmail.com",
  phone: "+20 106 705 3948",
  github: "https://github.com/moaazali3",
  linkedin: "https://linkedin.com/in/moaz-ali-ali",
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

