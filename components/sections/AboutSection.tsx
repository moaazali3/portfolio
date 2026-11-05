import React from "react";
import Reveal from "@/components/Reveal";
import { ABOUT_CONTENT } from "@/content/projects";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{
        width: "100%",
        borderBottom: "1px solid var(--border-dim)",
        backgroundColor: "var(--bg)",
        padding: "clamp(48px, 6vw, 80px) var(--space-xl) clamp(80px, 10vw, 140px)",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2xl)",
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
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            <span>// 01</span>
            <span style={{ color: "var(--text-dim)" }}>:</span>
            <span>ABOUT</span>
          </div>
        </Reveal>

        {/* Primary Headline & Statements */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
            gap: "clamp(24px, 5vw, 64px)",
            alignItems: "start",
          }}
        >
          <Reveal delay={100}>
            <h2
              id="about-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.5px",
                color: "var(--text)",
              }}
            >
              Moaaz Ali
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(16px, 2.2vw, 22px)",
                  fontWeight: 400,
                  color: "var(--text-dim)",
                  marginTop: "8px",
                  letterSpacing: "0",
                }}
              >
                Software Engineer &amp; Systems Builder
              </span>
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                fontSize: "clamp(15px, 1.4vw, 17px)",
                lineHeight: 1.7,
                color: "var(--text)",
              }}
            >
              <p>{ABOUT_CONTENT.statementPrimary}</p>
              <p style={{ color: "var(--text-dim)" }}>{ABOUT_CONTENT.statementSecondary}</p>
            </div>
          </Reveal>
        </div>

        {/* Key Metrics Stats Grid */}
        <Reveal delay={300}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "16px",
              marginTop: "var(--space-md)",
            }}
          >
            {ABOUT_CONTENT.stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: "20px 24px",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border-dim)",
                  borderRadius: "2px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  transition: "border-color 0.2s, background-color 0.2s",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(24px, 3vw, 36px)",
                    fontWeight: 700,
                    color: "var(--ember)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontSize: "var(--text-xs)",
                    color: "var(--text-dim)",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    fontFamily: "monospace",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

