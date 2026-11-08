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
  authorComment: {
    tag: string;
    text: string;
    cta: string;
  };
}

const STAGES: StageConfig[] = [
  {
    id: 0,
    title: "HTML",
    tabFile: "index.html",
    code: `<main id="app">\n  <h1>Hello World</h1>\n  <button id="cta">Initialize System</button>\n</main>`,
    log: "Raw DOM node mounted. No cascading styles applied.",
    authorComment: {
      tag: "1995 RAW HTML",
      text: "إيه ده؟ ده قديم أوي... HTML خام بتاع التسعينات! مفيش حتى CSS؟ مبتدئين ده ولا إيه؟ 😂 يلا نعمل Upgrade ونحط استايل محترم.",
      cta: "Upgrade to CSS ⚡",
    },
  },
  {
    id: 1,
    title: "CSS",
    tabFile: "styles.css",
    code: `#app {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  font-family: 'Inter', sans-serif;\n}\nbutton {\n  background: #0F172A;\n  color: #FFFFFF;\n  border-radius: 8px;\n  padding: 10px 24px;\n}`,
    log: "CSS box model rendered. Visual typography & geometry active.",
    authorComment: {
      tag: "STATIC STYLES",
      text: "الشكل بقى نضيف، بس ده مجرد CSS استاتيك! فين الـ State والـ Interactivity والـ Components الحقيقية؟ محتاجين React! ⚛️",
      cta: "Upgrade to React ⚡",
    },
  },
  {
    id: 2,
    title: "React",
    tabFile: "App.tsx",
    code: `export function App() {\n  const [ready, setReady] = useState(false);\n  return (\n    <div className="surface">\n      <HeroCard status={ready ? "Active" : "Idle"} />\n      <button onClick={() => setReady(true)}>Deploy</button>\n    </div>\n  );\n}`,
    log: "Component tree mounted with Virtual DOM reconciliation.",
    authorComment: {
      tag: "CLIENT SURFACE",
      text: "تمام كـ Frontend لطيف، بس ده مجرد القشرة اللي على الوش! فين الـ Backend الحقيقي؟ فين الـ Clean Architecture والـ High-Throughput Engines؟ شغّل المحرك الحقيقي! 🚀",
      cta: "Boot Production Engine 🚀",
    },
  },
  {
    id: 3,
    title: "Binary & Engine",
    tabFile: "Program.cs",
    code: `$ dotnet run --configuration Release\n[Engine] 4-Layer Clean Architecture Initialized\n[Domain] CQRS Commands & MediatR Pipeline Connected\n[SignalR] Zero-Latency Binary Event Streams Active...`,
    log: "Production binary streams converged. Full-stack engine operating at full capacity.",
    authorComment: {
      tag: "ENTERPRISE CORE",
      text: "ده الشغل الصح! من عمق الـ Backend والـ Binary Streams لحد الـ Pixel-Perfect Surface.",
      cta: "Explore Architecture",
    },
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
  const [typingComplete, setTypingComplete] = useState(false);
  const [commentaryVisible, setCommentaryVisible] = useState(false);
  const [isManual, setIsManual] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(false);

  // Binary States for Stage 3 (MUST START VOID/EMPTY!)
  const [assembledName, setAssembledName] = useState("");
  const [assembledRole, setAssembledRole] = useState("");
  const [binaryStreaming, setBinaryStreaming] = useState(false);
  const [isDecoded, setIsDecoded] = useState(false);
  const [portraitRevealed, setPortraitRevealed] = useState(false);

  // DOM Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const upgradeBtnRef = useRef<HTMLButtonElement | null>(null);
  const virtualCursorRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);
  const cursorTlRef = useRef<gsap.core.Timeline | null>(null);

  const targetName = "MOAAZ ALI";
  const targetRole = "SOFTWARE ENGINEER";

  // 1. Sequential Typewriter Effect
  useEffect(() => {
    // Reset state for new stage
    setTypedCode("");
    setTypingComplete(false);
    setCommentaryVisible(false);

    if (currentStage === 3) {
      // In stage 3, we immediately initiate the binary convergence from empty void
      setAssembledName("");
      setAssembledRole("");
      setIsDecoded(false);
      setPortraitRevealed(false);
      setBinaryStreaming(true);
      triggerBinaryStreams();
      return;
    }

    const fullCode = STAGES[currentStage].code;
    let idx = 0;

    const interval = setInterval(() => {
      idx += 3;
      if (idx >= fullCode.length) {
        setTypedCode(fullCode);
        setTypingComplete(true);
        clearInterval(interval);

        // Commentary appears 350ms after typing finishes
        setTimeout(() => {
          setCommentaryVisible(true);
        }, 350);
      } else {
        setTypedCode(fullCode.slice(0, idx));
      }
    }, 12);

    return () => clearInterval(interval);
  }, [currentStage]);

  // 2. Binary Stream Collision & Materialization (Strictly from Void)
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
    const particleCount = 180;
    const centerX = width / 2;
    const centerY = height * 0.42;

    // Binary streams injected from far left & far right
    for (let i = 0; i < particleCount; i++) {
      const fromLeft = i % 2 === 0;
      particles.push({
        x: fromLeft ? -Math.random() * 300 : width + Math.random() * 300,
        y: centerY + (Math.random() - 0.5) * 180,
        char: Math.random() > 0.5 ? "1" : "0",
        speed: 14 + Math.random() * 22,
        direction: fromLeft ? 1 : -1,
        targetX: centerX + (Math.random() - 0.5) * 220,
        alpha: 0.4 + Math.random() * 0.6,
        size: 11 + Math.random() * 6,
        color: Math.random() > 0.45 ? "#059669" : "#0F172A",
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
          p.alpha -= 0.04;
        }

        if (p.alpha > 0) {
          ctx.font = `bold ${p.size}px monospace`;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillText(p.char, p.x, p.y);
          if (Math.random() < 0.12) {
            p.char = p.char === "1" ? "0" : "1";
          }
        }
      }
      ctx.globalAlpha = 1;

      // Streams collide at center -> Materialization begins!
      if (elapsed > 0.45 && !decodingStarted) {
        decodingStarted = true;
        startTextMaterialization();
      }

      // Once text begins solidifying, reveal suit portrait & 3D engine cube
      if (elapsed > 1.2 && !portraitRevealed) {
        setPortraitRevealed(true);
      }

      if (elapsed < 3.2 || activeParticles > 0) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
        setBinaryStreaming(false);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    // Letter-by-letter materialization out of the colliding streams
    const startTextMaterialization = () => {
      let step = 0;
      const totalSteps = 24;

      const interval = setInterval(() => {
        step++;

        // Name starts completely empty and assembles out of 0/1 bits
        const nameChars = targetName.split("").map((ch, idx) => {
          if (ch === " ") return " ";
          const lock = (idx / targetName.length) * (totalSteps * 0.7);
          if (step > lock + 4) return ch;
          // Binary glyphs flashing during collision
          return Math.random() > 0.5 ? "1" : "0";
        });
        setAssembledName(nameChars.join(""));

        // Role assembles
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
      }, 42);
    };

    return () => {
      window.removeEventListener("resize", onResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [targetName, targetRole, portraitRevealed]);

  // Execute Upgrade to shift to next stage
  const handleUpgrade = useCallback(() => {
    setButtonPressed(true);
    setTimeout(() => setButtonPressed(false), 200);

    setCurrentStage((prev) => {
      const next = (prev + 1) as StageId;
      return next <= 3 ? next : 3;
    });
  }, []);

  // 3. Virtual Cursor gliding in to click the Upgrade button
  const triggerVirtualCursorGlide = useCallback(() => {
    const cursorEl = virtualCursorRef.current;
    const btnEl = upgradeBtnRef.current;
    if (!cursorEl || !btnEl) return;

    if (cursorTlRef.current) cursorTlRef.current.kill();

    const btnRect = btnEl.getBoundingClientRect();
    const targetX = btnRect.left + btnRect.width / 2;
    const targetY = btnRect.top + btnRect.height / 2;

    const startX = Math.min(window.innerWidth - 40, targetX + 180);
    const startY = Math.max(50, targetY - 120);
    const midX = targetX + 70;
    const midY = targetY - 45;

    gsap.set(cursorEl, {
      x: startX,
      y: startY,
      opacity: 0,
      scale: 0.9,
    });

    const tl = gsap.timeline();
    cursorTlRef.current = tl;

    // 1. Enter with opacity
    tl.to(cursorEl, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" });

    // 2. Natural curved glide to the Upgrade button (~1.4s)
    const proxy = { x: startX, y: startY };
    tl.to(proxy, {
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        const p = tl.progress();
        const t = Math.max(0, Math.min(1, (p - 0.1) / 0.8));
        const oneMinusT = 1 - t;
        const bx = oneMinusT * oneMinusT * startX + 2 * oneMinusT * t * midX + t * t * targetX;
        const by = oneMinusT * oneMinusT * startY + 2 * oneMinusT * t * midY + t * t * targetY;
        gsap.set(cursorEl, { x: bx, y: by });
      },
    });

    // 3. Hover pause
    tl.to({}, { duration: 0.25 });

    // 4. Click press & trigger upgrade
    tl.to(cursorEl, {
      scale: 0.82,
      duration: 0.1,
      onStart: () => {
        if (rippleRef.current) {
          gsap.fromTo(
            rippleRef.current,
            { x: targetX, y: targetY, scale: 0.2, opacity: 0.9 },
            { scale: 2.2, opacity: 0, duration: 0.45, ease: "power2.out" }
          );
        }
        handleUpgrade();
      },
    });

    tl.to(cursorEl, { scale: 1, duration: 0.15 });
    // 5. Fade out
    tl.to(cursorEl, { opacity: 0, duration: 0.3, delay: 0.2 });
  }, [handleUpgrade]);

  // Virtual cursor launches automatically once commentary appears (unless user interacted)
  useEffect(() => {
    if (isManual || currentStage >= 3 || !commentaryVisible) return;

    const timer = setTimeout(() => {
      triggerVirtualCursorGlide();
    }, 700);

    return () => clearTimeout(timer);
  }, [commentaryVisible, currentStage, isManual, triggerVirtualCursorGlide]);

  // Detect user manual mouse/touch/keyboard interaction to yield control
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
  };

  const skipToFinal = () => {
    selectStageManual(3);
  };

  const replayEvolution = () => {
    setIsManual(false);
    setButtonPressed(false);
    setIsDecoded(false);
    setPortraitRevealed(false);
    setAssembledName("");
    setAssembledRole("");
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
          opacity: 0.55,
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
          zIndex: 4,
        }}
      />

      {/* Evolution Controls Bar */}
      <header
        style={{
          width: "100%",
          maxWidth: "780px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "6px 14px",
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          border: "1px solid #E2E8F0",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          zIndex: 30,
          marginTop: "clamp(48px, 7vh, 64px)",
          marginBottom: "16px",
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
                padding: "4px 12px",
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

      {/* --- PHASES 0, 1, 2: The Progressive Coding IDE + Live Element Viewport + Sarcastic Commentary --- */}
      {currentStage < 3 ? (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            maxWidth: "780px",
            marginTop: 0,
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
              marginBottom: "clamp(20px, 3vh, 28px)",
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
              {/* Window dots */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#EF4444" }} />
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#10B981" }} />
                <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#334155", fontWeight: 600, marginLeft: "8px" }}>
                  {STAGES[currentStage].tabFile}
                </span>
              </div>

              {/* Status indicator */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span
                  style={{
                    display: "inline-block",
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: typingComplete ? "#059669" : "#D97706",
                  }}
                />
                <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#64748B" }}>
                  {typingComplete ? "Compiled" : "Typing..."}
                </span>
              </div>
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
                minHeight: "108px",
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

          {/* Live Element Rendering Directly Under Code (Appears when typed) */}
          <div
            style={{
              width: "100%",
              padding: "clamp(24px, 4vh, 36px)",
              backgroundColor: currentStage === 0 ? "#F8FAFC" : "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "10px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "14px",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
              opacity: typingComplete ? 1 : 0.4,
              transition: "opacity 0.4s ease, transform 0.4s ease",
              transform: typingComplete ? "translateY(0)" : "translateY(8px)",
            }}
          >
            {/* Heading */}
            <h1
              style={{
                fontSize: currentStage === 0 ? "30px" : "clamp(32px, 4.5vw, 44px)",
                fontWeight: currentStage === 0 ? "normal" : 800,
                fontFamily: currentStage === 0 ? "'Times New Roman', serif" : "var(--font-display), sans-serif",
                color: "#0F172A",
                margin: 0,
                letterSpacing: currentStage === 0 ? "normal" : "-0.03em",
                transition: "all 0.3s ease",
              }}
            >
              {currentStage === 0 ? "Hello World" : "Moaaz Ali"}
            </h1>

            {/* Subtitle / Role */}
            <p
              style={{
                fontSize: currentStage === 0 ? "15px" : "17px",
                fontFamily: currentStage === 0 ? "'Times New Roman', serif" : "var(--font-body), sans-serif",
                color: "#475569",
                margin: 0,
              }}
            >
              {currentStage === 0 ? "Underlying system prototype" : "Software Engineer • Full-Stack Systems"}
            </p>

            {/* Stage-styled Button */}
            <button
              type="button"
              style={{
                marginTop: "6px",
                padding: currentStage === 0 ? "4px 14px" : "10px 24px",
                backgroundColor: currentStage === 0 ? "#E2E8F0" : currentStage === 1 ? "#0F172A" : "#059669",
                color: currentStage === 0 ? "#0F172A" : "#FFFFFF",
                border: currentStage === 0 ? "2px outset #CBD5E1" : "none",
                borderRadius: currentStage === 0 ? "0px" : "6px",
                fontSize: currentStage === 0 ? "13px" : "14px",
                fontWeight: currentStage === 0 ? "normal" : 600,
                cursor: "pointer",
                boxShadow: currentStage > 0 ? "0 4px 12px rgba(15, 23, 42, 0.1)" : "none",
              }}
            >
              {currentStage === 0 ? "Initialize System" : "Client Surface Button"}
            </button>
          </div>

          {/* --- Sarcastic Author Reaction & Upgrade Trigger Bubble --- */}
          {commentaryVisible && (
            <div
              style={{
                position: "relative",
                width: "100%",
                marginTop: "20px",
                padding: "16px 20px",
                backgroundColor: "#FFFFFF",
                border: "2px solid #059669",
                borderRadius: "12px",
                boxShadow: "0 12px 32px -8px rgba(5, 150, 105, 0.18)",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                zIndex: 20,
              }}
            >
              {/* Header: Author + Badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div
                    style={{
                      position: "relative",
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: "2px solid #059669",
                    }}
                  >
                    <Image
                      src="/moaaz_portrait.jpg"
                      alt="Moaaz Ali"
                      fill
                      sizes="32px"
                      style={{ objectFit: "cover", objectPosition: "center 15%" }}
                    />
                  </div>
                  <div>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#0F172A" }}>
                      Moaaz Ali
                    </span>
                    <span style={{ fontSize: "11px", color: "#64748B", marginLeft: "6px", fontFamily: "monospace" }}>
                      Reviewing code...
                    </span>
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
                    letterSpacing: "0.5px",
                  }}
                >
                  {STAGES[currentStage].authorComment.tag}
                </span>
              </div>

              {/* Sarcastic Arabic Critique */}
              <p
                dir="rtl"
                style={{
                  margin: 0,
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "#1E293B",
                  fontWeight: 500,
                  fontFamily: "var(--font-body), system-ui, sans-serif",
                }}
              >
                {STAGES[currentStage].authorComment.text}
              </p>

              {/* Upgrade Button (Clicked by Virtual Cursor or Visitor) */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  marginTop: "4px",
                }}
              >
                <button
                  ref={upgradeBtnRef}
                  type="button"
                  onClick={handleUpgrade}
                  aria-label={STAGES[currentStage].authorComment.cta}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 20px",
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 700,
                    fontFamily: "monospace",
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)",
                    transform: buttonPressed ? "scale(0.92)" : "scale(1)",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#047857")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#059669")}
                >
                  <span>{STAGES[currentStage].authorComment.cta}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* --- STAGE 3: THE FINAL CLIMAX (Materialized strictly from Void by Binary Streams) --- */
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
            minHeight: "480px",
            justifyContent: "center",
          }}
        >
          {/* While streaming and before decoding, nothing is visible in the void */}
          {binaryStreaming && !assembledName && (
            <div
              style={{
                fontFamily: "monospace",
                fontSize: "13px",
                color: "#059669",
                letterSpacing: "2px",
                padding: "8px 16px",
                backgroundColor: "rgba(5, 150, 105, 0.08)",
                borderRadius: "4px",
                border: "1px solid rgba(5, 150, 105, 0.2)",
                marginBottom: "24px",
                animation: "pulse 1s infinite",
              }}
            >
              [CONVERGING BINARY STREAMS FROM VOID...]
            </div>
          )}

          {/* Moaaz's Portrait Photo + 3D Isometric Hologram Engine (Materializes strictly after binary collision) */}
          {portraitRevealed ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "clamp(16px, 3vw, 28px)",
                marginBottom: "clamp(20px, 3vh, 32px)",
                animation: "fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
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
            </div>
          ) : (
            <div style={{ height: "clamp(120px, 16vw, 170px)", marginBottom: "clamp(20px, 3vh, 32px)" }} />
          )}

          {/* Assembled Name (Materialized from Void) */}
          {assembledName ? (
            <h1
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "clamp(48px, 8.5vw, 108px)",
                fontWeight: 900,
                letterSpacing: isDecoded ? "-0.04em" : "0.08em",
                lineHeight: 0.95,
                textTransform: "uppercase",
                color: "#0F172A",
                margin: "0 0 14px 0",
                transition: "letter-spacing 0.3s ease",
              }}
            >
              {assembledName}
            </h1>
          ) : (
            <div style={{ height: "clamp(48px, 8.5vw, 108px)", margin: "0 0 14px 0" }} />
          )}

          {/* Assembled Role (Materialized from Void) */}
          {assembledRole ? (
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
          ) : (
            <div style={{ height: "30px", marginBottom: "clamp(20px, 3vh, 32px)" }} />
          )}

          {/* Exact Tagline & Details (Appear after materialization) */}
          {isDecoded && (
            <div style={{ animation: "fadeIn 0.6s ease-out" }}>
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
        </div>
      )}

      {/* Global Injected CSS for subtle animations */}
      <style jsx global>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
        }
      `}</style>
    </section>
  );
}
