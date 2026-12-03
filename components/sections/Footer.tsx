"use client";

import React from "react";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      style={{
        width: "100%",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border-dim)",
        padding:
          "var(--space-2xl) clamp(16px, 4vw, var(--space-xl)) max(var(--space-2xl), env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          fontSize: "var(--text-xs)",
          color: "var(--text-dim)",
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.5px",
        }}
      >
        <div>
          <span>&copy; {new Date().getFullYear()} Moaaz Ali. All rights reserved.</span>
          <span style={{ margin: "0 8px", opacity: 0.4 }}>|</span>
          <span style={{ opacity: 0.8 }}>Written in Cairo.</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          data-magnetic
          aria-label="Scroll back to top of page"
          style={{
            background: "transparent",
            border: "1px solid var(--border-dim)",
            color: "var(--text-dim)",
            padding: "6px 12px",
            fontSize: "var(--text-xs)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "1px",
            textTransform: "uppercase",
            borderRadius: "2px",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s",
          }}
        >
          <span>Back to Top ↑</span>
        </button>
      </div>
    </footer>
  );
}
