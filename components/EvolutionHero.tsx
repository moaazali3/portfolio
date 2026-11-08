"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function EvolutionHero({
  onExploreProjects,
}: {
  onExploreProjects?: () => void;
}) {
  // Phase: 0 = HTML (1995), 1 = CSS (Obsidian Styling), 2 = React (State & Components), 3 = Engine (Final Production)
  const [phase, setPhase] = useState<number>(0);
  const [promptText, setPromptText] = useState("");
  const [consoleMsg, setConsoleMsg] = useState("");
  const [buttonClicked, setButtonClicked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const promptBoxRef = useRef<HTMLDivElement | null>(null);
  const finalContentRef = useRef<HTMLDivElement | null>(null);

  // Play the choreographed cinematic animation
  useEffect(() => {
    let isCancelled = false;
    const timeouts: NodeJS.Timeout[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        if (!isCancelled) fn();
      }, ms);
      timeouts.push(t);
    };

    // --- STEP 1: HTML Era (0.0s - 1.4s) ---
    setPhase(0);
    setPromptText('<h1 id="name">Moaaz Ali</h1>\n<button id="cta">View Projects</button>');
    setConsoleMsg("User-Agent Default Stylesheet active.");

    // Button click simulation
    schedule(() => {
      setButtonClicked(true);
      if (buttonRef.current) {
        gsap.to(buttonRef.current, { scale: 0.92, duration: 0.1, yoyo: true, repeat: 1 });
      }
    }, 1100);

    // --- STEP 2: CSS Transition (1.4s - 2.6s) ---
    schedule(() => {
      setPhase(1);
      setPromptText('import "@/styles/obsidian-tokens.css";\n\nbody { background: #080B09; font-family: Inter; }');
      setConsoleMsg("/* Times New Roman detected. Injecting obsidian architecture... */");

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { scale: 0.9, opacity: 0.7 },
          { scale: 1, opacity: 1, duration: 0.6, ease: "power2.out" }
        );
      }
    }, 1600);

    // --- STEP 3: React & TypeScript (2.6s - 3.8s) ---
    schedule(() => {
      setPhase(2);
      setPromptText('const [state, setState] = useState("reactive");\n<Component onAction={explore} />');
      setConsoleMsg("// Mounting reactive state & spring physics...");

      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { scale: 0.95 },
          { scale: 1, duration: 0.4, ease: "back.out(1.7)" }
        );
      }
    }, 2800);

    // --- STEP 4: The Production Engine (3.8s+) ---
    schedule(() => {
      setPhase(3);
      setIsCompleted(true);
      setPromptText("$ dotnet run --configuration Release\n✓ Clean Architecture Core Loaded. Serving Production.");
      setConsoleMsg("✓ Compiled in 24ms • Ready");

      // Animate the prompt box out or into the top corner
      if (promptBoxRef.current) {
        gsap.to(promptBoxRef.current, {
          y: -20,
          opacity: 0,
          scale: 0.95,
          duration: 0.5,
          ease: "power2.in",
        });
      }

      // Animate the final full landing page in
      if (finalContentRef.current) {
        gsap.fromTo(
          finalContentRef.current,
          { opacity: 0, y: 30, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
        );
      }
    }, 4000);

    return () => {
      isCancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, []);

  const skipToFinal = () => {
    setPhase(3);
    setIsCompleted(true);
    if (promptBoxRef.current) promptBoxRef.current.style.display = "none";
    if (finalContentRef.current) {
      finalContentRef.current.style.opacity = "1";
      finalContentRef.current.style.transform = "none";
    }
  };

  const restartAnimation = () => {
    setIsCompleted(false);
    setPhase(0);
    setButtonClicked(false);
    if (promptBoxRef.current) {
      promptBoxRef.current.style.display = "block";
      promptBoxRef.current.style.opacity = "1";
      promptBoxRef.current.style.transform = "none";
    }
    // Re-trigger by reloading or resetting state
    window.location.reload();
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Moaaz Ali — Software Engineer"
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: phase === 0 ? "#F9FAFB" : "#080B09",
        color: phase === 0 ? "#111827" : "#F3F4F6",
        transition: "background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s ease",
        padding: "clamp(32px, 6vh, 80px) clamp(16px, 4vw, 48px)",
        overflow: "hidden",
        fontFamily: phase === 0 ? "'Times New Roman', serif" : "var(--font-body), sans-serif",
      }}
    >
      {/* Background Subtle Gradient Glow in Dark Phases */}
      {phase > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "clamp(300px, 60vw, 800px)",
            height: "clamp(300px, 60vw, 800px)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(8, 11, 9, 0) 70%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
      )}

      {/* Top Floating Control Bar */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          zIndex: 50,
        }}
      >
        {!isCompleted ? (
          <button
            type="button"
            onClick={skipToFinal}
            style={{
              padding: "6px 14px",
              backgroundColor: phase === 0 ? "#E5E7EB" : "rgba(255, 255, 255, 0.06)",
              color: phase === 0 ? "#111827" : "#10B981",
              border: phase === 0 ? "1px solid #D1D5DB" : "1px solid rgba(16, 185, 129, 0.3)",
              borderRadius: "4px",
              fontSize: "12px",
              fontFamily: "monospace",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Skip Intro &rarr;
          </button>
        ) : (
          <button
            type="button"
            onClick={restartAnimation}
            style={{
              padding: "6px 14px",
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              color: "#9CA3AF",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "4px",
              fontSize: "12px",
              fontFamily: "monospace",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9CA3AF")}
          >
            Replay Evolution ↺
          </button>
        )}
      </div>

      {/* Floating Interactive Code & Console Prompt (Active during Phases 0, 1, 2) */}
      {!isCompleted && (
        <div
          ref={promptBoxRef}
          style={{
            position: "absolute",
            top: " clamp(60px, 12vh, 100px)",
            width: "clamp(320px, 90vw, 680px)",
            backgroundColor: phase === 0 ? "#FFFFFF" : "#0D110E",
            border: phase === 0 ? "1px solid #D1D5DB" : "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "8px",
            boxShadow: phase === 0 ? "0 4px 16px rgba(0,0,0,0.06)" : "0 16px 40px rgba(0,0,0,0.5)",
            overflow: "hidden",
            zIndex: 30,
            transition: "all 0.4s ease",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "8px 14px",
              backgroundColor: phase === 0 ? "#F3F4F6" : "#070908",
              borderBottom: phase === 0 ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.05)",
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
            <span
              style={{
                fontSize: "11px",
                fontFamily: "monospace",
                color: phase === 0 ? "#4B5563" : "#9CA3AF",
              }}
            >
              {phase === 0 ? "1. index.html" : phase === 1 ? "2. styles.css" : "3. React.tsx"}
            </span>
          </div>

          {/* Code Window */}
          <div
            style={{
              padding: "16px",
              fontFamily: "Consolas, Monaco, monospace",
              fontSize: "13px",
              lineHeight: 1.5,
              whiteSpace: "pre-wrap",
              color: phase === 0 ? "#1F2937" : "#34D399",
            }}
          >
            {promptText}
          </div>

          {/* Console Log footer */}
          <div
            style={{
              padding: "8px 14px",
              backgroundColor: phase === 0 ? "#F9FAFB" : "#050706",
              borderTop: phase === 0 ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.04)",
              fontSize: "11px",
              fontFamily: "monospace",
              color: phase === 0 ? "#6B7280" : "#A7F3D0",
            }}
          >
            {consoleMsg}
          </div>
        </div>
      )}

      {/* --- PHASES 0, 1, 2: The Evolving Live Surface in Viewport Center --- */}
      {!isCompleted ? (
        <div
          style={{
            marginTop: "clamp(140px, 22vh, 180px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
          }}
        >
          {/* Morphing Heading */}
          <h1
            ref={headingRef}
            style={{
              fontSize: phase === 0 ? "42px" : "clamp(48px, 8vw, 96px)",
              fontWeight: phase === 0 ? "normal" : 900,
              fontFamily: phase === 0 ? "'Times New Roman', serif" : "var(--font-display), sans-serif",
              letterSpacing: phase === 0 ? "normal" : "-0.04em",
              textTransform: phase === 0 ? "none" : "uppercase",
              margin: "0 0 16px 0",
              color: phase === 0 ? "#000000" : "#FFFFFF",
              transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            Moaaz Ali
          </h1>

          {/* Morphing Subtitle */}
          <p
            style={{
              fontSize: phase === 0 ? "18px" : "clamp(16px, 2.2vw, 22px)",
              fontFamily: phase === 0 ? "'Times New Roman', serif" : "var(--font-body), sans-serif",
              color: phase === 0 ? "#374151" : "#9CA3AF",
              margin: "0 0 28px 0",
              transition: "all 0.6s ease",
            }}
          >
            {phase === 0
              ? "Software Engineer"
              : "Software Engineer. I build the whole product, from the engine to the surface."}
          </p>

          {/* Morphing Action Button */}
          <button
            ref={buttonRef}
            type="button"
            style={{
              padding: phase === 0 ? "4px 12px" : "12px 28px",
              backgroundColor: phase === 0 ? "#E5E7EB" : phase === 1 ? "transparent" : "#10B981",
              color: phase === 0 ? "#000000" : phase === 1 ? "#10B981" : "#080B09",
              border: phase === 0 ? "2px outset #D1D5DB" : "1px solid #10B981",
              borderRadius: phase === 0 ? "0px" : "6px",
              fontSize: phase === 0 ? "14px" : "15px",
              fontFamily: phase === 0 ? "'Times New Roman', serif" : "var(--font-body), sans-serif",
              fontWeight: phase === 0 ? "normal" : 700,
              cursor: "pointer",
              boxShadow: buttonClicked ? "inset 0 2px 4px rgba(0,0,0,0.2)" : phase > 1 ? "0 4px 20px rgba(16, 185, 129, 0.25)" : "none",
              transition: "all 0.4s ease",
            }}
          >
            <span>View Projects</span>
            {phase > 0 && <span style={{ marginLeft: "8px" }}>&rarr;</span>}
          </button>
        </div>
      ) : (
        /* --- PHASE 3: The Definitive Production Landing Page (Zero AI Slop) --- */
        <div
          ref={finalContentRef}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            maxWidth: "960px",
            zIndex: 10,
          }}
        >
          {/* Main Name — Clean, Authoritative, NO cheesy pill badge */}
          <h1
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(56px, 10vw, 124px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#F3F4F6",
              margin: "0 0 24px 0",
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
            }}
          >
            Software Engineer. I build the whole product, from the engine to the surface.
          </p>

          {/* Architecture Badges: Real engineering stacks */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "44px",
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
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "4px",
                  fontSize: "13px",
                  fontFamily: "monospace",
                  color: "#D1D5DB",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Main Action Buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              justifyContent: "center",
              alignItems: "center",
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
          </div>
        </div>
      )}
    </section>
  );
}
