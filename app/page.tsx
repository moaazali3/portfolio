import React from "react";
import dynamic from "next/dynamic";
import ForgeIntro from "@/components/ForgeIntro";
import WorkshopScene from "@/scenes/WorkshopScene";

// Lazy-load below-the-fold content sections to optimize initial bundle and TBT
const AboutSection = dynamic(() => import("@/components/sections/AboutSection"));
const ProjectsSection = dynamic(() => import("@/components/sections/ProjectsSection"));
const ToolsSection = dynamic(() => import("@/components/sections/ToolsSection"));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"));
const Footer = dynamic(() => import("@/components/sections/Footer"));

export default function Home() {
  return (
    <main
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* Scene 0: The Forge Intro */}
      <section
        id="intro"
        aria-label="The Forge — Interactive Introduction"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <ForgeIntro />
      </section>

      {/* Scene 1: Workshop 3D Interactive Scene */}
      <section
        id="workshop"
        aria-label="Interactive 3D Workshop"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
        }}
      >
        <WorkshopScene />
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
