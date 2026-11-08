"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Architectural3DCube from "@/components/ui/Architectural3DCube";

export type StageId = 0 | 1 | 2;

interface StageConfig {
  id: StageId;
  version: string;
  tabFile: string;
  code: string;
  log: string;
}

const STAGES: StageConfig[] = [
  {
    id: 0,
    version: "v1 · draft",
    tabFile: "index.html",
    code: `<main id="app">\n  <h1>Hello World</h1>\n  <button id="cta">Initialize</button>\n</main>`,
    log: "Raw DOM structure. No styling or reactivity.",
  },
  {
    id: 1,
    version: "v2 · styled",
    tabFile: "styles.css",
    code: `#app { display: flex; flex-direction: column; gap: 12px; }\nh1 { font-family: 'Inter', sans-serif; font-weight: 700; }\nbutton { background: #0F172A; color: #fff; border-radius: 6px; }`,
    log: "Box model styled. Visual typography & geometry active.",
  },
  {
    id: 2,
    version: "v3 · shipped",
    tabFile: "App.tsx",
    code: `export function HeroSurface() {\n  return (\n    <ProductionEngine status="Active" metrics={{ p99: "1.2ms" }} />\n  );\n}`,
    log: "Compiled with zero allocations. Full-stack engine connected.",
  },
];

interface Particle {
  x: number;
  y: number;
  char: string;
  speed: number;
  alpha: number;
  targetX: number;
  direction: 1 | -1;
}

export default function BinaryHero({
  onExploreProjects,
}: {
  onExploreProjects?: () => void;
}) {
  const [currentStage, setCurrentStage] = useState<StageId>(0);
  const [typedCode, setTypedCode] = useState("");
  const [typingComplete, setTypingComplete] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [accentActive, setAccentActive] = useState(false);
  const [userInterrupted, setUserInterrupted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const stageTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll to projects section smoothly
  const handleScrollToProjects = () => {
    if (onExploreProjects) {
      onExploreProjects();
      return;
    }
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Jump to stage manually
  const selectStage = (id: StageId) => {
    setUserInterrupted(true);
    if (stageTimerRef.current) clearTimeout(stageTimerRef.current);
    setCurrentStage(id);
    if (id === 2) {
      setIsCompleted(true);
    }
  };

  const skipToFinal = () => {
    setUserInterrupted(true);
    if (stageTimerRef.current) clearTimeout(stageTimerRef.current);
    setCurrentStage(2);
    setTypedCode(STAGES[2].code);
    setTypingComplete(true);
    setIsCompleted(true);
  };

  const replay = () => {
    setUserInterrupted(false);
    setIsCompleted(false);
    setAccentActive(false);
    setCurrentStage(0);
  };

  // Binary Accent Canvas: Short 1.2s burst when stage 3 completes
  const triggerBinaryAccent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    const height = (canvas.height = canvas.parentElement?.clientHeight || 260);

    const particles: Particle[] = [];
    const count = 45;
    const centerX = width / 2;

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      particles.push({
        x: fromLeft ? -20 - Math.random() * 80 : width + 20 + Math.random() * 80,
        y: Math.random() * height,
        char: Math.random() > 0.5 ? "1" : "0",
        speed: 10 + Math.random() * 14,
        alpha: 0.65,
        targetX: centerX + (Math.random() - 0.5) * 80,
        direction: fromLeft ? 1 : -1,
      });
    }

    setAccentActive(true);
    const start = performance.now();

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = (now - start) / 1000;

      for (const p of particles) {
        if (p.direction === 1 && p.x < p.targetX) {
          p.x += p.speed;
        } else if (p.direction === -1 && p.x > p.targetX) {
          p.x -= p.speed;
        } else {
          p.alpha -= 0.05;
        }

        if (p.alpha > 0) {
          ctx.font = "11px monospace";
          ctx.fillStyle = "#059669";
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillText(p.char, p.x, p.y);
        }
      }
      ctx.globalAlpha = 1;

      if (elapsed < 1.3) {
        animFrameRef.current = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        setAccentActive(false);
      }
    };

    animFrameRef.current = requestAnimationFrame(render);
  }, []);

  // Prefers-reduced-motion check on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mediaQuery.matches) {
        skipToFinal();
      }
    }
  }, []);

  // Automatic Typewriter & Stage Advancer (Total duration ~ 6.5s)
  useEffect(() => {
    setTypedCode("");
    setTypingComplete(false);

    const fullCode = STAGES[currentStage].code;
    let idx = 0;
    // Typing step speed: ~15ms per chunk
    const typeInterval = setInterval(() => {
      idx += 2;
      if (idx >= fullCode.length) {
        setTypedCode(fullCode);
        setTypingComplete(true);
        clearInterval(typeInterval);

        // Advance to next stage automatically if user hasn't interrupted
        if (!userInterrupted) {
          if (currentStage < 2) {
            stageTimerRef.current = setTimeout(() => {
              setCurrentStage((prev) => (prev + 1) as StageId);
            }, 650);
          } else {
            // Stage 2 reached -> trigger short binary accent
            setIsCompleted(true);
            triggerBinaryAccent();
          }
        }
      } else {
        setTypedCode(fullCode.slice(0, idx));
      }
    }, 14);

    return () => {
      clearInterval(typeInterval);
      if (stageTimerRef.current) clearTimeout(stageTimerRef.current);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [currentStage, userInterrupted, triggerBinaryAccent]);

  return (
    <section
      id="hero"
      aria-label="Moaaz Ali — Software Engineer"
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        padding: "clamp(80px, 12vh, 120px) clamp(16px, 5vw, 64px) clamp(48px, 8vh, 80px)",
        overflow: "hidden",
      }}
    >
      {/* Subtle blueprint dot grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(#CBD5E1 1px, transparent 1px), radial-gradient(#F1F5F9 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: "0 0, 16px 16px",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "1200px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
          gap: "clamp(32px, 5vw, 64px)",
          alignItems: "center",
        }}
      >
        {/* ================= LEFT COLUMN: Static, confident engineering identity ================= */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left",
          }}
        >
          {/* Status badge & Engine indicator */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "4px 12px",
              backgroundColor: "#F1F5F9",
              border: "1px solid #E2E8F0",
              borderRadius: "9999px",
              fontSize: "12px",
              fontFamily: "monospace",
              color: "#334155",
              marginBottom: "clamp(16px, 2.5vh, 24px)",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: "#059669",
                boxShadow: "0 0 6px rgba(5, 150, 105, 0.6)",
              }}
            />
            <span>AVAILABLE FOR SYSTEMS &amp; CONTRACTS</span>
          </div>

          {/* Portrait + 3D Cube compact anchor */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "clamp(16px, 2.5vh, 24px)",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                padding: "2px",
                backgroundColor: "#FFFFFF",
                border: "2px solid #059669",
                boxShadow: "0 4px 14px rgba(5, 150, 105, 0.15)",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <Image
                src="/moaaz_portrait.jpg"
                alt="Moaaz Ali"
                fill
                sizes="68px"
                priority
                style={{
                  objectFit: "cover",
                  objectPosition: "center 12%",
                  borderRadius: "50%",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "6px 12px",
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
              }}
            >
              <Architectural3DCube size="sm" />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#059669", fontWeight: 700 }}>
                  CORE ENGINE
                </span>
                <span style={{ fontSize: "11px", color: "#64748B", fontFamily: "monospace" }}>
                  Clean Arch • CQRS
                </span>
              </div>
            </div>
          </div>

          {/* Primary Name */}
          <h1
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(42px, 6vw, 68px)",
              fontWeight: 900,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
              textTransform: "uppercase",
              color: "#0F172A",
              margin: "0 0 10px 0",
            }}
          >
            MOAAZ ALI
          </h1>

          {/* Role */}
          <div
            style={{
              fontSize: "clamp(16px, 2.2vw, 22px)",
              fontFamily: "var(--font-body), monospace",
              fontWeight: 700,
              color: "#059669",
              letterSpacing: "-0.01em",
              marginBottom: "clamp(14px, 2vh, 20px)",
            }}
          >
            SOFTWARE ENGINEER
          </div>

          {/* Tagline */}
          <p
            style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "clamp(15px, 1.4vw, 18px)",
              lineHeight: 1.6,
              color: "#475569",
              maxWidth: "46ch",
              margin: "0 0 clamp(20px, 3vh, 28px) 0",
            }}
          >
            Software Engineer. I build the whole product, from the engine to the surface.
          </p>

          {/* Engineering Pillars */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "clamp(24px, 3.5vh, 32px)",
            }}
          >
            {[
              ".NET Core Clean Architecture",
              "SQL Server & EF Core",
              "High-Throughput SignalR",
              "Next.js & TypeScript",
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "5px 12px",
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#334155",
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Direct CTA */}
          <button
            type="button"
            onClick={handleScrollToProjects}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "12px 28px",
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 700,
              fontFamily: "var(--font-body), sans-serif",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#059669")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0F172A")}
          >
            <span>View projects &darr;</span>
          </button>
        </div>

        {/* ================= RIGHT COLUMN: Clean Code-to-Surface Console ================= */}
        <div
          style={{
            position: "relative",
            width: "100%",
            backgroundColor: "#FFFFFF",
            border: "1px solid #CBD5E1",
            borderRadius: "10px",
            boxShadow: "0 14px 34px -10px rgba(15, 23, 42, 0.08)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Binary accent canvas overlay during the short final beat */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              zIndex: 20,
              opacity: accentActive ? 1 : 0,
              transition: "opacity 0.2s ease",
            }}
          />

          {/* Console Header Bar */}
          <div
            style={{
              padding: "10px 14px",
              backgroundColor: "#F8FAFC",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {/* Window dots & active tab file */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#CBD5E1" }} />
              <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#CBD5E1" }} />
              <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#10B981" }} />
              <span
                style={{
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#334155",
                  fontWeight: 600,
                  marginLeft: "6px",
                }}
              >
                {STAGES[currentStage].tabFile}
              </span>
            </div>

            {/* Stepper Dots: v1 · draft | v2 · styled | v3 · shipped */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                backgroundColor: "#EDF2F7",
                padding: "2px 4px",
                borderRadius: "6px",
              }}
            >
              {STAGES.map((stg) => {
                const isActive = stg.id === currentStage;
                return (
                  <button
                    key={stg.id}
                    type="button"
                    onClick={() => selectStage(stg.id)}
                    aria-label={`Jump to ${stg.version}`}
                    style={{
                      padding: "3px 8px",
                      borderRadius: "4px",
                      border: "none",
                      backgroundColor: isActive ? "#0F172A" : "transparent",
                      color: isActive ? "#FFFFFF" : "#64748B",
                      fontSize: "11px",
                      fontFamily: "monospace",
                      fontWeight: isActive ? 600 : 400,
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {stg.version}
                  </button>
                );
              })}
            </div>

            {/* Skip / Replay Controls */}
            <div>
              {isCompleted ? (
                <button
                  type="button"
                  onClick={replay}
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#0F172A",
                    background: "none",
                    border: "1px solid #CBD5E1",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Replay ↺
                </button>
              ) : (
                <button
                  type="button"
                  onClick={skipToFinal}
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#059669",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  Skip &rarr;
                </button>
              )}
            </div>
          </div>

          {/* Editor Body */}
          <div
            style={{
              padding: "16px 18px",
              fontFamily: "Consolas, Monaco, monospace",
              fontSize: "13px",
              lineHeight: 1.6,
              color: "#0F172A",
              whiteSpace: "pre-wrap",
              backgroundColor: "#FFFFFF",
              minHeight: "110px",
            }}
          >
            {typedCode}
            {!typingComplete && (
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "15px",
                  backgroundColor: "#059669",
                  marginLeft: "4px",
                  verticalAlign: "middle",
                  animation: "pulse 0.8s infinite",
                }}
              />
            )}
          </div>

          {/* Console Log status bar */}
          <div
            style={{
              padding: "6px 14px",
              backgroundColor: "#F8FAFC",
              borderTop: "1px solid #E2E8F0",
              borderBottom: "1px solid #E2E8F0",
              fontSize: "11px",
              fontFamily: "monospace",
              color: "#64748B",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>{STAGES[currentStage].log}</span>
            <span style={{ color: "#059669", fontWeight: 600 }}>
              {typingComplete ? "Ready" : "Compiling"}
            </span>
          </div>

          {/* Live Output Preview Area */}
          <div
            style={{
              padding: "24px 20px",
              backgroundColor: currentStage === 0 ? "#F8FAFC" : "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "140px",
              gap: "12px",
              textAlign: "center",
              transition: "background-color 0.3s ease",
            }}
          >
            {/* Stage 0 (Draft): Raw unstyled DOM */}
            {currentStage === 0 && (
              <div style={{ fontFamily: "serif" }}>
                <h2 style={{ fontSize: "24px", margin: "0 0 6px 0", fontWeight: "normal", color: "#000000" }}>
                  Hello World
                </h2>
                <button
                  type="button"
                  style={{
                    padding: "3px 12px",
                    backgroundColor: "#E2E8F0",
                    border: "2px outset #CBD5E1",
                    color: "#000",
                    fontSize: "12px",
                    cursor: "default",
                  }}
                >
                  Initialize
                </button>
              </div>
            )}

            {/* Stage 1 (Styled): Modern CSS typography & button */}
            {currentStage === 1 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-display), sans-serif",
                    fontSize: "24px",
                    fontWeight: 700,
                    margin: 0,
                    color: "#0F172A",
                  }}
                >
                  Hello World
                </h2>
                <button
                  type="button"
                  style={{
                    padding: "8px 20px",
                    backgroundColor: "#0F172A",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 600,
                    fontFamily: "var(--font-body), sans-serif",
                    cursor: "default",
                  }}
                >
                  Initialize System
                </button>
              </div>
            )}

            {/* Stage 2 (Shipped): Full-stack production component */}
            {currentStage === 2 && (
              <div
                style={{
                  width: "100%",
                  maxWidth: "340px",
                  padding: "14px 16px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: "#059669",
                      boxShadow: "0 0 6px rgba(5, 150, 105, 0.5)",
                    }}
                  />
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#0F172A" }}>
                      Production Engine
                    </div>
                    <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#64748B" }}>
                      p99: 1.2ms • 0-alloc
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    padding: "3px 8px",
                    backgroundColor: "rgba(5, 150, 105, 0.1)",
                    color: "#059669",
                    borderRadius: "4px",
                    fontSize: "11px",
                    fontWeight: 700,
                    fontFamily: "monospace",
                  }}
                >
                  Active
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
      `}</style>
    </section>
  );
}
