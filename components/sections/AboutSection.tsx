"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import TypedHeading from "@/components/ui/TypedHeading";
import { ABOUT_CONTENT } from "@/content/projects";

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
        {/* Section File Label */}
        <TypedHeading text="about.md" />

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
          <div>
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
                  border: "1px solid var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                {/* Portrait Image Container */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "3 / 4",
                    backgroundColor: "var(--surface)",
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
                        fontFamily: "var(--font-mono)",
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
            </div>
          </div>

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
                    fontFamily: "var(--font-mono)",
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
                      color: "var(--accent)",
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
            <div>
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
            </div>

            {/* Engineering Metrics Strip */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                gap: "12px",
              }}
            >
              {ABOUT_CONTENT.stats.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "12px 14px",
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "var(--text)",
                      lineHeight: 1.1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10.5px",
                      color: "var(--text-dim)",
                      lineHeight: 1.3,
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Skills & Architecture Capabilities Chips */}
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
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
                      style={{
                        fontSize: "12px",
                        fontFamily: "var(--font-mono)",
                        color: "var(--text)",
                        backgroundColor: "var(--surface)",
                        border: "1px solid var(--border)",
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
            </div>

            {/* Education */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                paddingTop: "14px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "var(--text-dim)",
                }}
              >
                Education
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                  color: "var(--text)",
                }}
              >
                {ABOUT_CONTENT.education}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
