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
// LETTER CONFIGURATIONS ('MOAZ ALI')
// Strike 1 compresses the ingot; Strikes 2-8 stamp the 7 letters.
// ===================================================================
const LETTER_CONFIGS = [
  { char: "M", x: -0.92, strikeReq: 2 },
  { char: "O", x: -0.56, strikeReq: 3, isGear: true },
  { char: "A", x: -0.20, strikeReq: 4 },
  { char: "Z", x: 0.14, strikeReq: 5 },
  { char: "A", x: 0.54, strikeReq: 6 },
  { char: "L", x: 0.86, strikeReq: 7 },
  { char: "I", x: 1.10, strikeReq: 8 },
];

/**
 * 90° True Top-Down Camera Controller:
 * Looking straight down (-Y) from blacksmith POV onto anvil and ingot.
 * Camera up vector is (0, 0, -1) so -Z is UP on screen and +X is RIGHT.
 */
function TopDownCameraController() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 3.6, 0.0001);
    camera.up.set(0, 0, -1);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return null;
}

// ===================================================================
// HEAVY CAST IRON ANVIL & FORGE TIMBER STUMP
// Fills the background canvas completely — NO empty black void!
// ===================================================================
function HeavyAnvilAndStump() {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Scorched Workshop Floor / Timber Stump Base filling full canvas */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[14, 0.4, 10]} />
        <meshStandardMaterial
          color="#111317"
          roughness={0.92}
          metalness={0.15}
        />
      </mesh>

      {/* 2. Heavy Steel Anvil Base / Waist Block */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[4.6, 0.48, 2.3]} />
        <meshStandardMaterial
          color="#181A22"
          roughness={0.65}
          metalness={0.65}
        />
      </mesh>

      {/* 3. Beveled Anvil Rim Frame */}
      <mesh position={[0, -0.09, 0]}>
        <boxGeometry args={[4.4, 0.08, 2.15]} />
        <meshStandardMaterial
          color="#222530"
          roughness={0.45}
          metalness={0.8}
        />
      </mesh>

      {/* 4. Precision Ground Tool Steel Working Face (Center Table at Y = -0.04) */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[4.2, 0.04, 2.0]} />
        <meshStandardMaterial
          color="#2D303C"
          roughness={0.28}
          metalness={0.9}
        />
      </mesh>

      {/* 5. Conical Horn extending left */}
      <mesh position={[-2.45, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.55, 1.25, 32]} />
        <meshStandardMaterial
          color="#262934"
          roughness={0.32}
          metalness={0.86}
        />
      </mesh>

      {/* 6. Step Plate between Face and Horn */}
      <mesh position={[-1.75, -0.08, 0]}>
        <boxGeometry args={[0.42, 0.06, 1.4]} />
        <meshStandardMaterial
          color="#1F222C"
          roughness={0.4}
          metalness={0.75}
        />
      </mesh>

      {/* 7. Hardy Hole (Square tool receptacle on the heel) */}
      <mesh position={[1.5, -0.015, 0]}>
        <boxGeometry args={[0.22, 0.06, 0.22]} />
        <meshBasicMaterial color="#0A0B0E" />
      </mesh>

      {/* 8. Pritchel Hole (Round punch receptacle on the heel) */}
      <mesh position={[1.85, -0.015, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.06, 16]} />
        <meshBasicMaterial color="#0A0B0E" />
      </mesh>
    </group>
  );
}

// ===================================================================
// 3D SPARK BURST SWARM (Impact Particles)
// ===================================================================
interface SparkParticle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
  active: boolean;
}

function SparkBurst({
  activeBurst,
  burstOriginX,
}: {
  activeBurst: number;
  burstOriginX: number;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const MAX_PARTICLES = 160;

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo<SparkParticle[]>(() => {
    return Array.from({ length: MAX_PARTICLES }, () => ({
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(0, 0, 0),
      life: 0,
      maxLife: 1,
      scale: 0.02,
      color: new THREE.Color("#FF4500"),
      active: false,
    }));
  }, [MAX_PARTICLES]);

  useEffect(() => {
    if (activeBurst === 0) return;

    const count = activeBurst === 1 ? 90 : activeBurst === 8 ? 140 : 65;
    let spawned = 0;

    for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
      const p = particles[i];
      if (!p.active) {
        p.active = true;
        p.pos.set(
          burstOriginX + (Math.random() - 0.5) * 0.15,
          0.16, // Top of ingot
          (Math.random() - 0.5) * 0.15
        );

        // Radiant outward spray in 360° top-down plane + upward velocity
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.0 + Math.random() * 3.5;
        p.vel.set(
          Math.cos(angle) * speed,
          2.5 + Math.random() * 2.5,
          Math.sin(angle) * speed
        );

        p.life = 0;
        p.maxLife = 0.5 + Math.random() * 0.45;
        p.scale = 0.03 + Math.random() * 0.03;
        p.color.set(Math.random() > 0.35 ? "#FF4B00" : "#FFAE34");
        spawned++;
      }
    }
  }, [activeBurst, burstOriginX, particles]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);

    let activeCount = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = particles[i];
      if (p.active) {
        p.life += dt;
        const progress = p.life / p.maxLife;

        if (progress >= 1.0) {
          p.active = false;
          dummy.position.set(0, -10, 0);
          dummy.scale.set(0, 0, 0);
          dummy.updateMatrix();
          meshRef.current.setMatrixAt(i, dummy.matrix);
          continue;
        }

        activeCount++;
        p.vel.y -= 9.8 * dt; // Gravity
        p.vel.x *= 0.94; // Air resistance
        p.vel.z *= 0.94;
        p.pos.addScaledVector(p.vel, dt);

        const currentScale = p.scale * (1.0 - progress);
        dummy.position.copy(p.pos);
        dummy.scale.set(currentScale, currentScale, currentScale);
        dummy.updateMatrix();

        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, p.color);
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
      args={[undefined, undefined, MAX_PARTICLES]}
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

// ===================================================================
// STEAM / VAPOR PUFF (Final Strike 8 Quench Transition)
// ===================================================================
function SteamPuff({ active }: { active: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const COUNT = 80;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const steamParticles = useMemo(() => {
    return Array.from({ length: COUNT }, () => ({
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(0, 0, 0),
      scale: 0.1,
      life: 0,
      maxLife: 1.2,
      active: false,
    }));
  }, [COUNT]);

  useEffect(() => {
    if (!active) return;
    for (let i = 0; i < COUNT; i++) {
      const p = steamParticles[i];
      p.active = true;
      p.pos.set(
        (Math.random() - 0.5) * 2.2,
        0.18,
        (Math.random() - 0.5) * 0.7
      );
      p.vel.set(
        (Math.random() - 0.5) * 0.8,
        1.5 + Math.random() * 2.0, // Rises toward camera (+Y)
        (Math.random() - 0.5) * 0.8
      );
      p.scale = 0.08 + Math.random() * 0.08;
      p.life = 0;
      p.maxLife = 1.0 + Math.random() * 0.6;
    }
  }, [active, steamParticles]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < COUNT; i++) {
      const p = steamParticles[i];
      if (p.active) {
        p.life += dt;
        const progress = p.life / p.maxLife;

        if (progress >= 1.0) {
          p.active = false;
          dummy.position.set(0, -10, 0);
          dummy.scale.set(0, 0, 0);
          dummy.updateMatrix();
          meshRef.current.setMatrixAt(i, dummy.matrix);
          continue;
        }

        p.pos.addScaledVector(p.vel, dt);
        p.vel.multiplyScalar(0.97);

        // Expands as it rises
        const curScale = p.scale * (1.0 + progress * 2.5);
        dummy.position.copy(p.pos);
        dummy.scale.set(curScale, curScale, curScale);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      } else {
        dummy.position.set(0, -10, 0);
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, COUNT]}
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#DCE3EE"
        transparent
        opacity={0.35}
        roughness={0.9}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

// ===================================================================
// SOLID RECTANGULAR INGOT WITH CARVED & EXTRUDED 'MOAZ ALI' TEXT
// ===================================================================
function IngotAndCarvedText({
  strikes,
  cooling,
  gearDetached,
  gearMeshRef,
}: {
  strikes: number;
  cooling: boolean;
  gearDetached: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
}) {
  const geometries = useMemo(() => createNameGeometries(), []);
  const ingotGroupRef = useRef<THREE.Group | null>(null);

  // Dynamic heat/cool materials
  const ingotMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const letterMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const gearMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const coolProgressRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Subtle molten breathing shimmer when hot
    if (!cooling && strikes < 8) {
      const pulse = 1.0 + Math.sin(performance.now() * 0.003) * 0.12;
      if (ingotMatRef.current) {
        ingotMatRef.current.emissiveIntensity = 2.4 * pulse;
      }
      if (letterMatRef.current) {
        letterMatRef.current.emissiveIntensity = 2.6 * pulse;
      }
    }

    // Cooling transition: Molten orange -> Polished dark forged steel
    if (cooling || strikes >= 8) {
      coolProgressRef.current = THREE.MathUtils.damp(
        coolProgressRef.current,
        1.0,
        2.5,
        dt
      );
      const cp = coolProgressRef.current;

      if (ingotMatRef.current) {
        ingotMatRef.current.color.lerpColors(
          new THREE.Color("#FF4500"),
          new THREE.Color("#1B1D24"),
          cp
        );
        ingotMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(2.4, 0.05, cp);
        ingotMatRef.current.metalness = THREE.MathUtils.lerp(0.55, 0.92, cp);
        ingotMatRef.current.roughness = THREE.MathUtils.lerp(0.3, 0.22, cp);
      }

      if (letterMatRef.current) {
        letterMatRef.current.color.lerpColors(
          new THREE.Color("#FF5E1F"),
          new THREE.Color("#2C2F3A"),
          cp
        );
        letterMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(2.6, 0.0, cp);
        letterMatRef.current.metalness = THREE.MathUtils.lerp(0.7, 0.95, cp);
        letterMatRef.current.roughness = THREE.MathUtils.lerp(0.25, 0.18, cp);
      }

      if (gearMatRef.current) {
        gearMatRef.current.color.lerpColors(
          new THREE.Color("#FFA033"),
          new THREE.Color("#353946"),
          cp
        );
        gearMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(2.2, 0.2, cp);
        gearMatRef.current.metalness = THREE.MathUtils.lerp(0.8, 0.96, cp);
        gearMatRef.current.roughness = THREE.MathUtils.lerp(0.2, 0.15, cp);
      }
    }

    // First strike compression deformation: spreads slightly, stamps rim
    if (ingotGroupRef.current) {
      const targetScaleX = strikes >= 1 ? 1.08 : 1.0;
      const targetScaleY = strikes >= 1 ? 0.85 : 1.0;
      const targetScaleZ = strikes >= 1 ? 1.06 : 1.0;

      ingotGroupRef.current.scale.x = THREE.MathUtils.lerp(
        ingotGroupRef.current.scale.x,
        targetScaleX,
        dt * 8
      );
      ingotGroupRef.current.scale.y = THREE.MathUtils.lerp(
        ingotGroupRef.current.scale.y,
        targetScaleY,
        dt * 8
      );
      ingotGroupRef.current.scale.z = THREE.MathUtils.lerp(
        ingotGroupRef.current.scale.z,
        targetScaleZ,
        dt * 8
      );
    }
  });

  const letterScale = 0.26;

  return (
    <group position={[0, 0.08, 0]}>
      {/* =========================================================== */}
      {/* SOLID GLOWING-HOT RECTANGULAR METAL INGOT                  */}
      {/* =========================================================== */}
      <group ref={ingotGroupRef}>
        {/* Main Ingot Billet Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.5, 0.16, 0.84]} />
          <meshStandardMaterial
            ref={ingotMatRef}
            color="#FF4500"
            emissive="#FF3500"
            emissiveIntensity={2.4}
            roughness={0.28}
            metalness={0.55}
          />
        </mesh>

        {/* Die Impression Border: Imprinted on Strike 1 */}
        {strikes >= 1 && (
          <mesh position={[0, 0.081, 0]}>
            <boxGeometry args={[2.34, 0.005, 0.68]} />
            <meshStandardMaterial
              color="#220B04"
              roughness={0.5}
              metalness={0.6}
            />
          </mesh>
        )}
      </group>

      {/* =========================================================== */}
      {/* CARVED & EXTRUDED 'MOAZ ALI' TEXT                          */}
      {/* Extrudes in high relief directly out of the molten metal   */}
      {/* NO wireframes or empty text outlines beforehand!           */}
      {/* =========================================================== */}
      {LETTER_CONFIGS.map((cfg) => {
        const isForged = strikes >= cfg.strikeReq;
        if (!isForged) {
          // Completely unformed inside the molten body before its strike
          return null;
        }

        // For the Gear (letter 'O'): render as separate mesh group
        if (cfg.isGear) {
          return (
            <group
              key="gear_O"
              ref={gearMeshRef}
              position={[cfg.x, 0.08, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[letterScale, letterScale, letterScale]}
            >
              {/* High-relief 8-Tooth Involute Gear */}
              <mesh geometry={geometries.gearOGeom}>
                <meshStandardMaterial
                  ref={gearMatRef}
                  color="#FFA033"
                  emissive="#FF4B00"
                  emissiveIntensity={2.2}
                  roughness={0.2}
                  metalness={0.8}
                />
              </mesh>

              {/* Signature Orange Top Index Tooth */}
              <mesh position={[0, 0.34, 0.06]}>
                <boxGeometry args={[0.09, 0.1, 0.04]} />
                <meshStandardMaterial
                  color="#FF6A1F"
                  emissive="#FF6A1F"
                  emissiveIntensity={2.8}
                  roughness={0.15}
                />
              </mesh>
            </group>
          );
        }

        // Other Letters ('M', 'A', 'Z', 'A', 'L', 'I')
        let geom: THREE.ExtrudeGeometry = geometries.mGeom;
        if (cfg.char === "M") geom = geometries.mGeom;
        else if (cfg.char === "A") geom = geometries.aGeom;
        else if (cfg.char === "Z") geom = geometries.zGeom;
        else if (cfg.char === "L") geom = geometries.lGeom;
        else if (cfg.char === "I") geom = geometries.iGeom;

        return (
          <group
            key={cfg.char + cfg.x}
            position={[cfg.x, 0.08, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[letterScale, letterScale, letterScale]}
          >
            <mesh geometry={geom}>
              <meshStandardMaterial
                ref={letterMatRef}
                color="#FF5E1F"
                emissive="#FF4500"
                emissiveIntensity={2.6}
                roughness={0.25}
                metalness={0.7}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// ===================================================================
// 3D HAMMER (Vertical Plunge from Camera View)
// ===================================================================
function BlacksmithHammer3D({
  hammerRef,
}: {
  hammerRef: React.RefObject<THREE.Group | null>;
}) {
  return (
    <group ref={hammerRef} position={[0, 3.2, 0]}>
      {/* Heavy Rectangular Sledge Head (hardened tool steel) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.62, 0.38, 0.42]} />
        <meshStandardMaterial
          color="#161820"
          roughness={0.4}
          metalness={0.88}
        />
      </mesh>

      {/* Incandescent Heated Striking Face (facing downward toward ingot) */}
      <mesh position={[0, -0.195, 0]}>
        <boxGeometry args={[0.56, 0.03, 0.38]} />
        <meshStandardMaterial
          color="#FF3500"
          emissive="#FF3500"
          emissiveIntensity={2.0}
          roughness={0.3}
        />
      </mesh>

      {/* Hickory Wood Handle extending downward in +Z toward blacksmith */}
      <mesh position={[0, 0.02, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.05, 2.1, 14]} />
        <meshStandardMaterial
          color="#4E2B14"
          roughness={0.75}
          metalness={0.1}
        />
      </mesh>

      {/* Steel Handle Collar */}
      <mesh position={[0, 0.02, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.08, 12]} />
        <meshStandardMaterial color="#2B2D38" roughness={0.4} metalness={0.85} />
      </mesh>
    </group>
  );
}

// ===================================================================
// MAIN TOP-DOWN 3D SCENE
// ===================================================================
function ForgeSceneTopDown({
  strikes,
  cooling,
  gearDetached,
  gearMeshRef,
  hammerRef,
  activeBurst,
  burstOriginX,
}: {
  strikes: number;
  cooling: boolean;
  gearDetached: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
  hammerRef: React.RefObject<THREE.Group | null>;
  activeBurst: number;
  burstOriginX: number;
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
      <TopDownCameraController />

      {/* Ambient Lighting */}
      <ambientLight color="#181A22" intensity={0.65} />

      {/* Warm Forge Lantern Beam from directly above */}
      <directionalLight
        position={[0, 6, 0]}
        intensity={3.2}
        color="#FF8A3D"
      />

      {/* Intense Glowing Ingot Radiance (dims down during cooling) */}
      <pointLight
        position={[0, 0.6, 0]}
        color="#FF4500"
        intensity={cooling ? 0.3 : 2.8}
        distance={4.8}
        decay={1.2}
      />

      {/* 1. Heavy Anvil filling the canvas (Zero empty black void) */}
      <HeavyAnvilAndStump />

      {/* 2. Solid Molten Ingot + Carved 'MOAZ ALI' Text */}
      <IngotAndCarvedText
        strikes={strikes}
        cooling={cooling}
        gearDetached={gearDetached}
        gearMeshRef={gearMeshRef}
      />

      {/* 3. Hammer Plunging from Camera View */}
      <BlacksmithHammer3D hammerRef={hammerRef} />

      {/* 4. 3D Spark Particle Bursts */}
      <SparkBurst
        activeBurst={activeBurst}
        burstOriginX={burstOriginX}
      />

      {/* 5. Steam Quench Vapor Puff on Strike 8 */}
      <SteamPuff active={cooling} />
    </Canvas>
  );
}

// ===================================================================
// MAIN EXPORT: THE FORGE INTRO
// ===================================================================
export default function ForgeIntro() {
  const [openingBeat, setOpeningBeat] = useState<boolean>(true);
  const [strikes, setStrikes] = useState<number>(0);
  const [cooling, setCooling] = useState<boolean>(false);
  const [activeBurst, setActiveBurst] = useState<number>(0);
  const [burstOriginX, setBurstOriginX] = useState<number>(0);
  const [gearDetached, setGearDetached] = useState<boolean>(false);
  const [hasFinished, setHasFinished] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hammerRef = useRef<THREE.Group | null>(null);
  const gearMeshRef = useRef<THREE.Group | null>(null);
  const strikesRef = useRef<number>(0);
  const hammerTlRef = useRef<gsap.core.Timeline | null>(null);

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

  // Opening quote beat for ~1s, then fade into the top-down forge
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpeningBeat(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Hammer strike handler coming vertically down from camera view
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished) return;
    if (strikesRef.current >= 8) return;

    const nextCount = strikesRef.current + 1;
    strikesRef.current = nextCount;
    setStrikes(nextCount);
    forgeState.setStrikes(nextCount);

    // Determine target impact X coordinate
    let targetX = 0;
    if (nextCount === 1) {
      targetX = 0; // Center strike for ingot compression
    } else {
      const cfg = LETTER_CONFIGS[nextCount - 2];
      targetX = cfg ? cfg.x : 0;
    }
    setBurstOriginX(targetX);
    setActiveBurst(nextCount);

    // Audio feedback
    if (nextCount === 8) {
      playFocusSnapSound(0.7);
    } else {
      playClickSound(0.5);
    }

    // 2D Screen Embers burst
    burstSparks(
      window.innerWidth / 2 + (targetX / 1.6) * 120,
      window.innerHeight * 0.48,
      nextCount === 8 ? 28 : 12
    );

    // Hammer plunge vertically downward from camera view
    if (hammerRef.current) {
      if (hammerTlRef.current) {
        hammerTlRef.current.kill();
      }

      hammerRef.current.position.x = targetX;
      const tl = gsap.timeline();
      hammerTlRef.current = tl;

      if (!prefersReducedMotion) {
        tl.to(hammerRef.current.position, {
          y: 3.5, // slight wind-up lift
          duration: 0.04,
          ease: "power1.out",
        })
          .to(hammerRef.current.position, {
            y: 0.32, // slam DOWN into the ingot face
            duration: 0.11,
            ease: "power4.in",
          })
          .to(hammerRef.current.position, {
            y: 0.65, // sharp rebound
            duration: 0.06,
            ease: "power2.out",
          })
          .to(hammerRef.current.position, {
            y: 3.2, // retract back up toward camera
            duration: 0.15,
            ease: "power2.inOut",
          });
      }
    }

    // STRIKE 8: FINAL QUENCH & GEAR DETACHMENT
    if (nextCount === 8) {
      // 1. Trigger steam quench cooling transition
      setTimeout(() => {
        setCooling(true);
      }, 250);

      // 2. Ready gear to roll downward as scroll companion
      setTimeout(() => {
        setGearDetached(true);
        burstSparks(window.innerWidth / 2, window.innerHeight * 0.48, 16);
      }, 900);

      // 3. Unlock scroll and transition smoothly to site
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
      {/* BEAT 1: Initial quote beat before forge reveals           */}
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
          <span style={{ color: "var(--ember)", fontWeight: 600 }}>Moaz Ali</span>{" "}
          — Built strike by strike.
        </p>
      </div>

      {/* ========================================================= */}
      {/* 3D TOP-DOWN BLACKSMITH SCENE (90° View, Ingot, Hammer)   */}
      {/* ========================================================= */}
      <ForgeSceneTopDown
        strikes={strikes}
        cooling={cooling}
        gearDetached={gearDetached}
        gearMeshRef={gearMeshRef}
        hammerRef={hammerRef}
        activeBurst={activeBurst}
        burstOriginX={burstOriginX}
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
            ✓ Ingot Quenched • Polished Steel • Ready to Roll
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
