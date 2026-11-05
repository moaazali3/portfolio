"use client";

import React from "react";

export default function TopBar() {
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
      {/* Left: Name (text only) */}
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-sm)",
          color: "var(--text)",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          pointerEvents: "auto",
        }}
      >
        Moaaz Ali
      </div>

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

        {/* Sound toggle placeholder */}
        <button
          type="button"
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
          Sound [Off]
        </button>
      </div>
    </header>
  );
}

