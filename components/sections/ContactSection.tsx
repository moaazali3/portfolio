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
                color: "var(--ember)",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              <span>// 04</span>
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
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid var(--border-dim)",
                borderRadius: "4px",
                padding: "clamp(28px, 5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "24px",
                height: "100%",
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
                    color: "var(--text)",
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
                    backgroundColor: "var(--ember)",
                    color: "#FFFFFF",
                    fontSize: "var(--text-xs)",
                    fontFamily: "monospace",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    textDecoration: "none",
                    borderRadius: "2px",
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
                    backgroundColor: "transparent",
                    color: copied ? "var(--green-qc)" : "var(--text-dim)",
                    border: `1px solid ${copied ? "var(--green-qc)" : "var(--border-dim)"}`,
                    fontSize: "var(--text-xs)",
                    fontFamily: "monospace",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    borderRadius: "2px",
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
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid var(--border-dim)",
                borderRadius: "4px",
                padding: "clamp(28px, 5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "24px",
                height: "100%",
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
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      borderRadius: "2px",
                      color: "var(--text)",
                      textDecoration: "none",
                      fontSize: "var(--text-sm)",
                      fontFamily: "monospace",
                      transition: "border-color 0.2s, background-color 0.2s",
                    }}
                  >
                    <span>GitHub: /moaazali3</span>
                    <span style={{ color: "var(--text-dim)" }}>↗</span>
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
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      borderRadius: "2px",
                      color: "var(--text)",
                      textDecoration: "none",
                      fontSize: "var(--text-sm)",
                      fontFamily: "monospace",
                      transition: "border-color 0.2s, background-color 0.2s",
                    }}
                  >
                    <span>LinkedIn: /in/moaazali</span>
                    <span style={{ color: "var(--text-dim)" }}>↗</span>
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
