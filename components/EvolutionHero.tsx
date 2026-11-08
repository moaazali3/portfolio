"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export type EraId = 0 | 1 | 2 | 3;

interface EraConfig {
  id: EraId;
  title: string;
  tag: string;
  file: string;
  code: string;
  thought: string;
}

const ERAS: EraConfig[] = [
  {
    id: 0,
    title: "Bare-Metal HTML",
    tag: "1995 • The Skeleton",
    file: "index.html",
    code: `<!DOCTYPE html>
<html>
  <head>
    <title>Moaaz Ali - Portfolio</title>
  </head>
  <body>
    <h1>Moaaz Ali</h1>
    <p>Software Engineer</p>
    <a href="#projects">View Projects &rarr;</a>
  </body>
</html>`,
    thought:
      "<!-- Rendered using User-Agent defaults. Functional, but looks like an internal memo from 1995. Let's add styling. -->",
  },
  {
    id: 1,
    title: "Semantic CSS",
    tag: "The Surface Layer",
    file: "tokens.css",
    code: `:root {
  --bg: #090C0A;
  --text: #F3F4F6;
  --accent: #10B981;
  font-family: -apple-system, 'Inter', sans-serif;
}

body {
  background: var(--bg);
  color: var(--text);
  letter-spacing: -0.02em;
}`,
    thought:
      "/* Visual hierarchy and obsidian tokens injected. Clean, but completely static. Where is reactivity and state? */",
  },
  {
    id: 2,
    title: "Reactive Components",
    tag: "React & TypeScript",
    file: "Hero.tsx",
    code: `interface Engineer {
  name: "Moaaz Ali";
  role: "Full-Stack & Systems";
}

export function HeroSurface({ engineer }: { engineer: Engineer }) {
  const [active, setActive] = useState(false);
  return (
    <Surface state={active ? "ready" : "idle"} onAction={() => setActive(true)}>
      <Heading>{engineer.name}</Heading>
    </Surface>
  );
}`,
    thought:
      "// Frontend components have state and spring physics. But a real systems engineer never stops at the surface...",
  },
  {
    id: 3,
    title: "The Production Engine",
    tag: ".NET Core & Architecture",
    file: "Program.cs",
    code: `// Booting Production Systems
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCleanArchitecture()
                .AddRealtimeHubs()
                .AddHighThroughputPipelines();

var app = builder.Build();
app.MapEngineToSurface();
app.Run(); // Compiled in 28ms. Serving Production.`,
    thought:
      "✓ 4-Layer Clean Architecture • High-Throughput Engines • From the Engine to the Surface.",
  },
];

interface EvolutionHeroProps {
  onExploreProjects?: () => void;
  onInspectCode?: () => void;
}

export default function EvolutionHero({
  onExploreProjects,
  onInspectCode,
}: EvolutionHeroProps) {
  const [currentEra, setCurrentEra] = useState<EraId>(0);
  const [isManual, setIsManual] = useState(false);
  const [typedCode, setTypedCode] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Check sessionStorage so returning visitors land directly on Era 3 (Final Engine)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const seen = sessionStorage.getItem("portfolio_evolution_seen");
      if (seen === "true") {
        setCurrentEra(3);
        setIsManual(true);
      }
    } catch {}
  }, []);

  // Keyboard shortcut: Esc or Space to step or skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        skipToFinal();
      } else if (e.key === " " && currentEra < 3 && !isManual) {
        e.preventDefault();
        stepToNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentEra, isManual]);

  // Code typewriter animation per era
  useEffect(() => {
    const fullCode = ERAS[currentEra].code;
    let charIndex = 0;
    setTypedCode("");

    // Fast typewriter for code
    const interval = setInterval(() => {
      charIndex += 4;
      if (charIndex >= fullCode.length) {
        setTypedCode(fullCode);
        clearInterval(interval);
      } else {
        setTypedCode(fullCode.slice(0, charIndex));
      }
    }, 16);

    return () => clearInterval(interval);
  }, [currentEra]);

  // Auto-progress through the eras unless visitor took manual control
  useEffect(() => {
    if (isManual) return;

    if (currentEra < 3) {
      timerRef.current = setTimeout(() => {
        setCurrentEra((prev) => ((prev + 1) as EraId));
      }, 2600);
    } else {
      // Completed full evolution
      try {
        sessionStorage.setItem("portfolio_evolution_seen", "true");
      } catch {}
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentEra, isManual]);

  // Animate 3D perspective shift upon entering Era 3 (Final Production Engine)
  useEffect(() => {
    if (currentEra === 3 && containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0.85,
          scale: 0.98,
          rotateX: 4,
        },
        {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    }
  }, [currentEra]);

  const setEraManual = (id: EraId) => {
    setIsManual(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentEra(id);
    if (id === 3) {
      try {
        sessionStorage.setItem("portfolio_evolution_seen", "true");
      } catch {}
    }
  };

  const skipToFinal = () => {
    setEraManual(3);
  };

  const replayEvolution = () => {
    setIsManual(false);
    setCurrentEra(0);
  };

  const stepToNext = () => {
    if (currentEra < 3) {
      setEraManual((currentEra + 1) as EraId);
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Moaaz Ali — Software Engineer Evolution"
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: currentEra === 0 ? "#F8F9FA" : "#080B09",
        color: currentEra === 0 ? "#111827" : "#F3F4F6",
        transition: "background-color 0.6s ease, color 0.6s ease",
        overflow: "hidden",
        fontFamily: currentEra === 0 ? "Times New Roman, serif" : "var(--font-body), sans-serif",
      }}
    >
      {/* Top Evolution Control Bar */}
      <header
        style={{
          width: "100%",
          padding: "16px clamp(16px, 4vw, 40px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          borderBottom: currentEra === 0 ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.08)",
          backgroundColor: currentEra === 0 ? "rgba(255, 255, 255, 0.8)" : "rgba(8, 11, 9, 0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          zIndex: 40,
        }}
      >
        {/* Left Indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "12px",
            fontFamily: "monospace",
            color: currentEra === 0 ? "#4B5563" : "#9CA3AF",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: currentEra === 3 ? "#10B981" : currentEra === 0 ? "#9CA3AF" : "#F59E0B",
              boxShadow: currentEra === 3 ? "0 0 10px #10B981" : "none",
            }}
          />
          <span style={{ fontWeight: 600 }}>moaaz.dev</span>
          <span style={{ opacity: 0.4 }}>//</span>
          <span>{ERAS[currentEra].tag}</span>
        </div>

        {/* Center Era Stepper */}
        <nav
          aria-label="Evolution Era Stepper"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            backgroundColor: currentEra === 0 ? "#E5E7EB" : "rgba(255, 255, 255, 0.04)",
            padding: "4px 6px",
            borderRadius: "6px",
            border: currentEra === 0 ? "1px solid #D1D5DB" : "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          {ERAS.map((era) => {
            const isActive = era.id === currentEra;
            const isCompleted = era.id < currentEra;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setEraManual(era.id)}
                aria-pressed={isActive}
                style={{
                  padding: "5px 12px",
                  borderRadius: "4px",
                  border: "none",
                  backgroundColor: isActive
                    ? currentEra === 0
                      ? "#111827"
                      : "#10B981"
                    : "transparent",
                  color: isActive
                    ? "#FFFFFF"
                    : isCompleted
                    ? currentEra === 0
                      ? "#111827"
                      : "#D1D5DB"
                    : currentEra === 0
                    ? "#6B7280"
                    : "#6B7280",
                  fontSize: "12px",
                  fontFamily: "var(--font-body), monospace",
                  fontWeight: isActive ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>{era.id + 1}.</span>
                <span>{era.title.split(" ")[0]}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action: Replay or Skip */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {currentEra === 3 ? (
            <button
              type="button"
              onClick={replayEvolution}
              style={{
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#9CA3AF",
                background: "none",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                padding: "4px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Replay Flow ↺
            </button>
          ) : (
            <button
              type="button"
              onClick={skipToFinal}
              style={{
                fontSize: "12px",
                fontFamily: "monospace",
                color: currentEra === 0 ? "#111827" : "#10B981",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Skip to Final &rarr;
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          width: "100%",
          display: "flex",
          flexDirection: currentEra === 3 ? "column" : "row",
          position: "relative",
        }}
      >
        {/* Eras 0, 1, 2: Interactive Split Workbench (Code on Left, Live Output on Right) */}
        {currentEra < 3 ? (
          <div
            style={{
              width: "100%",
              height: "calc(100vh - 65px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "1px",
              backgroundColor: currentEra === 0 ? "#E5E7EB" : "rgba(255, 255, 255, 0.08)",
            }}
          >
            {/* Left Column: Code Editor & Compiler Terminal */}
            <div
              style={{
                backgroundColor: currentEra === 0 ? "#FFFFFF" : "#0D110E",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                borderRight: currentEra === 0 ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              {/* Window Tab Bar */}
              <div
                style={{
                  padding: "10px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: currentEra === 0 ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.05)",
                  backgroundColor: currentEra === 0 ? "#F9FAFB" : "#090C0A",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#EF4444" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#10B981" }} />
                </div>
                <span style={{ fontSize: "12px", fontFamily: "monospace", opacity: 0.7 }}>
                  {ERAS[currentEra].file}
                </span>
                <span style={{ fontSize: "11px", fontFamily: "monospace", opacity: 0.4 }}>UTF-8</span>
              </div>

              {/* Code Surface */}
              <div
                style={{
                  flex: 1,
                  padding: "24px",
                  overflowY: "auto",
                  fontFamily: "Consolas, Monaco, 'Courier New', monospace",
                  fontSize: "clamp(13px, 1.4vw, 15px)",
                  lineHeight: 1.6,
                  color: currentEra === 0 ? "#1F2937" : "#E2E8F0",
                  whiteSpace: "pre-wrap",
                }}
              >
                {typedCode}
                <span
                  style={{
                    display: "inline-block",
                    width: "8px",
                    height: "16px",
                    backgroundColor: currentEra === 0 ? "#111827" : "#10B981",
                    marginLeft: "4px",
                    verticalAlign: "middle",
                    animation: "blink 1s step-start infinite",
                  }}
                />
              </div>

              {/* Developer Witty Thought / Console Log */}
              <div
                style={{
                  padding: "16px 20px",
                  backgroundColor: currentEra === 0 ? "#F3F4F6" : "#070908",
                  borderTop: currentEra === 0 ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.06)",
                  fontFamily: "monospace",
                  fontSize: "12px",
                  color: currentEra === 0 ? "#4B5563" : "#10B981",
                  lineHeight: 1.5,
                }}
              >
                {ERAS[currentEra].thought}
              </div>
            </div>

            {/* Right Column: Live Rendered Output */}
            <div
              ref={previewRef}
              style={{
                backgroundColor: currentEra === 0 ? "#FFFFFF" : currentEra === 1 ? "#0A0D0B" : "#080B09",
                color: currentEra === 0 ? "#000000" : "#F3F4F6",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "clamp(24px, 5vw, 60px)",
                textAlign: "center",
                transition: "background-color 0.5s ease, color 0.5s ease",
              }}
            >
              {currentEra === 0 && (
                /* Era 0: Raw Browser Default HTML Output */
                <div style={{ maxWidth: "440px", textAlign: "left" }}>
                  <h1 style={{ fontSize: "36px", margin: "0 0 12px 0", fontWeight: "bold" }}>
                    Moaaz Ali
                  </h1>
                  <p style={{ fontSize: "18px", margin: "0 0 20px 0" }}>
                    Software Engineer
                  </p>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      stepToNext();
                    }}
                    style={{
                      color: "#0000EE",
                      textDecoration: "underline",
                      fontSize: "16px",
                      cursor: "pointer",
                    }}
                  >
                    View Projects &rarr;
                  </a>
                </div>
              )}

              {currentEra === 1 && (
                /* Era 1: CSS Injected Output */
                <div style={{ maxWidth: "480px", textAlign: "center" }}>
                  <h1
                    style={{
                      fontSize: "clamp(36px, 5vw, 56px)",
                      letterSpacing: "-0.03em",
                      fontWeight: 700,
                      margin: "0 0 16px 0",
                      color: "#FFFFFF",
                    }}
                  >
                    Moaaz Ali
                  </h1>
                  <p
                    style={{
                      fontSize: "18px",
                      color: "#9CA3AF",
                      lineHeight: 1.5,
                      margin: "0 0 28px 0",
                    }}
                  >
                    Software Engineer. Systems, APIs, and Web Surfaces.
                  </p>
                  <button
                    type="button"
                    onClick={stepToNext}
                    style={{
                      padding: "12px 24px",
                      backgroundColor: "transparent",
                      color: "#10B981",
                      border: "1px solid #10B981",
                      borderRadius: "6px",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    View Projects &rarr;
                  </button>
                </div>
              )}

              {currentEra === 2 && (
                /* Era 2: React Component & State Output */
                <div style={{ maxWidth: "520px", textAlign: "center" }}>
                  <h1
                    style={{
                      fontSize: "clamp(40px, 6vw, 68px)",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      margin: "0 0 16px 0",
                      color: "#F3F4F6",
                    }}
                  >
                    Moaaz Ali
                  </h1>
                  <p
                    style={{
                      fontSize: "18px",
                      color: "#9CA3AF",
                      margin: "0 0 28px 0",
                      lineHeight: 1.6,
                    }}
                  >
                    Full-Stack Systems Engineer with reactive state architectures.
                  </p>
                  <button
                    type="button"
                    onClick={stepToNext}
                    style={{
                      padding: "14px 28px",
                      backgroundColor: "#10B981",
                      color: "#080B09",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: 700,
                      cursor: "pointer",
                      boxShadow: "0 4px 20px rgba(16, 185, 129, 0.25)",
                      transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    Mount Engine &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Era 3: Definitive Production Landing Page (Zero AI Slop) */
          <div
            style={{
              width: "100%",
              minHeight: "calc(100vh - 65px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "clamp(48px, 10vh, 120px) clamp(20px, 6vw, 80px)",
              position: "relative",
            }}
          >
            {/* Direct, Authoritative Name — NO generic pill badge above it */}
            <h1
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "clamp(56px, 10vw, 128px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 0.95,
                textTransform: "uppercase",
                color: "#F3F4F6",
                margin: "0 0 24px 0",
                maxWidth: "14ch",
              }}
            >
              Moaaz Ali
            </h1>

            {/* Exact Tagline */}
            <p
              style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "clamp(18px, 2.4vw, 24px)",
                lineHeight: 1.5,
                color: "#9CA3AF",
                maxWidth: "58ch",
                margin: "0 auto 40px auto",
                fontWeight: 400,
              }}
            >
              Software Engineer. I build the whole product, from the engine to the surface.
            </p>

            {/* Architecture Highlights: Real engineering truth, no buzzword fluff */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
                maxWidth: "760px",
                margin: "0 auto 48px auto",
              }}
            >
              {[
                ".NET Core Clean Architecture (CQRS)",
                "ASP.NET Core & SQL Server",
                "High-Throughput APIs & SignalR",
                "Next.js & TypeScript Systems",
              ].map((tech) => (
                <div
                  key={tech}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "4px",
                    fontSize: "13px",
                    fontFamily: "monospace",
                    color: "#D1D5DB",
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>

            {/* Primary Action Controls */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px",
              }}
            >
              <button
                type="button"
                onClick={onExploreProjects}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 32px",
                  backgroundColor: "#10B981",
                  color: "#080B09",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                  cursor: "pointer",
                  boxShadow: "0 4px 24px rgba(16, 185, 129, 0.3)",
                  transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#34D399";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#10B981";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span>Explore Architecture &amp; Projects</span>
                <span>&darr;</span>
              </button>

              <button
                type="button"
                onClick={() => setEraManual(0)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  color: "#D1D5DB",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
                  e.currentTarget.style.color = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
                  e.currentTarget.style.color = "#D1D5DB";
                }}
              >
                <span>&lt;/&gt; Inspect Evolution Code</span>
              </button>
            </div>

            {/* Subtle bottom note */}
            <div
              style={{
                position: "absolute",
                bottom: "24px",
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#6B7280",
              }}
            >
              Scroll down to inspect production systems &bull; Press [Esc] anytime to reset
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
