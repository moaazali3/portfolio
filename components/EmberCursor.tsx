"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

// Spark particle interface
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

// Global handler so external components can trigger spark bursts
type SparkBurstFn = (x: number, y: number, count?: number) => void;
let globalBurstHandler: SparkBurstFn | null = null;

/**
 * Exported function to burst sparks around a specific viewport point.
 * Can be called anywhere (e.g. intro animations, button clicks).
 */
export function burstSparks(x: number, y: number, count = 6) {
  if (globalBurstHandler) {
    globalBurstHandler(x, y, count);
  }
}

export default function EmberCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    // Check coarse pointer (touch devices) and reduced motion preferences
    const coarseMedia = window.matchMedia("(pointer: coarse)");
    const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isCoarse = coarseMedia.matches;
    let isReducedMotion = reducedMotionMedia.matches;

    const onCoarseChange = (e: MediaQueryListEvent) => {
      isCoarse = e.matches;
      if (dotRef.current) {
        dotRef.current.style.display = isCoarse ? "none" : "flex";
      }
    };

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
    };

    coarseMedia.addEventListener("change", onCoarseChange);
    reducedMotionMedia.addEventListener("change", onReducedMotionChange);

    // Initial dot visibility based on pointer type
    if (dotRef.current && isCoarse) {
      dotRef.current.style.display = "none";
    }

    // Canvas setup with device pixel ratio
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      if (!canvas) return;
      dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Sparks storage (capped at 150)
    const sparks: Spark[] = [];
    const MAX_SPARKS = 150;
    const sparkColors = ["#FF7A2F", "#FFA043", "#FFE082", "#FF5200"];

    // Helper to spawn a burst of sparks
    const spawnBurst = (x: number, y: number, count = 6) => {
      for (let i = 0; i < count; i++) {
        if (sparks.length >= MAX_SPARKS) break;
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const speed = 1.5 + Math.random() * 2.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.025 + Math.random() * 0.015, // Fades within ~0.5 - 0.6s
          size: 1.2 + Math.random() * 1.6,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        });
      }
    };

    // Connect global burst function
    globalBurstHandler = spawnBurst;

    // Track mouse position and velocity for the trail
    let lastMouseX = -100;
    let lastMouseY = -100;
    let currentCursorState: "normal" | "project" | "text" = "normal";

    // Set initial dot state with GSAP
    if (dotRef.current) {
      gsap.set(dotRef.current, {
        x: -100,
        y: -100,
        xPercent: -50,
        yPercent: -50,
        width: 10,
        height: 10,
        backgroundColor: "#FF7A2F",
        borderRadius: "50%",
        boxShadow: "0 0 10px #FF7A2F, 0 0 20px rgba(255, 122, 47, 0.6)",
      });
    }

    // Touch support: show 6-spark burst at touch position
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        spawnBurst(touch.clientX, touch.clientY, 6);
      }
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    // Mouse down: briefly shrink dot to 70% and burst 6 sparks
    const handleMouseDown = (e: MouseEvent) => {
      if (isCoarse) return;
      spawnBurst(e.clientX, e.clientY, 6);

      if (dotRef.current) {
        gsap.to(dotRef.current, {
          scale: 0.7,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut",
        });
      }
    };
    window.addEventListener("mousedown", handleMouseDown);

    // Mouse move: update dot position, trail sparks, state detection, and magnetic elements
    const handleMouseMove = (e: MouseEvent) => {
      if (isCoarse) return;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // 1. Instantly follow the mouse pointer with zero lag (eliminates 150ms delay)
      if (dotRef.current) {
        gsap.set(dotRef.current, {
          x: mouseX,
          y: mouseY,
        });
      }

      // 2. Spawn trail sparks based on mouse speed (unless reduced motion is on)
      if (!isReducedMotion) {
        const dx = mouseX - lastMouseX;
        const dy = mouseY - lastMouseY;
        const speed = Math.hypot(dx, dy);

        // Faster movement spawns more sparks for a longer trail
        if (speed > 2 && lastMouseX !== -100) {
          const count = Math.min(Math.floor(speed / 9) + 1, 4);
          for (let i = 0; i < count; i++) {
            if (sparks.length >= MAX_SPARKS) break;
            // Spawn along path behind the cursor with slight backward drift
            const ratio = i / count;
            const px = lastMouseX + dx * ratio;
            const py = lastMouseY + dy * ratio;
            const spread = (Math.random() - 0.5) * 1.5;

            sparks.push({
              x: px,
              y: py,
              vx: -(dx / speed) * 0.4 + spread,
              vy: -(dy / speed) * 0.4 + (Math.random() - 0.5) * 1.2 - 0.2, // slight heat rise
              alpha: 0.95,
              decay: 0.028 + Math.random() * 0.015, // Fades within 0.6 seconds when mouse stops
              size: 1.0 + Math.random() * 1.5,
              color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
            });
          }
        }
      }

      lastMouseX = mouseX;
      lastMouseY = mouseY;

      // 3. Detect hover states (interactive HTML controls, project card, normal text)
      const target = e.target as HTMLElement | null;
      const isNativeInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, select, textarea, .project-detail-panel")
      );

      // Seamlessly hide ember dot when over interactive HTML elements so native pointer is unobstructed
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          opacity: isNativeInteractive ? 0 : 1,
          duration: 0.15,
          overwrite: "auto",
        });
      }

      const isProject = target?.closest('[data-cursor="project"]');
      const isText =
        !isProject &&
        !isNativeInteractive &&
        !target?.closest("[data-magnetic]") &&
        target?.closest("p, span, h1, h2, h3, h4, h5, h6, li, blockquote, label");

      let nextState: "normal" | "project" | "text" = "normal";
      if (isProject) nextState = "project";
      else if (isText) nextState = "text";

      if (nextState !== currentCursorState) {
        currentCursorState = nextState;
        if (dotRef.current) {
          if (nextState === "project") {
            // Smoothly grow into an 80px ring with "Open" centered inside
            gsap.to(dotRef.current, {
              width: 80,
              height: 80,
              backgroundColor: "rgba(255, 122, 47, 0.06)",
              border: "1.5px solid #FF7A2F",
              boxShadow: "0 0 20px rgba(255, 122, 47, 0.4), inset 0 0 12px rgba(255, 122, 47, 0.15)",
              duration: 0.3,
              ease: "power2.out",
            });
            if (labelRef.current) {
              gsap.to(labelRef.current, { opacity: 1, duration: 0.25, ease: "power2.out" });
            }
          } else if (nextState === "text") {
            // Shrink dot to 6px over text
            gsap.to(dotRef.current, {
              width: 6,
              height: 6,
              backgroundColor: "#FF7A2F",
              border: "0px solid transparent",
              boxShadow: "0 0 8px #FF7A2F, 0 0 14px rgba(255, 122, 47, 0.5)",
              duration: 0.2,
              ease: "power2.out",
            });
            if (labelRef.current) {
              gsap.to(labelRef.current, { opacity: 0, duration: 0.15 });
            }
          } else {
            // Normal 10px glowing dot
            gsap.to(dotRef.current, {
              width: 10,
              height: 10,
              backgroundColor: "#FF7A2F",
              border: "0px solid transparent",
              boxShadow: "0 0 10px #FF7A2F, 0 0 20px rgba(255, 122, 47, 0.6)",
              duration: 0.3,
              ease: "power2.out",
            });
            if (labelRef.current) {
              gsap.to(labelRef.current, { opacity: 0, duration: 0.15 });
            }
          }
        }
      }

      // 4. Magnetic elements behavior (moves toward cursor up to 8px within 100px)
      if (!isReducedMotion) {
        const magneticElements = document.querySelectorAll<HTMLElement>("[data-magnetic]");
        magneticElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = mouseX - centerX;
          const dy = mouseY - centerY;
          const dist = Math.hypot(dx, dy);

          if (dist <= 100 && dist > 0) {
            // Move toward cursor by up to 8px
            const strength = (1 - dist / 100) * 8;
            const targetX = (dx / dist) * strength;
            const targetY = (dy / dist) * strength;
            gsap.to(el, {
              x: targetX,
              y: targetY,
              duration: 0.2,
              ease: "power2.out",
              overwrite: "auto",
            });
          } else {
            // Spring back when mouse leaves 100px radius
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.6,
              ease: "elastic.out(1, 0.4)",
              overwrite: "auto",
            });
          }
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Spring back all magnetic elements if mouse leaves window
    const handleMouseLeave = () => {
      const magneticElements = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      magneticElements.forEach((el) => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
      });
    };
    document.addEventListener("mouseleave", handleMouseLeave);

    // Canvas animation loop using requestAnimationFrame
    let animationFrameId: number;

    const render = () => {
      if (ctx && canvas) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.96; // drag
          s.vy *= 0.96;
          s.alpha -= s.decay;

          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, s.alpha);
          ctx.fillStyle = s.color;
          ctx.shadowColor = "#FF7A2F";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(0.2, s.size * s.alpha), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    // Clean up all listeners, rAF, GSAP tweens, and globals
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("mouseleave", handleMouseLeave);
      coarseMedia.removeEventListener("change", onCoarseChange);
      reducedMotionMedia.removeEventListener("change", onReducedMotionChange);
      cancelAnimationFrame(animationFrameId);

      if (dotRef.current) {
        gsap.killTweensOf(dotRef.current);
      }
      if (labelRef.current) {
        gsap.killTweensOf(labelRef.current);
      }
      const magneticElements = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      magneticElements.forEach((el) => {
        gsap.killTweensOf(el);
      });

      globalBurstHandler = null;
    };
  }, []);

  return (
    <>
      {/* Canvas for sparks trail and bursts - sits above everything, never blocks pointer events */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 99998,
          width: "100vw",
          height: "100vh",
        }}
      />

      {/* Ember cursor dot / ring element */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          userSelect: "none",
          willChange: "transform, width, height",
        }}
      >
        <span
          ref={labelRef}
          style={{
            opacity: 0,
            color: "#FF7A2F",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            pointerEvents: "none",
          }}
        >
          Open
        </span>
      </div>
    </>
  );
}

