"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface VirtualCursorProps {
  targetButtonRef: React.RefObject<HTMLButtonElement | null>;
  onTriggerRequest: () => void;
  disabled?: boolean;
}

export default function VirtualCursor({
  targetButtonRef,
  onTriggerRequest,
  disabled = false,
}: VirtualCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Detect touch / coarse pointer
    const isCoarse =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    setIsTouchDevice(isCoarse);
    if (isCoarse || disabled) return;

    // Check session storage (StrictMode safe: do not write here)
    const urlParams = new URLSearchParams(window.location.search);
    const forceMotion = urlParams.get("motion") === "force";

    try {
      if (!forceMotion && sessionStorage.getItem("portfolio_cursor_played") === "true") {
        return;
      }
    } catch {
      // sessionStorage restricted fallback
    }

    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    let tl: gsap.core.Timeline | null = null;
    let idleTimer: NodeJS.Timeout | null = null;
    let isCancelled = false;

    // Fade out and abort if user interacts
    const abortVirtualCursor = () => {
      if (isCancelled) return;
      isCancelled = true;

      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }

      if (tl) {
        tl.kill();
        tl = null;
      }

      if (cursorEl) {
        gsap.to(cursorEl, {
          opacity: 0,
          scale: 0.8,
          duration: 0.15,
          overwrite: "auto",
        });
      }

      // Record in session storage only AFTER cancelled or completed
      try {
        sessionStorage.setItem("portfolio_cursor_played", "true");
      } catch {}
    };

    const handleUserInteraction = () => {
      abortVirtualCursor();
    };

    window.addEventListener("mousemove", handleUserInteraction, { once: true });
    window.addEventListener("touchstart", handleUserInteraction, { once: true, passive: true });
    window.addEventListener("keydown", handleUserInteraction, { once: true });

    // 1.2s idle before the virtual cursor glides in
    idleTimer = setTimeout(() => {
      if (isCancelled || !cursorEl || !targetButtonRef.current) return;

      const btnRect = targetButtonRef.current.getBoundingClientRect();
      const targetX = btnRect.left + btnRect.width / 2;
      const targetY = btnRect.top + btnRect.height / 2;

      // Starting point: off-center natural top-right
      const startX = Math.min(window.innerWidth - 60, targetX + 220);
      const startY = Math.max(60, targetY - 180);

      // Curved midpoint for natural arc
      const midX = targetX + 110;
      const midY = targetY - 70;

      gsap.set(cursorEl, {
        x: startX,
        y: startY,
        opacity: 0,
        scale: 0.9,
      });

      tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem("portfolio_cursor_played", "true");
          } catch {}
        },
      });

      // 1. Fade in
      tl.to(cursorEl, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });

      // 2. Glide along curved path to button (~3s total)
      const proxy = { x: startX, y: startY };
      tl.to(
        proxy,
        {
          duration: 2.6,
          ease: "power2.inOut",
          onUpdate: () => {
            // Quadratic Bezier interpolation for natural curve
            const t = tl?.progress() ? (tl.progress() - 0.12) / 0.8 : 0;
            const clampedT = Math.max(0, Math.min(1, t));
            const oneMinusT = 1 - clampedT;
            const bx = oneMinusT * oneMinusT * startX + 2 * oneMinusT * clampedT * midX + clampedT * clampedT * targetX;
            const by = oneMinusT * oneMinusT * startY + 2 * oneMinusT * clampedT * midY + clampedT * clampedT * targetY;

            gsap.set(cursorEl, { x: bx, y: by });
          },
        },
        "-=0.2"
      );

      // 3. Short pause hovering over button
      tl.to({}, { duration: 0.25 });

      // 4. Click: press animation and ripple
      tl.to(cursorEl, {
        scale: 0.82,
        duration: 0.1,
        ease: "power1.in",
        onStart: () => {
          // Trigger button active effect
          if (targetButtonRef.current) {
            targetButtonRef.current.style.transform = "scale(0.96)";
          }
        },
      });

      tl.to(cursorEl, {
        scale: 1,
        duration: 0.15,
        ease: "power2.out",
        onStart: () => {
          if (targetButtonRef.current) {
            targetButtonRef.current.style.transform = "";
          }

          // Trigger click ripple
          if (rippleRef.current && targetButtonRef.current) {
            const rect = targetButtonRef.current.getBoundingClientRect();
            gsap.fromTo(
              rippleRef.current,
              {
                x: targetX,
                y: targetY,
                scale: 0.2,
                opacity: 0.9,
              },
              {
                scale: 2.5,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
              }
            );
          }

          // Trigger request flow
          if (!hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            onTriggerRequest();
          }
        },
      });

      // 5. Fade out after click
      tl.to(cursorEl, {
        opacity: 0,
        scale: 0.9,
        duration: 0.35,
        delay: 0.2,
        ease: "power2.inOut",
      });
    }, 1200);

    return () => {
      window.removeEventListener("mousemove", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
      if (idleTimer) clearTimeout(idleTimer);
      if (tl) tl.kill();
    };
  }, [targetButtonRef, onTriggerRequest, disabled]);

  if (isTouchDevice) {
    return null;
  }

  return (
    <>
      {/* Click Ripple Effect */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          backgroundColor: "rgba(242, 163, 58, 0.4)",
          border: "2px solid var(--accent)",
          pointerEvents: "none",
          zIndex: 9994,
          opacity: 0,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Virtual Cursor: White arrow + "Moaaz" nametag */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9995,
          opacity: 0,
          display: "flex",
          alignItems: "flex-start",
          gap: "6px",
          transformOrigin: "top left",
          filter: "drop-shadow(0 6px 16px rgba(0, 0, 0, 0.5))",
        }}
      >
        {/* Crisp White Cursor Arrow */}
        <svg
          width="20"
          height="24"
          viewBox="0 0 20 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block" }}
        >
          <path
            d="M2 2L18 10L10.5 12.5L7.5 21L2 2Z"
            fill="#FFFFFF"
            stroke="#171512"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        {/* Small White Nametag "Moaaz" */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            color: "#0D0C0B",
            fontSize: "11px",
            fontWeight: 700,
            fontFamily: "var(--font-display), sans-serif",
            letterSpacing: "0.5px",
            padding: "2px 8px",
            borderRadius: "3px",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.4)",
            whiteSpace: "nowrap",
            marginTop: "8px",
            lineHeight: 1.2,
          }}
        >
          Moaaz
        </div>
      </div>
    </>
  );
}
