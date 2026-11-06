"use client";

import React, { useEffect, useRef, useState } from "react";
import { ProjectCategory } from "@/content/projects";
import VirtualCursor from "@/components/VirtualCursor";
import RequestFlow from "@/components/RequestFlow";

interface HeroSectionProps {
  onRequestClick?: () => void;
  onRequestChange?: () => void;
  selectedCategory?: ProjectCategory | null;
  showOptions?: boolean;
  onSelectCategory?: (cat: ProjectCategory) => void;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
}

export default function HeroSection({
  onRequestClick,
  onRequestChange,
  selectedCategory,
  showOptions = false,
  onSelectCategory,
  buttonRef,
}: HeroSectionProps) {
  const localBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeBtnRef = buttonRef || localBtnRef;
  const [isTouch, setIsTouch] = useState(false);
  const [internalOpenOptions, setInternalOpenOptions] = useState(false);

  const isOptionsOpen = showOptions || internalOpenOptions;

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isCoarse =
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0;
      setIsTouch(isCoarse);

      // Session memory for returning visitors (Stage 8)
      // If cursor demo has already played/skipped, returning visitors see options directly
      const urlParams = new URLSearchParams(window.location.search);
      const forceMotion = urlParams.get("motion") === "force";

      if (!forceMotion) {
        try {
          const played = sessionStorage.getItem("portfolio_cursor_played") === "true";
          if (played) {
            setInternalOpenOptions(true);
          }
        } catch {
          // sessionStorage may be blocked or restricted
        }
      }
    }
  }, []);

  const handleRequestClick = () => {
    setInternalOpenOptions(true);
    try {
      sessionStorage.setItem("portfolio_cursor_played", "true");
    } catch {}
    if (onRequestClick) {
      onRequestClick();
    }
  };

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
        textAlign: "center",
        padding: "clamp(40px, 8vh, 120px) clamp(20px, 6vw, 80px)",
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        zIndex: 10,
      }}
    >
      {/* Virtual Cursor demonstration (plays once per session) */}
      <VirtualCursor
        targetButtonRef={activeBtnRef}
        onTriggerRequest={handleRequestClick}
        disabled={isOptionsOpen}
      />

      {/* Structural subtle engineering accent badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 14px",
          borderRadius: "999px",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          fontSize: "clamp(10px, 1.3vw, 12px)",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          fontFamily: "monospace",
          color: "var(--accent)",
          marginBottom: "clamp(16px, 3vh, 28px)",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: "var(--live)",
            boxShadow: "0 0 8px var(--live)",
          }}
        />
        <span>.NET Backend &amp; Full-Stack Systems</span>
      </div>

      {/* Main Title / Name */}
      <h1
        style={{
          fontFamily: "var(--font-display), sans-serif",
          fontSize: "clamp(44px, 8.5vw, 108px)",
          letterSpacing: "-1px",
          lineHeight: 0.95,
          textTransform: "uppercase",
          color: "var(--text)",
          margin: 0,
          marginBottom: "clamp(14px, 2.5vh, 24px)",
          maxWidth: "14ch",
        }}
      >
        Moaaz Ali
      </h1>

      {/* Exact Tagline (mandatory) */}
      <p
        style={{
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "clamp(16px, 2.2vw, 22px)",
          lineHeight: 1.5,
          color: "var(--text-dim)",
          maxWidth: "58ch",
          margin: "0 auto",
          marginBottom: "clamp(32px, 5vh, 48px)",
          fontWeight: 400,
        }}
      >
        Software Engineer. I build the whole product, from the engine to the surface.
      </p>

      {/* Action / Trigger Area */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: "90px",
        }}
      >
        <button
          ref={activeBtnRef}
          type="button"
          id="send-request-btn"
          data-magnetic
          className={isTouch ? "touch-pulse" : undefined}
          onClick={handleRequestClick}
          aria-label="Send project request"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            padding: "clamp(12px, 1.8vh, 16px) clamp(24px, 3.2vw, 36px)",
            backgroundColor: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--accent)",
            borderRadius: "4px",
            fontSize: "clamp(12px, 1.4vw, 14px)",
            fontFamily: "var(--font-body), sans-serif",
            fontWeight: 600,
            letterSpacing: "1px",
            textTransform: "uppercase",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(242, 163, 58, 0.12)",
            transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <span>Send request</span>
          <span
            style={{
              color: "var(--accent)",
              display: "inline-block",
              transform: "translateY(-1px)",
            }}
          >
            →
          </span>
        </button>

        {/* Request Line and 4 Category Options */}
        <RequestFlow
          isOpen={isOptionsOpen}
          selectedCategory={selectedCategory || null}
          onSelectCategory={(cat) => {
            if (onSelectCategory) {
              onSelectCategory(cat);
            }
          }}
          onRequestChange={onRequestChange}
        />
      </div>
    </section>
  );
}
