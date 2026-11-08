"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";

export type StageId = 0 | 1 | 2 | 3;

interface StageConfig {
  id: StageId;
  title: string;
  tabFile: string;
  code: string;
  log: string;
}

const STAGES: StageConfig[] = [
  {
    id: 0,
    title: "HTML",
    tabFile: "index.html",
    code: `<main id="app">\n  <h1>Hello World</h1>\n  <button id="cta">Initialize System</button>\n</main>`,
    log: "Raw User-Agent document mounted. Basic elements rendered.",
  },
  {
    id: 1,
    title: "CSS",
    tabFile: "styles.css",
    code: `#app {\n  display: flex;\n  flex-direction: column;\n  font-family: -apple-system, 'Inter', sans-serif;\n}\nbutton {\n  background: #0F172A;\n  color: #FFFFFF;\n  border-radius: 6px;\n}`,
    log: "Modern typographic scale and design tokens injected.",
  },
  {
    id: 2,
    title: "React",
    tabFile: "App.tsx",
    code: `export function App() {\n  const [engineer] = useState({\n    name: "Moaaz Ali",\n    role: "Software Engineer",\n  });\n  return <ProductionSurface data={engineer} />;\n}`,
    log: "Component architecture and reactive state mounted.",
  },
  {
    id: 3,
    title: "Binary & Engine",
    tabFile: "Program.cs",
    code: `$ dotnet run --configuration Release\n[Engine] 4-Layer Clean Architecture Initialized\n[Pipeline] Streaming binary particles to surface...`,
    log: "High-throughput binary streams converging into production surface.",
  },
];

interface Particle {
  x: number;
  y: number;
  char: string;
  speed: number;
  direction: 1 | -1;
  targetX: number;
  alpha: number;
  size: number;
  color: string;
}

export default function BinaryHero({
  onExploreProjects,
}: {
  onExploreProjects?: () => void;
}) {
  const [currentStage, setCurrentStage] = useState<StageId>(0);
  const [isManual, setIsManual] = useState(false);
  const [typedCode, setTypedCode] = useState("");
  const [buttonPressed, setButtonPressed] = useState(false);

  // Binary Assembly States
  const [assembledName, setAssembledName] = useState("010101010");
  const [assembledRole, setAssembledRole] = useState("01001010010010010");
  const [isDecoded, setIsDecoded] = useState(false);
  const [portraitRevealed, setPortraitRevealed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const targetName = "Moaaz Ali";
  const targetRole = "Software Engineer";

  // Fast code typewriter effect per stage
  useEffect(() => {
    const fullCode = STAGES[currentStage].code;
    let idx = 0;
    setTypedCode("");

    const interval = setInterval(() => {
      idx += 3;
      if (idx >= fullCode.length) {
        setTypedCode(fullCode);
        clearInterval(interval);
      } else {
        setTypedCode(fullCode.slice(0, idx));
      }
    }, 15);

    return () => clearInterval(interval);
  }, [currentStage]);

  // Launch the binary particle stream animation (in Stage 3)
  const triggerBinaryStreams = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const onResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", onResize);

    const particles: Particle[] = [];
    const particleCount = 140;
    const centerX = width / 2;
    const centerY = height * 0.44;

    for (let i = 0; i < particleCount; i++) {
      const fromLeft = i % 2 === 0;
      particles.push({
        x: fromLeft ? -Math.random() * 250 : width + Math.random() * 250,
        y: centerY + (Math.random() - 0.5) * 160,
        char: Math.random() > 0.5 ? "1" : "0",
        speed: 10 + Math.random() * 16,
        direction: fromLeft ? 1 : -1,
        targetX: centerX + (Math.random() - 0.5) * 180,
        alpha: 0.3 + Math.random() * 0.7,
        size: 11 + Math.random() * 5,
        color: Math.random() > 0.4 ? "#059669" : "#475569", // Emerald and Slate
      });
    }

    const startTime = performance.now();
    let decodingStarted = false;

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = (time - startTime) / 1000;

      let activeParticles = 0;
      for (const p of particles) {
        if (p.direction === 1 && p.x < p.targetX) {
          p.x += p.speed;
          activeParticles++;
        } else if (p.direction === -1 && p.x > p.targetX) {
          p.x -= p.speed;
          activeParticles++;
        } else {
          p.alpha -= 0.035;
        }

        if (p.alpha > 0) {
          ctx.font = `${p.size}px monospace`;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillText(p.char, p.x, p.y);
          if (Math.random() < 0.1) {
            p.char = p.char === "1" ? "0" : "1";
          }
        }
      }
      ctx.globalAlpha = 1;

      // Start text scramble decoding after particles approach center (~0.4s)
      if (elapsed > 0.4 && !decodingStarted) {
        decodingStarted = true;
        startTextScramble();
      }

      // Reveal portrait photo at ~0.8s
      if (elapsed > 0.8 && !portraitRevealed) {
        setPortraitRevealed(true);
      }

      if (elapsed < 3.0 || activeParticles > 0) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
        setIsDecoded(true);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    const startTextScramble = () => {
      let step = 0;
      const totalSteps = 22;
      const interval = setInterval(() => {
        step++;

        const nameChars = targetName.split("").map((ch, idx) => {
          if (ch === " ") return " ";
          const lock = (idx / targetName.length) * (totalSteps * 0.7);
          if (step > lock + 4) return ch;
          return Math.random() > 0.5 ? "1" : "0";
        });
        setAssembledName(nameChars.join(""));

        const roleChars = targetRole.split("").map((ch, idx) => {
          if (ch === " ") return " ";
          const lock = (idx / targetRole.length) * (totalSteps * 0.8);
          if (step > lock + 5) return ch;
          return Math.random() > 0.5 ? "1" : "0";
        });
        setAssembledRole(roleChars.join(""));

        if (step >= totalSteps) {
          clearInterval(interval);
          setAssembledName(targetName);
          setAssembledRole(targetRole);
          setIsDecoded(true);
        }
      }, 45);
    };

    return () => {
      window.removeEventListener("resize", onResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [targetName, targetRole, portraitRevealed]);

  // Auto-progress through the 4 stages smoothly
  useEffect(() => {
    if (isManual) return;

    if (currentStage === 0) {
      // Simulate button press in HTML stage at 1.1s
      const btnTimer = setTimeout(() => setButtonPressed(true), 1100);
      timerRef.current = setTimeout(() => setCurrentStage(1), 2200);
      return () => {
        clearTimeout(btnTimer);
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    } else if (currentStage === 1) {
      timerRef.current = setTimeout(() => setCurrentStage(2), 2200);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    } else if (currentStage === 2) {
      timerRef.current = setTimeout(() => {
        setCurrentStage(3);
      }, 2200);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    } else if (currentStage === 3) {
      // Trigger binary streams
      triggerBinaryStreams();
    }
  }, [currentStage, isManual, triggerBinaryStreams]);

  const selectStageManual = (id: StageId) => {
    setIsManual(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentStage(id);
    if (id === 3) {
      setTimeout(() => triggerBinaryStreams(), 100);
    }
  };

  const skipToFinal = () => {
    selectStageManual(3);
  };

  const replayEvolution = () => {
    setIsManual(false);
    setButtonPressed(false);
    setIsDecoded(false);
    setPortraitRevealed(false);
    setAssembledName("010101010");
    setAssembledRole("01001010010010010");
    setCurrentStage(0);
  };

  return (
    <section
      id="hero"
      aria-label="Moaaz Ali — Software Engineer Evolution"
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        padding: "clamp(60px, 8vh, 100px) clamp(16px, 4vw, 48px)",
        overflow: "hidden",
        fontFamily: currentStage === 0 ? "'Times New Roman', serif" : "var(--font-body), sans-serif",
      }}
    >
      {/* Light Mode Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(#CBD5E1 1px, transparent 1px), radial-gradient(#F1F5F9 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          backgroundPosition: "0 0, 18px 18px",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      {/* HTML5 Canvas for Incoming Binary Particle Streams */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Top Evolution Controls Bar */}
      <header
        style={{
          position: "absolute",
          top: "clamp(12px, 2.5vh, 24px)",
          width: "calc(100% - clamp(24px, 6vw, 80px))",
          maxWidth: "1140px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "8px 16px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          border: "1px solid #E2E8F0",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          zIndex: 40,
        }}
      >
        {/* Left Status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "12px",
            fontFamily: "monospace",
            color: "#475569",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: currentStage === 3 ? "#059669" : "#D97706",
              boxShadow: currentStage === 3 ? "0 0 8px rgba(5, 150, 105, 0.6)" : "none",
            }}
          />
          <span style={{ fontWeight: 600 }}>moaaz.dev</span>
          <span style={{ opacity: 0.4 }}>/</span>
          <span>{STAGES[currentStage].title} Stage</span>
        </div>

        {/* Center Stage Stepper */}
        <nav
          aria-label="Evolution Stepper"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            backgroundColor: "#F1F5F9",
            padding: "3px 4px",
            borderRadius: "6px",
          }}
        >
          {STAGES.map((stg) => {
            const isActive = stg.id === currentStage;
            const isPast = stg.id < currentStage;
            return (
              <button
                key={stg.id}
                type="button"
                onClick={() => selectStageManual(stg.id)}
                aria-pressed={isActive}
                style={{
                  padding: "4px 10px",
                  borderRadius: "4px",
                  border: "none",
                  backgroundColor: isActive ? "#0F172A" : "transparent",
                  color: isActive ? "#FFFFFF" : isPast ? "#0F172A" : "#64748B",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  fontWeight: isActive ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span>{stg.id + 1}.</span>
                <span>{stg.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Button */}
        <div>
          {currentStage === 3 ? (
            <button
              type="button"
              onClick={replayEvolution}
              style={{
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#0F172A",
                background: "none",
                border: "1px solid #CBD5E1",
                padding: "4px 10px",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: 600,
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
                color: "#059669",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Skip to Final &rarr;
            </button>
          )}
        </div>
      </header>

      {/* --- PHASES 0, 1, 2: The Progressive Coding IDE + Live Element Viewport --- */}
      {currentStage < 3 ? (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            maxWidth: "760px",
            marginTop: "clamp(30px, 5vh, 50px)",
          }}
        >
          {/* Floating Minimal IDE Window */}
          <div
            style={{
              width: "100%",
              backgroundColor: "#FFFFFF",
              border: "1px solid #CBD5E1",
              borderRadius: "10px",
              boxShadow: "0 10px 30px -10px rgba(15, 23, 42, 0.08)",
              overflow: "hidden",
              marginBottom: "clamp(24px, 4vh, 36px)",
            }}
          >
            {/* Window Titlebar */}
            <div
              style={{
                padding: "8px 14px",
                backgroundColor: "#F8FAFC",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#EF4444" }} />
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#10B981" }} />
              </div>
              <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#334155", fontWeight: 600 }}>
                {STAGES[currentStage].tabFile}
              </span>
              <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#94A3B8" }}>UTF-8</span>
            </div>

            {/* Code Body */}
            <div
              style={{
                padding: "16px 20px",
                fontFamily: "Consolas, Monaco, monospace",
                fontSize: "13px",
                lineHeight: 1.6,
                color: "#0F172A",
                whiteSpace: "pre-wrap",
                backgroundColor: "#FFFFFF",
                minHeight: "100px",
              }}
            >
              {typedCode}
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "15px",
                  backgroundColor: "#059669",
                  marginLeft: "4px",
                  verticalAlign: "middle",
                }}
              />
            </div>

            {/* Console Log */}
            <div
              style={{
                padding: "8px 14px",
                backgroundColor: "#F8FAFC",
                borderTop: "1px solid #E2E8F0",
                fontSize: "11px",
                fontFamily: "monospace",
                color: "#059669",
              }}
            >
              {STAGES[currentStage].log}
            </div>
          </div>

          {/* Live Element Rendering Directly Under Code */}
          <div
            style={{
              width: "100%",
              padding: "clamp(24px, 4vh, 40px)",
              backgroundColor: currentStage === 0 ? "#F8FAFC" : "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "10px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
              transition: "all 0.4s ease",
            }}
          >
            {/* Heading */}
            <h1
              style={{
                fontSize: currentStage === 0 ? "32px" : "clamp(36px, 5vw, 48px)",
                fontWeight: currentStage === 0 ? "normal" : 800,
                fontFamily: currentStage === 0 ? "'Times New Roman', serif" : "var(--font-display), sans-serif",
                color: "#0F172A",
                margin: 0,
                letterSpacing: currentStage === 0 ? "normal" : "-0.03em",
                transition: "all 0.4s ease",
              }}
            >
              {currentStage === 0 ? "Hello World" : "Moaaz Ali"}
            </h1>

            {/* Subtitle / Role */}
            <p
              style={{
                fontSize: currentStage === 0 ? "16px" : "18px",
                fontFamily: currentStage === 0 ? "'Times New Roman', serif" : "var(--font-body), sans-serif",
                color: "#475569",
                margin: 0,
              }}
            >
              {currentStage === 0 ? "Underlying system prototype" : "Software Engineer • Full-Stack Systems"}
            </p>

            {/* Button */}
            <button
              type="button"
              style={{
                marginTop: "8px",
                padding: currentStage === 0 ? "4px 14px" : "12px 28px",
                backgroundColor: currentStage === 0 ? "#E2E8F0" : currentStage === 1 ? "#0F172A" : "#059669",
                color: currentStage === 0 ? "#0F172A" : "#FFFFFF",
                border: currentStage === 0 ? "2px outset #CBD5E1" : "none",
                borderRadius: currentStage === 0 ? "0px" : "6px",
                fontSize: currentStage === 0 ? "13px" : "14px",
                fontWeight: currentStage === 0 ? "normal" : 600,
                cursor: "pointer",
                transform: buttonPressed && currentStage === 0 ? "scale(0.94)" : "scale(1)",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                boxShadow: currentStage > 0 ? "0 4px 12px rgba(15, 23, 42, 0.1)" : "none",
              }}
            >
              {currentStage === 0 ? "Initialize System" : "Mount Production Engine &rarr;"}
            </button>
          </div>
        </div>
      ) : (
        /* --- STAGE 3: THE FINAL CLIMAX (Binary Streams Converged + Portrait + Definitive Hero) --- */
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            maxWidth: "1040px",
            marginTop: "clamp(20px, 4vh, 40px)",
          }}
        >
          {/* Moaaz's Portrait Photo — Elegant Architectural Light Frame */}
          <div
            style={{
              position: "relative",
              width: "clamp(120px, 16vw, 170px)",
              height: "clamp(120px, 16vw, 170px)",
              marginBottom: "clamp(20px, 3vh, 32px)",
              borderRadius: "50%",
              padding: "4px",
              backgroundColor: "#FFFFFF",
              border: "2px solid #E2E8F0",
              boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.05)",
              opacity: portraitRevealed ? 1 : 0,
              transform: portraitRevealed ? "scale(1)" : "scale(0.85)",
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              overflow: "hidden",
            }}
          >
            <Image
              src="/assets/harvest/portrait/moaaz_portrait_hd.webp"
              alt="Moaaz Ali — Software Engineer"
              fill
              sizes="170px"
              priority
              style={{
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
          </div>

          {/* Assembled Name (Decoded from binary streams) */}
          <h1
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(48px, 8.5vw, 108px)",
              fontWeight: 900,
              letterSpacing: isDecoded ? "-0.04em" : "0.05em",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#0F172A",
              margin: "0 0 14px 0",
              transition: "letter-spacing 0.4s ease",
            }}
          >
            {assembledName}
          </h1>

          {/* Assembled Role (Decoded from binary streams) */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "clamp(18px, 2.6vw, 26px)",
              fontFamily: "var(--font-body), monospace",
              fontWeight: 700,
              color: "#059669", // Emerald Tech Green
              letterSpacing: "-0.01em",
              marginBottom: "clamp(20px, 3vh, 32px)",
            }}
          >
            <span>{assembledRole}</span>
          </div>

          {/* Exact Tagline */}
          <p
            style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "clamp(16px, 2vw, 22px)",
              lineHeight: 1.55,
              color: "#475569",
              maxWidth: "58ch",
              margin: "0 auto clamp(28px, 4vh, 40px) auto",
              fontWeight: 400,
            }}
          >
            Software Engineer. I build the whole product, from the engine to the surface.
          </p>

          {/* Engineering Pillars */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "clamp(28px, 4vh, 40px)",
              maxWidth: "800px",
            }}
          >
            {[
              ".NET Core Clean Architecture (CQRS)",
              "ASP.NET Core & SQL Server",
              "High-Throughput APIs & SignalR",
              "Next.js & TypeScript Systems",
            ].map((skill) => (
              <span
                key={skill}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontFamily: "monospace",
                  color: "#334155",
                  fontWeight: 500,
                  boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Action Control */}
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
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.5px",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.15)",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#059669";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#0F172A";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span>Explore Architecture &amp; Projects</span>
              <span>&darr;</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
