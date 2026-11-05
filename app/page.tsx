"use client";

import React from "react";
import { burstSparks } from "@/components/EmberCursor";

export default function TestPage() {
  const handleTriggerSparks = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burstSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
  };

  return (
    <main
      style={{
        backgroundColor: "#0B0B0D",
        color: "#D2D2D6",
        minHeight: "220vh", // Generous height to test cursor behavior while scrolling
        padding: "60px 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "64px",
      }}
    >
      {/* Header / Intro section */}
      <section
        style={{
          maxWidth: "760px",
          width: "100%",
          textAlign: "left",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBottom: "32px",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#FF6A1F",
            fontWeight: 600,
          }}
        >
          FEATURE VERIFICATION // 01
        </span>
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 700,
            marginTop: "8px",
            marginBottom: "16px",
            color: "#FFFFFF",
          }}
        >
          Ember Cursor Testbed
        </h1>
        {/* Paragraph of text (State 4: dot shrinks to 6px) */}
        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            color: "#A8A8B0",
            maxWidth: "680px",
          }}
        >
          This isolated test page evaluates the custom ember cursor component.
          When hovering over this paragraph of text, the glowing ember dot smoothly shrinks down
          to 6px. When moving across the dark canvas, moving faster increases the spark count and
          trail length, and when movement ceases, all sparks fade completely within 0.6 seconds.
          On mouse click, the dot contracts to 70% and disperses a burst of 6 ember particles.
        </p>
      </section>

      {/* Two cards with data-cursor="project" (State 2: dot grows into 80px ring with "Open" inside) */}
      <section
        style={{
          maxWidth: "760px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <h2
          style={{
            fontSize: "14px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "#808088",
          }}
        >
          Project Cards (Hover triggers 80px ring + &apos;Open&apos;)
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {/* Card 1 */}
          <div
            data-cursor="project"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              padding: "36px 28px",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              transition: "border-color 0.2s, background-color 0.2s",
            }}
          >
            <span style={{ fontSize: "12px", color: "#FF6A1F", fontFamily: "monospace" }}>
              // ARCHIVE-01
            </span>
            <h3 style={{ fontSize: "20px", color: "#FFFFFF", fontWeight: 600 }}>
              Industrial Furnace Control
            </h3>
            <p style={{ fontSize: "14px", color: "#8E8E96", lineHeight: 1.5 }}>
              Heavy industrial interface designed for high-heat manufacturing monitoring and thermal telemetry.
            </p>
          </div>

          {/* Card 2 */}
          <div
            data-cursor="project"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              padding: "36px 28px",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              transition: "border-color 0.2s, background-color 0.2s",
            }}
          >
            <span style={{ fontSize: "12px", color: "#FF6A1F", fontFamily: "monospace" }}>
              // ARCHIVE-02
            </span>
            <h3 style={{ fontSize: "20px", color: "#FFFFFF", fontWeight: 600 }}>
              Foundry Telemetry Grid
            </h3>
            <p style={{ fontSize: "14px", color: "#8E8E96", lineHeight: 1.5 }}>
              Real-time temperature anomaly detection system with low-latency event visualizers.
            </p>
          </div>
        </div>
      </section>

      {/* Two buttons with data-magnetic (State 3: elements move toward cursor by up to 8px within 100px) */}
      <section
        style={{
          maxWidth: "760px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <h2
          style={{
            fontSize: "14px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "#808088",
          }}
        >
          Magnetic Action Elements (Attracted by up to 8px within 100px)
        </h2>

        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          {/* Button 1 */}
          <button
            data-magnetic
            style={{
              border: "1px solid #FF6A1F",
              backgroundColor: "rgba(255, 106, 31, 0.08)",
              color: "#FF6A1F",
              padding: "16px 32px",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "1px",
              textTransform: "uppercase",
              borderRadius: "2px",
              cursor: "pointer",
            }}
          >
            Launch System
          </button>

          {/* Button 2 - also hooks into burstSparks exported function */}
          <button
            data-magnetic
            onClick={handleTriggerSparks}
            style={{
              border: "1px solid rgba(255, 255, 255, 0.2)",
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              color: "#E2E2E6",
              padding: "16px 32px",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "1px",
              textTransform: "uppercase",
              borderRadius: "2px",
              cursor: "pointer",
            }}
          >
            Burst Sparks Test
          </button>
        </div>
      </section>

      {/* Spacing and additional scroll verification section */}
      <section
        style={{
          maxWidth: "760px",
          width: "100%",
          marginTop: "120px",
          padding: "48px 32px",
          border: "1px dashed rgba(255, 255, 255, 0.1)",
          borderRadius: "4px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <span style={{ fontSize: "12px", color: "#FF6A1F", letterSpacing: "1px" }}>
          // SCROLL VERIFICATION ZONE
        </span>
        <h3 style={{ fontSize: "18px", color: "#FFFFFF" }}>
          Lower Viewport Offset Test
        </h3>
        <p style={{ fontSize: "14px", color: "#8E8E96", lineHeight: 1.6 }}>
          Scroll down here to verify that scrolling retains exact synchronization between the native
          system cursor, the trailing ember dot, the sparks canvas, and magnetic elements without any
          viewport coordinate drift.
        </p>
      </section>
    </main>
  );
}

