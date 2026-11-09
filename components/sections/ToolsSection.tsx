import React from "react";
import Reveal from "@/components/Reveal";

interface ToolCategory {
  title: string;
  description: string;
  items: string[];
}

const TOOL_CATEGORIES: ToolCategory[] = [
  {
    title: "Core Languages",
    description: "Type-safe system & script languages",
    items: ["C#", "TypeScript", "JavaScript", "Python", "SQL", "Dart"],
  },
  {
    title: "Backend & Concurrency",
    description: "Clean Architectures & real-time pipelines",
    items: [".NET / ASP.NET Core", "EF Core", "SignalR", "Node.js", "Express", "FastAPI", "RESTful Architecture"],
  },
  {
    title: "Frontend & UI Systems",
    description: "Component architectures & 3D runtimes",
    items: ["Next.js (App Router)", "React 19", "Three.js / R3F", "Flutter", "Tailwind CSS", "GSAP", "HTML5 Canvas"],
  },
  {
    title: "Data & Persistence",
    description: "Relational, document, and analytics stores",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "SQLite", "Power BI / DAX", "Scikit-Learn"],
  },
  {
    title: "Tooling & Environment",
    description: "Development workflow & containerization",
    items: ["Git / GitHub", "Docker", "Linux CLI", "Vite", "Turbopack", "Postman"],
  },
];

export default function ToolsSection() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      style={{
        width: "100%",
        borderBottom: "1px solid var(--border-dim)",
        backgroundColor: "var(--bg)",
        padding: "clamp(80px, 10vw, 140px) clamp(16px, 4vw, var(--space-xl))",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(36px, 6vw, 56px)",
        }}
      >
        {/* Section Header */}
        <Reveal>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "monospace",
                fontSize: "var(--text-xs)",
                color: "var(--accent)",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              <span>// 03</span>
              <span style={{ color: "var(--text-dim)" }}>:</span>
              <span>CAPABILITIES</span>
            </div>
            <h2
              id="tools-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.5px",
              }}
            >
              Technologies &amp; Systems Stack
            </h2>
          </div>
        </Reveal>

        {/* Compact Tool Categories Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "20px",
          }}
        >
          {TOOL_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.title} delay={idx * 80}>
              <div
                style={{
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  height: "100%",
                  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.02)",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#0F172A",
                      marginBottom: "4px",
                    }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#64748B",
                      fontFamily: "monospace",
                    }}
                  >
                    {cat.description}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "auto",
                  }}
                >
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontSize: "12px",
                        fontFamily: "monospace",
                        color: "#1E293B",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E2E8F0",
                        padding: "5px 12px",
                        borderRadius: "4px",
                        letterSpacing: "0.2px",
                        fontWeight: 500,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
