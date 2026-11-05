"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  isSoundEnabled,
  setSoundEnabled,
  playTokenSelectSound,
} from "@/lib/audio";

export default function TopBar() {
  const [soundActive, setSoundActive] = useState(false);

  useEffect(() => {
    setSoundActive(isSoundEnabled());
  }, []);

  const toggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    setSoundEnabled(next);
    if (next) {
      playTokenSelectSound();
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "var(--space-md) var(--space-xl)",
        zIndex: 9990,
        pointerEvents: "none", // Does not block clicks on the page below
      }}
    >
      {/* Left: Logo mark + Name */}
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        data-magnetic
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          textDecoration: "none",
          pointerEvents: "auto",
          cursor: "pointer",
        }}
      >
        <Image
          src="/logo-mark.svg"
          alt="Moaaz Ali Gear Logo"
          width={32}
          height={32}
          priority
          style={{
            display: "block",
            width: "clamp(28px, 4vw, 32px)",
            height: "clamp(28px, 4vw, 32px)",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-sm)",
            color: "var(--text)",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            lineHeight: 1,
          }}
        >
          Moaaz Ali
        </span>
      </a>

      {/* Right: Actions */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-md)",
          pointerEvents: "auto",
        }}
      >
        {/* Placeholder button with data-magnetic */}
        <button
          type="button"
          data-magnetic
          style={{
            background: "transparent",
            color: "var(--text-dim)",
            border: "1px solid var(--border-dim)",
            padding: "var(--space-xs) var(--space-md)",
            fontSize: "var(--text-xs)",
            letterSpacing: "1px",
            textTransform: "uppercase",
            borderRadius: "2px",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s",
          }}
        >
          Simple version
        </button>

        {/* Global Sound toggle */}
        <button
          type="button"
          onClick={toggleSound}
          data-magnetic
          title={soundActive ? "Mute procedural audio" : "Enable procedural audio"}
          style={{
            background: soundActive ? "rgba(255, 106, 31, 0.12)" : "transparent",
            color: soundActive ? "var(--ember)" : "var(--text-dim)",
            border: `1px solid ${soundActive ? "var(--ember)" : "var(--border-dim)"}`,
            padding: "var(--space-xs) var(--space-md)",
            fontSize: "var(--text-xs)",
            letterSpacing: "1px",
            textTransform: "uppercase",
            borderRadius: "2px",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s, background-color 0.2s",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span>{soundActive ? "🔊 Sound [On]" : "🔇 Sound [Off]"}</span>
        </button>
      </div>
    </header>
  );
}

