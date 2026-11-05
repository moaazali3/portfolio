/**
 * Site content used by both the 3D portfolio and the Simple version.
 */

export interface ProjectMedia {
  src: string;
  alt: string;
  caption?: string;
  isPrimary?: boolean;
}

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
  logoSrc?: string;
  primaryImage: ProjectMedia;
  gallery: ProjectMedia[];
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface MotionShowreelItem {
  id: string;
  title: string;
  tag: string;
  videoSrc: string;
  posterSrc?: string;
  description: string;
}

export interface AboutContent {
  portraitPath: string;
  name: string;
  role: string;
  statusBadge: string;
  bioParagraph1: string;
  bioParagraph2: string;
  skillsLine: string;
  stats: AboutStat[];
  showreel: MotionShowreelItem[];
  statementPrimary?: string;
  statementSecondary?: string;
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
    engine:
      "High-throughput data ingestion for defect events with sub-second stream validation and zero data loss during network hiccups.",
    surface:
      "High-contrast industrial dark interface using status-based visual feedback (#2ECC71 for passed QC), dense telemetry tables, and station drilldowns.",
    primaryImage: {
      src: "/assets/harvest/projects/qc/qc_homepage.webp",
      alt: "QC.System Real-Time Industrial Defect Monitoring Dashboard",
      caption: "Station Overview & Real-Time Defect Telemetry",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/qc/qc_homepage.webp",
        alt: "QC.System Defect Monitoring Dashboard",
        caption: "Primary Telemetry Dashboard",
      },
      {
        src: "/assets/harvest/projects/qc/qc_landing.webp",
        alt: "QC Inspector Pipeline Stations",
        caption: "Multi-Station Quality Inspection Overview",
      },
      {
        src: "/assets/harvest/projects/qc/qc_login.webp",
        alt: "Station Authentication Interface",
        caption: "Operator Access & Audit Terminal",
      },
    ],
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
    engine:
      "Normalized relational graph mapping across game IDs, player sessions, and automated background score aggregation.",
    surface:
      "Responsive dark-theme dashboard with micro-interactions, responsive grid layouts, and tactile card hover states.",
    logoSrc: "/assets/harvest/brand/ludova_logo.png",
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
    id: "fpl-scout",
    name: "FPL Scout",
    tagline: "Predictive scouting and analytical decision engine for Fantasy Premier League.",
    period: "2023",
    link: "https://github.com/moaazali3",
    description:
      "Scouting intelligence engine syncing 600+ Premier League players with fixture difficulty rankings, expected points (xP), price changes, and historical form models.",
    techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "Pandas", "PostgreSQL"],
    engine:
      "Automated cron-based synchronization of 600+ players and weekly fixtures, parsing delta changes to compute xG/xA trends.",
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
        src: "/assets/harvest/projects/fpl/fpl_radar_analytics.png",
        alt: "Player Metric Evaluation Radar",
        caption: "Underlying Statistical Radar & Form Evaluation",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_squad_planner.png",
        alt: "Squad Planner & Roster Optimization",
        caption: "Automated Bench Rotation & Transfer Planner",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_vulnerability_heatmap.png",
        alt: "Defensive Vulnerability Pitch Heatmap",
        caption: "Pitch Flank Vulnerability & Space Heatmap",
      },
      {
        src: "/assets/harvest/projects/fpl/fpl_tactics_en.jpg",
        alt: "Tactical Formation & Expected Threat Overlay",
        caption: "Expected Threat (xT) & Tactical Lineups",
      },
    ],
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
    engine:
      "Cosine similarity matrices and vectorized tag embeddings pre-indexed for sub-50ms recommendation responses.",
    surface:
      "Visual discovery flow with smooth tag selection, instant recommendation filtering, and contextual similarity score cards.",
    primaryImage: {
      src: "/assets/harvest/projects/recommender/ai_game_recommender.webp",
      alt: "Neural Game Discovery Engine Interface",
      caption: "Vectorized Content-Based Recommendation Flow",
      isPrimary: true,
    },
    gallery: [
      {
        src: "/assets/harvest/projects/recommender/ai_game_recommender.webp",
        alt: "AI Game Recommender Platform",
        caption: "Vectorized Discovery Engine Flow",
      },
      {
        src: "/assets/harvest/projects/recommender/game_rec_ai_1.webp",
        alt: "Embedding Cluster Similarity Metrics",
        caption: "Cosine Similarity Matrices & Tag Embeddings",
      },
      {
        src: "/assets/harvest/projects/recommender/game_rec_ai_2.webp",
        alt: "Contextual Game Match Scoring",
        caption: "Personalized Discovery Recommendations",
      },
    ],
  },
];

/**
 * Configurable single source of truth for the About section portrait.
 * Replace this path with any new portrait or headshot to update across the site.
 */
export const ABOUT_PORTRAIT_PATH = "/assets/harvest/portrait/moaaz_portrait_hd.jpg";

/**
 * Compact motion engineering benchmark showreel items.
 */
export const ABOUT_SHOWREEL: MotionShowreelItem[] = [
  {
    id: "motion-micro-interactions",
    title: "Tactile Interaction System",
    tag: "Micro-Interactions",
    videoSrc: "/assets/harvest/video/click_motion_demo.mp4",
    posterSrc: "/assets/harvest/video/frames/frame_30.jpg",
    description: "Physics-modeled pointer feedback, reactive spring bounds, and deterministic state transitions.",
  },
  {
    id: "motion-camera-glide",
    title: "Spatial Camera Glides",
    tag: "Motion Dynamics",
    videoSrc: "/assets/harvest/video/transition_motion_demo.mp4",
    posterSrc: "/assets/harvest/video/frames/frame_70.jpg",
    description: "Multi-axis viewport damping, arched token-to-token focus journeys, and responsive easing curves.",
  },
];

/**
 * About section statistics, bio narrative, and identity statements
 */
export const ABOUT_CONTENT: AboutContent = {
  portraitPath: ABOUT_PORTRAIT_PATH,
  name: "Moaaz Ali",
  role: "Software Engineer & Systems Builder",
  statusBadge: "Active Builder • Open for High-Impact Roles",
  bioParagraph1:
    "I engineer full-stack systems from the data pipeline up to the rendering layer. My work spans high-throughput industrial telemetry in QC.System, automated sports analytics engines in FPL Scout, and graph-modeled platforms in Ludova and CognoDB — always prioritizing deterministic architectures, sub-millisecond query performance, and resilient backend pipelines.",
  bioParagraph2:
    "I believe mission-critical software should feel as sharp and tactile as precision hardware. Whether authoring WebGL canvases in Three.js, structuring micro-interaction physics, or tuning distributed services in Node, Python, and PostgreSQL, I build products that are fast, dependable, and architected to scale.",
  skillsLine:
    "Full-Stack Architecture • High-Throughput Engines • WebGL & Three.js • Distributed Systems • Python & TypeScript",
  stats: [
    { value: "6+", label: "Architected Systems" },
    { value: "4", label: "Flagship Products" },
    { value: "sub-50ms", label: "Query Targets" },
    { value: "600+", label: "Telemetry Entities" },
  ],
  showreel: ABOUT_SHOWREEL,
  statementPrimary:
    "I engineer full-stack systems from the data pipeline up to the rendering layer, prioritizing deterministic architectures and sub-millisecond query performance.",
  statementSecondary:
    "Whether authoring WebGL canvases in Three.js or tuning distributed services in Node, Python, and PostgreSQL, I build products that are fast and architected to scale.",
};

/**
 * Lab experiments and side projects
 */
export const LAB_ITEMS: LabItem[] = [
  {
    id: "cognodb",
    title: "CognoDB",
    category: "Graph Engine & Knowledge Architecture",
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
    category: "Commerce Architecture",
    tagline: "Luxury commerce interface with sub-100ms micro-state transitions.",
    description:
      "High-end product showcase built around fluid motion physics, dynamic product dissection, and zero-layout-shift catalog transitions.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Stripe"],
    image: {
      src: "/assets/harvest/projects/atelier/atelier_main.png",
      alt: "Atelier Luxury Commerce Experience",
      caption: "Precision Luxury Product Architecture",
    },
    gallery: [
      {
        src: "/assets/harvest/projects/atelier/atelier_main.png",
        alt: "Main Experience",
        caption: "Catalog Surface",
      },
      {
        src: "/assets/harvest/projects/atelier/atelier_detail.png",
        alt: "Detail Anatomy",
        caption: "Product Anatomy Inspector",
      },
    ],
  },
  {
    id: "factory",
    title: "Factory OS",
    category: "Industrial Telemetry Spike",
    tagline: "Real-time plant telemetry and sensor monitoring dashboard.",
    description:
      "Machinery telemetry client receiving dense OPC-UA sensor streams with threshold alerts and deterministic canvas rendering.",
    techStack: ["React", "TypeScript", "WebSocket", "Canvas API", "Tailwind CSS"],
    image: {
      src: "/assets/harvest/projects/factory/factory_system_ui.png",
      alt: "Factory OS Real-Time Machinery UI",
      caption: "Plant Line Telemetry & Machine Gauges",
    },
    gallery: [
      {
        src: "/assets/harvest/projects/factory/factory_system_ui.png",
        alt: "Machine UI",
        caption: "Line Gauges & Status",
      },
      {
        src: "/assets/harvest/projects/factory/factory_system_ops.png",
        alt: "Operations Dashboard",
        caption: "Operations Telemetry",
      },
    ],
  },
  {
    id: "sales-analytics-dashboard",
    title: "Sales Intelligence",
    category: "Business Intelligence",
    tagline: "Interactive executive sales intelligence dashboard.",
    description:
      "End-to-end sales analytics pipeline with KPI tracking, revenue forecasting, and customer cohort analysis. Awarded 'Best Project' from DEPI (Digital Egypt Pioneers Initiative).",
    techStack: ["Power BI", "DAX", "SQL", "Excel"],
    award: "Best Project Award - DEPI",
    image: {
      src: "/assets/harvest/projects/qc/qc_landing.webp",
      alt: "Executive Sales Intelligence Analytics",
      caption: "Cohort & Revenue Forecasting Dashboard",
    },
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

