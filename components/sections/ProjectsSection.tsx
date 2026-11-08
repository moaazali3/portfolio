"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PROJECTS, LAB_ITEMS, Project, LabItem, ProjectMedia } from "@/content/projects";
import QcSystemInteractive from "@/components/projects/QcSystemInteractive";
import LudovaInteractive from "@/components/projects/LudovaInteractive";
import {
  playClickSound,
  playHoverTickSound,
  playFocusSnapSound,
  playSwooshSound,
} from "@/lib/audio";

const PROJECT_ACCENTS: Record<string, string> = {
  "qc-system": "#059669",
  ludova: "#4F46E5",
  "fpl-scout": "#D97706",
  "game-recommender": "#2563EB",
};

interface ActiveFocusProject {
  project: Project | LabItem;
  accent: string;
  isLab?: boolean;
}

function getProjectGallery(item: Project | LabItem): ProjectMedia[] {
  if ("gallery" in item && item.gallery && item.gallery.length > 0) {
    return item.gallery;
  }
  if ("primaryImage" in item) {
    return [item.primaryImage];
  }
  if ("image" in item) {
    return [item.image];
  }
  return [];
}

export default function ProjectsSection() {
  const [activeFocus, setActiveFocus] = useState<ActiveFocusProject | null>(null);
  const [activeMediaIdx, setActiveMediaIdx] = useState<number>(0);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Keyboard navigation inside focus mode panel
  useEffect(() => {
    if (!activeFocus) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playClickSound();
        setActiveFocus(null);
      } else if (e.key === "ArrowRight") {
        const gallery = getProjectGallery(activeFocus.project);
        if (gallery.length > 0) {
          setActiveMediaIdx((curr) => (curr + 1) % gallery.length);
          playHoverTickSound();
        }
      } else if (e.key === "ArrowLeft") {
        const gallery = getProjectGallery(activeFocus.project);
        if (gallery.length > 0) {
          setActiveMediaIdx((curr) => (curr - 1 + gallery.length) % gallery.length);
          playHoverTickSound();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeFocus]);

  const openFocusMode = (item: Project | LabItem, accent: string, isLab = false) => {
    playFocusSnapSound();
    setActiveFocus({ project: item, accent, isLab });
    setActiveMediaIdx(0);
  };

  const closeFocusMode = () => {
    playClickSound();
    setActiveFocus(null);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        width: "100%",
        borderBottom: "1px solid var(--border-dim)",
        backgroundColor: "var(--bg)",
        padding: "clamp(64px, 8vw, 120px) clamp(16px, 4vw, var(--space-xl))",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(48px, 6vw, 72px)",
        }}
      >
        {/* Section Header */}
        <Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "monospace",
                fontSize: "var(--text-xs)",
                color: "var(--ember)",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
              }}
            >
              <span>// 02</span>
              <span style={{ color: "var(--text-dim)" }}>:</span>
              <span>FLAGSHIP ARCHITECTURES</span>
            </div>
            <h2
              id="projects-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.5px",
                margin: 0,
              }}
            >
              Featured Engineering Case Studies
            </h2>
          </div>
        </Reveal>

        {/* 4 Flagship Project Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(36px, 5vw, 56px)",
          }}
        >
          {PROJECTS.map((project, idx) => {
            const accent = PROJECT_ACCENTS[project.id] || "var(--ember)";
            const formattedIndex = String(idx + 1).padStart(2, "0");
            const isHovered = hoveredCard === project.id;

            return (
              <Reveal key={project.id} delay={idx * 80}>
                <article
                  onMouseEnter={() => {
                    setHoveredCard(project.id);
                    playHoverTickSound();
                  }}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: isHovered ? `1px solid ${accent}` : "1px solid #E2E8F0",
                    borderRadius: "8px",
                    padding: "clamp(24px, 3.5vw, 40px)",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
                    gap: "clamp(24px, 4vw, 40px)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                    transform: isHovered ? "translateY(-3px)" : "translateY(0)",
                    boxShadow: isHovered
                      ? `0 16px 36px rgba(15, 23, 42, 0.08), 0 0 1px ${accent}`
                      : "0 2px 10px rgba(15, 23, 42, 0.03)",
                  }}
                >
                  {/* Subtle Accent Glow Indicator Strip */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "4px",
                      height: "100%",
                      backgroundColor: accent,
                    }}
                  />

                  {/* Left Column: Framed Primary Visual with Technical Treatment */}
                  <div
                    onClick={() => openFocusMode(project, accent)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${project.name} full media gallery`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        openFocusMode(project, accent);
                      }
                    }}
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16 / 9.5",
                      borderRadius: "6px",
                      overflow: "hidden",
                      border: "1px solid #E2E8F0",
                      backgroundColor: "#F8FAFC",
                      cursor: "pointer",
                    }}
                  >
                    {/* Technical Corner Brackets */}
                    <div
                      style={{
                        position: "absolute",
                        top: "6px",
                        left: "6px",
                        width: "10px",
                        height: "10px",
                        borderTop: `2px solid ${accent}`,
                        borderLeft: `2px solid ${accent}`,
                        zIndex: 3,
                        pointerEvents: "none",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: "6px",
                        right: "6px",
                        width: "10px",
                        height: "10px",
                        borderBottom: `2px solid ${accent}`,
                        borderRight: `2px solid ${accent}`,
                        zIndex: 3,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Brand Logo Badge (if available, e.g. FPL Scout, Ludova) */}
                    {project.logoSrc && (
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          right: "10px",
                          zIndex: 4,
                          padding: "4px 8px",
                          backgroundColor: "rgba(255, 255, 255, 0.92)",
                          backdropFilter: "blur(6px)",
                          border: `1px solid ${accent}66`,
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          boxShadow: "0 2px 6px rgba(15, 23, 42, 0.08)",
                        }}
                      >
                        <Image
                          src={project.logoSrc}
                          alt={`${project.name} logo`}
                          width={18}
                          height={18}
                          style={{ objectFit: "contain" }}
                        />
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: "10px",
                            letterSpacing: "1px",
                            color: "#0F172A",
                            fontWeight: 700,
                            textTransform: "uppercase",
                          }}
                        >
                          Verified System
                        </span>
                      </div>
                    )}

                    {/* Primary Screenshot with next/image */}
                    <Image
                      src={project.primaryImage.src}
                      alt={project.primaryImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 540px)"
                      priority={idx === 0}
                      loading={idx === 0 ? "eager" : "lazy"}
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center",
                        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.3s",
                        transform: isHovered ? "scale(1.03)" : "scale(1)",
                        filter: "contrast(1.01) saturate(1.01)",
                      }}
                    />

                    {/* Hover Inspect Overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "rgba(15, 23, 42, 0.6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        opacity: isHovered ? 1 : 0,
                        transition: "opacity 0.2s ease-out",
                        zIndex: 2,
                        backdropFilter: "blur(3px)",
                      }}
                    >
                      <span
                        style={{
                          padding: "8px 16px",
                          backgroundColor: "#FFFFFF",
                          border: `1px solid ${accent}`,
                          color: "#0F172A",
                          fontFamily: "monospace",
                          fontSize: "11px",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          borderRadius: "4px",
                          fontWeight: 700,
                          boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)",
                        }}
                      >
                        Inspect Architecture &amp; Media ({project.gallery.length} Views) ↗
                      </span>
                    </div>

                    {/* Bottom Monospace Caption Bar */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "6px 12px",
                        backgroundColor: "rgba(255, 255, 255, 0.94)",
                        backdropFilter: "blur(6px)",
                        borderTop: "1px solid #E2E8F0",
                        zIndex: 3,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "monospace",
                          fontSize: "10px",
                          color: "#64748B",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {project.primaryImage.caption || "System Overview"}
                      </span>
                      <span
                        style={{
                          fontFamily: "monospace",
                          fontSize: "10px",
                          color: accent,
                          fontWeight: 700,
                        }}
                      >
                        CLICK TO EXPAND
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Project Architecture & Details */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "18px",
                    }}
                  >
                    <div>
                      {/* Top Bar: Index, Period, Live Link */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "10px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            fontFamily: "monospace",
                            fontSize: "var(--text-xs)",
                            color: "var(--text-dim)",
                            letterSpacing: "1px",
                          }}
                        >
                          <span style={{ color: accent, fontWeight: 700 }}>
                            {formattedIndex}
                          </span>
                          <span>/</span>
                          <span>{project.period}</span>
                        </div>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            playClickSound();
                          }}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "6px 14px",
                            fontSize: "11px",
                            fontFamily: "monospace",
                            letterSpacing: "1px",
                            textTransform: "uppercase",
                            color: "#0F172A",
                            backgroundColor: "#F8FAFC",
                            border: "1px solid #CBD5E1",
                            borderRadius: "4px",
                            textDecoration: "none",
                            fontWeight: 600,
                            transition: "all 0.2s",
                          }}
                        >
                          <span>Repository</span>
                          <span>↗</span>
                        </a>
                      </div>

                      {/* Title & Tagline */}
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(22px, 2.5vw, 30px)",
                          fontWeight: 700,
                          color: "#0F172A",
                          marginBottom: "6px",
                        }}
                      >
                        {project.name}
                      </h3>
                      <p
                        style={{
                          fontSize: "13px",
                          color: accent,
                          fontFamily: "monospace",
                          fontWeight: 600,
                          letterSpacing: "0.3px",
                          marginBottom: "12px",
                        }}
                      >
                        {project.tagline}
                      </p>

                      {/* Description */}
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: 1.65,
                          color: "#334155",
                          marginBottom: "16px",
                        }}
                      >
                        {project.description}
                      </p>

                      {/* Architectural Breakdown (Engine & Surface) */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
                          gap: "12px",
                          padding: "14px",
                          backgroundColor: "#F8FAFC",
                          border: "1px solid #E2E8F0",
                          borderRadius: "6px",
                          marginBottom: "16px",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: "10px",
                              fontFamily: "monospace",
                              letterSpacing: "1px",
                              textTransform: "uppercase",
                              color: "#64748B",
                              fontWeight: 700,
                              marginBottom: "4px",
                            }}
                          >
                            // Engine &amp; Data Pipeline
                          </div>
                          <p
                            style={{
                              fontSize: "12px",
                              lineHeight: 1.5,
                              color: "#1E293B",
                              margin: 0,
                            }}
                          >
                            {project.engine}
                          </p>
                        </div>

                        <div>
                          <div
                            style={{
                              fontSize: "10px",
                              fontFamily: "monospace",
                              letterSpacing: "1px",
                              textTransform: "uppercase",
                              color: "#64748B",
                              fontWeight: 700,
                              marginBottom: "4px",
                            }}
                          >
                            // Interaction &amp; Surface
                          </div>
                          <p
                            style={{
                              fontSize: "12px",
                              lineHeight: 1.5,
                              color: "#1E293B",
                              margin: 0,
                            }}
                          >
                            {project.surface}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer: Tech Stack + Inspect Button */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                        borderTop: "1px solid #E2E8F0",
                        paddingTop: "14px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "6px",
                        }}
                      >
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontSize: "11px",
                              fontFamily: "monospace",
                              color: "#334155",
                              backgroundColor: "#F1F5F9",
                              border: "1px solid #E2E8F0",
                              padding: "4px 8px",
                              borderRadius: "4px",
                              fontWeight: 500,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => openFocusMode(project, accent)}
                        style={{
                          background: "#FFFFFF",
                          border: `1px solid ${accent}`,
                          color: accent,
                          fontSize: "11px",
                          fontFamily: "monospace",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          padding: "6px 14px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          fontWeight: 700,
                          transition: "all 0.2s",
                        }}
                      >
                        <span>Focus Mode</span>
                        <span>[ {project.gallery.length} ]</span>
                      </button>
                    </div>
                  </div>
                </article>

                {/* For QC.System, mount the authentic Interactive Architecture Widget directly beneath */}
                {project.id === "qc-system" && (
                  <QcSystemInteractive />
                )}

                {/* For Ludova, mount the authentic Esports Interactive Suite (Ping Radar, Gamer Card, LFG) */}
                {project.id === "ludova" && (
                  <LudovaInteractive />
                )}
              </Reveal>
            );
          })}
        </div>

        {/* ========================================== */}
        {/* LAB PROJECTS SECTION (CognoDB, Atelier, Factory OS) */}
        {/* ========================================== */}
        <Reveal delay={120}>
          <div
            style={{
              borderTop: "1px solid var(--border-dim)",
              paddingTop: "clamp(36px, 5vw, 56px)",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontFamily: "monospace",
                  fontSize: "var(--text-xs)",
                  color: "var(--ember)",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                <span>// LABS &amp; TECHNICAL SPIKES</span>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-dim)",
                  fontFamily: "monospace",
                  margin: 0,
                }}
              >
                Experimental graph models, luxury commerce physics, and industrial telemetry spikes.
              </p>
            </div>

            {/* Labs Cards Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: "20px",
              }}
            >
              {LAB_ITEMS.map((lab) => {
                const isHovered = hoveredCard === lab.id;
                return (
                  <div
                    key={lab.id}
                    onMouseEnter={() => {
                      setHoveredCard(lab.id);
                      playHoverTickSound();
                    }}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => openFocusMode(lab, "var(--ember)", true)}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: isHovered
                        ? "1px solid #059669"
                        : "1px solid #E2E8F0",
                      borderRadius: "6px",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      cursor: "pointer",
                      transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
                      transform: isHovered ? "translateY(-3px)" : "translateY(0)",
                      boxShadow: isHovered
                        ? "0 12px 28px rgba(15, 23, 42, 0.08)"
                        : "0 2px 6px rgba(15, 23, 42, 0.02)",
                    }}
                  >
                    {/* Lab Visual Container */}
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "16 / 10",
                        backgroundColor: "#F8FAFC",
                        borderBottom: "1px solid #E2E8F0",
                      }}
                    >
                      <Image
                        src={lab.image.src}
                        alt={lab.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px)"
                        loading="lazy"
                        style={{
                          objectFit: "cover",
                          objectPosition: "top center",
                          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                          transform: isHovered ? "scale(1.04)" : "scale(1)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "8px",
                          left: "8px",
                          padding: "3px 8px",
                          backgroundColor: "rgba(255, 255, 255, 0.94)",
                          backdropFilter: "blur(4px)",
                          border: "1px solid #CBD5E1",
                          borderRadius: "4px",
                          fontFamily: "monospace",
                          fontSize: "10px",
                          color: "#0F172A",
                          fontWeight: 700,
                          letterSpacing: "0.8px",
                          textTransform: "uppercase",
                        }}
                      >
                        {lab.category}
                      </div>
                    </div>

                    {/* Lab Card Body */}
                    <div
                      style={{
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        flex: 1,
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <h4
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "18px",
                            fontWeight: 700,
                            color: "#0F172A",
                            marginBottom: "4px",
                          }}
                        >
                          {lab.title}
                        </h4>
                        <p
                          style={{
                            fontSize: "12px",
                            color: "#059669",
                            fontFamily: "monospace",
                            fontWeight: 600,
                            marginBottom: "8px",
                          }}
                        >
                          {lab.tagline}
                        </p>
                        <p
                          style={{
                            fontSize: "13px",
                            lineHeight: 1.55,
                            color: "#334155",
                            margin: 0,
                          }}
                        >
                          {lab.description}
                        </p>
                      </div>

                      {/* Lab Stack Chips */}
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "6px",
                          paddingTop: "8px",
                          borderTop: "1px solid #E2E8F0",
                        }}
                      >
                        {lab.techStack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontSize: "10px",
                              fontFamily: "monospace",
                              color: "#475569",
                              backgroundColor: "#F1F5F9",
                              border: "1px solid #E2E8F0",
                              padding: "2px 6px",
                              borderRadius: "3px",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* ========================================== */}
      {/* INTERACTIVE FOCUS MODE PANEL MODAL */}
      {/* ========================================== */}
      {activeFocus && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="focus-title"
          onClick={closeFocusMode}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(10, 11, 14, 0.88)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(12px, 3vw, 32px)",
          }}
        >
          {/* Modal Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(1080px, 96vw)",
              maxHeight: "92vh",
              backgroundColor: "#12141B",
              border: `1px solid ${activeFocus.accent}66`,
              borderRadius: "4px",
              boxShadow: `0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px ${activeFocus.accent}20`,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: "clamp(12px, 2.5vw, 16px) clamp(14px, 3vw, 24px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: activeFocus.accent,
                    boxShadow: `0 0 10px ${activeFocus.accent}`,
                    flexShrink: 0,
                  }}
                />
                <h3
                  id="focus-title"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(15px, 2vw, 18px)",
                    color: "#FFFFFF",
                    margin: 0,
                    letterSpacing: "0.5px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {"name" in activeFocus.project
                    ? activeFocus.project.name
                    : activeFocus.project.title}
                </h3>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "10px",
                    color: activeFocus.accent,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    display: "inline-block",
                  }}
                >
                  // FOCUS
                </span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeFocusMode}
                data-magnetic
                aria-label="Close focus panel (Escape)"
                style={{
                  background: "none",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "#FFFFFF",
                  fontFamily: "monospace",
                  fontSize: "11px",
                  padding: "5px 10px",
                  borderRadius: "2px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "background-color 0.2s",
                  flexShrink: 0,
                }}
              >
                <span>ESC</span>
                <span>✕</span>
              </button>
            </div>

            {/* Modal Body: Scrollable area with Main Stage + Gallery Strip */}
            <div
              style={{
                padding: "clamp(14px, 3vw, 28px)",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {(() => {
                const gallery = getProjectGallery(activeFocus.project);
                const currentMedia = gallery[activeMediaIdx] || gallery[0];

                return (
                  <>
                    {/* Primary Stage Visual Container */}
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "16 / 9",
                        backgroundColor: "#0A0B0E",
                        borderRadius: "3px",
                        overflow: "hidden",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 12px 36px rgba(0, 0, 0, 0.7)",
                      }}
                    >
                      <Image
                        src={currentMedia.src}
                        alt={currentMedia.alt}
                        fill
                        sizes="(max-width: 1080px) 100vw, 1080px)"
                        priority
                        loading="eager"
                        style={{
                          objectFit: "contain",
                          objectPosition: "center",
                        }}
                      />

                      {/* On-Screen Touch / Click Navigation Arrows */}
                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMediaIdx((curr) => (curr - 1 + gallery.length) % gallery.length);
                              playHoverTickSound();
                            }}
                            aria-label="Previous image"
                            style={{
                              position: "absolute",
                              left: "10px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              width: "34px",
                              height: "34px",
                              borderRadius: "50%",
                              backgroundColor: "rgba(18, 20, 27, 0.8)",
                              backdropFilter: "blur(6px)",
                              border: "1px solid rgba(255, 255, 255, 0.25)",
                              color: "#FFFFFF",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              zIndex: 4,
                              fontSize: "18px",
                              lineHeight: 1,
                              transition: "background-color 0.2s, border-color 0.2s",
                            }}
                          >
                            ‹
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMediaIdx((curr) => (curr + 1) % gallery.length);
                              playHoverTickSound();
                            }}
                            aria-label="Next image"
                            style={{
                              position: "absolute",
                              right: "10px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              width: "34px",
                              height: "34px",
                              borderRadius: "50%",
                              backgroundColor: "rgba(18, 20, 27, 0.8)",
                              backdropFilter: "blur(6px)",
                              border: "1px solid rgba(255, 255, 255, 0.25)",
                              color: "#FFFFFF",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              zIndex: 4,
                              fontSize: "18px",
                              lineHeight: 1,
                              transition: "background-color 0.2s, border-color 0.2s",
                            }}
                          >
                            ›
                          </button>
                        </>
                      )}

                      {/* Active Media Caption Overlay */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          padding: "8px 14px",
                          backgroundColor: "rgba(10, 11, 14, 0.88)",
                          backdropFilter: "blur(8px)",
                          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          zIndex: 2,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: "11px",
                            color: "#FFFFFF",
                            letterSpacing: "0.5px",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            paddingRight: "8px",
                          }}
                        >
                          {currentMedia.caption || currentMedia.alt}
                        </span>
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: "11px",
                            color: activeFocus.accent,
                            flexShrink: 0,
                          }}
                        >
                          {activeMediaIdx + 1} / {gallery.length}
                        </span>
                      </div>
                    </div>

                    {/* Secondary Thumbnails Strip */}
                    {gallery.length > 1 && (
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          overflowX: "auto",
                          paddingBottom: "6px",
                        }}
                      >
                        {gallery.map((media, mIdx) => {
                          const isActive = mIdx === activeMediaIdx;
                          return (
                            <button
                              key={media.src}
                              type="button"
                              aria-label={`View image ${mIdx + 1} of ${gallery.length}`}
                              onClick={() => {
                                setActiveMediaIdx(mIdx);
                                playHoverTickSound();
                              }}
                              style={{
                                position: "relative",
                                width: "90px",
                                height: "56px",
                                flexShrink: 0,
                                borderRadius: "2px",
                                overflow: "hidden",
                                border: isActive
                                  ? `2px solid ${activeFocus.accent}`
                                  : "1px solid rgba(255, 255, 255, 0.12)",
                                padding: 0,
                                background: "#0B0B0D",
                                cursor: "pointer",
                                opacity: isActive ? 1 : 0.65,
                                transition: "opacity 0.2s, border-color 0.2s",
                              }}
                            >
                              <Image
                                src={media.src}
                                alt={media.alt}
                                fill
                                sizes="90px"
                                loading="lazy"
                                style={{ objectFit: "cover" }}
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Technical Narrative & Engine Specs in Focus Mode */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
                        gap: "20px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                        paddingTop: "16px",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: "monospace",
                            fontSize: "11px",
                            color: activeFocus.accent,
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            marginBottom: "6px",
                          }}
                        >
                          // Technical Overview
                        </div>
                        <p
                          style={{
                            fontSize: "13px",
                            lineHeight: 1.6,
                            color: "var(--text)",
                            margin: 0,
                          }}
                        >
                          {activeFocus.project.description}
                        </p>
                      </div>

                      {"engine" in activeFocus.project && (
                        <div>
                          <div
                            style={{
                              fontFamily: "monospace",
                              fontSize: "11px",
                              color: "var(--text-dim)",
                              textTransform: "uppercase",
                              letterSpacing: "1px",
                              marginBottom: "6px",
                            }}
                          >
                            // Backend &amp; Architecture Engine
                          </div>
                          <p
                            style={{
                              fontSize: "13px",
                              lineHeight: 1.6,
                              color: "var(--text)",
                              margin: 0,
                            }}
                          >
                            {activeFocus.project.engine}
                          </p>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
