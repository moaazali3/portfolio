"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Architectural3DCube from "@/components/ui/Architectural3DCube";
import { ABOUT_CONTENT } from "@/content/projects";
import { playHoverTickSound } from "@/lib/audio";

export default function AboutSection() {
  const skillsList = ABOUT_CONTENT.skillsLine.split(" • ");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{
        width: "100%",
        borderBottom: "1px solid var(--border-dim)",
        backgroundColor: "var(--bg)",
        padding: "clamp(64px, 8vw, 110px) clamp(16px, 4vw, var(--space-xl))",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(40px, 6vw, 64px)",
        }}
      >
        {/* Section Monospace Header */}
        <Reveal>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "monospace",
              fontSize: "var(--text-xs)",
              color: "var(--ember)",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
            }}
          >
            <span>// 01</span>
            <span style={{ color: "var(--text-dim)" }}>:</span>
            <span>ABOUT &amp; SYSTEM ARCHITECT</span>
          </div>
        </Reveal>

        {/* Primary Layout: Portrait Anchor + Identity & Narrative Block */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "clamp(32px, 5vw, 64px)",
            alignItems: "start",
          }}
        >
          {/* Left Column: Portrait Anchor with Technical Workshop Treatment */}
          <Reveal delay={80}>
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "400px",
                margin: "0 auto",
              }}
            >
              {/* Outer Framed Card */}
              <div
                style={{
                  position: "relative",
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: "1px solid #E2E8F0",
                  backgroundColor: "#F8FAFC",
                  boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)",
                }}
              >
                {/* Technical Corner Brackets */}
                <div
                  style={{
                    position: "absolute",
                    top: "8px",
                    left: "8px",
                    width: "12px",
                    height: "12px",
                    borderTop: "2px solid var(--accent)",
                    borderLeft: "2px solid var(--accent)",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    width: "12px",
                    height: "12px",
                    borderTop: "2px solid var(--accent)",
                    borderRight: "2px solid var(--accent)",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "8px",
                    left: "8px",
                    width: "12px",
                    height: "12px",
                    borderBottom: "2px solid var(--accent)",
                    borderLeft: "2px solid var(--accent)",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "8px",
                    right: "8px",
                    width: "12px",
                    height: "12px",
                    borderBottom: "2px solid var(--accent)",
                    borderRight: "2px solid var(--accent)",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />

                {/* Portrait Image Container */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "3 / 4",
                    backgroundColor: "#F1F5F9",
                  }}
                >
                  <Image
                    src={ABOUT_CONTENT.portraitPath}
                    alt={ABOUT_CONTENT.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px)"
                    priority={false}
                    style={{
                      objectFit: "cover",
                      objectPosition: "center 15%",
                      filter: "contrast(1.02) saturate(1.02)",
                    }}
                  />

                  {/* Clean Contrast Gradient Overlay at Bottom */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.15) 35%, transparent 60%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Identity Label Overlay at bottom of portrait */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "16px",
                      right: "16px",
                      zIndex: 3,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: "11px",
                        letterSpacing: "1.5px",
                        color: "#94A3B8",
                        textTransform: "uppercase",
                      }}
                    >
                      System Architect
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "20px",
                        fontWeight: 600,
                        color: "#FFFFFF",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {ABOUT_CONTENT.name}
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Badge Pill with Architectural 3D Cube */}
              <div
                style={{
                  marginTop: "14px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  padding: "8px 14px",
                  backgroundColor: "#F0FDF4",
                  border: "1px solid #BBF7D0",
                  borderRadius: "8px",
                  width: "100%",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: "#16A34A",
                      boxShadow: "0 0 6px #16A34A",
                      display: "inline-block",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: "11px",
                      letterSpacing: "0.5px",
                      color: "#166534",
                      fontWeight: 700,
                      textTransform: "uppercase",
                    }}
                  >
                    {ABOUT_CONTENT.statusBadge}
                  </span>
                </div>
                <Architectural3DCube size="sm" />
              </div>
            </div>
          </Reveal>

          {/* Right Column: Narrative, Core Bio, and Specializations */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-xl)",
            }}
          >
            {/* Name & Role Headline */}
            <Reveal delay={120}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--text-dim)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                  }}
                >
                  // Engine to Surface
                </span>
                <h2
                  id="about-heading"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(30px, 4.5vw, 48px)",
                    fontWeight: 600,
                    lineHeight: 1.15,
                    letterSpacing: "-0.5px",
                    color: "var(--text)",
                    margin: 0,
                  }}
                >
                  {ABOUT_CONTENT.name}
                  <span
                    style={{
                      display: "block",
                      fontSize: "clamp(16px, 2.2vw, 21px)",
                      fontWeight: 400,
                      color: "var(--ember)",
                      marginTop: "8px",
                      letterSpacing: "0.2px",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {ABOUT_CONTENT.role}
                  </span>
                </h2>
              </div>
            </Reveal>

            {/* Structured 2-Paragraph Bio */}
            <Reveal delay={180}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  fontSize: "clamp(15px, 1.35vw, 17px)",
                  lineHeight: 1.72,
                  color: "var(--text)",
                }}
              >
                <p style={{ margin: 0 }}>{ABOUT_CONTENT.bioParagraph1}</p>
                <p style={{ margin: 0, color: "var(--text-dim)" }}>
                  {ABOUT_CONTENT.bioParagraph2}
                </p>
              </div>
            </Reveal>

            {/* Skills & Architecture Capabilities Chips */}
            <Reveal delay={240}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "11px",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                  }}
                >
                  Core Engineering Competencies
                </span>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  {skillsList.map((skill) => (
                    <span
                      key={skill}
                      onMouseEnter={() => playHoverTickSound()}
                      style={{
                        fontSize: "12px",
                        fontFamily: "monospace",
                        color: "#1E293B",
                        backgroundColor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        padding: "6px 12px",
                        borderRadius: "4px",
                        letterSpacing: "0.3px",
                        transition: "border-color 0.2s, background-color 0.2s",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Key Metrics Stats Grid */}
            <Reveal delay={300}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                  gap: "12px",
                  marginTop: "var(--space-xs)",
                }}
              >
                {ABOUT_CONTENT.stats.map((stat) => (
                  <div
                    key={stat.label}
                    onMouseEnter={() => playHoverTickSound()}
                    style={{
                      padding: "16px 18px",
                      backgroundColor: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      borderRadius: "6px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      boxShadow: "0 2px 6px rgba(15, 23, 42, 0.02)",
                      transition: "border-color 0.2s, background-color 0.2s",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(22px, 2.5vw, 30px)",
                        fontWeight: 700,
                        color: "var(--accent)",
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#64748B",
                        letterSpacing: "0.8px",
                        textTransform: "uppercase",
                        fontFamily: "monospace",
                        lineHeight: 1.4,
                        wordBreak: "break-word",
                      }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
