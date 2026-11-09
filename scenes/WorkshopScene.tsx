"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { PROJECTS, LAB_ITEMS, Project, LabItem, ProjectCategory } from "@/content/projects";
import { useQuality, QualityLevel } from "@/lib/useQuality";
import gsap from "gsap";
import {
  playTokenSelectSound,
  playWhooshSound,
  playClickSound,
} from "@/lib/audio";
import { createNameGeometries } from "@/lib/letterGeometries";

// ==========================================
// CAMERA POSES
// ==========================================
export interface CameraPose {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

// 1. Scroll-driven workshop poses (closer camera to focus directly on enlarged tokens)
export const CAMERA_POSE_START: CameraPose = {
  position: new THREE.Vector3(0, 1.35, 2.75),
  lookAt: new THREE.Vector3(0, 1.12, 0.2),
};

export const CAMERA_POSE_MID: CameraPose = {
  position: new THREE.Vector3(-0.2, 1.28, 2.45),
  lookAt: new THREE.Vector3(-0.15, 1.1, 0.2),
};

export const CAMERA_POSE_END: CameraPose = {
  position: new THREE.Vector3(0.2, 1.22, 2.15),
  lookAt: new THREE.Vector3(0.15, 1.08, 0.2),
};

export const WORKSHOP_CAMERA_FOV = 44;

// Token horizontal spacing on the workbench desk
export const TOKEN_SPACING = 0.54;

export const PALETTE = {
  bg: "#0D0C0B",
  surface: "#171512",
  surface2: "#211E1A",
  border: "#2E2A25",
  text: "#ECE8E1",
  textDim: "#9C958A",
  accent: "#059669",
  ember: "#059669",
  web: "#2563EB",
  mobile: "#4DB6AC",
  data: "#6C9BD2",
  live: "#5FB37C",
  lamp: "#A7F3D0",
} as const;

// Distinct accent colors for each flagship project mapped to tokens
export const PROJECT_ACCENTS: Record<string, string> = {
  "qc-system": PALETTE.web,
  ludova: PALETTE.web,
  "fpl-scout": PALETTE.mobile,
  "game-recommender": PALETTE.web,
};

const DEFAULT_ACCENTS = [PALETTE.web, PALETTE.mobile, PALETTE.data, PALETTE.accent];

export function getProjectAccent(project: Project, index: number): string {
  if (project.category === "Web") return PALETTE.web;
  if (project.category === "Mobile") return PALETTE.mobile;
  if (project.category === "Data") return PALETTE.data;
  return PROJECT_ACCENTS[project.id] || DEFAULT_ACCENTS[index % DEFAULT_ACCENTS.length];
}

// Precomputed focus camera poses for each project index to eliminate runtime allocations
const PROJECT_FOCUS_POSES: CameraPose[] = PROJECTS.map((_, idx) => {
  const tokenX = (idx - (PROJECTS.length - 1) / 2) * TOKEN_SPACING;
  return {
    position: new THREE.Vector3(tokenX + 0.41, 1.24, 0.95),
    lookAt: new THREE.Vector3(tokenX + 0.19, 1.11, 0.2),
  };
});

/**
 * Returns the customized focus camera pose for a given token index.
 */
export function getProjectFocusPose(index: number, total: number = PROJECTS.length): CameraPose {
  return (
    PROJECT_FOCUS_POSES[index] || {
      position: new THREE.Vector3((index - (total - 1) / 2) * TOKEN_SPACING + 0.41, 1.24, 0.95),
      lookAt: new THREE.Vector3((index - (total - 1) / 2) * TOKEN_SPACING + 0.19, 1.11, 0.2),
    }
  );
}

// Hoisted reusable vectors to eliminate per-frame garbage collection pauses
const _interpolatedPos = new THREE.Vector3();
const _interpolatedLook = new THREE.Vector3();
const _tempTargetPos = new THREE.Vector3();
const _tempTargetLookAt = new THREE.Vector3();

/**
 * Smoothly interpolates across the 3 workshop poses based on normalized scroll [0, 1].
 */
function getInterpolatedWorkshopPose(
  t: number,
  outPos: THREE.Vector3 = _interpolatedPos,
  outLook: THREE.Vector3 = _interpolatedLook
): {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
} {
  const clamped = Math.max(0, Math.min(1, t));

  if (clamped < 0.5) {
    const factor = clamped * 2;
    outPos.lerpVectors(CAMERA_POSE_START.position, CAMERA_POSE_MID.position, factor);
    outLook.lerpVectors(CAMERA_POSE_START.lookAt, CAMERA_POSE_MID.lookAt, factor);
  } else {
    const factor = (clamped - 0.5) * 2;
    outPos.lerpVectors(CAMERA_POSE_MID.position, CAMERA_POSE_END.position, factor);
    outLook.lerpVectors(CAMERA_POSE_MID.lookAt, CAMERA_POSE_END.lookAt, factor);
  }

  return { position: outPos, lookAt: outLook };
}

/**
 * Procedurally generates a soft radial gradient circular sprite texture.
 */
function createCircleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255, 238, 215, 1)");
    gradient.addColorStop(0.3, "rgba(255, 235, 210, 0.65)");
    gradient.addColorStop(0.7, "rgba(255, 230, 200, 0.15)");
    gradient.addColorStop(1, "rgba(255, 230, 200, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * 1. FLOATING DUST MOTES
 * Drifting particles visible within the warm lamp light cone.
 */
function DustMotes({ quality }: { quality: QualityLevel }) {
  if (quality === "low") return null;

  const count = quality === "high" ? 75 : 35;
  const texture = useMemo(() => createCircleTexture(), []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  // Preallocate arrays and seed data
  const [positions, seeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const s = new Float32Array(count * 3); // [speedY, swaySpeed, phase]

    for (let i = 0; i < count; i++) {
      // Concentrated inside the lamp light volume
      pos[i * 3 + 0] = (Math.random() - 0.5) * 1.6;
      pos[i * 3 + 1] = 1.0 + Math.random() * 1.4;
      pos[i * 3 + 2] = 0.2 + (Math.random() - 0.5) * 0.8;

      s[i * 3 + 0] = 0.0012 + Math.random() * 0.0018; // speedY
      s[i * 3 + 1] = 0.7 + Math.random() * 0.9; // swaySpeed
      s[i * 3 + 2] = Math.random() * Math.PI * 2; // phase
    }
    return [pos, s];
  }, [count]);

  const pointsRef = useRef<THREE.Points | null>(null);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const geom = pointsRef.current.geometry;
    const posAttr = geom.attributes.position;
    const posArray = posAttr.array as Float32Array;
    const time = clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const speedY = seeds[idx + 0];
      const swaySpeed = seeds[idx + 1];
      const phase = seeds[idx + 2];

      // Gentle downward descent
      posArray[idx + 1] -= speedY;

      // Soft horizontal sway
      posArray[idx + 0] += Math.sin(time * swaySpeed + phase) * 0.0006;

      // Wrap when sinking below the desk threshold
      if (posArray[idx + 1] < 1.0) {
        posArray[idx + 1] = 2.4;
      }
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.016}
        map={texture}
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        color="#FFEBD2"
      />
    </points>
  );
}

/**
 * Camera controller managing workshop scroll navigation and arched project-to-project transitions.
 */
function WorkshopCameraController({
  scrollProgressRef,
  activeProjectIndex,
  fromProjectIndex,
  transitionProgress,
  quality,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  activeProjectIndex: number | null;
  fromProjectIndex: number | null;
  transitionProgress: number;
  quality: QualityLevel;
}) {
  const currentProgress = useRef(0);
  const currentLookAt = useRef(CAMERA_POSE_START.lookAt.clone());

  useFrame((state, delta) => {
    const isFocus = activeProjectIndex !== null;

    const targetPos = _tempTargetPos;
    const targetLookAt = _tempTargetLookAt;

    if (isFocus) {
      const targetPose = getProjectFocusPose(activeProjectIndex, PROJECTS.length);

      if (fromProjectIndex !== null && fromProjectIndex !== activeProjectIndex && quality !== "low") {
        const fromPose = getProjectFocusPose(fromProjectIndex, PROJECTS.length);
        const smoothT = THREE.MathUtils.smoothstep(transitionProgress, 0, 1);

        targetPos.lerpVectors(fromPose.position, targetPose.position, smoothT);
        targetLookAt.lerpVectors(fromPose.lookAt, targetPose.lookAt, smoothT);

        // Vertical arc lift (+0.32 at midpoint)
        const arcLift = Math.sin(smoothT * Math.PI) * 0.32;
        targetPos.y += arcLift;
      } else {
        targetPos.copy(targetPose.position);
        targetLookAt.copy(targetPose.lookAt);
      }
    } else {
      if (quality === "low") {
        targetPos.copy(CAMERA_POSE_START.position);
        targetLookAt.copy(CAMERA_POSE_START.lookAt);
      } else {
        currentProgress.current = THREE.MathUtils.damp(
          currentProgress.current,
          scrollProgressRef.current,
          4.5,
          delta
        );
        getInterpolatedWorkshopPose(currentProgress.current, targetPos, targetLookAt);
      }
    }

    if (quality === "low") {
      state.camera.position.copy(targetPos);
      state.camera.lookAt(targetLookAt);
      return;
    }

    const dampSpeed = isFocus ? 5.2 : 4.5;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetPos.x,
      dampSpeed,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetPos.y,
      dampSpeed,
      delta
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetPos.z,
      dampSpeed,
      delta
    );

    currentLookAt.current.x = THREE.MathUtils.damp(
      currentLookAt.current.x,
      targetLookAt.x,
      dampSpeed,
      delta
    );
    currentLookAt.current.y = THREE.MathUtils.damp(
      currentLookAt.current.y,
      targetLookAt.y,
      dampSpeed,
      delta
    );
    currentLookAt.current.z = THREE.MathUtils.damp(
      currentLookAt.current.z,
      targetLookAt.z,
      dampSpeed,
      delta
    );

    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}

/**
 * 3. TOKEN IDLE SIGNATURES & INTERACTION
 * - Token 1: Occasional brief emissive blink (every ~5.5s)
 * - Token 2: Soft breathing scale pulse (~3s period, ±6%)
 * - Token 3: Faint heat-shimmer wobble (high-frequency x noise)
 * - Token 4: Slow rotating top piece
 */
function ProjectToken({
  project,
  index,
  total,
  color,
  activeProjectIndex,
  selectedCategory,
  quality,
  onSelect,
  onHoverChange,
}: {
  project: Project;
  index: number;
  total: number;
  color: string;
  activeProjectIndex: number | null;
  selectedCategory?: ProjectCategory | null;
  quality: QualityLevel;
  onSelect: (index: number) => void;
  onHoverChange: (index: number, isHovered: boolean) => void;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const capRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [hovered, setHovered] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastClickTimeRef = useRef<number>(0);

  const isSelected = activeProjectIndex === index;
  const isOtherFaded = activeProjectIndex !== null && !isSelected;
  const isWorkshop = activeProjectIndex === null;

  const isCategoryMatch =
    !selectedCategory ||
    selectedCategory === "All" ||
    project.category === selectedCategory;

  const targetCategoryLift = isCategoryMatch && selectedCategory ? 0.05 : 0;
  const targetOpacity = isOtherFaded
    ? (hovered ? 0.55 : 0.28)
    : isCategoryMatch
      ? 1.0
      : 0.25;
  const targetEmissive = isSelected
    ? 0.75
    : hovered
      ? 0.55
      : isCategoryMatch
        ? 0.35
        : 0.05;

  const baseX = (index - (total - 1) / 2) * TOKEN_SPACING;
  const baseRestingY = 1.045; // Group positioned resting on desk surface (desk top Y=1.015)

  useFrame(({ clock }, delta) => {
    if (!meshRef.current) return;
    const time = clock.elapsedTime;

    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        targetOpacity,
        0.15
      );
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        materialRef.current.emissiveIntensity,
        targetEmissive,
        0.15
      );
    }

    if (isSelected) {
      if (quality !== "low") {
        meshRef.current.rotation.y += delta * 0.8;
        const focusFloat = Math.sin(time * 2.2) * 0.015;
        meshRef.current.position.y = THREE.MathUtils.lerp(
          meshRef.current.position.y,
          0.1 + focusFloat,
          0.12
        );
      } else {
        meshRef.current.position.y = 0.08;
      }
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, 0, 0.1);
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, 0, 0.1);
      meshRef.current.scale.set(1, 1, 1);
    } else {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        0,
        0.1
      );

      // Baseline gentle float in workshop mode + category lift when matched
      const idleFloat =
        quality !== "low" && isWorkshop
          ? Math.sin(time * 1.5 + index * 0.9) * 0.005
          : 0;

      const targetY = (hovered && isWorkshop ? 0.06 : idleFloat) + targetCategoryLift;
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        targetY,
        0.15
      );

      // Unique Micro-signatures in Workshop Mode (strictly subtle & bounded; ZERO emissive modulation)
      if (isWorkshop && quality !== "low") {
        if (index === 0) {
          // Token 1 (QC.System): subtle micro-tilt
          meshRef.current.rotation.z = Math.sin(time * 1.2) * 0.02;
          meshRef.current.position.x = 0;
        } else if (index === 1) {
          // Token 2 (Ludova): gentle breathing scale pulse (bounded ±2%)
          const breath = 1.0 + Math.sin(time * 1.8) * 0.02;
          meshRef.current.scale.set(breath, breath, breath);
          meshRef.current.position.x = 0;
          meshRef.current.rotation.z = 0;
        } else if (index === 2) {
          // Token 3 (FPL Scout): subtle heat-shimmer micro-wobble
          // Tiny bounded horizontal oscillation (max 0.004 units = 4mm) strictly centered at 0
          const shimmer = Math.sin(time * 3.5) * 0.004;
          meshRef.current.position.x = shimmer;
          meshRef.current.rotation.z = 0;
          meshRef.current.scale.set(1, 1, 1);
        } else if (index === 3) {
          meshRef.current.position.x = 0;
          meshRef.current.rotation.z = 0;
          meshRef.current.scale.set(1, 1, 1);
          if (capRef.current) {
            // Token 4 (Game Recommender): rotating top disc cap
            capRef.current.rotation.y += delta * 0.4;
          }
        }
      } else {
        meshRef.current.position.x = 0;
        meshRef.current.rotation.z = 0;
        meshRef.current.scale.set(1, 1, 1);
      }
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const now = performance.now();
    if (now - lastClickTimeRef.current < 250) {
      return;
    }
    lastClickTimeRef.current = now;
    onSelect(index);
  };

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHovered(true);
    onHoverChange(index, true);
  };

  const handlePointerOut = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    // 60ms exit hysteresis to eliminate edge flicker
    hoverTimerRef.current = setTimeout(() => {
      setHovered(false);
      onHoverChange(index, false);
      hoverTimerRef.current = null;
    }, 60);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  return (
    <group position={[baseX, baseRestingY, 0.2]}>
      {/* Invisible expanded hitbox for generous raycasting */}
      <mesh
        position={[0, 0.04, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <cylinderGeometry args={[0.26, 0.26, 0.18, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Enlarged Visual Token Mesh */}
      <mesh ref={meshRef}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 28]} />
        <meshStandardMaterial
          ref={materialRef}
          color={color}
          roughness={0.25}
          metalness={0.7}
          emissive={color}
          emissiveIntensity={isSelected ? 0.75 : hovered ? 0.55 : 0.2}
          transparent
          opacity={isOtherFaded ? (hovered ? 0.55 : 0.28) : 1.0}
        />

        {/* Token 4 special cap element for rotating micro-signature */}
        {index === 3 && (
          <mesh ref={capRef} position={[0, 0.045, 0]}>
            <cylinderGeometry args={[0.095, 0.095, 0.02, 16]} />
            <meshStandardMaterial
              color="#FFE199"
              roughness={0.2}
              metalness={0.8}
              emissive={color}
              emissiveIntensity={0.25}
            />
          </mesh>
        )}
      </mesh>

      {/* Permanent, always-visible name label under each token (DOM overlay, coloured by category, readable on mobile) */}
      <Html
        position={[0, -0.075, 0.18]}
        center
        distanceFactor={6.2}
        style={{
          pointerEvents: "auto",
          userSelect: "none",
        }}
      >
        <button
          type="button"
          onClick={handleClick}
          aria-label={`Select project ${project.name}`}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2px",
            background: "rgba(23, 21, 18, 0.9)",
            border: `1px solid ${color}80`,
            borderRadius: "3px",
            padding: "4px 8px",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            boxShadow: `0 4px 14px rgba(0, 0, 0, 0.6), 0 0 10px ${color}25`,
            cursor: "pointer",
            transition: "all 0.2s ease-out",
            whiteSpace: "nowrap",
            opacity: isOtherFaded ? 0.4 : 1,
            transform: isSelected ? "scale(1.05)" : "scale(1)",
          }}
        >
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              fontFamily: "var(--font-display), sans-serif",
              color: "var(--text)",
              letterSpacing: "0.5px",
              lineHeight: 1.1,
            }}
          >
            {project.name}
          </span>
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              fontFamily: "monospace",
              color: color,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            [{project.category || "WEB"}]
          </span>
        </button>
      </Html>
    </group>
  );
}

/**
 * Small lab items sitting on the shelf above the workbench.
 */
function LabShelfItem({
  item,
  index,
  total,
  isFaded,
  isWorkshop,
  selectedCategory,
  quality,
}: {
  item: LabItem;
  index: number;
  total: number;
  isFaded: boolean;
  isWorkshop: boolean;
  selectedCategory?: ProjectCategory | null;
  quality: QualityLevel;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  const spacing = 0.42;
  const baseX = (index - (total - 1) / 2) * spacing;
  const baseShelfY = 1.95;

  const isMatch =
    !selectedCategory ||
    selectedCategory === "All" ||
    item.category === selectedCategory;

  const targetOpacity = isFaded ? 0.3 : isMatch ? 1.0 : 0.25;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const idleFloat =
      quality !== "low" && isWorkshop
        ? Math.sin(clock.elapsedTime * 1.2 + index * 1.1) * 0.005
        : 0;

    const targetY = (hovered && isWorkshop ? 0.03 : idleFloat) + (isMatch && selectedCategory ? 0.02 : 0);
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
          color={isMatch ? (hovered && isWorkshop ? PALETTE.accent : PALETTE.border) : PALETTE.surface}
          roughness={0.45}
          metalness={0.55}
          transparent
          opacity={targetOpacity}
        />
      </mesh>

      {/* Always-visible name label under each shelf item */}
      <Html
        position={[0, -0.065, 0.08]}
        center
        distanceFactor={6.8}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          style={{
            backgroundColor: "rgba(23, 21, 18, 0.88)",
            border: "1px solid var(--border)",
            borderRadius: "2px",
            padding: "2px 6px",
            whiteSpace: "nowrap",
            fontSize: "9px",
            fontFamily: "monospace",
            color: isFaded ? "var(--text-dim)" : "var(--text)",
            letterSpacing: "0.5px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
            opacity: isFaded ? 0.35 : 1,
            transition: "opacity 0.2s ease-out",
          }}
        >
          {item.title}
        </div>
      </Html>

      {hovered && isWorkshop && (
        <Html
          position={[0, 0.16, 0]}
          center
          distanceFactor={6.5}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              backgroundColor: "rgba(23, 21, 18, 0.95)",
              border: "1px solid var(--accent)",
              borderRadius: "3px",
              padding: "4px 8px",
              whiteSpace: "nowrap",
              fontSize: "10px",
              color: "var(--accent)",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.6)",
              userSelect: "none",
              letterSpacing: "0.5px",
            }}
          >
            {item.title} →
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * 2. ORGANIC LAMP FLICKER & FIXTURE
 * Subtle ±4% organic intensity flicker with dual overlapping sines and micro-jitter.
 */
function LampFixture({
  quality,
  rampProgress = 1.0,
}: {
  quality: QualityLevel;
  rampProgress?: number;
}) {
  const lightRef = useRef<THREE.PointLight | null>(null);
  const bulbRef = useRef<THREE.Mesh | null>(null);

  useFrame(({ clock }) => {
    if (!lightRef.current || quality === "low") return;
    const time = clock.elapsedTime;

    // Dual overlapping sin waves for organic breath
    const wave1 = Math.sin(time * 1.8) * 0.024;
    const wave2 = Math.sin(time * 4.3) * 0.016;

    // Rare tiny micro-jitter
    const microJitter = Math.sin(time * 13.7) > 0.97 ? (Math.random() - 0.5) * 0.012 : 0;
    const flickerFactor = (1.0 + wave1 + wave2 + microJitter) * THREE.MathUtils.clamp(rampProgress, 0, 1);

    lightRef.current.intensity = 24.0 * flickerFactor;

    if (bulbRef.current) {
      const mat = bulbRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.emissiveIntensity = 8.0 * flickerFactor;
      }
    }
  });

  return (
    <group position={[0, 2.5, 0.2]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 1.0, 8]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.8} />
      </mesh>

      <mesh position={[0, 0.06, 0]}>
        <coneGeometry args={[0.26, 0.18, 24, 1, true]} />
        <meshStandardMaterial
          color={PALETTE.surface2}
          roughness={0.4}
          metalness={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={bulbRef} position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial
          color={PALETTE.lamp}
          emissive={PALETTE.lamp}
          emissiveIntensity={8.0}
          roughness={0.2}
        />
      </mesh>

      <pointLight
        ref={lightRef}
        position={[0, -0.05, 0]}
        intensity={24.0}
        color={PALETTE.lamp}
        distance={9.5}
        decay={1.4}
      />
    </group>
  );
}

/**
 * Workbench geometry and room boundaries.
 */
function WorkshopArchitecture() {
  return (
    <group>
      <mesh position={[0, 2.0, -1.8]}>
        <planeGeometry args={[14, 7]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.9} metalness={0.06} />
      </mesh>

      {/* Left Room Wall */}
      <mesh position={[-3.3, 2.0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 7]} />
        <meshStandardMaterial color={PALETTE.bg} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Warm Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 9]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.82} metalness={0.15} />
      </mesh>

      <mesh position={[0, 0.98, 0.15]}>
        <boxGeometry args={[3.0, 0.07, 1.2]} />
        <meshStandardMaterial color={PALETTE.surface2} roughness={0.32} metalness={0.2} />
      </mesh>

      <mesh position={[0, 0.91, 0.72]}>
        <boxGeometry args={[2.96, 0.07, 0.04]} />
        <meshStandardMaterial color={PALETTE.border} roughness={0.65} metalness={0.35} />
      </mesh>

      <mesh position={[-1.38, 0.47, 0.65]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[1.38, 0.47, 0.65]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[-1.38, 0.47, -0.35]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.45} metalness={0.65} />
      </mesh>
      <mesh position={[1.38, 0.47, -0.35]}>
        <boxGeometry args={[0.07, 0.94, 0.07]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.45} metalness={0.65} />
      </mesh>

      <mesh position={[-1.38, 0.12, 0.15]}>
        <boxGeometry args={[0.05, 0.05, 0.95]} />
        <meshStandardMaterial color={PALETTE.surface2} roughness={0.55} metalness={0.6} />
      </mesh>
      <mesh position={[1.38, 0.12, 0.15]}>
        <boxGeometry args={[0.05, 0.05, 0.95]} />
        <meshStandardMaterial color={PALETTE.surface2} roughness={0.55} metalness={0.6} />
      </mesh>

      <mesh position={[0, 1.88, -0.35]}>
        <boxGeometry args={[2.2, 0.045, 0.38]} />
        <meshStandardMaterial color={PALETTE.surface2} roughness={0.6} metalness={0.18} />
      </mesh>

      {/* Clearly labelled "LAB" signage mounted above shelf center */}
      <group position={[0, 2.06, -0.36]}>
        <Html center distanceFactor={6.5} style={{ pointerEvents: "none", userSelect: "none" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "2px 10px",
              backgroundColor: "rgba(23, 21, 18, 0.92)",
              border: "1px solid var(--accent)",
              borderRadius: "2px",
              boxShadow: "0 2px 10px rgba(0, 0, 0, 0.6)",
            }}
          >
            <span
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 6px var(--accent)",
              }}
            />
            <span
              style={{
                fontSize: "10px",
                fontFamily: "var(--font-display), sans-serif",
                color: "var(--accent)",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              LAB
            </span>
          </div>
        </Html>
      </group>

      <mesh position={[-0.85, 1.78, -0.5]}>
        <boxGeometry args={[0.04, 0.18, 0.22]} />
        <meshStandardMaterial color={PALETTE.border} roughness={0.45} metalness={0.7} />
      </mesh>
      <mesh position={[0.85, 1.78, -0.5]}>
        <boxGeometry args={[0.04, 0.18, 0.22]} />
        <meshStandardMaterial color={PALETTE.border} roughness={0.45} metalness={0.7} />
      </mesh>
    </group>
  );
}

/**
 * 3D Wall-Mounted "MOAAZ ALI" Static Maker's Mark on the left room wall.
 * Permanent, legible static plaque displaying "MOAAZ ALI".
 */
function LeftWallMakersMark() {
  const geometries = useMemo(() => createNameGeometries(), []);

  const letterMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: PALETTE.text,
        roughness: 0.28,
        metalness: 0.85,
        emissive: PALETTE.accent,
        emissiveIntensity: 0.12,
      }),
    []
  );

  const gearMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: PALETTE.surface2,
        roughness: 0.25,
        metalness: 0.85,
        emissive: PALETTE.ember,
        emissiveIntensity: 0.35,
      }),
    []
  );

  const scale = 0.28;

  return (
    <group
      position={[-3.28, 2.15, -0.4]}
      rotation={[0, Math.PI / 2, 0]}
      scale={[scale, scale, scale]}
    >
      {/* Wall Mounting Plate */}
      <mesh position={[0.35, 0, -0.04]}>
        <boxGeometry args={[3.8, 1.1, 0.04]} />
        <meshStandardMaterial color={PALETTE.surface} roughness={0.7} metalness={0.4} />
      </mesh>

      {/* Mounting Screws/Rivets */}
      <mesh position={[-1.45, 0.45, -0.01]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 12]} />
        <meshStandardMaterial color={PALETTE.border} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[2.15, 0.45, -0.01]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 12]} />
        <meshStandardMaterial color={PALETTE.border} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.45, -0.45, -0.01]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 12]} />
        <meshStandardMaterial color={PALETTE.border} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[2.15, -0.45, -0.01]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 12]} />
        <meshStandardMaterial color={PALETTE.border} metalness={0.9} roughness={0.2} />
      </mesh>

      {/* M */}
      <mesh geometry={geometries.mGeom} material={letterMat} position={[-1.15, 0, 0]} />

      {/* O — The Gear */}
      <group position={[-0.72, 0, 0]}>
        <mesh geometry={geometries.gearOGeom} material={gearMat} />
        {/* Top index tooth accent */}
        <mesh position={[0, 0.34, 0.07]}>
          <boxGeometry args={[0.09, 0.1, 0.03]} />
          <meshStandardMaterial
            color={PALETTE.ember}
            emissive={PALETTE.ember}
            emissiveIntensity={1.2}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* A (1st in MOAAZ) */}
      <mesh geometry={geometries.aGeom} material={letterMat} position={[-0.32, 0, 0]} />

      {/* A (2nd in MOAAZ) */}
      <mesh geometry={geometries.aGeom} material={letterMat} position={[-0.02, 0, 0]} />

      {/* Z */}
      <mesh geometry={geometries.zGeom} material={letterMat} position={[0.32, 0, 0]} />

      {/* A (in ALI) */}
      <mesh geometry={geometries.aGeom} material={letterMat} position={[0.82, 0, 0]} />

      {/* L */}
      <mesh geometry={geometries.lGeom} material={letterMat} position={[1.22, 0, 0]} />

      {/* I */}
      <mesh geometry={geometries.iGeom} material={letterMat} position={[1.54, 0, 0]} />
    </group>
  );
}

/**
 * Projects the hovered token's world top anchor to 2D screen coordinates each frame,
 * applying viewport clamping and consistent vertical spacing.
 */
function TokenHoverAnchorSync({
  hoveredIndex,
  isFocus,
  isTransitioning,
  cardRef,
}: {
  hoveredIndex: number | null;
  isFocus: boolean;
  isTransitioning: boolean;
  cardRef: React.RefObject<HTMLDivElement | null>;
}) {
  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, size }) => {
    const el = cardRef.current;
    if (!el) return;

    const shouldShow = hoveredIndex !== null && !isFocus && !isTransitioning;
    if (!shouldShow) {
      el.style.opacity = "0";
      return;
    }

    // World-space anchor at visual top of hovered token: resting Y (1.045) + hover lift (0.04) + cylinder half-height (0.03)
    const tokenX = (hoveredIndex - (PROJECTS.length - 1) / 2) * TOKEN_SPACING;
    const tokenTopWorldY = 1.045 + 0.04 + 0.03;
    tempVec.set(tokenX, tokenTopWorldY, 0.2);

    // Project world anchor to screen NDC coordinates [-1, 1] through active camera
    tempVec.project(camera);

    // Behind camera clipping plane check
    if (tempVec.z > 1 || tempVec.z < -1) {
      el.style.opacity = "0";
      return;
    }

    // Convert NDC [-1, 1] to screen-space pixel coordinates
    const screenX = ((tempVec.x + 1) / 2) * size.width;
    const screenY = ((-tempVec.y + 1) / 2) * size.height;

    // Small consistent vertical gap: card bottom sits 14px above token top
    const targetY = screenY - 14;

    // Viewport clamping so 220px card never overflows/clips screen edges
    const CARD_HALF_WIDTH = 110;
    const CARD_HEIGHT = 85;
    const MARGIN = 16;

    const clampedX = Math.max(
      CARD_HALF_WIDTH + MARGIN,
      Math.min(size.width - CARD_HALF_WIDTH - MARGIN, screenX)
    );
    const clampedY = Math.max(CARD_HEIGHT + MARGIN, targetY);

    el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) translate(-50%, -100%)`;
    el.style.opacity = "1";
  });

  return null;
}

/**
 * Complete 3D scene graph with generalized lighting and selection logic.
 */
function WorkshopSceneGraph({
  quality,
  activeProjectIndex,
  fromProjectIndex,
  transitionProgress,
  scrollProgressRef,
  onSelectProject,
  hoveredTokenIndex,
  isTransitioning,
  hoverCardRef,
  onHoverToken,
  selectedCategory,
  lampRamp,
}: {
  quality: QualityLevel;
  activeProjectIndex: number | null;
  fromProjectIndex: number | null;
  transitionProgress: number;
  scrollProgressRef: React.MutableRefObject<number>;
  onSelectProject: (index: number) => void;
  hoveredTokenIndex: number | null;
  isTransitioning: boolean;
  hoverCardRef: React.RefObject<HTMLDivElement | null>;
  onHoverToken: (index: number, isHovered: boolean) => void;
  selectedCategory: ProjectCategory | null;
  lampRamp: number;
}) {
  const isFocus = activeProjectIndex !== null;

  return (
    <>
      <WorkshopCameraController
        scrollProgressRef={scrollProgressRef}
        activeProjectIndex={activeProjectIndex}
        fromProjectIndex={fromProjectIndex}
        transitionProgress={transitionProgress}
        quality={quality}
      />

      <TokenHoverAnchorSync
        hoveredIndex={hoveredTokenIndex}
        isFocus={isFocus}
        isTransitioning={isTransitioning}
        cardRef={hoverCardRef}
      />

      <fog attach="fog" args={[PALETTE.bg, 5.2, 12.0]} />

      <ambientLight intensity={isFocus ? 1.0 : 1.5} color={PALETTE.textDim} />

      <directionalLight
        position={[-2.8, 3.4, -2.2]}
        intensity={isFocus ? 1.5 : 2.2}
        color={PALETTE.lamp}
      />

      <LampFixture quality={quality} rampProgress={lampRamp} />

      {/* 1. Dust motes in the lamp cone */}
      <DustMotes quality={quality} />

      <WorkshopArchitecture />
      <LeftWallMakersMark />

      {/* 4 Flagship project tokens */}
      {PROJECTS.map((project, idx) => (
        <ProjectToken
          key={project.id}
          project={project}
          index={idx}
          total={PROJECTS.length}
          color={getProjectAccent(project, idx)}
          activeProjectIndex={activeProjectIndex}
          selectedCategory={selectedCategory}
          quality={quality}
          onSelect={onSelectProject}
          onHoverChange={onHoverToken}
        />
      ))}

      {/* 4 Lab items */}
      {LAB_ITEMS.map((item, idx) => (
        <LabShelfItem
          key={item.id}
          item={item}
          index={idx}
          total={LAB_ITEMS.length}
          isFaded={isFocus}
          isWorkshop={!isFocus}
          selectedCategory={selectedCategory}
          quality={quality}
        />
      ))}
    </>
  );
}

export interface WorkshopSceneProps {
  selectedCategory?: ProjectCategory | null;
  onRequestChange?: () => void;
}

/**
 * Main WorkshopScene component with atmosphere, micro-motion, and procedural audio.
 */
export default function WorkshopScene({
  selectedCategory = null,
  onRequestChange,
}: WorkshopSceneProps = {}) {
  const quality = useQuality();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(0);
  const [uiProgress, setUiProgress] = useState(0);

  const [lampRamp, setLampRamp] = useState(selectedCategory ? 0.05 : 1.0);

  useEffect(() => {
    if (selectedCategory) {
      playClickSound(0.35);
      const obj = { val: 0.05 };
      const tween = gsap.to(obj, {
        val: 1.0,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          setLampRamp(obj.val);
        },
      });
      return () => {
        tween.kill();
      };
    } else {
      setLampRamp(1.0);
    }
  }, [selectedCategory]);

  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null);
  const [fromProjectIndex, setFromProjectIndex] = useState<number | null>(null);
  const [transitionProgress, setTransitionProgress] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [panelVisible, setPanelVisible] = useState(false);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");

  const [hoveredTokenIndex, setHoveredTokenIndex] = useState<number | null>(null);
  const [activeHoverData, setActiveHoverData] = useState<{
    project: Project;
    accent: string;
  } | null>(null);
  const hoverCardRef = useRef<HTMLDivElement | null>(null);

  const handleHoverToken = (index: number, isHovered: boolean) => {
    if (isHovered) {
      setHoveredTokenIndex(index);
      setActiveHoverData({
        project: PROJECTS[index],
        accent: getProjectAccent(PROJECTS[index], index),
      });
    } else {
      setHoveredTokenIndex((curr) => (curr === index ? null : curr));
    }
  };

  const isFocus = activeProjectIndex !== null;
  const isScrollEnabled = quality !== "low" && !isFocus;
  const lastSelectRef = useRef<{ index: number; time: number }>({ index: -1, time: 0 });

  const switchProject = (targetIndex: number, navDirection?: "next" | "prev") => {
    if (isTransitioning) return;
    if (activeProjectIndex === targetIndex) return;

    const now = performance.now();
    if (lastSelectRef.current.index === targetIndex && now - lastSelectRef.current.time < 250) {
      return;
    }
    lastSelectRef.current = { index: targetIndex, time: now };

    setHoveredTokenIndex(null);
    if (hoverCardRef.current) {
      hoverCardRef.current.style.opacity = "0";
    }

    const fromIdx = activeProjectIndex;

    let dir: "left" | "right";
    if (navDirection) {
      dir = navDirection === "next" ? "left" : "right";
    } else {
      dir = fromIdx !== null && targetIndex > fromIdx ? "left" : "right";
    }

    setSlideDirection(dir);
    setIsTransitioning(true);
    setPanelVisible(false);

    // Play procedural whoosh on transition
    playWhooshSound();

    if (fromIdx === null) {
      // First entry into focus mode
      playTokenSelectSound();
      setFromProjectIndex(null);
      setActiveProjectIndex(targetIndex);
      setTransitionProgress(1);

      const delay = quality !== "low" ? 600 : 50;
      setTimeout(() => {
        setPanelVisible(true);
        setIsTransitioning(false);
      }, delay);
      return;
    }

    // Token-to-token transition
    setFromProjectIndex(fromIdx);
    setActiveProjectIndex(targetIndex);

    if (quality === "low") {
      setTransitionProgress(1);
      setTimeout(() => {
        setPanelVisible(true);
        setIsTransitioning(false);
        setFromProjectIndex(null);
      }, 100);
      return;
    }

    const startTime = performance.now();
    const duration = 800;

    const animateArc = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      setTransitionProgress(progress);

      if (progress < 1) {
        requestAnimationFrame(animateArc);
      } else {
        setFromProjectIndex(null);
        setTimeout(() => {
          setPanelVisible(true);
          setIsTransitioning(false);
        }, 150);
      }
    };

    requestAnimationFrame(animateArc);
  };

  const handlePrev = () => {
    if (activeProjectIndex === null) return;
    const prevIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    switchProject(prevIdx, "prev");
  };

  const handleNext = () => {
    if (activeProjectIndex === null) return;
    const nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
    switchProject(nextIdx, "next");
  };

  const handleExitFocus = () => {
    playWhooshSound();
    setPanelVisible(false);
    setIsTransitioning(false);
    setFromProjectIndex(null);
    setActiveProjectIndex(null);
  };

  useEffect(() => {
    if (!isFocus) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleExitFocus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFocus]);

  useEffect(() => {
    if (!isScrollEnabled) return;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDistance = window.innerHeight;

      if (scrollableDistance > 0) {
        const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));
        scrollProgressRef.current = progress;
        setUiProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isScrollEnabled]);

  const activeProject = activeProjectIndex !== null ? PROJECTS[activeProjectIndex] : null;
  const activeColor =
    activeProject && activeProjectIndex !== null
      ? getProjectAccent(activeProject, activeProjectIndex)
      : "var(--accent)";

  const chevronOpacity = Math.max(0, 0.4 * (1 - uiProgress * 4.5));

  const panelTranslateX = panelVisible
    ? "translateX(0)"
    : slideDirection === "left"
      ? "translateX(40px)"
      : "translateX(-40px)";

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
      }}
    >
      <div
        style={{
          position: "relative",
          top: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          backgroundColor: PALETTE.bg,
        }}
      >
        <Canvas
          camera={{
            position: [
              CAMERA_POSE_START.position.x,
              CAMERA_POSE_START.position.y,
              CAMERA_POSE_START.position.z,
            ],
            fov: WORKSHOP_CAMERA_FOV,
          }}
          dpr={quality === "high" ? [1, 2] : quality === "medium" ? [1, 1.5] : 1}
          gl={{
            antialias: quality === "high",
            alpha: false,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={[PALETTE.bg]} />
          <WorkshopSceneGraph
            quality={quality}
            activeProjectIndex={activeProjectIndex}
            fromProjectIndex={fromProjectIndex}
            transitionProgress={transitionProgress}
            scrollProgressRef={scrollProgressRef}
            onSelectProject={(index) => switchProject(index)}
            hoveredTokenIndex={hoveredTokenIndex}
            isTransitioning={isTransitioning}
            hoverCardRef={hoverCardRef}
            onHoverToken={handleHoverToken}
            selectedCategory={selectedCategory}
            lampRamp={lampRamp}
          />
        </Canvas>

        {/* Floating "Change request" button to return to options */}
        {selectedCategory && !isFocus && (
          <button
            type="button"
            data-magnetic
            onClick={onRequestChange}
            aria-label={`Change request category (currently: ${selectedCategory})`}
            style={{
              position: "absolute",
              top: "clamp(68px, 9vh, 84px)",
              left: "clamp(16px, 3vw, 32px)",
              zIndex: 25,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              backgroundColor: "rgba(23, 21, 18, 0.92)",
              border: "1px solid var(--accent)",
              borderRadius: "4px",
              color: "var(--text)",
              fontSize: "12px",
              fontFamily: "var(--font-body), sans-serif",
              fontWeight: 600,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.5)",
              transition: "all 0.2s ease-out",
            }}
          >
            <span style={{ color: "var(--accent)" }}>←</span>
            <span>Change request [{selectedCategory}]</span>
          </button>
        )}

        {/* Screen-space Anchored Token Hover Card */}
        <div
          ref={hoverCardRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "220px",
            backgroundColor: "rgba(23, 21, 18, 0.95)",
            border: `1px solid ${activeHoverData?.accent || "var(--accent)"}`,
            borderRadius: "4px",
            padding: "10px 14px",
            textAlign: "left",
            boxShadow: "0 6px 24px rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            userSelect: "none",
            pointerEvents: "none",
            zIndex: 25,
            opacity: 0,
            transition: "opacity 120ms ease-out, border-color 120ms ease-out",
            willChange: "transform, opacity",
          }}
        >
          {activeHoverData && (
            <>
              <div
                style={{
                  fontSize: "12px",
                  fontFamily: "var(--font-display), sans-serif",
                  color: "#FFFFFF",
                  letterSpacing: "0.5px",
                  marginBottom: "4px",
                }}
              >
                {activeHoverData.project.name}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--text-dim)",
                  lineHeight: 1.4,
                }}
              >
                {activeHoverData.project.tagline}
              </div>
              <div
                style={{
                  fontSize: "10px",
                  color: activeHoverData.accent,
                  marginTop: "6px",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                }}
              >
                Click to inspect →
              </div>
            </>
          )}
        </div>

        {/* Explore Chevron Hint (workshop mode only) */}
        {!isFocus && quality !== "low" && chevronOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              bottom: "28px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
              opacity: chevronOpacity,
              pointerEvents: "none",
              userSelect: "none",
              transition: "opacity 0.15s ease-out",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--text-dim)",
                fontFamily: "monospace",
              }}
            >
              Explore
            </span>
            <svg
              width="16"
              height="10"
              viewBox="0 0 16 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ stroke: "var(--text-dim)", strokeWidth: "1.5" }}
            >
              <path d="M1 1L8 8L15 1" />
            </svg>
          </div>
        )}

        {/* Generalized Project HTML Detail Panel */}
        {activeProject && (
          <aside
            aria-label="Project Details"
            className="project-detail-panel"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "min(480px, 92vw)",
              height: "100%",
              backgroundColor: "rgba(23, 21, 18, 0.94)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              borderLeft: "1px solid var(--border)",
              padding: "clamp(24px, 4vw, 44px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              zIndex: 30,
              boxShadow: "-12px 0 40px rgba(0, 0, 0, 0.6)",
              opacity: panelVisible ? 1 : 0,
              transform: panelTranslateX,
              transition:
                "opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "var(--space-xl)",
                }}
              >
                <button
                  type="button"
                  onClick={handleExitFocus}
                  data-magnetic
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    color: "var(--text)",
                    padding: "10px 18px",
                    fontSize: "12px",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    borderRadius: "2px",
                    cursor: "pointer",
                    transition: "background-color 0.2s, border-color 0.2s",
                  }}
                >
                  <span>←</span>
                  <span>Back to workshop</span>
                </button>

                <div
                  style={{
                    fontSize: "12px",
                    fontFamily: "monospace",
                    letterSpacing: "2px",
                    fontWeight: 700,
                    color: activeColor,
                    backgroundColor: `${activeColor}15`,
                    border: `1px solid ${activeColor}33`,
                    padding: "6px 12px",
                    borderRadius: "2px",
                  }}
                >
                  0{(activeProjectIndex ?? 0) + 1} / 0{PROJECTS.length}
                </div>
              </div>

              <div
                style={{
                  fontSize: "11px",
                  color: activeColor,
                  fontFamily: "monospace",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}
              >
                // FLAGSHIP • {activeProject.period}
              </div>

              <h2
                style={{
                  fontSize: "clamp(26px, 3.2vw, 36px)",
                  fontFamily: "var(--font-display), sans-serif",
                  color: "#FFFFFF",
                  lineHeight: 1.1,
                  marginBottom: "12px",
                }}
              >
                {activeProject.name}
              </h2>

              <p
                style={{
                  fontSize: "15px",
                  color: "var(--text)",
                  fontWeight: 500,
                  lineHeight: 1.45,
                  marginBottom: "20px",
                }}
              >
                {activeProject.tagline}
              </p>

              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-dim)",
                  lineHeight: 1.65,
                  marginBottom: "28px",
                }}
              >
                {activeProject.description}
              </p>

              <div style={{ marginBottom: "28px" }}>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-dim)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: "10px",
                    fontFamily: "monospace",
                  }}
                >
                  Tech Stack
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: "11px",
                        color: "var(--text)",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        padding: "4px 10px",
                        borderRadius: "2px",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  type="button"
                  disabled={isTransitioning}
                  onClick={handlePrev}
                  data-magnetic
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    padding: "12px 16px",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${activeColor}4D`,
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    borderRadius: "2px",
                    cursor: isTransitioning ? "not-allowed" : "pointer",
                    opacity: isTransitioning ? 0.6 : 1,
                    transition: "background-color 0.2s, border-color 0.2s, opacity 0.2s",
                  }}
                >
                  <span>← Prev</span>
                </button>

                <button
                  type="button"
                  disabled={isTransitioning}
                  onClick={handleNext}
                  data-magnetic
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    padding: "12px 16px",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${activeColor}4D`,
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    borderRadius: "2px",
                    cursor: isTransitioning ? "not-allowed" : "pointer",
                    opacity: isTransitioning ? 0.6 : 1,
                    transition: "background-color 0.2s, border-color 0.2s, opacity 0.2s",
                  }}
                >
                  <span>Next →</span>
                </button>
              </div>

              <a
                href={activeProject.link}
                target="_blank"
                rel="noreferrer"
                data-cursor="project"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "14px 20px",
                  backgroundColor: `${activeColor}1F`,
                  border: `1px solid ${activeColor}`,
                  color: "#FFFFFF",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  borderRadius: "2px",
                  transition: "background-color 0.2s",
                }}
              >
                <span>View project</span>
                <span>↗</span>
              </a>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
