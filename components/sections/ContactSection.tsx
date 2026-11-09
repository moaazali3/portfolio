"use client";

import React, { useState } from "react";
import Reveal from "@/components/Reveal";
import { CONTACT_INFO } from "@/content/projects";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        width: "100%",
        borderBottom: "1px solid var(--border-dim)",
        backgroundColor: "var(--bg)",
        padding: "clamp(80px, 10vw, 140px) clamp(16px, 4vw, var(--space-xl))",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(36px, 6vw, 56px)",
        }}
      >
        {/* Section Header */}
        <Reveal>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "monospace",
                fontSize: "var(--text-xs)",
                color: "var(--accent)",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              <span>// 03</span>
              <span style={{ color: "var(--text-dim)" }}>:</span>
              <span>GET IN TOUCH</span>
            </div>
            <h2
              id="contact-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.5px",
                lineHeight: 1.15,
              }}
            >
              Let&apos;s build something durable.
            </h2>
          </div>
        </Reveal>

        {/* Contact Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
            gap: "clamp(24px, 4vw, 40px)",
            alignItems: "stretch",
          }}
        >
          {/* Email Callout Card */}
          <Reveal delay={100}>
            <div
              style={{
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                padding: "clamp(28px, 5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "24px",
                height: "100%",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.02)",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "var(--text-xs)",
                    fontFamily: "monospace",
                    color: "#64748B",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "12px",
                  }}
                >
                  Direct Email
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(20px, 2.5vw, 28px)",
                    color: "#0F172A",
                    fontWeight: 700,
                    textDecoration: "none",
                    wordBreak: "break-all",
                    display: "inline-block",
                    transition: "color 0.2s",
                  }}
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  data-magnetic
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 20px",
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    fontSize: "var(--text-xs)",
                    fontFamily: "monospace",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    textDecoration: "none",
                    borderRadius: "4px",
                    boxShadow: "0 2px 6px rgba(5, 150, 105, 0.2)",
                    transition: "opacity 0.2s",
                  }}
                >
                  <span>Compose Mail</span>
                  <span>↗</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-magnetic
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 20px",
                    backgroundColor: "#FFFFFF",
                    color: copied ? "#059669" : "#0F172A",
                    border: `1px solid ${copied ? "#059669" : "#CBD5E1"}`,
                    fontSize: "var(--text-xs)",
                    fontFamily: "monospace",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                >
                  <span>{copied ? "✓ Copied to clipboard" : "Copy Address"}</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Social Profiles & Coordinates Card */}
          <Reveal delay={200}>
            <div
              style={{
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                padding: "clamp(28px, 5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "24px",
                height: "100%",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.02)",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "var(--text-xs)",
                    fontFamily: "monospace",
                    color: "var(--text-dim)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "16px",
                  }}
                >
                  Networks &amp; Coordinates
                </span>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "4px",
                      color: "#0F172A",
                      textDecoration: "none",
                      fontSize: "var(--text-sm)",
                      fontFamily: "monospace",
                      fontWeight: 600,
                      transition: "all 0.2s",
                    }}
                  >
                    <span>GitHub: /moaazali3</span>
                    <span style={{ color: "#64748B" }}>↗</span>
                  </a>

                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "4px",
                      color: "#0F172A",
                      textDecoration: "none",
                      fontSize: "var(--text-sm)",
                      fontFamily: "monospace",
                      fontWeight: 600,
                      transition: "all 0.2s",
                    }}
                  >
                    <span>LinkedIn: /in/moaazali</span>
                    <span style={{ color: "#64748B" }}>↗</span>
                  </a>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "var(--text-xs)",
                  fontFamily: "monospace",
                  color: "var(--text-dim)",
                  letterSpacing: "0.5px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "var(--green-qc)",
                    boxShadow: "0 0 8px var(--green-qc)",
                    display: "inline-block",
                  }}
                />
                <span>Based in {CONTACT_INFO.location} — Open to Remote &amp; On-site Opportunities</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
