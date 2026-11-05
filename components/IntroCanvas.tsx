"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { burstSparks } from "@/components/EmberCursor";
import { stopScroll, startScroll } from "@/components/SmoothScroll";
import {
  IntroParticle,
  sampleTextTargets,
  createParticles,
} from "./intro-particles";

const TAGLINE_TEXT =
  "Software Engineer. I build the whole product, from the engine to the surface.";

export default function IntroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const h1Ref = useRef<HTMLHeadingElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const scrollLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let isCancelled = false;
    let tl: gsap.core.Timeline | null = null;
    let drawFrame: (() => void) | null = null;

    // Helper: Jump immediately to the final visible state
    const applyFinalState = () => {
      if (tl) {
        tl.kill();
        tl = null;
      }
      if (drawFrame) {
        gsap.ticker.remove(drawFrame);
        drawFrame = null;
      }

      if (h1Ref.current) {
        gsap.killTweensOf(h1Ref.current);
        gsap.set(h1Ref.current, { opacity: 1, color: "var(--text)" });
      }
      if (taglineRef.current) {
        gsap.killTweensOf(taglineRef.current);
        taglineRef.current.textContent = TAGLINE_TEXT;
        gsap.set(taglineRef.current, { opacity: 1 });
      }
      if (scrollHintRef.current) {
        gsap.killTweensOf(scrollHintRef.current);
        gsap.set(scrollHintRef.current, { opacity: 1 });
      }

      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      }

      startScroll();
    };

    // Check reduced motion, with ?motion=force dev override support
    const urlParams = typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : null;
    const forceMotion = urlParams?.get("motion") === "force";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion && !forceMotion) {
      applyFinalState();
      return;
    }

    // Initial state before animation starts
    if (h1Ref.current) {
      gsap.set(h1Ref.current, { opacity: 0, color: "#FF6A1F" });
    }
    if (taglineRef.current) {
      taglineRef.current.textContent = "";
      gsap.set(taglineRef.current, { opacity: 1 });
    }
    if (scrollHintRef.current) {
      gsap.set(scrollHintRef.current, { opacity: 0 });
    }

    // Lock scrolling while intro is running
    stopScroll();

    // User skip handlers
    const handleUserSkip = () => {
      applyFinalState();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key) {
        applyFinalState();
      }
    };

    // Ignore scrollbar layout adjustments; only skip on deliberate window resizing
    const initialWidth = window.innerWidth;
    const initialHeight = window.innerHeight;
    const handleResize = () => {
      const diffX = Math.abs(window.innerWidth - initialWidth);
      const diffY = Math.abs(window.innerHeight - initialHeight);
      if (diffX > 40 || diffY > 40) {
        applyFinalState();
      }
    };

    window.addEventListener("click", handleUserSkip, { once: true });
    window.addEventListener("keydown", handleKeyDown, { once: true });
    window.addEventListener("resize", handleResize);

    // Wait for fonts to load before calculating particle target points
    document.fonts.ready
      .then(() => {
        // If unmounted before fonts loaded (Strict Mode mount 1 cleanup), abort cleanly
        if (isCancelled) return;

        const canvas = canvasRef.current;
        const h1 = h1Ref.current;
        if (!canvas || !h1) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        const h1Rect = h1.getBoundingClientRect();
        const centerX = h1Rect.left + h1Rect.width / 2;
        const centerY = h1Rect.top + h1Rect.height / 2;

        const computedStyle = window.getComputedStyle(h1);
        const fontString = `${computedStyle.fontWeight} ${computedStyle.fontSize} ${computedStyle.fontFamily}`;

        const isMobile =
          window.matchMedia("(pointer: coarse)").matches || width < 768;
        const particleCount = isMobile ? 800 : 2500;

        const targets = sampleTextTargets(
          "MOAAZ ALI",
          fontString,
          centerX,
          centerY,
          width,
          height,
          particleCount
        );

        if (isCancelled) return;

        const particles: IntroParticle[] = createParticles(targets, width, height);

        const animState = {
          particleAlpha: 1,
          r: 255,
          g: 217,
          b: 176, // White-hot start
        };

        // Create main timeline
        tl = gsap.timeline({
          onComplete: () => {
            if (drawFrame) gsap.ticker.remove(drawFrame);
            applyFinalState();
          },
        });

        // 2.0s - 2.6s: Color shifts to ember then metal gray, particles fade, real h1 fades in
        tl.to(
          animState,
          { r: 255, g: 106, b: 31, duration: 0.3, ease: "power1.inOut" },
          2.0
        );

        tl.to(
          animState,
          { r: 230, g: 230, b: 230, duration: 0.3, ease: "power1.inOut" },
          2.3
        );

        tl.to(
          animState,
          { particleAlpha: 0, duration: 0.6, ease: "power2.out" },
          2.0
        );

        tl.fromTo(
          h1,
          { opacity: 0, color: "#FF6A1F" },
          { opacity: 1, color: "var(--text)", duration: 0.6, ease: "power2.out" },
          2.0
        );

        // 2.6s: Spark burst at the center of the name
        tl.call(
          () => {
            burstSparks(centerX, centerY, 20);
          },
          [],
          2.6
        );

        // 2.8s - 3.8s: Tagline types in letter by letter
        const typingState = { count: 0 };
        tl.to(
          typingState,
          {
            count: TAGLINE_TEXT.length,
            duration: 1.0,
            ease: "none",
            onUpdate: () => {
              if (taglineRef.current) {
                taglineRef.current.textContent = TAGLINE_TEXT.slice(
                  0,
                  Math.floor(typingState.count)
                );
              }
            },
          },
          2.8
        );

        // 3.8s: Scroll hint appears
        if (scrollHintRef.current) {
          tl.to(
            scrollHintRef.current,
            { opacity: 1, duration: 0.4, ease: "power2.out" },
            3.8
          );
        }

        // Canvas render loop connected to single GSAP ticker
        drawFrame = () => {
          if (!ctx || !canvas || isCancelled) return;

          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, width, height);

          const curTime = tl ? tl.time() : 0;
          const colorString = `rgb(${Math.round(animState.r)}, ${Math.round(
            animState.g
          )}, ${Math.round(animState.b)})`;

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            // 0.0s - 2.0s: Easing toward targets
            const effectiveDuration = 2.0 - p.stagger;
            const rawProgress = Math.max(
              0,
              Math.min(1, (curTime - p.stagger) / effectiveDuration)
            );
            const ease = 1 - (1 - rawProgress) * (1 - rawProgress);

            p.x = p.startX + (p.targetX - p.startX) * ease;
            p.y = p.startY + (p.targetY - p.startY) * ease;

            ctx.save();
            ctx.globalAlpha = animState.particleAlpha;
            ctx.fillStyle = curTime < 2.0 ? p.baseColor : colorString;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          ctx.restore();
        };

        gsap.ticker.add(drawFrame);
      })
      .catch(() => {
        applyFinalState();
      });

    // Strict Mode double-mount cleanup:
    // Kills GSAP timeline, removes drawFrame ticker, removes window listeners, resets canvas
    return () => {
      isCancelled = true;
      window.removeEventListener("click", handleUserSkip);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);

      if (drawFrame) {
        gsap.ticker.remove(drawFrame);
        drawFrame = null;
      }
      if (tl) {
        tl.kill();
        tl = null;
      }

      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      }

      startScroll();
    };
  }, []);

  // Subtle pulsing animation on scroll line
  useEffect(() => {
    if (!scrollLineRef.current) return;
    const pulseTween = gsap.to(scrollLineRef.current, {
      opacity: 0.25,
      scaleY: 0.5,
      transformOrigin: "top center",
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    return () => {
      pulseTween.kill();
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 2D Particle Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          width: "100%",
          height: "100%",
          zIndex: 2,
        }}
      />

      {/* Real HTML <h1> */}
      <h1
        ref={h1Ref}
        style={{
          fontSize: "clamp(38px, 9vw, 110px)",
          fontFamily: "var(--font-display)",
          color: "var(--text)",
          letterSpacing: "4px",
          textAlign: "center",
          textTransform: "uppercase",
          margin: 0,
          lineHeight: 1.05,
          userSelect: "none",
          opacity: 0,
          zIndex: 1,
        }}
      >
        MOAAZ ALI
      </h1>

      {/* Real HTML <p> Tagline */}
      <p
        ref={taglineRef}
        style={{
          fontSize: "clamp(var(--text-xs), 2vw, var(--text-sm))",
          color: "var(--text-dim)",
          textAlign: "center",
          maxWidth: "540px",
          marginTop: "var(--space-lg)",
          minHeight: "2.4em",
          lineHeight: 1.6,
          letterSpacing: "0.5px",
          zIndex: 1,
        }}
      />

      {/* Scroll indicator */}
      <div
        ref={scrollHintRef}
        style={{
          position: "absolute",
          bottom: "var(--space-xl)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "var(--space-sm)",
          opacity: 0,
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontSize: "var(--text-xs)",
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            color: "var(--text-dim)",
            fontFamily: "monospace",
          }}
        >
          Scroll
        </span>
        <div
          ref={scrollLineRef}
          style={{
            width: "1.5px",
            height: "28px",
            backgroundColor: "var(--ember)",
          }}
        />
      </div>
    </div>
  );
}
