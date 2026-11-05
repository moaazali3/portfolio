import React from "react";
import IntroCanvas from "@/components/IntroCanvas";
import WorkshopScene from "@/scenes/WorkshopScene";

const REMAINING_SCENES = [
  { id: "scene-2-pipeline", label: "// SCENE 02 : PIPELINE" },
  { id: "scene-3-about", label: "// SCENE 03 : ABOUT" },
  { id: "scene-4-machines", label: "// SCENE 04 : MACHINES" },
  { id: "scene-5-project", label: "// SCENE 05 : PROJECT" },
  { id: "scene-6-lab", label: "// SCENE 06 : LAB" },
  { id: "scene-7-contact", label: "// SCENE 07 : CONTACT" },
];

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
      {/* Scene 0: Intro section containing IntroCanvas */}
      <section
        id="scene-0-intro"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <IntroCanvas />
      </section>

      {/* Scene 1: Workshop 3D Scene */}
      <section
        id="scene-1-workshop"
        style={{
          minHeight: "100vh",
          width: "100%",
          borderBottom: "1px solid var(--border-dim)",
          position: "relative",
        }}
      >
        <WorkshopScene />
      </section>

      {/* Scenes 2 - 7 */}
      {REMAINING_SCENES.map((scene) => (
        <section
          key={scene.id}
          id={scene.id}
          style={{
            minHeight: "100vh",
            width: "100%",
            borderBottom: "1px solid var(--border-dim)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            padding: "var(--space-2xl) var(--space-xl)",
            position: "relative",
          }}
        >
          <span
            style={{
              fontSize: "var(--text-xs)",
              color: "var(--text-dim)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "monospace",
              userSelect: "none",
            }}
          >
            {scene.label}
          </span>
        </section>
      ))}
    </main>
  );
}
