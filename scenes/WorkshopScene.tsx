"use client";

import React, { useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { PROJECTS, LAB_ITEMS, Project, LabItem } from "@/content/projects";
import { useQuality, QualityLevel } from "@/lib/useQuality";

// ==========================================
// CAMERA CONFIGURATION
// Desk occupies the lower half, shelf in the upper third,
// room background and floor fully visible.
// ==========================================
export const WORKSHOP_CAMERA_POSITION: [number, number, number] = [0, 1.45, 4.3];
export const WORKSHOP_CAMERA_LOOK_AT: [number, number, number] = [0, 1.25, 0];
export const WORKSHOP_CAMERA_FOV = 44;

// Distinct subtle accent colors for the 4 flagship projects
const PROJECT_COLORS = [
  "#2ECC71", // QC.System (Industrial green)
  "#5C6BC0", // Ludova (Interactive indigo)
  "#FF6A1F", // FPL Scout (Ember orange)
  "#E67E22", // Game Recommender (Warm amber)
];

/**
 * Single project token resting on the workbench surface.
 * Lifts slightly on hover and displays an HTML label with name and tagline.
 */
function ProjectToken({
  project,
  index,
  total,
  color,
  quality,
}: {
  project: Project;
  index: number;
  total: number;
  color: string;
  quality: QualityLevel;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  // Distribute along X axis across workbench surface
  const spacing = 0.58;
  const baseX = (index - (total - 1) / 2) * spacing;
  const baseRestingY = 1.04;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    // Subtle gentle float idle motion (only active in high quality mode)
    const idleFloat =
      quality === "high"
        ? Math.sin(clock.elapsedTime * 1.5 + index * 0.9) * 0.008
        : 0;

    const targetY = hovered ? baseRestingY + 0.08 : baseRestingY + idleFloat;

    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.15
    );
  });

  return (
    <group position={[baseX, baseRestingY, 0.2]}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[0.13, 0.13, 0.06, 24]} />
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.7}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.15}
        />
      </mesh>

      {/* Floating HTML label on hover showing project name + tagline from content */}
      {hovered && (
        <Html
          position={[0, 0.32, 0]}
          center
          distanceFactor={6.5}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              backgroundColor: "rgba(22, 24, 30, 0.95)",
              border: "1px solid rgba(255, 106, 31, 0.6)",
              borderRadius: "4px",
              padding: "10px 14px",
              width: "220px",
              textAlign: "left",
              boxShadow: "0 6px 24px rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(8px)",
              userSelect: "none",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontFamily: "var(--font-display), sans-serif",
                color: "#FFFFFF",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              {project.name}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-dim)",
                lineHeight: 1.4,
              }}
            >
              {project.tagline}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Small lab items sitting on the shelf above the workbench.
 * Hover shows name only.
 */
function LabShelfItem({
  item,
  index,
  total,
  quality,
}: {
  item: LabItem;
  index: number;
  total: number;
  quality: QualityLevel;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  const spacing = 0.42;
  const baseX = (index - (total - 1) / 2) * spacing;
  const baseShelfY = 1.95;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const idleFloat =
      quality === "high"
        ? Math.sin(clock.elapsedTime * 1.2 + index * 1.1) * 0.005
        : 0;

    const targetY = hovered ? baseShelfY + 0.05 : baseShelfY + idleFloat;
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.15
    );
  });

  return (
    <group position={[baseX, baseShelfY, -0.35]}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.22, 0.06, 0.16]} />
        <meshStandardMaterial
          color={hovered ? "#70758A" : "#484C5C"} // Brightened for clear visibility
          roughness={0.45}
          metalness={0.55}
        />
      </mesh>

      {/* Floating HTML label on hover (name only) */}
      {hovered && (
        <Html
          position={[0, 0.2, 0]}
          center
          distanceFactor={6.5}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              backgroundColor: "rgba(22, 24, 30, 0.94)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              borderRadius: "3px",
              padding: "6px 10px",
              whiteSpace: "nowrap",
              fontSize: "11px",
              color: "var(--text)",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.6)",
              userSelect: "none",
            }}
          >
            {item.title}
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * 2. VISIBLE WARM LAMP FIXTURE & ENHANCED LIGHT POOL
 * High-intensity warm point light throwing an obvious warm glow across the desk.
 */
function LampFixture() {
  return (
    <group position={[0, 2.5, 0.2]}>
      {/* Ceiling suspension cord */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 1.0, 8]} />
        <meshStandardMaterial color="#22242C" roughness={0.8} />
      </mesh>

      {/* Lamp shade hood */}
      <mesh position={[0, 0.06, 0]}>
        <coneGeometry args={[0.26, 0.18, 24, 1, true]} />
        <meshStandardMaterial
          color="#282A33"
          roughness={0.4}
          metalness={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Glowing physical warm bulb */}
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial
          color="#FFA55E"
          emissive="#FFA55E"
          emissiveIntensity={8.0} // Increased bulb glow
          roughness={0.2}
        />
      </mesh>

      {/* Strengthened primary warm desk light pool */}
      <pointLight
        position={[0, -0.05, 0]}
        intensity={24.0} // Strengthened from 8.5 -> 24.0
        color="#FF9E4A"
        distance={9.5}  // Increased range from 6.5 -> 9.5
        decay={1.4}     // Softer decay for wider, brighter warm spread
      />
    </group>
  );
}

/**
 * 3. BRIGHTENED WORKBENCH GEOMETRY & ROOM SURROUNDINGS
 * Slightly lighter materials so room and furniture read clearly at a glance.
 */
function WorkshopArchitecture() {
  return (
    <group>
      {/* Back wall: Distinct warm dark-gray plane (#262832, raised from #16171B) */}
      <mesh position={[0, 2.0, -1.8]}>
        <planeGeometry args={[14, 7]} />
        <meshStandardMaterial color="#262832" roughness={0.9} metalness={0.06} />
      </mesh>

      {/* Floor: Clearly grounded, distinguishable from back wall (#1C1E24, raised from #101114) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 9]} />
        <meshStandardMaterial color="#1C1E24" roughness={0.82} metalness={0.15} />
      </mesh>

      {/* Desk Top Surface: (#42454E, raised from #28292E) catches the warm light pool clearly */}
      <mesh position={[0, 0.98, 0.15]}>
        <boxGeometry args={[3.0, 0.07, 1.2]} />
        <meshStandardMaterial
          color="#42454E"
          roughness={0.32}
          metalness={0.2}
        />
      </mesh>

      {/* Desk front apron trim */}
      <mesh position={[0, 0.91, 0.72]}>
        <boxGeometry args={[2.96, 0.07, 0.04]} />
        <meshStandardMaterial color="#30333C" roughness={0.65} metalness={0.35} />
      </mesh>

      {/* Desk 4 Steel Corner Legs (#2C2E38, raised from #18191E) */}
      <mesh position={[-1.38, 0.47, 0.65]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color="#2C2E38" roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[1.38, 0.47, 0.65]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color="#2C2E38" roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[-1.38, 0.47, -0.35]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color="#2C2E38" roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[1.38, 0.47, -0.35]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color="#2C2E38" roughness={0.45} metalness={0.65} />
      </mesh>

      {/* Bottom side stretchers linking legs */}
      <mesh position={[-1.38, 0.12, 0.15]}>
        <boxGeometry args={[0.05, 0.05, 0.95]} />
        <meshStandardMaterial color="#22242C" roughness={0.55} metalness={0.6} />
      </mesh>
      <mesh position={[1.38, 0.12, 0.15]}>
        <boxGeometry args={[0.05, 0.05, 0.95]} />
        <meshStandardMaterial color="#22242C" roughness={0.55} metalness={0.6} />
      </mesh>

      {/* Upper wall shelf (#3A3C46, raised from #222329) */}
      <mesh position={[0, 1.88, -0.35]}>
        <boxGeometry args={[2.2, 0.045, 0.38]} />
        <meshStandardMaterial color="#3A3C46" roughness={0.6} metalness={0.18} />
      </mesh>

      {/* Shelf wall brackets */}
      <mesh position={[-0.85, 1.78, -0.5]}>
        <boxGeometry args={[0.04, 0.18, 0.22]} />
        <meshStandardMaterial color="#282A33" roughness={0.45} metalness={0.7} />
      </mesh>
      <mesh position={[0.85, 1.78, -0.5]}>
        <boxGeometry args={[0.04, 0.18, 0.22]} />
        <meshStandardMaterial color="#282A33" roughness={0.45} metalness={0.7} />
      </mesh>
    </group>
  );
}

/**
 * Complete 3D scene graph for the Workshop.
 */
function WorkshopSceneGraph({ quality }: { quality: QualityLevel }) {
  return (
    <>
      {/* 4. Atmospheric Fog: Starts behind desk, gently softening the back wall */}
      <fog attach="fog" args={["#1A1C22", 5.2, 12.0]} />

      {/* 1. Raised Ambient & Fill: Ensures dim but clearly readable room lighting */}
      <ambientLight intensity={1.8} color="#7E8396" />

      {/* 4. Cool-toned rim/back light for crisp edge separation and contrast */}
      <directionalLight
        position={[-2.8, 3.4, -2.2]}
        intensity={2.4}
        color="#85A4C6"
      />

      {/* 2. Visual lamp fixture & strengthened warm anchor light pool */}
      <LampFixture />

      {/* 3. Room architecture, visible desk, and shelf */}
      <WorkshopArchitecture />

      {/* Flagship project tokens on the desk */}
      {PROJECTS.map((project, idx) => (
        <ProjectToken
          key={project.id}
          project={project}
          index={idx}
          total={PROJECTS.length}
          color={PROJECT_COLORS[idx % PROJECT_COLORS.length]}
          quality={quality}
        />
      ))}

      {/* Lab items on the upper shelf */}
      {LAB_ITEMS.map((item, idx) => (
        <LabShelfItem
          key={item.id}
          item={item}
          index={idx}
          total={LAB_ITEMS.length}
          quality={quality}
        />
      ))}
    </>
  );
}

/**
 * Main WorkshopScene component with responsive WebGL Canvas and data-flow proof.
 */
export default function WorkshopScene() {
  const quality = useQuality();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 3D WebGL Canvas */}
      <div
        style={{
          width: "100%",
          height: "100vh",
          position: "relative",
          backgroundColor: "#1A1C22",
        }}
      >
        <Canvas
          camera={{
            position: WORKSHOP_CAMERA_POSITION,
            fov: WORKSHOP_CAMERA_FOV,
          }}
          dpr={quality === "high" ? [1, 2] : 1}
          gl={{
            antialias: quality === "high",
            alpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={({ camera }) => {
            camera.lookAt(new THREE.Vector3(...WORKSHOP_CAMERA_LOOK_AT));
          }}
        >
          {/* Canvas clear color */}
          <color attach="background" args={["#1A1C22"]} />
          <WorkshopSceneGraph quality={quality} />
        </Canvas>
      </div>

      {/* Plain temporary HTML section to prove data flow (to be removed in Stage 3) */}
      <div
        style={{
          padding: "var(--space-xl)",
          backgroundColor: "#0B0B0D",
          borderTop: "1px solid var(--border-dim)",
          width: "100%",
        }}
      >
        <h3
          style={{
            fontSize: "var(--text-xs)",
            color: "var(--text-dim)",
            textTransform: "uppercase",
            letterSpacing: "2px",
            fontFamily: "monospace",
            marginBottom: "var(--space-md)",
          }}
        >
          // Data Flow Verification (Temporary - Stage 1)
        </h3>
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "var(--space-md)",
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
        >
          {PROJECTS.map((project) => (
            <li
              key={project.id}
              style={{
                padding: "var(--space-md)",
                border: "1px solid var(--border-dim)",
                borderRadius: "2px",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
              }}
            >
              <div
                style={{
                  color: "var(--ember)",
                  fontWeight: 600,
                  fontSize: "var(--text-sm)",
                  marginBottom: "var(--space-xs)",
                }}
              >
                {project.name}
              </div>
              <div
                style={{
                  color: "var(--text-dim)",
                  fontSize: "var(--text-xs)",
                  lineHeight: 1.4,
                }}
              >
                {project.tagline}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
