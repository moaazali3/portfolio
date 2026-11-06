"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import { ProjectCategory } from "@/content/projects";

// Lazy-load 3D Workshop scene with idle fallback to keep hero flat and fast
const WorkshopScene = dynamic(() => import("@/scenes/WorkshopScene"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "var(--bg)",
      }}
    />
  ),
});

// Lazy-load below-the-fold content sections to optimize initial bundle and TBT
const AboutSection = dynamic(() => import("@/components/sections/AboutSection"));
const ProjectsSection = dynamic(() => import("@/components/sections/ProjectsSection"));
const ToolsSection = dynamic(() => import("@/components/sections/ToolsSection"));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"));
const Footer = dynamic(() => import("@/components/sections/Footer"));

export default function Home() {
  const [load3D, setLoad3D] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | null>(null);

  useEffect(() => {
    // Start loading 3D workshop when the browser is idle after hero is rendered
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleId = (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(
        () => setLoad3D(true),
        { timeout: 1500 }
      );
      return () => {
        (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      };
    } else {
      const timer = setTimeout(() => setLoad3D(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <main
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        minHeight: "100vh",
        width: "100%",
        position: "relative",
      }}
    >
      {/* Hero Section: Flat, fast, instant paint with zero 3D dependencies */}
      <HeroSection
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Workshop 3D Interactive Scene: Loaded lazily on idle */}
      <section
        id="workshop"
        aria-label="Interactive 3D Workshop"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
          backgroundColor: "var(--bg)",
        }}
      >
        {load3D ? (
          <WorkshopScene />
        ) : (
          <div
            style={{
              minHeight: "100vh",
              width: "100%",
              backgroundColor: "var(--bg)",
            }}
          />
        )}
      </section>

      {/* Section 2: About */}
      <AboutSection />

      {/* Section 3: Featured Projects (Detailed Case Studies) */}
      <ProjectsSection />

      {/* Section 4: Capabilities, Tools & Architecture Stack */}
      <ToolsSection />

      {/* Section 5: Contact & Networks */}
      <ContactSection />

      {/* Section 6: Minimal Footer */}
      <Footer />
    </main>
  );
}
