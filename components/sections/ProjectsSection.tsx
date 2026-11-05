import React from "react";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/content/projects";

const PROJECT_ACCENTS: Record<string, string> = {
  "qc-system": "#2ECC71",
  ludova: "#5C6BC0",
  "fpl-scout": "#FF6A1F",
  "game-recommender": "#E67E22",
};

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        width: "100%",
        borderBottom: "1px solid var(--border-dim)",
        backgroundColor: "var(--bg)",
        padding: "clamp(80px, 10vw, 140px) var(--space-xl)",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(36px, 6vw, 64px)",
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
                color: "var(--ember)",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              <span>// 02</span>
              <span style={{ color: "var(--text-dim)" }}>:</span>
              <span>CASE STUDIES</span>
            </div>
            <h2
              id="projects-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.5px",
              }}
            >
              Featured Engineering Projects
            </h2>
          </div>
        </Reveal>

        {/* Detailed Projects List */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(32px, 5vw, 48px)",
          }}
        >
          {PROJECTS.map((project, idx) => {
            const accent = PROJECT_ACCENTS[project.id] || "var(--ember)";
            const formattedIndex = String(idx + 1).padStart(2, "0");

            return (
              <Reveal key={project.id} delay={idx * 100}>
                <article
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.015)",
                    border: "1px solid var(--border-dim)",
                    borderRadius: "4px",
                    padding: "clamp(24px, 4vw, 44px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "24px",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s, background-color 0.25s",
                  }}
                >
                  {/* Subtle Accent Glow Indicator */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "4px",
                      height: "100%",
                      backgroundColor: accent,
                    }}
                  />

                  {/* Top Bar: Index, Period, Live Link */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        fontFamily: "monospace",
                        fontSize: "var(--text-xs)",
                        color: "var(--text-dim)",
                        letterSpacing: "1px",
                      }}
                    >
                      <span style={{ color: accent, fontWeight: 700 }}>
                        {formattedIndex}
                      </span>
                      <span>/</span>
                      <span>{project.period}</span>
                    </div>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      data-magnetic
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 14px",
                        fontSize: "var(--text-xs)",
                        fontFamily: "monospace",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        color: "#FFFFFF",
                        backgroundColor: `${accent}1F`,
                        border: `1px solid ${accent}66`,
                        borderRadius: "2px",
                        textDecoration: "none",
                        transition: "background-color 0.2s, border-color 0.2s",
                      }}
                    >
                      <span>View Code</span>
                      <span>↗</span>
                    </a>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(22px, 3vw, 30px)",
                        fontWeight: 600,
                        color: "var(--text)",
                        marginBottom: "8px",
                      }}
                    >
                      {project.name}
                    </h3>
                    <p
                      style={{
                        fontSize: "clamp(14px, 1.3vw, 16px)",
                        color: accent,
                        fontFamily: "monospace",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {project.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "clamp(15px, 1.4vw, 16px)",
                      lineHeight: 1.7,
                      color: "var(--text)",
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Architectural Breakdown (Engine & Surface) */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
                      gap: "20px",
                      padding: "20px",
                      backgroundColor: "rgba(0, 0, 0, 0.25)",
                      border: "1px solid rgba(255, 255, 255, 0.04)",
                      borderRadius: "2px",
                    }}
                  >
                    <div>
                      <h4
                        style={{
                          fontSize: "var(--text-xs)",
                          fontFamily: "monospace",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          color: "var(--text-dim)",
                          marginBottom: "8px",
                        }}
                      >
                        Architecture &amp; Engine
                      </h4>
                      <p
                        style={{
                          fontSize: "var(--text-sm)",
                          lineHeight: 1.6,
                          color: "var(--text)",
                        }}
                      >
                        {project.engine}
                      </p>
                    </div>

                    <div>
                      <h4
                        style={{
                          fontSize: "var(--text-xs)",
                          fontFamily: "monospace",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          color: "var(--text-dim)",
                          marginBottom: "8px",
                        }}
                      >
                        Interaction &amp; Surface
                      </h4>
                      <p
                        style={{
                          fontSize: "var(--text-sm)",
                          lineHeight: 1.6,
                          color: "var(--text)",
                        }}
                      >
                        {project.surface}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "var(--text-xs)",
                        fontFamily: "monospace",
                        color: "var(--text-dim)",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        marginRight: "4px",
                      }}
                    >
                      Stack:
                    </span>
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: "11px",
                          fontFamily: "monospace",
                          color: "var(--text)",
                          backgroundColor: "rgba(255, 255, 255, 0.04)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          padding: "4px 10px",
                          borderRadius: "2px",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
