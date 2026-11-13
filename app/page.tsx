"use client";

import React, { useRef } from "react";
import Hero from "@/components/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import HowIWorkSection from "@/components/sections/HowIWorkSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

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
      {/* Before/after hero: the intro is refined in place. */}
      <Hero onExploreProjects={handleExploreProjects} />

      {/* Section 2: Selected projects */}
      <div ref={projectsRef}>
        <ProjectsSection />
      </div>

      {/* Section 3: About */}
      <AboutSection />

      {/* Section 4: How I work */}
      <HowIWorkSection />

      {/* Section 5: Contact & networks */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
