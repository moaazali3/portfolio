import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  PROJECTS,
  LAB_ITEMS,
  ABOUT_CONTENT,
  CONTACT_INFO,
  Project,
  LabItem,
} from "@/content/projects";

export const metadata: Metadata = {
  title: "Moaaz Ali | Software Engineer (.NET Backend & Full-Stack) · Accessible Version",
  description:
    "Fast, accessible portfolio of Moaaz Ali. Software Engineer specializing in .NET backend architectures, Clean Architecture, real-time telemetry, and high-performance full-stack systems.",
  openGraph: {
    title: "Moaaz Ali · Software Engineer | Accessible Version",
    description:
      "Software Engineer. I build the whole product, from the engine to the surface. Projects across .NET, TypeScript, Python, and cloud databases.",
    images: ["/assets/harvest/projects/qc/qc_homepage.webp"],
  },
};

export default function SimplePage() {
  // Group all projects and lab spikes into categories: Web, Mobile, Data
  const webProjects = [
    ...PROJECTS.filter((p) => p.category === "Web"),
    ...LAB_ITEMS.filter((l) => l.category === "Web"),
  ];

  const mobileProjects = [
    ...PROJECTS.filter((p) => p.category === "Mobile"),
    ...LAB_ITEMS.filter((l) => l.category === "Mobile"),
  ];

  const dataProjects = [
    ...PROJECTS.filter((p) => p.category === "Data"),
    ...LAB_ITEMS.filter((l) => l.category === "Data" || l.id === "cognodb"),
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        minHeight: "100vh",
        fontFamily: "var(--font-body), sans-serif",
        lineHeight: 1.6,
        padding: "clamp(20px, 4vw, 48px) clamp(16px, 5vw, 64px)",
      }}
    >
      {/* Top Navigation Bar for Simple Version */}
      <header
        style={{
          maxWidth: "1080px",
          margin: "0 auto 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          paddingBottom: "24px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            aria-hidden="true"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "30px",
              height: "30px",
              borderRadius: "7px",
              backgroundColor: "#F0FDF4",
              border: "1px solid #A7F3D0",
              fontFamily: "var(--font-display)",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "-0.5px",
              lineHeight: 1,
              color: "var(--text)",
            }}
          >
            M<span style={{ color: "var(--accent)" }}>A</span>
          </span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "14px",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Moaaz Ali
          </span>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "var(--font-mono)",
              color: "var(--accent)",
              border: "1px solid var(--accent)",
              padding: "2px 6px",
              borderRadius: "2px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Simple Mode
          </span>
        </div>

        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "var(--accent)",
            textDecoration: "none",
            fontSize: "12px",
            fontFamily: "var(--font-mono)",
            letterSpacing: "1px",
            padding: "8px 14px",
            backgroundColor: "var(--surface)",
            border: "1px solid var(--accent)",
            borderRadius: "4px",
            transition: "background-color 0.2s",
          }}
        >
          <span>←</span>
          <span>Back to portfolio</span>
        </Link>
      </header>

      {/* Main Content Area */}
      <main style={{ maxWidth: "1080px", margin: "0 auto" }}>
        {/* HERO SECTION */}
        <section
          aria-labelledby="hero-heading"
          style={{
            marginBottom: "clamp(48px, 8vh, 80px)",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "4px 12px",
              borderRadius: "999px",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              fontSize: "11px",
              letterSpacing: "1px",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
              color: "var(--accent)",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "var(--live)",
              }}
            />
            <span>.NET Backend &amp; Full-Stack Systems</span>
          </div>

          <h1
            id="hero-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 6vw, 68px)",
              lineHeight: 1.05,
              textTransform: "uppercase",
              margin: "0 0 16px",
              color: "var(--text)",
            }}
          >
            Moaaz Ali
          </h1>

          <p
            style={{
              fontSize: "clamp(18px, 2.5vw, 24px)",
              color: "var(--text)",
              fontWeight: 500,
              maxWidth: "46ch",
              marginBottom: "20px",
              lineHeight: 1.4,
            }}
          >
            Software Engineer. I build the whole product, from the engine to the surface.
          </p>

          <p
            style={{
              fontSize: "15px",
              color: "var(--text-dim)",
              maxWidth: "62ch",
              marginBottom: "28px",
            }}
          >
            Specializing in high-throughput .NET backend architectures, Clean Architecture,
            domain-driven design, and interactive responsive systems across TypeScript, React, and Python.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href="#web-projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--web)",
                color: "var(--web)",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.5px",
              }}
            >
              <span>↓</span>
              <span>Web ({webProjects.length})</span>
            </a>

            <a
              href="#mobile-projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--mobile)",
                color: "var(--mobile)",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.5px",
              }}
            >
              <span>↓</span>
              <span>Mobile ({mobileProjects.length})</span>
            </a>

            <a
              href="#data-projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--data)",
                color: "var(--data)",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.5px",
              }}
            >
              <span>↓</span>
              <span>Data ({dataProjects.length})</span>
            </a>

            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-dim)",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.5px",
              }}
            >
              <span>↓</span>
              <span>Contact</span>
            </a>
          </div>
        </section>

        {/* ABOUT & METRICS */}
        <section
          aria-labelledby="about-heading"
          style={{
            marginBottom: "clamp(48px, 8vh, 80px)",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <h2
            id="about-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px, 3.5vw, 32px)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: "20px",
              color: "var(--text)",
            }}
          >
            About &amp; Engineering Philosophy
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
              marginBottom: "32px",
            }}
          >
            {ABOUT_CONTENT.stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "16px 20px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "32px",
                    color: "var(--accent)",
                    lineHeight: 1,
                    marginBottom: "6px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-dim)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: "78ch", marginBottom: "24px" }}>
            <p style={{ fontSize: "15px", color: "var(--text)", marginBottom: "16px", lineHeight: 1.7 }}>
              {ABOUT_CONTENT.bioParagraph1}
            </p>
            <p style={{ fontSize: "15px", color: "var(--text-dim)", lineHeight: 1.7 }}>
              {ABOUT_CONTENT.bioParagraph2}
            </p>
          </div>

          <div
            style={{
              padding: "16px 20px",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--accent)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Primary Stack
            </span>
            <div style={{ fontSize: "13px", fontFamily: "var(--font-mono)", color: "var(--text)" }}>
              {ABOUT_CONTENT.skillsLine}
            </div>

            <div
              style={{
                marginTop: "12px",
                paddingTop: "12px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Education
              </span>
              <div
                style={{
                  fontSize: "13px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-dim)",
                }}
              >
                {ABOUT_CONTENT.education}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section aria-label="Portfolio Projects Catalog">
          {/* 1. WEB PROJECTS */}
          <div
            id="web-projects"
            style={{
              marginBottom: "56px",
              scrollMarginTop: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "var(--web)",
                  boxShadow: "0 0 8px var(--web)",
                }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "24px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Web Systems &amp; Platforms ({webProjects.length})
              </h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {webProjects.map((item) => (
                <ProjectCard key={item.id} item={item} categoryColor="var(--web)" />
              ))}
            </div>
          </div>

          {/* 2. MOBILE PROJECTS */}
          <div
            id="mobile-projects"
            style={{
              marginBottom: "56px",
              scrollMarginTop: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "var(--mobile)",
                  boxShadow: "0 0 8px var(--mobile)",
                }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "24px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Mobile Applications ({mobileProjects.length})
              </h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {mobileProjects.map((item) => (
                <ProjectCard key={item.id} item={item} categoryColor="var(--mobile)" />
              ))}
            </div>
          </div>

          {/* 3. DATA & ANALYTICS PROJECTS */}
          <div
            id="data-projects"
            style={{
              marginBottom: "56px",
              scrollMarginTop: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "var(--data)",
                  boxShadow: "0 0 8px var(--data)",
                }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "24px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Data &amp; Analytics Intelligence ({dataProjects.length})
              </h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {dataProjects.map((item) => (
                <ProjectCard key={item.id} item={item} categoryColor="var(--data)" />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          style={{
            marginTop: "64px",
            paddingTop: "40px",
            borderTop: "1px solid var(--border)",
            scrollMarginTop: "24px",
          }}
        >
          <h2
            id="contact-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px, 3.5vw, 32px)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: "12px",
              color: "var(--text)",
            }}
          >
            Contact &amp; Networks
          </h2>

          <p style={{ fontSize: "15px", color: "var(--text-dim)", maxWidth: "56ch", marginBottom: "28px" }}>
            Available for software engineering roles focused on backend architecture, .NET systems,
            or high-performance full-stack applications.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "40px",
            }}
          >
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--accent)",
                color: "var(--accent)",
                borderRadius: "4px",
                fontSize: "13px",
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                textDecoration: "none",
                letterSpacing: "0.5px",
              }}
            >
              <span>Email:</span>
              <span style={{ color: "var(--text)" }}>{CONTACT_INFO.email}</span>
            </a>

            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                borderRadius: "4px",
                fontSize: "13px",
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                textDecoration: "none",
                letterSpacing: "0.5px",
              }}
            >
              <span>GitHub ↗</span>
            </a>

            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                borderRadius: "4px",
                fontSize: "13px",
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                textDecoration: "none",
                letterSpacing: "0.5px",
              }}
            >
              <span>LinkedIn ↗</span>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
              aria-label={`Call ${CONTACT_INFO.phone}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                borderRadius: "4px",
                fontSize: "13px",
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                textDecoration: "none",
                letterSpacing: "0.5px",
              }}
            >
              <span>Phone: {CONTACT_INFO.phone}</span>
            </a>
          </div>

          <div
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-mono)",
              color: "var(--text-dim)",
              paddingTop: "24px",
              borderTop: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <span>Location: {CONTACT_INFO.location}</span>
            <span>Moaaz Ali • Software Engineer</span>
          </div>
        </section>
      </main>
    </div>
  );
}

/**
 * Reusable accessible project card component
 */
function ProjectCard({
  item,
  categoryColor,
}: {
  item: Project | LabItem;
  categoryColor: string;
}) {
  const isFlagship = "engine" in item;
  const title = "name" in item ? item.name : item.title;
  const link = "link" in item && item.link ? item.link : "https://github.com/moaazali3";
  const linkLabel = link.includes("github.com") ? "View Source" : "View Live";

  return (
    <article
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        padding: "clamp(20px, 3vw, 32px)",
        boxShadow: "0 4px 16px rgba(15, 23, 42, 0.06)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "6px",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                color: categoryColor,
                backgroundColor: `${categoryColor}18`,
                border: `1px solid ${categoryColor}40`,
                padding: "2px 8px",
                borderRadius: "2px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              {item.category || "PROJECT"}
            </span>

            {"period" in item && (
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-dim)",
                }}
              >
                {item.period}
              </span>
            )}

            {"award" in item && item.award && (
              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent)",
                  backgroundColor: "rgba(5, 150, 105, 0.12)",
                  border: "1px solid var(--accent)",
                  padding: "2px 8px",
                  borderRadius: "2px",
                  fontWeight: 600,
                }}
              >
                ★ {item.award}
              </span>
            )}
          </div>

          <h4
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(20px, 2.5vw, 26px)",
              color: "var(--text)",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            {title}
          </h4>
        </div>

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "12px",
            fontFamily: "var(--font-mono)",
            fontWeight: 600,
            color: categoryColor,
            textDecoration: "none",
            borderBottom: `1px solid ${categoryColor}`,
            paddingBottom: "2px",
          }}
        >
          <span>{linkLabel} ↗</span>
        </a>
      </div>

      <p
        style={{
          fontSize: "15px",
          color: "var(--text)",
          fontWeight: 500,
          margin: 0,
          lineHeight: 1.5,
        }}
      >
        {item.tagline}
      </p>

      <p
        style={{
          fontSize: "14px",
          color: "var(--text-dim)",
          margin: 0,
          lineHeight: 1.6,
        }}
      >
        {item.description}
      </p>

      {/* Flagship: Problem & Backend Architecture Decision */}
      {isFlagship && "engine" in item && (
        <div
          style={{
            backgroundColor: "var(--surface-2)",
            borderLeft: `3px solid ${categoryColor}`,
            padding: "12px 16px",
            borderRadius: "0 4px 4px 0",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: categoryColor,
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "4px",
              fontWeight: 700,
            }}
          >
            Problem Solved &amp; Architectural Decision
          </span>
          <p style={{ fontSize: "13px", color: "var(--text)", margin: 0, lineHeight: 1.55 }}>
            {item.engine}
          </p>
        </div>
      )}

      {/* Flagship: UI & Surface Decision */}
      {isFlagship && "surface" in item && (
        <div
          style={{
            backgroundColor: "var(--surface-2)",
            borderLeft: "3px solid var(--border)",
            padding: "12px 16px",
            borderRadius: "0 4px 4px 0",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "var(--text-dim)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "4px",
              fontWeight: 700,
            }}
          >
            Interface &amp; Interaction Engineering
          </span>
          <p style={{ fontSize: "13px", color: "var(--text-dim)", margin: 0, lineHeight: 1.55 }}>
            {item.surface}
          </p>
        </div>
      )}

      {/* Tech Stack Badges */}
      <div>
        <span
          style={{
            display: "block",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            color: "var(--text-dim)",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "8px",
          }}
        >
          Tech Stack
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {item.techStack.map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--text)",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "3px 8px",
                borderRadius: "3px",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
