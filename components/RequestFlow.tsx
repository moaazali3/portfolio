"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ProjectCategory } from "@/content/projects";
import { playClickSound, playHoverTickSound } from "@/lib/audio";

interface RequestFlowProps {
  isOpen: boolean;
  selectedCategory: ProjectCategory | null;
  onSelectCategory: (category: ProjectCategory) => void;
  onRequestChange?: () => void;
}

const CATEGORIES: {
  id: ProjectCategory;
  label: string;
  color: string;
  desc: string;
}[] = [
  { id: "Web", label: "Web", color: "var(--web)", desc: "Web platforms & enterprise systems" },
  { id: "Mobile", label: "Mobile", color: "var(--mobile)", desc: "Mobile applications & predictive engines" },
  { id: "Data", label: "Data", color: "var(--data)", desc: "Analytics pipelines & BI dashboards" },
  { id: "All", label: "All", color: "var(--accent)", desc: "All engineered systems" },
];

export default function RequestFlow({
  isOpen,
  selectedCategory,
  onSelectCategory,
  onRequestChange,
}: RequestFlowProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);
  const optionsRef = useRef<HTMLDivElement | null>(null);
  const [animationCompleted, setAnimationCompleted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setAnimationCompleted(false);
      return;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced motion bypasses drawing entirely
    if (reducedMotion) {
      setAnimationCompleted(true);
      if (optionsRef.current) {
        gsap.set(optionsRef.current, { opacity: 1, y: 0 });
      }
      return;
    }

    const path = pathRef.current;
    const dot = dotRef.current;
    const caption = captionRef.current;
    const options = optionsRef.current;
    if (!path || !dot || !caption || !options) return;

    const pathLength = path.getTotalLength();

    // Prepare initial state
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
      opacity: 1,
    });
    gsap.set(dot, { opacity: 0, cx: 150, cy: 0 });
    gsap.set(caption, { opacity: 0, y: 0 });
    gsap.set(options, { opacity: 0, y: 12 });

    const tl = gsap.timeline({
      onComplete: () => {
        setAnimationCompleted(true);
      },
    });

    // 1. Draw SVG line from button down
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: "power2.inOut",
    });

    // 2. Animate light dot travelling down along the line
    tl.to(
      dot,
      {
        opacity: 1,
        duration: 0.2,
      },
      0
    );

    tl.to(
      dot,
      {
        cy: 76,
        duration: 0.9,
        ease: "power2.inOut",
      },
      0
    );

    // 3. Caption "POST /projects" travels beside the dot
    tl.to(
      caption,
      {
        opacity: 1,
        duration: 0.25,
      },
      0.15
    );

    tl.to(
      caption,
      {
        y: 68,
        duration: 0.9,
        ease: "power2.inOut",
      },
      0
    );

    // 4. Reveal question and 4 category buttons
    tl.to(
      options,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      },
      "-=0.1"
    );

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "680px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "4px",
      }}
    >
      {/* SVG Connecting Line with Travelling Dot */}
      <div
        style={{
          position: "relative",
          width: "300px",
          height: "80px",
          pointerEvents: "none",
        }}
      >
        <svg
          width="300"
          height="80"
          viewBox="0 0 300 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: "visible" }}
        >
          {/* Thin progress line */}
          <path
            ref={pathRef}
            d="M 150 0 L 150 76"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Glowing travelling light dot */}
          <circle
            ref={dotRef}
            cx="150"
            cy="0"
            r="3.5"
            fill="var(--lamp)"
            filter="drop-shadow(0 0 6px var(--accent))"
          />
        </svg>

        {/* Small Caption beside the dot */}
        <div
          ref={captionRef}
          style={{
            position: "absolute",
            top: 0,
            left: "162px",
            fontSize: "11px",
            fontFamily: "monospace",
            color: "var(--accent)",
            letterSpacing: "1px",
            fontWeight: 600,
            whiteSpace: "nowrap",
            userSelect: "none",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          POST /projects
        </div>
      </div>

      {/* Options Container: Question + 4 Category Buttons */}
      <div
        ref={optionsRef}
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "18px",
          marginTop: "6px",
        }}
      >
        {/* The Question */}
        <h2
          style={{
            fontSize: "clamp(16px, 2.2vw, 20px)",
            fontFamily: "var(--font-display), sans-serif",
            color: "var(--text)",
            letterSpacing: "0.5px",
            margin: 0,
            fontWeight: 400,
          }}
        >
          What do you want to send?
        </h2>

        {/* Four Accessible Category Options */}
        <div
          role="group"
          aria-label="Filter portfolio projects by category"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: "12px",
            width: "100%",
            maxWidth: "600px",
            padding: "0 12px",
          }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                data-magnetic
                aria-pressed={isSelected}
                aria-label={`Select ${cat.label} category: ${cat.desc}`}
                onClick={() => {
                  playClickSound(0.5);
                  onSelectCategory(cat.id);
                }}
                onMouseEnter={() => playHoverTickSound(0.2)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  padding: "14px 16px",
                  backgroundColor: isSelected ? "var(--surface-2)" : "var(--surface)",
                  color: "var(--text)",
                  border: isSelected
                    ? `1.5px solid ${cat.color}`
                    : "1px solid var(--border)",
                  borderRadius: "4px",
                  cursor: "pointer",
                  boxShadow: isSelected
                    ? `0 0 16px ${cat.color}33, inset 0 0 8px ${cat.color}22`
                    : "0 2px 10px rgba(0, 0, 0, 0.4)",
                  transform: isSelected ? "scale(1.02)" : "scale(1)",
                  transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = cat.color;
                  e.currentTarget.style.boxShadow = `0 0 0 2px ${cat.color}44, 0 4px 14px rgba(0,0,0,0.5)`;
                }}
                onBlur={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.4)";
                  }
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: cat.color,
                      boxShadow: `0 0 6px ${cat.color}`,
                    }}
                  />
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      fontFamily: "var(--font-display), sans-serif",
                      letterSpacing: "0.5px",
                      color: isSelected ? "#FFFFFF" : "var(--text)",
                    }}
                  >
                    {cat.label}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    color: "var(--text-dim)",
                    fontFamily: "var(--font-body), sans-serif",
                    lineHeight: 1.2,
                    textAlign: "center",
                  }}
                >
                  {cat.id === "Web"
                    ? "Web & Backend"
                    : cat.id === "Mobile"
                      ? "Mobile Apps"
                      : cat.id === "Data"
                        ? "Analytics & BI"
                        : "Everything"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
