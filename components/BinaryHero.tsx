"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import Architectural3DCube from "@/components/ui/Architectural3DCube";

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
    log: "Raw HTML element ready. Click 'Run ▶' to compile styles.",
  },
  {
    id: 1,
    title: "CSS",
    tabFile: "styles.css",
    code: `#app {\n  display: flex;\n  flex-direction: column;\n  font-family: -apple-system, 'Inter', sans-serif;\n}\nbutton {\n  background: #0F172A;\n  color: #FFFFFF;\n  border-radius: 6px;\n}`,
    log: "Modern styles injected. Click 'Run ▶' to mount reactive components.",
  },
  {
    id: 2,
    title: "React",
    tabFile: "App.tsx",
    code: `export function App() {\n  const [engineer] = useState({\n    name: "Moaaz Ali",\n    role: "Software Engineer",\n  });\n  return <ProductionSurface data={engineer} />;\n}`,
    log: "Component architecture ready. Click 'Run ▶' to boot backend engine.",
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
  const [typedCode, setTypedCode] = useState("");
  const [buttonPressed, setButtonPressed] = useState(false);
  const [isManual, setIsManual] = useState(false);

  // Binary States
  const [assembledName, setAssembledName] = useState("010101010");
  const [assembledRole, setAssembledRole] = useState("01001010010010010");
  const [isDecoded, setIsDecoded] = useState(false);
  const [portraitRevealed, setPortraitRevealed] = useState(false);

  // DOM Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const runBtnRef = useRef<HTMLButtonElement | null>(null);
  const virtualCursorRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);
  const cursorTlRef = useRef<gsap.core.Timeline | null>(null);

  const targetName = "Moaaz Ali";
  const targetRole = "Software Engineer";

  // Typewriter Code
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
    }, 12);

    return () => clearInterval(interval);
  }, [currentStage]);

  // Binary particle streams (Stage 3)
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
        color: Math.random() > 0.4 ? "#059669" : "#475569",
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

      if (elapsed > 0.4 && !decodingStarted) {
        decodingStarted = true;
        startTextScramble();
      }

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

  // Execute the Run ▶ action to shift to next stage
  const handleExecuteRun = useCallback(() => {
    setButtonPressed(true);
    setTimeout(() => setButtonPressed(false), 200);

    setCurrentStage((prev) => {
      const next = (prev + 1) as StageId;
      if (next === 3) {
        setTimeout(() => triggerBinaryStreams(), 150);
      }
      return next <= 3 ? next : 3;
    });
  }, [triggerBinaryStreams]);

  // Virtual Cursor that glides in and clicks the Run button
  const triggerVirtualCursorGlide = useCallback(() => {
    const cursorEl = virtualCursorRef.current;
    const btnEl = runBtnRef.current;
    if (!cursorEl || !btnEl) return;

    if (cursorTlRef.current) cursorTlRef.current.kill();

    const btnRect = btnEl.getBoundingClientRect();
    const targetX = btnRect.left + btnRect.width / 2;
    const targetY = btnRect.top + btnRect.height / 2;

    const startX = Math.min(window.innerWidth - 60, targetX + 220);
    const startY = Math.max(40, targetY - 140);
    const midX = targetX + 90;
    const midY = targetY - 60;

    gsap.set(cursorEl, {
      x: startX,
      y: startY,
      opacity: 0,
      scale: 0.9,
    });

    const tl = gsap.timeline();
    cursorTlRef.current = tl;

    // 1. Fade in
    tl.to(cursorEl, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });

    // 2. Curved glide to Run button (~1.8s)
    const proxy = { x: startX, y: startY };
    tl.to(proxy, {
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        const p = tl.progress();
        const t = Math.max(0, Math.min(1, (p - 0.15) / 0.7));
        const oneMinusT = 1 - t;
        const bx = oneMinusT * oneMinusT * startX + 2 * oneMinusT * t * midX + t * t * targetX;
        const by = oneMinusT * oneMinusT * startY + 2 * oneMinusT * t * midY + t * t * targetY;
        gsap.set(cursorEl, { x: bx, y: by });
      },
    });

    // 3. Hover pause
    tl.to({}, { duration: 0.2 });

    // 4. Click press & trigger
    tl.to(cursorEl, {
      scale: 0.82,
      duration: 0.1,
      onStart: () => {
        if (rippleRef.current) {
          gsap.fromTo(
            rippleRef.current,
            { x: targetX, y: targetY, scale: 0.2, opacity: 0.9 },
            { scale: 2.2, opacity: 0, duration: 0.5, ease: "power2.out" }
          );
        }
        handleExecuteRun();
      },
    });

    tl.to(cursorEl, { scale: 1, duration: 0.15 });
    // 5. Fade out
    tl.to(cursorEl, { opacity: 0, duration: 0.3, delay: 0.2 });
  }, [handleExecuteRun]);

  // Launch virtual cursor glide after each stage loads (unless user interacts)
  useEffect(() => {
    if (isManual || currentStage >= 3) return;

    const timer = setTimeout(() => {
      triggerVirtualCursorGlide();
    }, 1800);

    return () => clearTimeout(timer);
  }, [currentStage, isManual, triggerVirtualCursorGlide]);

  // Abort virtual cursor immediately if visitor moves mouse or keys
  useEffect(() => {
    const handleUserInteraction = () => {
      setIsManual(true);
      if (cursorTlRef.current) cursorTlRef.current.kill();
      if (virtualCursorRef.current) {
        gsap.to(virtualCursorRef.current, { opacity: 0, duration: 0.15 });
      }
    };

    window.addEventListener("mousemove", handleUserInteraction, { once: true });
    window.addEventListener("touchstart", handleUserInteraction, { once: true, passive: true });
    window.addEventListener("keydown", handleUserInteraction, { once: true });

    return () => {
      window.removeEventListener("mousemove", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };
  }, []);

  const selectStageManual = (id: StageId) => {
    setIsManual(true);
    if (cursorTlRef.current) cursorTlRef.current.kill();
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

      {/* Virtual Cursor Ripple */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          backgroundColor: "rgba(5, 150, 105, 0.25)",
          border: "2px solid #059669",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: 0,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Virtual Cursor: Sharp Dark Arrow with 'Moaaz' Nametag */}
      <div
        ref={virtualCursorRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          display: "flex",
          alignItems: "center",
          gap: "6px",
          filter: "drop-shadow(0 4px 10px rgba(15, 23, 42, 0.2))",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: "rotate(-10deg)" }}
        >
          <path
            d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <span
          style={{
            backgroundColor: "#0F172A",
            color: "#FFFFFF",
            fontSize: "11px",
            fontFamily: "monospace",
            fontWeight: 600,
            padding: "2px 8px",
            borderRadius: "4px",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            letterSpacing: "0.5px",
          }}
        >
          Moaaz
        </span>
      </div>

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
          backgroundColor: "rgba(255, 255, 255, 0.92)",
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
            {/* Window Titlebar with Run ▶ Button */}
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
              {/* Window dots */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#EF4444" }} />
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#10B981" }} />
                <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#334155", fontWeight: 600, marginLeft: "8px" }}>
                  {STAGES[currentStage].tabFile}
                </span>
              </div>

              {/* Run ▶ / Debug Action Button */}
              <button
                ref={runBtnRef}
                type="button"
                onClick={handleExecuteRun}
                aria-label={`Run ${STAGES[currentStage].title} stage`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 12px",
                  backgroundColor: "#059669",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(5, 150, 105, 0.25)",
                  transform: buttonPressed ? "scale(0.92)" : "scale(1)",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#047857")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#059669")}
              >
                <span>Run ▶</span>
              </button>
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
              onClick={handleExecuteRun}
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
          {/* Moaaz's Portrait Photo + 3D Isometric Hologram Engine */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(16px, 3vw, 28px)",
              marginBottom: "clamp(20px, 3vh, 32px)",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "clamp(120px, 16vw, 170px)",
                height: "clamp(120px, 16vw, 170px)",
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
                src="/moaaz_portrait.jpg"
                alt="Moaaz Ali — Software Engineer"
                fill
                sizes="170px"
                priority
                style={{
                  objectFit: "cover",
                  objectPosition: "center 12%",
                  borderRadius: "50%",
                }}
              />
            </div>

            {/* Architectural 3D Holographic Cube */}
            {portraitRevealed && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                  padding: "10px 14px",
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
                  animation: "fadeIn 0.6s ease-out",
                }}
              >
                <Architectural3DCube size="sm" />
                <span
                  style={{
                    fontSize: "10px",
                    fontFamily: "monospace",
                    color: "#059669",
                    fontWeight: 700,
                    letterSpacing: "1px",
                  }}
                >
                  LIVE ENGINE
                </span>
              </div>
            )}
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
              color: "#059669",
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
