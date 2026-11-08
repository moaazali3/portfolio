"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Particle {
  x: number;
  y: number;
  char: string;
  speed: number;
  direction: 1 | -1; // 1 = from left, -1 = from right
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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [assembledName, setAssembledName] = useState("010101010");
  const [assembledRole, setAssembledRole] = useState("01001010010010010");
  const [isDecoded, setIsDecoded] = useState(false);
  const [portraitRevealed, setPortraitRevealed] = useState(false);
  const animFrameRef = useRef<number | null>(null);

  const targetName = "Moaaz Ali";
  const targetRole = "Software Engineer";

  const runBinaryAssembly = () => {
    setIsDecoded(false);
    setPortraitRevealed(false);
    setAssembledName("010101010");
    setAssembledRole("01001010010010010");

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

    // Generate incoming binary streams from left and right
    const particles: Particle[] = [];
    const particleCount = 120;
    const centerX = width / 2;
    const centerY = height * 0.42;

    for (let i = 0; i < particleCount; i++) {
      const fromLeft = i % 2 === 0;
      particles.push({
        x: fromLeft ? -Math.random() * 200 : width + Math.random() * 200,
        y: centerY + (Math.random() - 0.5) * 140,
        char: Math.random() > 0.5 ? "1" : "0",
        speed: 8 + Math.random() * 14,
        direction: fromLeft ? 1 : -1,
        targetX: centerX + (Math.random() - 0.5) * 160,
        alpha: 0.2 + Math.random() * 0.7,
        size: 11 + Math.random() * 4,
        color: Math.random() > 0.4 ? "#059669" : "#64748B", // Emerald and Slate
      });
    }

    let startTime = performance.now();
    let decodingStarted = false;

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = (time - startTime) / 1000;

      // Draw and move binary particles
      let activeParticles = 0;
      for (const p of particles) {
        if (p.direction === 1 && p.x < p.targetX) {
          p.x += p.speed;
          activeParticles++;
        } else if (p.direction === -1 && p.x > p.targetX) {
          p.x -= p.speed;
          activeParticles++;
        } else {
          // Converged: scatter fade out
          p.alpha -= 0.03;
        }

        if (p.alpha > 0) {
          ctx.font = `${p.size}px monospace`;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillText(p.char, p.x, p.y);
          // Mutate characters occasionally
          if (Math.random() < 0.08) {
            p.char = p.char === "1" ? "0" : "1";
          }
        }
      }
      ctx.globalAlpha = 1;

      // Trigger text decoding after particles start converging (~0.6s)
      if (elapsed > 0.6 && !decodingStarted) {
        decodingStarted = true;
        startTextScramble();
      }

      // Reveal portrait photo at ~1.4s
      if (elapsed > 1.2 && !portraitRevealed) {
        setPortraitRevealed(true);
      }

      if (elapsed < 3.2 || activeParticles > 0) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Animation finished: clear canvas to save battery/CPU
        ctx.clearRect(0, 0, width, height);
        setIsDecoded(true);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    // Text Scramble & Resolution logic
    const startTextScramble = () => {
      let step = 0;
      const totalSteps = 24;
      const interval = setInterval(() => {
        step++;
        // Scramble Name
        const nameChars = targetName.split("").map((targetChar, idx) => {
          if (targetChar === " ") return " ";
          const lockThreshold = (idx / targetName.length) * (totalSteps * 0.7);
          if (step > lockThreshold + 4) return targetChar;
          return Math.random() > 0.5 ? "1" : "0";
        });
        setAssembledName(nameChars.join(""));

        // Scramble Role
        const roleChars = targetRole.split("").map((targetChar, idx) => {
          if (targetChar === " ") return " ";
          const lockThreshold = (idx / targetRole.length) * (totalSteps * 0.8);
          if (step > lockThreshold + 6) return targetChar;
          return Math.random() > 0.5 ? "1" : "0";
        });
        setAssembledRole(roleChars.join(""));

        if (step >= totalSteps) {
          clearInterval(interval);
          setAssembledName(targetName);
          setAssembledRole(targetRole);
          setIsDecoded(true);
        }
      }, 50);
    };

    return () => {
      window.removeEventListener("resize", onResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  };

  useEffect(() => {
    const cleanup = runBinaryAssembly();
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <section
      id="hero"
      aria-label="Moaaz Ali — Software Engineer"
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
        padding: "clamp(60px, 10vh, 120px) clamp(20px, 5vw, 64px)",
        overflow: "hidden",
        fontFamily: "var(--font-body), sans-serif",
      }}
    >
      {/* Light Mode Subtle Blueprint/Grid Watermark */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(#E2E8F0 1px, transparent 1px), radial-gradient(#F1F5F9 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          backgroundPosition: "0 0, 20px 20px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />

      {/* HTML5 Canvas for Incoming Binary Stream Animation */}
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

      {/* Replay Assembly Button */}
      <div
        style={{
          position: "absolute",
          top: "clamp(16px, 3vh, 32px)",
          right: "clamp(16px, 3vw, 40px)",
          zIndex: 30,
        }}
      >
        <button
          type="button"
          onClick={runBinaryAssembly}
          aria-label="Replay binary assembly animation"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 16px",
            backgroundColor: "#F8FAFC",
            border: "1px solid #E2E8F0",
            borderRadius: "6px",
            color: "#475569",
            fontSize: "12px",
            fontFamily: "monospace",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#F1F5F9";
            e.currentTarget.style.color = "#0F172A";
            e.currentTarget.style.borderColor = "#CBD5E1";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#F8FAFC";
            e.currentTarget.style.color = "#475569";
            e.currentTarget.style.borderColor = "#E2E8F0";
          }}
        >
          <span>01 Replay Assembly</span>
          <span>↺</span>
        </button>
      </div>

      {/* Main Assembly Content Container */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "1040px",
        }}
      >
        {/* Moaaz's Portrait Photo — Elegant Architectural Light Frame */}
        <div
          style={{
            position: "relative",
            width: "clamp(120px, 16vw, 170px)",
            height: "clamp(120px, 16vw, 170px)",
            marginBottom: "clamp(24px, 4vh, 36px)",
            borderRadius: "50%",
            padding: "4px",
            backgroundColor: "#FFFFFF",
            border: "2px solid #E2E8F0",
            boxShadow:
              "0 20px 40px -15px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.05)",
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

        {/* Assembled Name: Moaaz Ali */}
        <h1
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: "clamp(48px, 8.5vw, 108px)",
            fontWeight: 900,
            letterSpacing: isDecoded ? "-0.04em" : "0.05em",
            lineHeight: 0.95,
            textTransform: "uppercase",
            color: "#0F172A",
            margin: "0 0 16px 0",
            transition: "letter-spacing 0.4s ease",
          }}
        >
          {assembledName}
        </h1>

        {/* Assembled Role: Software Engineer */}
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
            margin: "0 auto clamp(32px, 5vh, 48px) auto",
            fontWeight: 400,
          }}
        >
          Software Engineer. I build the whole product, from the engine to the surface.
        </p>

        {/* Real Engineering Pillars (Light Mode) */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "clamp(32px, 5vh, 48px)",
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

        {/* Action Controls */}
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
              backgroundColor: "#0F172A", // Deep Charcoal Button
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
    </section>
  );
}
