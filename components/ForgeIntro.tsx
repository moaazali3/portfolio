"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { burstSparks } from "@/components/EmberCursor";
import { stopScroll, startScroll } from "@/components/SmoothScroll";
import { playClickSound, playFocusSnapSound } from "@/lib/audio";

interface AmbientSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  decay: number;
}

export default function ForgeIntro() {
  const [openingBeat, setOpeningBeat] = useState<boolean>(true);
  const [strikes, setStrikes] = useState<number>(0);
  const [isHammerStriking, setIsHammerStriking] = useState<boolean>(false);
  const [isFlashActive, setIsFlashActive] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [hasFinished, setHasFinished] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hammerGroupRef = useRef<SVGGElement | null>(null);
  const workpieceRef = useRef<SVGGElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const strikesRef = useRef<number>(0);
  const isHammerStrikingRef = useRef<boolean>(false);
  const hammerTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // Check user reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Finish intro and hand off to main site
  const finishIntro = useCallback(() => {
    startScroll();
    setHasFinished(true);
    // Smoothly scroll down past the intro to the workshop scene
    const workshop = document.getElementById("workshop");
    if (workshop) {
      workshop.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Lock scrolling during intro
  useEffect(() => {
    stopScroll();
    return () => {
      startScroll();
    };
  }, []);

  // Beat 1: Black screen with industrial quote for ~1.2s, then cross-fade to the forge
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpeningBeat(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Ambient floating background embers canvas
  useEffect(() => {
    if (openingBeat || hasFinished) return;

    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const embers: AmbientSpark[] = [];
    const MAX_EMBERS = 35;

    for (let i = 0; i < MAX_EMBERS; i++) {
      embers.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.4 - Math.random() * 0.6,
        size: 1 + Math.random() * 1.5,
        alpha: Math.random() * 0.7,
        maxAlpha: 0.3 + Math.random() * 0.5,
        decay: 0.003 + Math.random() * 0.004,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.alpha -= e.decay;

        if (e.y < 0 || e.alpha <= 0) {
          e.x = Math.random() * width;
          e.y = height + 10;
          e.alpha = e.maxAlpha;
        }

        ctx.fillStyle = `rgba(255, 106, 31, ${Math.max(0, e.alpha)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [openingBeat, hasFinished]);

  // Execute a hammer strike
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished) return;
    if (strikesRef.current >= 8) return;

    const nextCount = strikesRef.current + 1;
    strikesRef.current = nextCount;
    setStrikes(nextCount);

    // Audio feedback
    if (nextCount === 8) {
      playFocusSnapSound(0.55);
    } else {
      playClickSound(0.4);
    }

    // Impact position (anvil center top face in viewport)
    let impactX = window.innerWidth / 2;
    let impactY = window.innerHeight * 0.52;

    if (workpieceRef.current) {
      const rect = workpieceRef.current.getBoundingClientRect();
      impactX = rect.left + rect.width / 2;
      impactY = rect.top + rect.height / 2;
    }

    // Spark bursts: 10 sparks on normal strikes, 28 massive sparks on final strike
    burstSparks(impactX, impactY, nextCount === 8 ? 28 : 12);

    // White-hot flash on workpiece
    setIsFlashActive(true);
    setTimeout(() => setIsFlashActive(false), 120);

    // Screen-shake (subtle 2-3px, 90ms)
    if (!prefersReducedMotion && stageRef.current) {
      gsap.killTweensOf(stageRef.current);
      gsap.fromTo(
        stageRef.current,
        {
          x: (Math.random() - 0.5) * 5,
          y: (Math.random() - 0.5) * 4,
        },
        {
          x: 0,
          y: 0,
          duration: 0.1,
          ease: "power2.out",
        }
      );
    }

    // Hammer animation with weighty anticipation and slam
    if (hammerGroupRef.current) {
      if (hammerTimelineRef.current) {
        hammerTimelineRef.current.kill();
      }

      setIsHammerStriking(true);
      isHammerStrikingRef.current = true;

      const tl = gsap.timeline({
        onComplete: () => {
          setIsHammerStriking(false);
          isHammerStrikingRef.current = false;
        },
      });

      hammerTimelineRef.current = tl;

      if (!prefersReducedMotion) {
        tl.to(hammerGroupRef.current, {
          rotation: 40,
          duration: 0.08,
          ease: "power2.out",
        })
          .to(hammerGroupRef.current, {
            rotation: -4,
            duration: 0.11,
            ease: "power4.in",
          })
          .to(hammerGroupRef.current, {
            rotation: 16,
            duration: 0.07,
            ease: "power1.out",
          })
          .to(hammerGroupRef.current, {
            rotation: 22,
            duration: 0.12,
            ease: "power2.inOut",
          });
      }
    }

    // Workpiece slight compression squash on strike
    if (workpieceRef.current && !prefersReducedMotion) {
      gsap.killTweensOf(workpieceRef.current);
      gsap.fromTo(
        workpieceRef.current,
        { scaleY: 0.88, scaleX: 1.08 },
        { scaleY: 1, scaleX: 1, duration: 0.22, ease: "elastic.out(1.2, 0.4)" }
      );
    }

    // Strike 8: The Gear is Complete!
    if (nextCount === 8) {
      setIsCompleted(true);

      // Temporary bridge for Phase 9.2: hold completed gear for 2.0s, then auto-continue
      // TODO: PHASE 9.2 - gear flight to TopBar & scroll unlock
      setTimeout(() => {
        finishIntro();
      }, 2000);
    }
  }, [openingBeat, hasFinished, prefersReducedMotion, finishIntro]);

  // Keyboard controls: Space or Enter triggers strike
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleStrike();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleStrike]);

  // If already finished, render nothing
  if (hasFinished) {
    return null;
  }

  // Maker's Mark Name opacity & definition progression based on strike count (starts at ~18% visible)
  const nameOpacities = [0.18, 0.28, 0.38, 0.48, 0.58, 0.68, 0.78, 0.88, 1.0];
  const currentNameOpacity = nameOpacities[Math.min(strikes, 8)];

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label="The Forge — Click or press Space to strike"
      onClick={handleStrike}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        backgroundColor: "#0B0B0D",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        userSelect: "none",
        cursor: strikes >= 8 ? "default" : "pointer",
        outline: "none",
        touchAction: "manipulation",
      }}
    >
      {/* ========================================================= */}
      {/* BEAT 1: Black screen with industrial opening statement    */}
      {/* ========================================================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#0B0B0D",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          opacity: openingBeat ? 1 : 0,
          pointerEvents: openingBeat ? "auto" : "none",
          transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <p
          style={{
            fontFamily: "monospace",
            fontSize: "clamp(13px, 2vw, 16px)",
            color: "var(--text-dim)",
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            textAlign: "center",
            margin: 0,
          }}
        >
          <span style={{ color: "var(--ember)", fontWeight: 600 }}>Moaaz Ali</span>{" "}
          — Built strike by strike.
        </p>
      </div>

      {/* ========================================================= */}
      {/* BEAT 2+: THE FORGE SCENE                                   */}
      {/* ========================================================= */}

      {/* Ambient background embers canvas */}
      <canvas
        ref={bgCanvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Forge Overhead Warm Light Glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(900px, 100vw)",
          height: "65vh",
          background:
            "radial-gradient(ellipse at 50% 10%, rgba(255, 106, 31, 0.22) 0%, rgba(255, 106, 31, 0.06) 45%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Shaken stage container */}
      <div
        ref={stageRef}
        style={{
          position: "relative",
          zIndex: 2,
          width: "min(860px, 94vw)",
          height: "min(680px, 86vh)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* ======================================================= */}
        {/* MAKER'S MARK: "MOAAZ ALI" Engraved Industrial Wall      */}
        {/* ======================================================= */}
        <div
          style={{
            position: "absolute",
            top: "clamp(20px, 6vh, 48px)",
            textAlign: "center",
            width: "100%",
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "10px",
              color: "var(--ember)",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "6px",
              opacity: Math.max(0.4, currentNameOpacity),
              transition: "opacity 0.3s ease-out",
            }}
          >
            // MAKER&apos;S MARK • STRIKE {strikes} OF 8
          </div>
          <h1
            ref={nameRef}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(38px, 8.5vw, 92px)",
              letterSpacing: "clamp(3px, 1vw, 8px)",
              textTransform: "uppercase",
              margin: 0,
              lineHeight: 1,
              color: strikes === 8 ? "#FFFFFF" : "#D4D7E2",
              opacity: currentNameOpacity,
              textShadow:
                strikes === 8
                  ? "0 0 24px rgba(255, 106, 31, 0.75), 0 0 48px rgba(255, 106, 31, 0.3), 0 2px 4px #000"
                  : strikes > 4
                  ? `0 0 ${strikes * 2}px rgba(255, 106, 31, 0.4), 0 2px 4px rgba(0,0,0,0.8)`
                  : "0 2px 6px rgba(0, 0, 0, 0.9)",
              transition: "opacity 0.3s ease-out, text-shadow 0.3s ease-out, color 0.3s ease-out",
            }}
          >
            MOAAZ ALI
          </h1>
        </div>

        {/* ======================================================= */}
        {/* INTERACTIVE FORGE STAGE: ANVIL + WORKPIECE + HAMMER     */}
        {/* ======================================================= */}
        <div
          style={{
            position: "relative",
            width: "min(560px, 92vw)",
            aspectRatio: "16 / 12",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "clamp(60px, 10vh, 100px)",
          }}
        >
          <svg
            viewBox="0 0 500 400"
            width="100%"
            height="100%"
            style={{ overflow: "visible" }}
          >
            <defs>
              {/* Anvil Cast Iron Body Gradient */}
              <linearGradient id="anvilBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2A2D37" />
                <stop offset="45%" stopColor="#1B1D25" />
                <stop offset="100%" stopColor="#101117" />
              </linearGradient>

              {/* Anvil Ground Steel Face Highlight */}
              <linearGradient id="anvilFace" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3E4250" />
                <stop offset="35%" stopColor="#6C7284" />
                <stop offset="65%" stopColor="#535868" />
                <stop offset="100%" stopColor="#323541" />
              </linearGradient>

              {/* Hammer Head Steel Gradient */}
              <linearGradient id="hammerSteel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5D6272" />
                <stop offset="40%" stopColor="#373B47" />
                <stop offset="100%" stopColor="#1D1F26" />
              </linearGradient>

              {/* Hammer Wooden Handle Gradient */}
              <linearGradient id="hammerWood" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8A5A36" />
                <stop offset="50%" stopColor="#5E381E" />
                <stop offset="100%" stopColor="#3E2412" />
              </linearGradient>

              {/* Ingot / Heated Metal Gradient */}
              <radialGradient id="forgeHeat" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF2D6" />
                <stop offset="40%" stopColor="#FF8A3D" />
                <stop offset="85%" stopColor="#D9480F" />
                <stop offset="100%" stopColor="#5A1A05" />
              </radialGradient>

              {/* Workpiece Glow Filter */}
              <filter id="emberGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Anvil Ground Shadow */}
            <ellipse
              cx="250"
              cy="365"
              rx="180"
              ry="24"
              fill="rgba(0, 0, 0, 0.75)"
            />

            {/* =================================================== */}
            {/* ANVIL SILHOUETTE & CRAFTED METAL FORM               */}
            {/* =================================================== */}
            <g id="anvil">
              {/* Anvil Base Footing with Arches */}
              <path
                d="M 120 355 L 140 310 Q 250 325 360 310 L 380 355 Q 310 365 250 365 Q 190 365 120 355 Z"
                fill="url(#anvilBody)"
                stroke="#1B1D25"
                strokeWidth="2"
              />
              {/* Mounting bolt tabs */}
              <circle cx="150" cy="342" r="5" fill="#0C0D12" stroke="#3D4250" strokeWidth="1.5" />
              <circle cx="350" cy="342" r="5" fill="#0C0D12" stroke="#3D4250" strokeWidth="1.5" />

              {/* Anvil Waist Column */}
              <path
                d="M 170 310 C 185 270 190 240 185 210 L 315 210 C 310 240 315 270 330 310 Z"
                fill="url(#anvilBody)"
              />

              {/* Anvil Body Top Table & Horn Profile */}
              {/* Left side = Horn (tapering to tip at x=60, y=210) */}
              {/* Center = Face table (x=160 to x=350, y=200)      */}
              {/* Right side = Heel & cutting table (x=350 to x=400) */}
              <path
                d="M 60 210 
                   C 100 208 140 205 165 200 
                   L 350 200 
                   L 395 208 
                   L 390 225 
                   C 365 228 340 230 315 235
                   L 315 245
                   C 280 250 220 250 185 245
                   L 185 235
                   C 150 232 100 228 60 210 Z"
                fill="url(#anvilBody)"
                stroke="#2F333E"
                strokeWidth="1.5"
              />

              {/* Anvil Working Face (Flat ground steel plate on top) */}
              <polygon
                points="165,198 350,198 346,204 167,204"
                fill="url(#anvilFace)"
                stroke="#707688"
                strokeWidth="0.8"
              />

              {/* Hardy Hole on Anvil Face */}
              <rect
                x="320"
                y="199"
                width="8"
                height="4"
                fill="#0B0B0D"
                rx="0.5"
              />
            </g>

            {/* =================================================== */}
            {/* WORKPIECE (Tied to strikes: Ingot -> Gear)          */}
            {/* Anvil face center is at (250, 195)                  */}
            {/* =================================================== */}
            <g
              id="workpiece"
              ref={workpieceRef}
              transform="translate(250, 190)"
              style={{
                transformOrigin: "center center",
                transition: "filter 0.3s ease-out",
                filter:
                  strikes === 8
                    ? "drop-shadow(0 0 20px rgba(255, 106, 31, 0.85)) drop-shadow(0 0 40px rgba(255, 106, 31, 0.4))"
                    : strikes >= 5
                    ? "drop-shadow(0 0 14px rgba(255, 106, 31, 0.6))"
                    : strikes >= 2
                    ? "drop-shadow(0 0 8px rgba(255, 106, 31, 0.35))"
                    : "none",
              }}
            >
              {/* STAGE 0: Raw cold steel rectangular ingot */}
              {strikes === 0 && (
                <g>
                  <rect
                    x="-32"
                    y="-14"
                    width="64"
                    height="24"
                    rx="2"
                    fill="#282B34"
                    stroke="#484E5E"
                    strokeWidth="1.5"
                  />
                  {/* Surface tooling marks */}
                  <line x1="-18" y1="-10" x2="-18" y2="6" stroke="#1A1C22" strokeWidth="1" />
                  <line x1="8" y1="-8" x2="8" y2="8" stroke="#1A1C22" strokeWidth="1" />
                </g>
              )}

              {/* STAGES 1-2: Ingot flattens, edges heat up */}
              {(strikes === 1 || strikes === 2) && (
                <g>
                  <rect
                    x={strikes === 1 ? "-36" : "-40"}
                    y={strikes === 1 ? "-12" : "-10"}
                    width={strikes === 1 ? "72" : "80"}
                    height={strikes === 1 ? "22" : "19"}
                    rx={strikes === 1 ? "4" : "7"}
                    fill={strikes === 1 ? "#34221C" : "#4A2418"}
                    stroke="#FF6A1F"
                    strokeWidth={strikes === 1 ? "2" : "2.5"}
                  />
                  {/* Glowing orange core */}
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={strikes === 1 ? "22" : "28"}
                    ry={strikes === 1 ? "6" : "6"}
                    fill="url(#forgeHeat)"
                    opacity="0.85"
                  />
                </g>
              )}

              {/* STAGES 3-4: Block rounds into a rough glowing disc */}
              {(strikes === 3 || strikes === 4) && (
                <g>
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={strikes === 3 ? "32" : "33"}
                    ry={strikes === 3 ? "24" : "25"}
                    fill="#4D2114"
                    stroke="#FFA043"
                    strokeWidth="3"
                  />
                  {/* Internal forge glow */}
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={strikes === 3 ? "24" : "25"}
                    ry={strikes === 3 ? "17" : "18"}
                    fill="url(#forgeHeat)"
                  />
                  {/* Center punch mark starting */}
                  {strikes === 4 && (
                    <circle cx="0" cy="0" r="5" fill="#1B0B07" stroke="#FF6A1F" strokeWidth="1.5" />
                  )}
                </g>
              )}

              {/* STAGES 5-6: First gear teeth begin to emerge */}
              {(strikes === 5 || strikes === 6) && (
                <g>
                  <circle cx="0" cy="0" r="28" fill="#5A2312" stroke="#FF8A3D" strokeWidth="3" />
                  {/* First teeth nubs appearing on perimeter */}
                  <rect x="-4" y="-34" width="8" height="8" rx="1" fill="#FF8A3D" />
                  <rect x="-4" y="26" width="8" height="8" rx="1" fill="#FF8A3D" />
                  {strikes === 6 && (
                    <>
                      <rect x="26" y="-4" width="8" height="8" rx="1" fill="#FF8A3D" />
                      <rect x="-34" y="-4" width="8" height="8" rx="1" fill="#FF8A3D" />
                    </>
                  )}
                  {/* Inner heated ring */}
                  <circle cx="0" cy="0" r="18" fill="url(#forgeHeat)" opacity="0.9" />
                  <circle cx="0" cy="0" r="7" fill="#1A0D08" stroke="#FFA043" strokeWidth="1.5" />
                </g>
              )}

              {/* STAGE 7: 7 teeth formed, piece fully glowing */}
              {strikes === 7 && (
                <g>
                  {/* Gear ring body */}
                  <circle cx="0" cy="0" r="26" stroke="#FFA726" strokeWidth="10" fill="none" />
                  {/* 7 Teeth */}
                  {[0, 45, 90, 135, 180, 225, 270].map((angle) => (
                    <rect
                      key={angle}
                      x="-4"
                      y="-36"
                      width="8"
                      height="12"
                      rx="1"
                      fill="#FF8A3D"
                      transform={`rotate(${angle} 0 0)`}
                    />
                  ))}
                  {/* Hot glowing core */}
                  <circle cx="0" cy="0" r="12" fill="url(#forgeHeat)" />
                  <circle cx="0" cy="0" r="5" fill="#140804" stroke="#FF6A1F" strokeWidth="1.5" />
                </g>
              )}

              {/* STAGE 8: THE GEAR IS COMPLETE! Exact TopBar mark (scaled) */}
              {strikes === 8 && (
                <g>
                  {/* Gear Ring Body in crisp industrial steel */}
                  <circle cx="0" cy="0" r="24" stroke="#EDEDED" strokeWidth="11" fill="none" />

                  {/* 7 Steel Teeth */}
                  <g fill="#EDEDED">
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(45 0 0)" />
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(90 0 0)" />
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(135 0 0)" />
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(180 0 0)" />
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(225 0 0)" />
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(270 0 0)" />
                    <rect x="-5.5" y="-35" width="11" height="12" rx="1" transform="rotate(315 0 0)" />
                  </g>

                  {/* Signature Top Index Tooth in vibrant ember (#FF6A1F) */}
                  <rect x="-5.5" y="-35" width="11" height="12" rx="1" fill="#FF6A1F" />

                  {/* Center Ember Hub Core (#FF6A1F) with transparent axle bore */}
                  <path
                    d="M 0,-11 A 11,11 0 1,0 0,11 A 11,11 0 1,0 0,-11 Z M 0,-4 A 4,4 0 1,1 0,4 A 4,4 0 1,1 0,-4 Z"
                    fill="#FF6A1F"
                    fillRule="evenodd"
                  />
                </g>
              )}

              {/* White-Hot Strike Flash Overlay */}
              {isFlashActive && (
                <circle
                  cx="0"
                  cy="0"
                  r={strikes === 8 ? 48 : 36}
                  fill="#FFF8ED"
                  opacity="0.88"
                  style={{ pointerEvents: "none" }}
                />
              )}
            </g>

            {/* =================================================== */}
            {/* HAMMER (Pivot animated group)                       */}
            {/* Pivots around top right (x=390, y=70)               */}
            {/* =================================================== */}
            <g
              id="hammer"
              ref={hammerGroupRef}
              transform="translate(390, 70) rotate(22)"
              style={{
                transformOrigin: "0px 0px",
                pointerEvents: "none",
              }}
            >
              {/* Wooden Handle extending from pivot to head */}
              <path
                d="M -12 -12 L -140 90 L -130 98 L -2 -4 Z"
                fill="url(#hammerWood)"
                stroke="#2A170A"
                strokeWidth="1"
              />

              {/* Steel Hammer Head positioned over workpiece */}
              <g transform="translate(-146, 96) rotate(-25)">
                {/* Main Sledge / Cross-Peen Head */}
                <rect
                  x="-28"
                  y="-18"
                  width="56"
                  height="36"
                  rx="3"
                  fill="url(#hammerSteel)"
                  stroke="#686E7E"
                  strokeWidth="1.5"
                />
                {/* Flat Striking Face Plate (impact surface) */}
                <rect
                  x="-32"
                  y="-15"
                  width="6"
                  height="30"
                  rx="1"
                  fill="#868D9E"
                />
                {/* Wedged handle eye pin */}
                <circle cx="0" cy="0" r="4" fill="#1A1C22" />
                <circle cx="0" cy="0" r="2" fill="#D9822B" />
              </g>
            </g>
          </svg>
        </div>

        {/* ======================================================= */}
        {/* INTERACTION INSTRUCTION & STRIKE PROGRESS               */}
        {/* ======================================================= */}
        <div
          style={{
            marginTop: "clamp(16px, 3vh, 32px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            zIndex: 3,
          }}
        >
          {strikes < 8 ? (
            <>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: "clamp(12px, 1.8vw, 14px)",
                  color: "#FFFFFF",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span>Click / Tap anywhere or Press Space to Strike</span>
                <span
                  style={{
                    color: "var(--ember)",
                    fontWeight: 700,
                  }}
                >
                  [{strikes}/8]
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  alignItems: "center",
                  marginTop: "4px",
                }}
              >
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    style={{
                      width: "16px",
                      height: "3px",
                      borderRadius: "1px",
                      backgroundColor:
                        idx < strikes ? "var(--ember)" : "rgba(255, 255, 255, 0.15)",
                      boxShadow: idx < strikes ? "0 0 6px var(--ember)" : "none",
                      transition: "background-color 0.2s, box-shadow 0.2s",
                    }}
                  />
                ))}
              </div>
            </>
          ) : (
            <div
              style={{
                fontFamily: "monospace",
                fontSize: "13px",
                color: "var(--ember)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>✓ Maker&apos;s Mark Forged • Transitioning...</span>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* SKIP BUTTON: Appears subtly after 3rd strike               */}
      {/* ========================================================= */}
      {strikes >= 3 && strikes < 8 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            finishIntro();
          }}
          data-magnetic
          aria-label="Skip forge intro"
          style={{
            position: "absolute",
            bottom: "clamp(16px, 3vw, 28px)",
            right: "clamp(16px, 3vw, 28px)",
            zIndex: 20,
            background: "none",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            color: "var(--text-dim)",
            fontFamily: "monospace",
            fontSize: "11px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            padding: "6px 14px",
            borderRadius: "2px",
            cursor: "pointer",
            opacity: 0.55,
            transition: "opacity 0.2s, color 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.color = "#FFFFFF";
            e.currentTarget.style.borderColor = "var(--ember)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "0.55";
            e.currentTarget.style.color = "var(--text-dim)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
          }}
        >
          Skip Forge →
        </button>
      )}
    </div>
  );
}
