"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { burstSparks } from "@/components/EmberCursor";
import { stopScroll, startScroll } from "@/components/SmoothScroll";
import { playClickSound, playFocusSnapSound } from "@/lib/audio";
import { forgeState } from "@/lib/forgeState";
import { createNameGeometries } from "@/lib/letterGeometries";

// ===================================================================
// LETTER CONFIGURATIONS — 8 STRIKES FOR "MOAAZ ALI"
// 8 strikes = 8 embossed letters stamped directly into the hot metal
// ===================================================================
interface LetterConfig {
  char: string;
  x: number;
  strikeReq: number;
  isGear?: boolean;
}

const STAMP_CONFIGS: LetterConfig[] = [
  { char: "M", x: -0.74, strikeReq: 1 },
  { char: "O", x: -0.48, strikeReq: 2, isGear: true },
  { char: "A", x: -0.22, strikeReq: 3 },
  { char: "A", x: 0.00, strikeReq: 4 },
  { char: "Z", x: 0.22, strikeReq: 5 },
  { char: "A", x: 0.46, strikeReq: 6 },
  { char: "L", x: 0.68, strikeReq: 7 },
  { char: "I", x: 0.86, strikeReq: 8 },
];

/**
 * Fixed 90° Top-Down Camera with very subtle natural breathing drift.
 * Looking straight down (-Y) from blacksmith POV onto anvil and workpiece.
 */
function TopDownCameraController({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 3.45, 0.0001);
    camera.up.set(0, 0, -1); // -Z is UP on screen, +X is RIGHT
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame(({ clock }) => {
    if (prefersReducedMotion) return;
    const t = clock.getElapsedTime();
    // Very subtle idle breathing (less than 2mm) to make the POV feel alive
    camera.position.x = Math.sin(t * 0.6) * 0.0025;
    camera.position.z = 0.0001 + Math.cos(t * 0.7) * 0.0025;
  });

  return null;
}

// ===================================================================
// REALISTIC STAGING: FORGE BENCH, COAL EMBERS & SCATTERED TOOLS
// ===================================================================
function ForgeBenchAndScenery() {
  const coalLightRef = useRef<THREE.PointLight | null>(null);

  // Subtle flicker on the coal fire glow
  useFrame(({ clock }) => {
    if (coalLightRef.current) {
      const t = clock.getElapsedTime();
      const flicker = 1.0 + Math.sin(t * 7.5) * 0.06 + Math.cos(t * 13.2) * 0.04;
      coalLightRef.current.intensity = 2.4 * flicker;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* 1. Heavy Timber Forge Bench Table (Dark Wood & Iron) */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[14, 0.5, 10]} />
        <meshStandardMaterial
          color="#14151B"
          roughness={0.88}
          metalness={0.2}
        />
      </mesh>

      {/* Heavy Steel Rim Banding with Rivet Studs around the bench */}
      <mesh position={[0, -0.01, 0]}>
        <boxGeometry args={[5.2, 0.04, 2.9]} />
        <meshStandardMaterial
          color="#22242D"
          roughness={0.5}
          metalness={0.8}
        />
      </mesh>

      {/* Rivet Studs on Table Edge */}
      {[-2.5, -1.25, 0, 1.25, 2.5].map((rx, idx) => (
        <mesh key={`rivet_n_${idx}`} position={[rx, 0.02, -1.4]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 10]} />
          <meshStandardMaterial color="#404350" roughness={0.4} metalness={0.85} />
        </mesh>
      ))}
      {[-2.5, -1.25, 0, 1.25, 2.5].map((rx, idx) => (
        <mesh key={`rivet_s_${idx}`} position={[rx, 0.02, 1.4]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 10]} />
          <meshStandardMaterial color="#404350" roughness={0.4} metalness={0.85} />
        </mesh>
      ))}

      {/* 2. Soft Coal Ember Firepot (Left Side of Table at -X) */}
      <group position={[-2.35, 0.01, 0]}>
        {/* Firepot Rim */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.06, 1.2]} />
          <meshStandardMaterial color="#1C1E24" roughness={0.7} metalness={0.6} />
        </mesh>

        {/* Sunken Coke Bed */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.82, 0.03, 1.12]} />
          <meshStandardMaterial color="#0E0F12" roughness={0.95} />
        </mesh>

        {/* Glowing Coal / Coke Rocks */}
        <mesh position={[-0.1, 0.04, -0.15]}>
          <dodecahedronGeometry args={[0.12, 1]} />
          <meshStandardMaterial
            color="#FF480A"
            emissive="#FF3805"
            emissiveIntensity={2.5}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[0.12, 0.04, 0.1]}>
          <dodecahedronGeometry args={[0.14, 1]} />
          <meshStandardMaterial
            color="#FF5A15"
            emissive="#FF4008"
            emissiveIntensity={2.8}
            roughness={0.8}
          />
        </mesh>
        <mesh position={[-0.05, 0.05, 0.2]}>
          <dodecahedronGeometry args={[0.1, 1]} />
          <meshStandardMaterial
            color="#CC2B02"
            emissive="#AA2200"
            emissiveIntensity={1.8}
            roughness={0.9}
          />
        </mesh>

        {/* Soft Hearth Point Light */}
        <pointLight
          ref={coalLightRef}
          position={[0, 0.25, 0]}
          color="#FF5510"
          intensity={2.4}
          distance={3.5}
          decay={1.6}
        />
      </group>

      {/* 3. Quiet Forge Tools (Inhabited scenery, properly grounded) */}
      {/* Tool A: Blacksmith Tongs laid at top-left (-Z) */}
      <group position={[-1.25, 0.035, -1.05]} rotation={[0, -0.22, 0]}>
        {/* Tongs Reins (Handles) */}
        <mesh position={[-0.45, 0, -0.04]}>
          <boxGeometry args={[0.95, 0.02, 0.015]} />
          <meshStandardMaterial color="#2B2D36" roughness={0.4} metalness={0.88} />
        </mesh>
        <mesh position={[-0.45, 0, 0.04]}>
          <boxGeometry args={[0.95, 0.02, 0.015]} />
          <meshStandardMaterial color="#2B2D36" roughness={0.4} metalness={0.88} />
        </mesh>
        {/* Tongs Pivot Pin */}
        <mesh position={[0.08, 0.01, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.035, 12]} />
          <meshStandardMaterial color="#4A4E5C" roughness={0.3} metalness={0.9} />
        </mesh>
        {/* Tongs Jaws */}
        <mesh position={[0.22, 0, -0.02]}>
          <boxGeometry args={[0.24, 0.025, 0.025]} />
          <meshStandardMaterial color="#262832" roughness={0.5} metalness={0.85} />
        </mesh>
        <mesh position={[0.22, 0, 0.02]}>
          <boxGeometry args={[0.24, 0.025, 0.025]} />
          <meshStandardMaterial color="#262832" roughness={0.5} metalness={0.85} />
        </mesh>
      </group>

      {/* Tool B: Cut-off Hardy Chisel resting at top-right */}
      <group position={[1.45, 0.03, -0.92]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.38, 0.04, 0.07]} />
          <meshStandardMaterial color="#303340" roughness={0.35} metalness={0.9} />
        </mesh>
        <mesh position={[0.22, 0, 0]}>
          <coneGeometry args={[0.04, 0.1, 16]} />
          <meshStandardMaterial color="#4A4F60" roughness={0.25} metalness={0.92} />
        </mesh>
      </group>

      {/* Tool C: Small Cross-Peen Finishing Hammer at bottom-right (+Z) */}
      <group position={[1.35, 0.035, 0.95]} rotation={[0, -0.4, 0]}>
        {/* Hickory Handle */}
        <mesh position={[-0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.024, 0.68, 12]} />
          <meshStandardMaterial color="#5A341A" roughness={0.7} metalness={0.08} />
        </mesh>
        {/* Steel Hammer Head */}
        <mesh position={[0.06, 0, 0]}>
          <boxGeometry args={[0.08, 0.055, 0.18]} />
          <meshStandardMaterial color="#242630" roughness={0.32} metalness={0.9} />
        </mesh>
        {/* Wedge Pin */}
        <mesh position={[0.1, 0, 0]}>
          <boxGeometry args={[0.008, 0.02, 0.03]} />
          <meshStandardMaterial color="#505466" roughness={0.2} metalness={0.95} />
        </mesh>
      </group>
    </group>
  );
}

// ===================================================================
// SOLID LONDON-PATTERN BLACKSMITH ANVIL
// Proper anatomical proportions, cast iron waist, and ground tool steel face
// ===================================================================
function LondonPatternAnvil() {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Flared Four-Corner Footing resting solidly on the bench table */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[3.3, 0.16, 1.35]} />
        <meshStandardMaterial
          color="#161820"
          roughness={0.78}
          metalness={0.5}
        />
      </mesh>

      {/* Anvil Base Mounting Clips pinning it to the table */}
      {[-1.4, 1.4].map((mx, idx) => (
        <group key={`clip_${idx}`} position={[mx, -0.36, 0]}>
          <mesh position={[0, 0, -0.68]}>
            <boxGeometry args={[0.14, 0.1, 0.06]} />
            <meshStandardMaterial color="#2B2D38" roughness={0.6} metalness={0.75} />
          </mesh>
          <mesh position={[0, 0, 0.68]}>
            <boxGeometry args={[0.14, 0.1, 0.06]} />
            <meshStandardMaterial color="#2B2D38" roughness={0.6} metalness={0.75} />
          </mesh>
        </group>
      ))}

      {/* 2. Cast Iron Waist Column */}
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[2.5, 0.22, 0.72]} />
        <meshStandardMaterial
          color="#1B1D26"
          roughness={0.65}
          metalness={0.68}
        />
      </mesh>

      {/* 3. Upper Body Block */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[2.8, 0.1, 0.74]} />
        <meshStandardMaterial
          color="#222530"
          roughness={0.45}
          metalness={0.82}
        />
      </mesh>

      {/* 4. Ground Tool Steel Working Face (Top surface at Y = 0.0) */}
      <mesh position={[0.1, 0.0, 0]}>
        <boxGeometry args={[2.35, 0.02, 0.7]} />
        <meshStandardMaterial
          color="#343846"
          roughness={0.25}
          metalness={0.92}
        />
      </mesh>

      {/* 5. Conical Horn extending left (-X) */}
      <mesh position={[-1.55, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.34, 0.95, 32]} />
        <meshStandardMaterial
          color="#2A2D3A"
          roughness={0.3}
          metalness={0.88}
        />
      </mesh>

      {/* Cutting Table Step between horn and face */}
      <mesh position={[-1.02, -0.02, 0]}>
        <boxGeometry args={[0.22, 0.03, 0.62]} />
        <meshStandardMaterial color="#252733" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* 6. Anvil Heel extending right (+X) */}
      <mesh position={[1.35, -0.015, 0]}>
        <boxGeometry args={[0.45, 0.05, 0.66]} />
        <meshStandardMaterial color="#2A2D3A" roughness={0.3} metalness={0.88} />
      </mesh>

      {/* 7. Hardy Hole (Square tool socket) */}
      <mesh position={[1.25, 0.011, 0]}>
        <boxGeometry args={[0.12, 0.02, 0.12]} />
        <meshBasicMaterial color="#0A0B0E" />
      </mesh>

      {/* 8. Pritchel Hole (Round punch hole) */}
      <mesh position={[1.45, 0.011, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
        <meshBasicMaterial color="#0A0B0E" />
      </mesh>

      {/* 9. Proper Contact Shadow under the workpiece to eliminate floating */}
      <mesh position={[0.04, 0.011, 0]}>
        <planeGeometry args={[2.14, 0.46]} />
        <meshBasicMaterial color="#0E0F14" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

// ===================================================================
// STAMPED WORKPIECE: HOT METAL BAR & EMBOSSED 'MOAAZ ALI' RELIEF
// The letters are PART of the metal itself, stamped into the iron.
// ===================================================================
function StampedWorkpiece({
  strikes,
  cooling,
}: {
  strikes: number;
  cooling: boolean;
}) {
  const geometries = useMemo(() => createNameGeometries(), []);

  // Dynamic PBR Materials for Workpiece and Stamped Relief
  const barMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const stampBedMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const letterMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const gearMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const coolProgressRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Subtle thermal flicker on hot emissive metal
    if (!cooling && strikes < 8) {
      const pulse = 1.0 + Math.sin(performance.now() * 0.0035) * 0.08;
      if (barMatRef.current) {
        barMatRef.current.emissiveIntensity = 2.2 * pulse;
      }
      if (letterMatRef.current) {
        letterMatRef.current.emissiveIntensity = 2.6 * pulse;
      }
      if (gearMatRef.current) {
        gearMatRef.current.emissiveIntensity = 2.5 * pulse;
      }
    }

    // Completion Beat: Metal visibly cools over ~2s
    if (cooling || strikes >= 8) {
      coolProgressRef.current = THREE.MathUtils.damp(
        coolProgressRef.current,
        1.0,
        1.8,
        dt
      );
      const cp = coolProgressRef.current;

      // Ingot bar cools to dark forged steel with faint orange veins
      if (barMatRef.current) {
        barMatRef.current.color.lerpColors(
          new THREE.Color("#BD3600"),
          new THREE.Color("#1A1C24"),
          cp
        );
        barMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(2.2, 0.08, cp);
        barMatRef.current.metalness = THREE.MathUtils.lerp(0.5, 0.94, cp);
        barMatRef.current.roughness = THREE.MathUtils.lerp(0.35, 0.22, cp);
      }

      // Stamped depression beds cool
      if (stampBedMatRef.current) {
        stampBedMatRef.current.color.lerpColors(
          new THREE.Color("#4A1504"),
          new THREE.Color("#12141A"),
          cp
        );
      }

      // Embossed letters cool down to polished dark steel with dim ember edge
      if (letterMatRef.current) {
        letterMatRef.current.color.lerpColors(
          new THREE.Color("#FF5510"),
          new THREE.Color("#282C38"),
          cp
        );
        letterMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(2.6, 0.06, cp);
        letterMatRef.current.metalness = THREE.MathUtils.lerp(0.65, 0.96, cp);
        letterMatRef.current.roughness = THREE.MathUtils.lerp(0.28, 0.16, cp);
      }

      // Gear 'O' stays slightly warmer than the rest as visual seed for scroll
      if (gearMatRef.current) {
        gearMatRef.current.color.lerpColors(
          new THREE.Color("#FFA033"),
          new THREE.Color("#353B4B"),
          cp
        );
        gearMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(2.5, 0.35, cp);
        gearMatRef.current.metalness = THREE.MathUtils.lerp(0.75, 0.96, cp);
      }
    }
  });

  const letterScale = 0.22;

  return (
    <group position={[0.04, 0.035, 0]}>
      {/* 1. Main Hot Metal Ingot Bar (Rests solidly on anvil: height 0.07, top at Y=0.07) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.08, 0.07, 0.42]} />
        <meshStandardMaterial
          ref={barMatRef}
          color="#BD3600"
          emissive="#FF3500"
          emissiveIntensity={2.2}
          roughness={0.35}
          metalness={0.5}
        />
      </mesh>

      {/* Crusty Slag Bevel on Bar Edges */}
      <mesh position={[0, 0.002, 0]}>
        <boxGeometry args={[2.1, 0.066, 0.44]} />
        <meshStandardMaterial
          color="#220B05"
          roughness={0.8}
          metalness={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* 2. Stamped Embossed Letters: PART OF THE METAL ITSELF */}
      {STAMP_CONFIGS.map((cfg) => {
        const isStamped = strikes >= cfg.strikeReq;
        if (!isStamped) {
          // Completely unformed inside the solid hot bar before its strike
          return null;
        }

        // Each stamped letter has a darker stamped impression recess bed around it
        return (
          <group key={cfg.char + cfg.x} position={[cfg.x, 0.035, 0]}>
            {/* Darker stamped impression die bed */}
            <mesh position={[0, 0.001, 0]}>
              <boxGeometry args={[0.22, 0.004, 0.28]} />
              <meshStandardMaterial
                ref={stampBedMatRef}
                color="#4A1504"
                roughness={0.65}
                metalness={0.6}
              />
            </mesh>

            {/* Embossed Letter Relief Extruded Directly from the Metal */}
            {cfg.isGear ? (
              // Letter 'O' — The 8-Tooth Gear Emblem
              <group
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[letterScale, letterScale, letterScale]}
                position={[0, 0.002, 0]}
              >
                <mesh geometry={geometries.gearOGeom}>
                  <meshStandardMaterial
                    ref={gearMatRef}
                    color="#FFA033"
                    emissive="#FF4B00"
                    emissiveIntensity={2.5}
                    roughness={0.22}
                    metalness={0.75}
                  />
                </mesh>

                {/* Signature Orange Top Index Tooth */}
                <mesh position={[0, 0.34, 0.06]}>
                  <boxGeometry args={[0.09, 0.1, 0.03]} />
                  <meshStandardMaterial
                    color="#FF6A1F"
                    emissive="#FF6A1F"
                    emissiveIntensity={3.2}
                    roughness={0.15}
                  />
                </mesh>
              </group>
            ) : (
              // Letters ('M', 'A', 'Z', 'L', 'I')
              <group
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[letterScale, letterScale, letterScale]}
                position={[0, 0.002, 0]}
              >
                <mesh
                  geometry={
                    cfg.char === "M"
                      ? geometries.mGeom
                      : cfg.char === "A"
                      ? geometries.aGeom
                      : cfg.char === "Z"
                      ? geometries.zGeom
                      : cfg.char === "L"
                      ? geometries.lGeom
                      : geometries.iGeom
                  }
                >
                  <meshStandardMaterial
                    ref={letterMatRef}
                    color="#FF5510"
                    emissive="#FF3A00"
                    emissiveIntensity={2.6}
                    roughness={0.28}
                    metalness={0.65}
                  />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

// ===================================================================
// PBR BLACKSMITH SLEDGE HAMMER
// Heavy forged steel head with hardened face, eye collar, and wooden handle
// ===================================================================
function BlacksmithSledgeHammer({
  hammerRef,
}: {
  hammerRef: React.RefObject<THREE.Group | null>;
}) {
  return (
    <group ref={hammerRef} position={[0, 3.2, 0]}>
      {/* Forged Steel Sledge Head */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.56, 0.34, 0.38]} />
        <meshStandardMaterial
          color="#1A1C25"
          roughness={0.38}
          metalness={0.88}
        />
      </mesh>

      {/* Hardened Ground Striking Face (Downward facing) */}
      <mesh position={[0, -0.175, 0]}>
        <boxGeometry args={[0.52, 0.02, 0.34]} />
        <meshStandardMaterial
          color="#FF3805"
          emissive="#FF3500"
          emissiveIntensity={2.2}
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>

      {/* Hickory Wood Handle extending downward in +Z toward blacksmith */}
      <mesh position={[0, 0.02, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.042, 0.048, 2.0, 16]} />
        <meshStandardMaterial
          color="#523018"
          roughness={0.68}
          metalness={0.12}
        />
      </mesh>

      {/* Handle Collar and Steel Wedge */}
      <mesh position={[0, 0.02, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.07, 12]} />
        <meshStandardMaterial color="#2E313D" roughness={0.4} metalness={0.85} />
      </mesh>
    </group>
  );
}

// ===================================================================
// REALISTIC FORGING SPARKS (Natural Physics, NOT Letter-Forming)
// Sparks fly outward in 360°, bounce with gravity, and naturally fall
// ===================================================================
interface Spark {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
  active: boolean;
}

function NaturalForgingSparks({
  activeBurst,
  originX,
}: {
  activeBurst: number;
  originX: number;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const MAX_SPARKS = 140;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const sparks = useMemo<Spark[]>(() => {
    return Array.from({ length: MAX_SPARKS }, () => ({
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(0, 0, 0),
      life: 0,
      maxLife: 1,
      scale: 0.025,
      color: new THREE.Color("#FF4500"),
      active: false,
    }));
  }, [MAX_SPARKS]);

  useEffect(() => {
    if (activeBurst === 0) return;

    const count = activeBurst === 8 ? 120 : 60;
    let spawned = 0;

    for (let i = 0; i < MAX_SPARKS && spawned < count; i++) {
      const s = sparks[i];
      if (!s.active) {
        s.active = true;
        s.pos.set(
          originX + (Math.random() - 0.5) * 0.12,
          0.08, // Workpiece top face
          (Math.random() - 0.5) * 0.12
        );

        // Natural radial trajectory across the anvil + upward velocity
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.2 + Math.random() * 3.8;
        s.vel.set(
          Math.cos(angle) * speed,
          2.6 + Math.random() * 2.8,
          Math.sin(angle) * speed
        );

        s.life = 0;
        s.maxLife = 0.45 + Math.random() * 0.45;
        s.scale = 0.028 + Math.random() * 0.025;
        s.color.set(Math.random() > 0.3 ? "#FF4A00" : "#FFB530");
        spawned++;
      }
    }
  }, [activeBurst, originX, sparks]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);

    let activeCount = 0;
    for (let i = 0; i < MAX_SPARKS; i++) {
      const s = sparks[i];
      if (s.active) {
        s.life += dt;
        const progress = s.life / s.maxLife;

        if (progress >= 1.0) {
          s.active = false;
          dummy.position.set(0, -10, 0);
          dummy.scale.set(0, 0, 0);
          dummy.updateMatrix();
          meshRef.current.setMatrixAt(i, dummy.matrix);
          continue;
        }

        activeCount++;
        s.vel.y -= 10.5 * dt; // Heavy natural gravity
        s.vel.x *= 0.94; // Air drag
        s.vel.z *= 0.94;
        s.pos.addScaledVector(s.vel, dt);

        const currentScale = s.scale * (1.0 - progress);
        dummy.position.copy(s.pos);
        dummy.scale.set(currentScale, currentScale, currentScale);
        dummy.updateMatrix();

        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, s.color);
      } else {
        dummy.position.set(0, -10, 0);
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    }

    if (activeCount > 0) {
      meshRef.current.instanceMatrix.needsUpdate = true;
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, MAX_SPARKS]}
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

// ===================================================================
// MAIN 3D TOP-DOWN SCENE GRAPH
// ===================================================================
function ForgeSceneGraph({
  strikes,
  cooling,
  hammerRef,
  activeBurst,
  originX,
  prefersReducedMotion,
}: {
  strikes: number;
  cooling: boolean;
  hammerRef: React.RefObject<THREE.Group | null>;
  activeBurst: number;
  originX: number;
  prefersReducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <TopDownCameraController prefersReducedMotion={prefersReducedMotion} />

      {/* Balanced Workshop Lighting */}
      <ambientLight color="#1C1E26" intensity={0.7} />

      {/* Warm Key Light directly above the anvil */}
      <directionalLight
        position={[0.2, 5.5, -0.2]}
        intensity={3.4}
        color="#FFA35C"
      />

      {/* Cool Ambient Fill Light from forge perimeter */}
      <directionalLight
        position={[-3, 4, 2]}
        intensity={1.2}
        color="#7086A0"
      />

      {/* Incandescent Workpiece Heat Glow */}
      <pointLight
        position={[0.04, 0.45, 0]}
        color="#FF4500"
        intensity={cooling ? 0.4 : 2.6}
        distance={4.2}
        decay={1.4}
      />

      {/* 1. Forge Bench, Coal Hearth & Quiet Tools */}
      <ForgeBenchAndScenery />

      {/* 2. London-Pattern Blacksmith Anvil */}
      <LondonPatternAnvil />

      {/* 3. Hot Metal Workpiece with Embossed 'MOAAZ ALI' Relief */}
      <StampedWorkpiece strikes={strikes} cooling={cooling} />

      {/* 4. Sledge Hammer Plunging from Above */}
      <BlacksmithSledgeHammer hammerRef={hammerRef} />

      {/* 5. Natural Physics Sparks */}
      <NaturalForgingSparks activeBurst={activeBurst} originX={originX} />
    </Canvas>
  );
}

// ===================================================================
// MAIN EXPORT: THE FORGE INTRO COMPONENT
// ===================================================================
export default function ForgeIntro() {
  const [openingBeat, setOpeningBeat] = useState<boolean>(true);
  const [strikes, setStrikes] = useState<number>(0);
  const [cooling, setCooling] = useState<boolean>(false);
  const [activeBurst, setActiveBurst] = useState<number>(0);
  const [burstOriginX, setBurstOriginX] = useState<number>(0);
  const [hasFinished, setHasFinished] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hammerRef = useRef<THREE.Group | null>(null);
  const strikesRef = useRef<number>(0);
  const hammerTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Complete the minigame and scroll smoothly into workshop
  const finishIntro = useCallback(() => {
    forgeState.completeForge();
    startScroll();
    setHasFinished(true);

    const workshop = document.getElementById("workshop");
    if (workshop) {
      workshop.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Lock scroll during the interactive minigame
  useEffect(() => {
    stopScroll();
    return () => {
      startScroll();
    };
  }, []);

  // Opening quote beat for ~1s, then fade in the 90° top-down forge
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpeningBeat(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Hammer strike handler coming vertically down onto target letter
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished) return;
    if (strikesRef.current >= 8) return;

    const nextCount = strikesRef.current + 1;
    strikesRef.current = nextCount;
    setStrikes(nextCount);
    forgeState.setStrikes(nextCount);

    // Target stamp position for this specific strike
    const cfg = STAMP_CONFIGS[nextCount - 1];
    const targetX = cfg ? cfg.x : 0;

    setBurstOriginX(targetX);
    setActiveBurst(nextCount);

    // Audio feedback
    if (nextCount === 8) {
      playFocusSnapSound(0.7);
    } else {
      playClickSound(0.5);
    }

    // 2D Screen Embers + 2-3px Screen Shake
    burstSparks(
      window.innerWidth / 2 + (targetX / 1.5) * 140,
      window.innerHeight * 0.48,
      nextCount === 8 ? 26 : 12
    );

    if (containerRef.current && !prefersReducedMotion) {
      gsap.fromTo(
        containerRef.current,
        { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 4 },
        { x: 0, y: 0, duration: 0.12, ease: "power2.out" }
      );
    }

    // Hammer plunge vertically downward from camera view onto target letter
    if (hammerRef.current) {
      if (hammerTimelineRef.current) {
        hammerTimelineRef.current.kill();
      }

      hammerRef.current.position.x = targetX;
      const tl = gsap.timeline();
      hammerTimelineRef.current = tl;

      if (!prefersReducedMotion) {
        tl.to(hammerRef.current.position, {
          y: 3.4, // slight wind-up
          duration: 0.04,
          ease: "power1.out",
        })
          .to(hammerRef.current.position, {
            y: 0.28, // slam DOWN into the hot workpiece surface
            duration: 0.09,
            ease: "power4.in",
          })
          .to(hammerRef.current.position, {
            y: 0.58, // rebound
            duration: 0.05,
            ease: "power2.out",
          })
          .to(hammerRef.current.position, {
            y: 3.2, // retract back up toward camera
            duration: 0.14,
            ease: "power2.inOut",
          });
      }
    }

    // STRIKE 8: FINAL QUENCH & COMPLETION BEAT
    if (nextCount === 8) {
      // 1. Cool metal visibly over ~2s
      setTimeout(() => {
        setCooling(true);
      }, 200);

      // 2. Unlock scroll and transition smoothly to site
      setTimeout(() => {
        finishIntro();
      }, 2200);
    }
  }, [openingBeat, hasFinished, prefersReducedMotion, finishIntro]);

  // Keyboard controls: Space / Enter to strike
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleStrike();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleStrike]);

  if (hasFinished) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label="The Forge — Top-Down Blacksmith POV. Tap or press Space to strike."
      onClick={handleStrike}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        backgroundColor: "#0B0B0D",
        overflow: "hidden",
        userSelect: "none",
        cursor: strikes >= 8 ? "default" : "pointer",
        outline: "none",
        touchAction: "manipulation",
      }}
    >
      {/* ========================================================= */}
      {/* OPENING BEAT: Minimal industrial statement for ~1s        */}
      {/* ========================================================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#0B0B0D",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          opacity: openingBeat ? 1 : 0,
          pointerEvents: openingBeat ? "auto" : "none",
          transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <p
          style={{
            fontFamily: "monospace",
            fontSize: "clamp(13px, 2vw, 16px)",
            color: "var(--text-dim)",
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            textAlign: "center",
            margin: 0,
          }}
        >
          <span style={{ color: "var(--ember)", fontWeight: 600 }}>Moaaz Ali</span>{" "}
          — Built strike by strike.
        </p>
      </div>

      {/* ========================================================= */}
      {/* 3D TOP-DOWN SCENE (Bench, Anvil, Ingot, Hammer, Sparks)  */}
      {/* ========================================================= */}
      <ForgeSceneGraph
        strikes={strikes}
        cooling={cooling}
        hammerRef={hammerRef}
        activeBurst={activeBurst}
        originX={burstOriginX}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* ========================================================= */}
      {/* 2D HUD OVERLAY (Strike Progress & Prompts)                */}
      {/* ========================================================= */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(24px, 5vh, 48px)",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        {strikes < 8 ? (
          <>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: "clamp(12px, 1.8vw, 14px)",
                color: "#FFFFFF",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textShadow: "0 2px 8px rgba(0,0,0,0.8)",
              }}
            >
              <span>Click / Tap anywhere or Press Space to Strike</span>
              <span style={{ color: "var(--ember)", fontWeight: 700 }}>
                [{strikes}/8]
              </span>
            </div>

            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    width: "16px",
                    height: "3px",
                    borderRadius: "1px",
                    backgroundColor:
                      idx < strikes ? "var(--ember)" : "rgba(255, 255, 255, 0.18)",
                    boxShadow: idx < strikes ? "0 0 8px var(--ember)" : "none",
                    transition: "background-color 0.2s, box-shadow 0.2s",
                  }}
                />
              ))}
            </div>
          </>
        ) : (
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "13px",
              color: "var(--ember)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            ✓ Stamped In Metal • Cooling Complete • Ready to Roll
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* SKIP BUTTON: Appears subtly after 3rd strike               */}
      {/* ========================================================= */}
      {strikes >= 3 && strikes < 8 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            finishIntro();
          }}
          data-magnetic
          aria-label="Skip forge intro"
          style={{
            position: "absolute",
            bottom: "clamp(16px, 3vw, 28px)",
            right: "clamp(16px, 3vw, 28px)",
            zIndex: 20,
            background: "none",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "var(--text-dim)",
            fontFamily: "monospace",
            fontSize: "11px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            padding: "6px 14px",
            borderRadius: "2px",
            cursor: "pointer",
            opacity: 0.6,
            transition: "opacity 0.2s, color 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.color = "#FFFFFF";
            e.currentTarget.style.borderColor = "var(--ember)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "0.6";
            e.currentTarget.style.color = "var(--text-dim)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
          }}
        >
          Skip Forge →
        </button>
      )}
    </div>
  );
}
