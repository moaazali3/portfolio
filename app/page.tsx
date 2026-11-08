"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import EvolutionHero from "@/components/EvolutionHero";
import HeroSection from "@/components/HeroSection";
import { ProjectCategory } from "@/content/projects";

// Check WebGL support for graceful fallback to /simple
function isWebGLSupported(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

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
    // If WebGL is unavailable on this device, send visitor to /simple
    if (typeof window !== "undefined" && !isWebGLSupported()) {
      window.location.replace("/simple");
      return;
    }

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

  const handleSelectCategory = (cat: ProjectCategory) => {
    setSelectedCategory(cat);
    setLoad3D(true);

    // Smooth camera/scroll glide down to the workshop desk
    if (typeof window !== "undefined") {
      const workshopEl = document.getElementById("workshop");
      if (workshopEl) {
        workshopEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleRequestChange = () => {
    if (typeof window !== "undefined") {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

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
      {/* Progressive 4-Era Engineer Evolution Hero */}
      <EvolutionHero
        onExploreProjects={() => {
          if (typeof window !== "undefined") {
            const projectsEl = document.getElementById("projects");
            if (projectsEl) {
              projectsEl.scrollIntoView({ behavior: "smooth" });
            }
          }
        }}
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
          <WorkshopScene
            selectedCategory={selectedCategory}
            onRequestChange={handleRequestChange}
          />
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
