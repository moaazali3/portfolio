"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isSoundEnabled,
  setSoundEnabled,
  playTokenSelectSound,
} from "@/lib/audio";

export default function TopBar() {
  const [soundActive, setSoundActive] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setSoundActive(isSoundEnabled());
  }, []);

  // The simple route has its own header; avoid a duplicated fixed bar.
  if (pathname === "/simple") return null;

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
        padding: "clamp(10px, 2vw, 16px) clamp(12px, 3vw, var(--space-xl))",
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
        aria-label="Scroll to top"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none",
          pointerEvents: "auto",
          cursor: "pointer",
          minWidth: 0,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "clamp(28px, 3.5vw, 34px)",
            height: "clamp(28px, 3.5vw, 34px)",
            flexShrink: 0,
            borderRadius: "8px",
            backgroundColor: "#F0FDF4",
            border: "1px solid #A7F3D0",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(11px, 1.5vw, 13px)",
            fontWeight: 900,
            letterSpacing: "-0.5px",
            lineHeight: 1,
            color: "var(--text)",
            boxShadow: "0 2px 6px rgba(15, 23, 42, 0.04)",
          }}
        >
          M<span style={{ color: "var(--accent)" }}>A</span>
        </span>
        <span
          className="brand-text"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(12px, 1.8vw, var(--text-sm))",
            color: "var(--text)",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            lineHeight: 1,
            whiteSpace: "nowrap",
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
          gap: "clamp(6px, 1.5vw, var(--space-md))",
          pointerEvents: "auto",
          flexShrink: 0,
        }}
      >
        {/* Placeholder button with data-magnetic */}
        <Link
          href="/simple"
          data-magnetic
          aria-label="Switch to accessible simple version"
          style={{
            background: "transparent",
            color: "var(--text-dim)",
            border: "1px solid var(--border-dim)",
            padding: "var(--space-xs) clamp(8px, 1.5vw, var(--space-md))",
            fontSize: "var(--text-xs)",
            letterSpacing: "1px",
            textTransform: "uppercase",
            borderRadius: "2px",
            cursor: "pointer",
            textDecoration: "none",
            transition: "border-color 0.2s, color 0.2s",
            whiteSpace: "nowrap",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          Simple version
        </Link>

        {/* Global Sound toggle */}
        <button
          type="button"
          onClick={toggleSound}
          data-magnetic
          aria-label={soundActive ? "Mute procedural audio" : "Enable procedural audio"}
          title={soundActive ? "Mute procedural audio" : "Enable procedural audio"}
          style={{
            background: soundActive ? "rgba(5, 150, 105, 0.12)" : "transparent",
            color: soundActive ? "var(--accent)" : "var(--text-dim)",
            border: `1px solid ${soundActive ? "var(--accent)" : "var(--border-dim)"}`,
            padding: "var(--space-xs) clamp(8px, 1.5vw, var(--space-md))",
            fontSize: "var(--text-xs)",
            letterSpacing: "1px",
            textTransform: "uppercase",
            borderRadius: "2px",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s, background-color 0.2s",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
          }}
        >
          <span>{soundActive ? "🔊 Sound [On]" : "🔇 Sound [Off]"}</span>
        </button>
      </div>

      <style jsx>{`
        @media (max-width: 520px) {
          .brand-text {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}

