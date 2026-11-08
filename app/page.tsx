"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import EvolutionHero from "@/components/EvolutionHero";

// Below-the-fold content sections
const AboutSection = dynamic(() => import("@/components/sections/AboutSection"));
const ProjectsSection = dynamic(() => import("@/components/sections/ProjectsSection"));
const ToolsSection = dynamic(() => import("@/components/sections/ToolsSection"));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"));
const Footer = dynamic(() => import("@/components/sections/Footer"));

export default function Home() {
  const projectsRef = useRef<HTMLDivElement | null>(null);

  const handleExploreProjects = () => {
    if (typeof window !== "undefined") {
      const projectsEl = document.getElementById("projects");
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: "smooth" });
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
      {/* Progressive Developer Evolution Hero */}
      <EvolutionHero onExploreProjects={handleExploreProjects} />

      {/* Section 2: About */}
      <AboutSection />

      {/* Section 3: Featured Projects (Detailed Case Studies) */}
      <div ref={projectsRef} id="projects">
        <ProjectsSection />
      </div>

      {/* Section 4: Capabilities, Tools & Architecture Stack */}
      <ToolsSection />

      {/* Section 5: Contact & Networks */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
