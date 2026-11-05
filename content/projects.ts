/**
 * Site content used by both the 3D portfolio and the Simple version.
 */

export interface Project {
  id: string;
  name: string;
  tagline: string;
  period: string;
  link: string;
  description: string;
  techStack: string[];
  engine: string;  // Problem solved + hard backend/architectural decisions
  surface: string; // UI/UX design and interaction decisions
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutContent {
  stats: AboutStat[];
  statementPrimary: string;
  statementSecondary: string;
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
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
  location: string;
}

/**
 * Featured flagship projects
 */
export const PROJECTS: Project[] = [
  {
    id: "qc-system",
    name: "QC.System",
    tagline: "Industrial quality control and automated defect monitoring platform.",
    period: "2024",
    link: "https://github.com/moaazali3",
    description:
      "A real-time quality control telemetry platform designed for manufacturing pipelines. Tracks defect rates, line performance, and audit compliance across multiple active industrial stations.",
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    // TODO: Fill with your exact backend challenge, concurrency model, and architectural decisions
    engine:
      "Engine details (Problem + Backend decisions): High-throughput data ingestion for defect events with zero data loss during network hiccups.",
    // TODO: Fill with your design philosophy, color system, and rapid data-entry UI decisions
    surface:
      "Surface details (UI decisions): High-contrast industrial dark interface using status-based visual feedback (#2ECC71 for passed QC) and dense telemetry tables.",
  },
  {
    id: "ludova",
    name: "Ludova",
    tagline: "Interactive community and gaming analytics platform.",
    period: "2023 - 2024",
    link: "https://github.com/moaazali3",
    description:
      "A dynamic social gaming hub that aggregates play histories, performance stats, and community challenges into a centralized interactive dashboard.",
    techStack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    // TODO: Fill with your cache strategy, data modeling, or matchmaking engine details
    engine:
      "Engine details (Problem + Backend decisions): Normalized relational graph mapping across game IDs, player sessions, and automated background score aggregation.",
    // TODO: Fill with your motion design, layout structure, and player card interaction details
    surface:
      "Surface details (UI decisions): Responsive dark-theme dashboard with micro-interactions, responsive grid layouts, and tactile card hover states.",
  },
  {
    id: "fpl-scout",
    name: "FPL Scout",
    tagline: "Predictive scouting and analytical decision engine for Fantasy Premier League.",
    period: "2023",
    link: "https://github.com/moaazali3",
    description:
      "Scouting intelligence engine syncing 600+ Premier League players with fixture difficulty rankings, expected points (xP), price changes, and historical form models.",
    techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "Pandas", "PostgreSQL"],
    // TODO: Fill with your FPL API ingestion pipeline, cron sync schedules, and prediction algorithms
    engine:
      "Engine details (Problem + Backend decisions): Automated cron-based synchronization of 600+ players and weekly fixtures, parsing delta changes to compute xG/xA trends.",
    // TODO: Fill with your data visualization choices, sorting controls, and quick comparison views
    surface:
      "Surface details (UI decisions): Compact data-dense table with sorting filters, color-coded fixture difficulty indicators, and instant player comparison overlays.",
  },
  {
    id: "game-recommender",
    name: "Game Recommender",
    tagline: "Content-based algorithmic recommendation engine for game discovery.",
    period: "2023",
    link: "https://github.com/moaazali3",
    description:
      "Machine learning discovery engine that suggests personalized game titles based on gameplay mechanics, tag weighting, genre clusters, and user sentiment analysis.",
    techStack: ["Python", "Flask", "Scikit-Learn", "React", "TypeScript"],
    // TODO: Fill with vector similarity computation, TF-IDF / embeddings, and latency optimization
    engine:
      "Engine details (Problem + Backend decisions): Cosine similarity matrices and vectorized tag embeddings pre-indexed for sub-50ms recommendation responses.",
    // TODO: Fill with game discovery UI, recommendation sliders, and filtering cards
    surface:
      "Surface details (UI decisions): Visual discovery flow with smooth tag selection, instant recommendation filtering, and contextual similarity score cards.",
  },
];

/**
 * About section statistics and statements
 */
export const ABOUT_CONTENT: AboutContent = {
  stats: [
    { value: "6", label: "Projects Completed" },
    { value: "3", label: "Live Products" },
    { value: "10+", label: "Tools & Technologies" },
    { value: "600+", label: "Players Synced" },
  ],
  // TODO: Add your personalized background summary sentence
  statementPrimary:
    "I am a software engineer focused on building robust full-stack applications with resilient architectures and polished user experiences.",
  // TODO: Add your technical philosophy / engineering focus sentence
  statementSecondary:
    "From distributed backends and data pipelines to micro-interactions and smooth frontend rendering, I bridge the engine and the surface.",
};

/**
 * Lab experiments and side projects
 */
export const LAB_ITEMS: LabItem[] = [
  {
    id: "mediconnect",
    title: "MediConnect",
    category: "Graduation Project",
    tagline: "Comprehensive hospital management and patient telemetry system.",
    description:
      "Integrated healthcare platform connecting doctors, patients, and clinic labs with electronic health records (EHR) and appointment scheduling.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
  },
  {
    id: "medication-reminder",
    title: "Medication Reminder App",
    category: "Mobile Application",
    tagline: "Cross-platform mobile dosage scheduler and adherence tracker.",
    description:
      "Mobile utility providing localized push notifications, prescription schedule tracking, and medication inventory management.",
    techStack: ["Flutter", "Dart", "SQLite", "Local Notifications"],
  },
  {
    id: "gamer-cards",
    title: "Gamer Cards",
    category: "Interactive Tool",
    tagline: "Valorant player statistics visualizer and dynamic stat cards.",
    description:
      "Generates shareable custom visual stat cards based on live Valorant API data, competitive ranks, and combat scores.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
  },
  {
    id: "sales-analytics-dashboard",
    title: "Sales Data Analytics Dashboard",
    category: "Business Intelligence",
    tagline: "Interactive executive sales intelligence dashboard.",
    description:
      "End-to-end sales analytics pipeline with KPI tracking, revenue forecasting, and customer cohort analysis. Awarded 'Best Project' from DEPI (Digital Egypt Pioneers Initiative).",
    techStack: ["Power BI", "DAX", "SQL", "Excel"],
    award: "Best Project Award - DEPI",
  },
];

/**
 * Contact and profile links
 */
export const CONTACT_INFO: ContactInfo = {
  // TODO: Replace with your actual email address
  email: "moaaz.ali.dev@gmail.com",
  // TODO: Replace with your actual GitHub profile link
  github: "https://github.com/moaazali3",
  // TODO: Replace with your actual LinkedIn profile link
  linkedin: "https://linkedin.com/in/moaazali",
  location: "Cairo, Egypt",
};

