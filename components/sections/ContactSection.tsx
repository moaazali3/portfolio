"use client";

import React from "react";
import Link from "next/link";
import TypedHeading from "@/components/ui/TypedHeading";
import CopyButton from "@/components/ui/CopyButton";
import { CONTACT_INFO } from "@/content/projects";

export default function ContactSection() {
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <TypedHeading text="contact.json" />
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
          <div>
            <div
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "clamp(28px, 5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "24px",
                height: "100%",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
                transition: "background-color 350ms ease, border-color 300ms ease",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "var(--text-xs)",
                    fontFamily: "var(--font-mono)",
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
                  className="text-link"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(20px, 2.5vw, 28px)",
                    color: "var(--text)",
                    fontWeight: 700,
                    wordBreak: "break-all",
                    display: "inline-block",
                  }}
                >
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                  className="text-link"
                  aria-label={`Call ${CONTACT_INFO.phone}`}
                  style={{
                    display: "block",
                    width: "fit-content",
                    marginTop: "10px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-sm)",
                    color: "var(--text-dim)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  data-magnetic
                  className="link-group"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 20px",
                    backgroundColor: "var(--accent)",
                    color: "#FFFFFF",
                    fontSize: "var(--text-xs)",
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    textDecoration: "none",
                    borderRadius: "4px",
                    transition: "opacity 0.2s, background-color 300ms ease",
                  }}
                >
                  <span className="text-link">Compose Mail</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>

                <CopyButton value={CONTACT_INFO.email} />

                <Link
                  href="/cv"
                  className="link-group"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "12px 18px",
                    backgroundColor: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    fontSize: "var(--text-xs)",
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    textDecoration: "none",
                    borderRadius: "4px",
                  }}
                >
                  <span className="text-link">Download CV</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Social Profiles & Coordinates Card */}
          <div>
            <div
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "clamp(28px, 5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "24px",
                height: "100%",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
                transition: "background-color 350ms ease, border-color 300ms ease",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "var(--text-xs)",
                    fontFamily: "var(--font-mono)",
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
                    className="link-group"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      backgroundColor: "var(--card-bg)",
                      border: "1px solid var(--border)",
                      borderRadius: "4px",
                      color: "var(--text)",
                      textDecoration: "none",
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-mono)",
                      fontWeight: 600,
                      transition: "border-color 0.2s, background-color 0.2s",
                    }}
                  >
                    <span className="text-link">GitHub: /moaazali3</span>
                    <span
                      className="arrow"
                      aria-hidden="true"
                      style={{ color: "var(--text-dim)" }}
                    >
                      ↗
                    </span>
                  </a>

                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link-group"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      backgroundColor: "var(--card-bg)",
                      border: "1px solid var(--border)",
                      borderRadius: "4px",
                      color: "var(--text)",
                      textDecoration: "none",
                      fontSize: "var(--text-sm)",
                      fontFamily: "var(--font-mono)",
                      fontWeight: 600,
                      transition: "border-color 0.2s, background-color 0.2s",
                    }}
                  >
                    <span className="text-link">LinkedIn: /in/moaaz-ali-ali</span>
                    <span
                      className="arrow"
                      aria-hidden="true"
                      style={{ color: "var(--text-dim)" }}
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "var(--text-xs)",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-dim)",
                  letterSpacing: "0.5px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                    boxShadow: "0 0 8px var(--accent)",
                    display: "inline-block",
                  }}
                />
                <span>Based in {CONTACT_INFO.location} · Open to Remote &amp; On-site Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
