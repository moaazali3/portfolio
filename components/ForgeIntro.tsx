"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { burstSparks } from "@/components/EmberCursor";
import { stopScroll, startScroll } from "@/components/SmoothScroll";
import { playClickSound, playFocusSnapSound } from "@/lib/audio";
import { forgeState } from "@/lib/forgeState";
import { createNameGeometries } from "@/lib/letterGeometries";

// Letter target positions in the 3D forge scene (centered above the anvil)
const LETTER_CONFIGS = [
  { char: "M", x: -1.95, y: 2.1, z: -0.9, strikeReq: 1 },
  { char: "O", x: -1.35, y: 2.1, z: -0.9, strikeReq: 2, isGear: true },
  { char: "A1", x: -0.8, y: 2.1, z: -0.9, strikeReq: 3 },
  { char: "A2", x: -0.3, y: 2.1, z: -0.9, strikeReq: 4 },
  { char: "Z", x: 0.22, y: 2.1, z: -0.9, strikeReq: 5 },
  { char: "A3", x: 0.95, y: 2.1, z: -0.9, strikeReq: 6 },
  { char: "L", x: 1.45, y: 2.1, z: -0.9, strikeReq: 7 },
  { char: "I", x: 1.85, y: 2.1, z: -0.9, strikeReq: 7 },
];

interface SparkParticle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  target: THREE.Vector3;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
  active: boolean;
}

/**
 * 3D Spark Particle Swarm:
 * Sparks burst from anvil impact, swirl with chaotic noise, and assemble into the target letter.
 */
function SparkSwarm({
  activeBurst,
  targetLetterIdx,
}: {
  activeBurst: number;
  targetLetterIdx: number;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const MAX_PARTICLES = 280;

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo<SparkParticle[]>(() => {
    return Array.from({ length: MAX_PARTICLES }, () => ({
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(0, 0, 0),
      target: new THREE.Vector3(0, 2, 0),
      life: 0,
      maxLife: 1,
      scale: 0.02,
      color: new THREE.Color("#FF4500"),
      active: false,
    }));
  }, [MAX_PARTICLES]);

  const targetConfig = LETTER_CONFIGS[Math.min(targetLetterIdx, LETTER_CONFIGS.length - 1)];

  // Trigger spark burst on strike
  useEffect(() => {
    if (activeBurst === 0) return;

    const count = activeBurst === 8 ? 160 : 70;
    const targetPos = new THREE.Vector3(targetConfig.x, targetConfig.y, targetConfig.z);

    let spawned = 0;
    for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
      const p = particles[i];
      if (!p.active) {
        p.active = true;
        p.pos.set(
          (Math.random() - 0.5) * 0.2,
          1.11, // Anvil face top
          (Math.random() - 0.5) * 0.2
        );

        // Fountain burst upward and outward
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 4.0;
        p.vel.set(
          Math.cos(angle) * (speed * 0.7),
          3.5 + Math.random() * 3.5,
          Math.sin(angle) * (speed * 0.5)
        );

        // Scatter slightly around letter target
        p.target.copy(targetPos).add(
          new THREE.Vector3(
            (Math.random() - 0.5) * 0.45,
            (Math.random() - 0.5) * 0.45,
            (Math.random() - 0.5) * 0.15
          )
        );

        p.life = 0;
        p.maxLife = 1.0 + Math.random() * 0.7;
        p.scale = 0.025 + Math.random() * 0.035;
        p.color.set(Math.random() > 0.3 ? "#FF3B1F" : "#FFA500");
        spawned++;
      }
    }
  }, [activeBurst, targetConfig, particles]);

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

        // Phase 1 (0 to 0.4): chaotic swirl with gravity & noise
        if (progress < 0.35) {
          p.vel.y -= 7.5 * dt; // gravity
          p.vel.x += Math.sin(p.pos.y * 5 + p.life * 10) * 0.4;
          p.vel.z += Math.cos(p.pos.x * 5 + p.life * 10) * 0.4;
          p.pos.addScaledVector(p.vel, dt);
        } else {
          // Phase 2 (0.35 to 1.0): magnetic attraction toward letter target
          const pullSpeed = Math.min(1.0, (progress - 0.35) * 3.5);
          p.pos.lerp(p.target, pullSpeed * 0.18);
          p.vel.multiplyScalar(0.85);
          p.pos.addScaledVector(p.vel, dt);
        }

        const currentScale = p.scale * (1.0 - progress * 0.6);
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

/**
 * 3D Hammer coming strictly from ABOVE:
 * Slams down along the vertical axis onto the anvil face, then retracts.
 */
function Hammer3D({
  hammerRef,
}: {
  hammerRef: React.RefObject<THREE.Group | null>;
}) {
  return (
    <group ref={hammerRef} position={[0, 3.8, 0]} rotation={[0.12, 0, 0]}>
      {/* Sledge / Cross-Peen Head (Hardened Tool Steel) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.72, 0.46, 0.46]} />
        <meshStandardMaterial
          color="#1E2028"
          roughness={0.35}
          metalness={0.9}
        />
      </mesh>

      {/* Glowing-Hot Striking Face (Emissive Heat near bottom impact) */}
      <mesh position={[0, -0.24, 0]}>
        <boxGeometry args={[0.66, 0.05, 0.4]} />
        <meshStandardMaterial
          color="#3A1C14"
          emissive="#FF3B1F"
          emissiveIntensity={2.2}
          roughness={0.2}
          metalness={0.7}
        />
      </mesh>

      {/* Heavy Wooden Handle extending upward */}
      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.045, 0.055, 2.1, 14]} />
        <meshStandardMaterial
          color="#5B3820"
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Handle top steel wedge collar */}
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.08, 12]} />
        <meshStandardMaterial color="#2B2D38" roughness={0.4} metalness={0.8} />
      </mesh>
    </group>
  );
}

/**
 * 3D Anvil:
 * Heavy cast iron body, conical horn, flat ground steel face, and bolt footings.
 */
function Anvil3D() {
  return (
    <group position={[0, 0, 0]}>
      {/* Anvil Base Footing */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.9, 0.44, 1.1]} />
        <meshStandardMaterial color="#171820" roughness={0.75} metalness={0.4} />
      </mesh>

      {/* Base Arched Cutout */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.9, 0.25, 1.12]} />
        <meshStandardMaterial color="#0B0B0D" roughness={0.9} />
      </mesh>

      {/* Anvil Waist Column */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[1.2, 0.48, 0.72]} />
        <meshStandardMaterial color="#1C1E26" roughness={0.65} metalness={0.5} />
      </mesh>

      {/* Conical Horn extending left */}
      <mesh position={[-1.1, 0.94, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.3, 0.88, 16]} />
        <meshStandardMaterial color="#222530" roughness={0.5} metalness={0.65} />
      </mesh>

      {/* Working Table Block */}
      <mesh position={[0.2, 0.94, 0]}>
        <boxGeometry args={[1.5, 0.24, 0.8]} />
        <meshStandardMaterial color="#222530" roughness={0.5} metalness={0.65} />
      </mesh>

      {/* Ground Steel Face Plate (Impact Zone at Y=1.09) */}
      <mesh position={[0.2, 1.08, 0]}>
        <boxGeometry args={[1.48, 0.04, 0.78]} />
        <meshStandardMaterial
          color="#424756"
          roughness={0.25}
          metalness={0.85}
        />
      </mesh>

      {/* Hardy hole cut into anvil plate */}
      <mesh position={[0.65, 1.09, 0]}>
        <boxGeometry args={[0.1, 0.05, 0.1]} />
        <meshBasicMaterial color="#0B0B0D" />
      </mesh>
    </group>
  );
}

/**
 * 3D Letters ("MOAAZ ALI"):
 * Letters assemble from sparks across the 8 strikes.
 * The letter "O" IS the 8-tooth gear!
 * On strike 8, the name ascends to the wall, and the O-Gear detaches to become the scroll companion.
 */
function NameAssembly3D({
  strikes,
  isMountingOnWall,
  isGearDetached,
  gearDetachedRef,
}: {
  strikes: number;
  isMountingOnWall: boolean;
  isGearDetached: boolean;
  gearDetachedRef: React.RefObject<THREE.Group | null>;
}) {
  const geometries = useMemo(() => createNameGeometries(), []);
  const nameGroupRef = useRef<THREE.Group | null>(null);

  // Materials: unformed/dust -> glowing red-hot -> cooled steel edge
  const hotEmberMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2A1812",
        emissive: "#FF3B1F",
        emissiveIntensity: 1.8,
        roughness: 0.35,
        metalness: 0.85,
      }),
    []
  );

  const orangeIndexMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FF6A1F",
        emissive: "#FF6A1F",
        emissiveIntensity: 2.2,
        roughness: 0.2,
        metalness: 0.5,
      }),
    []
  );

  const cooledMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1E2028",
        emissive: "#FF3B1F",
        emissiveIntensity: 0.35,
        roughness: 0.5,
        metalness: 0.85,
      }),
    []
  );

  // Animate whole name mounting up onto the wall after Strike 8
  useFrame((_, delta) => {
    if (!nameGroupRef.current) return;
    const dt = Math.min(delta, 0.05);

    if (isMountingOnWall) {
      // Ascends and mounts onto the workshop wall above the anvil
      nameGroupRef.current.position.y = THREE.MathUtils.lerp(
        nameGroupRef.current.position.y,
        2.9,
        dt * 2.5
      );
      nameGroupRef.current.position.z = THREE.MathUtils.lerp(
        nameGroupRef.current.position.z,
        -1.7,
        dt * 2.5
      );
      nameGroupRef.current.scale.lerp(new THREE.Vector3(1.15, 1.15, 1.15), dt * 2.0);

      // Cooled metallic edge transition
      hotEmberMat.emissiveIntensity = THREE.MathUtils.lerp(
        hotEmberMat.emissiveIntensity,
        0.4,
        dt * 1.5
      );
    }
  });

  return (
    <group ref={nameGroupRef} position={[0, 0, 0]}>
      {LETTER_CONFIGS.map((cfg, idx) => {
        const isForged = strikes >= cfg.strikeReq || strikes === 8;
        const currentMat = isMountingOnWall ? cooledMetalMat : hotEmberMat;

        // Skip rendering the O inside the name once detached as companion
        if (cfg.isGear && isGearDetached) {
          return null;
        }

        let geom: THREE.ExtrudeGeometry = geometries.mGeom;
        if (cfg.char === "M") geom = geometries.mGeom;
        else if (cfg.char === "O") geom = geometries.gearOGeom;
        else if (cfg.char.startsWith("A")) geom = geometries.aGeom;
        else if (cfg.char === "Z") geom = geometries.zGeom;
        else if (cfg.char === "L") geom = geometries.lGeom;
        else if (cfg.char === "I") geom = geometries.iGeom;

        return (
          <group
            key={cfg.char + idx}
            position={[cfg.x, cfg.y, cfg.z]}
            scale={isForged ? [1, 1, 1] : [0.92, 0.92, 0.92]}
          >
            {/* If not yet forged: faint ember dust silhouette (readable from start) */}
            {!isForged && (
              <mesh geometry={geom}>
                <meshBasicMaterial
                  color="#FF3B1F"
                  wireframe
                  transparent
                  opacity={0.16 + strikes * 0.04}
                />
              </mesh>
            )}

            {/* If forged: solid incandescent 3D letter */}
            {isForged && (
              <mesh geometry={geom} material={currentMat} castShadow receiveShadow>
                {/* For the Gear O on strike 8: signature ember top tooth */}
                {cfg.isGear && strikes >= 8 && (
                  <mesh position={[0, 0.32, 0.01]} material={orangeIndexMat}>
                    <boxGeometry args={[0.1, 0.1, 0.15]} />
                  </mesh>
                )}
              </mesh>
            )}
          </group>
        );
      })}

      {/* DETACHED SCROLL COMPANION O-GEAR */}
      {isGearDetached && (
        <group
          ref={gearDetachedRef}
          position={[-1.35, 2.9, -1.4]}
          scale={[1.15, 1.15, 1.15]}
        >
          <mesh geometry={geometries.gearOGeom} material={hotEmberMat}>
            <mesh position={[0, 0.32, 0.01]} material={orangeIndexMat}>
              <boxGeometry args={[0.1, 0.1, 0.15]} />
            </mesh>
          </mesh>
        </group>
      )}
    </group>
  );
}

/**
 * Main 3D Canvas Scene
 */
function ForgeScene3D({
  strikes,
  isMountingOnWall,
  isGearDetached,
  gearDetachedRef,
  hammerRef,
  activeBurst,
  targetLetterIdx,
}: {
  strikes: number;
  isMountingOnWall: boolean;
  isGearDetached: boolean;
  gearDetachedRef: React.RefObject<THREE.Group | null>;
  hammerRef: React.RefObject<THREE.Group | null>;
  activeBurst: number;
  targetLetterIdx: number;
}) {
  return (
    <Canvas
      camera={{ position: [0, 4.4, 3.2], fov: 46 }}
      dpr={[1, 2]}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <ambientLight color="#181A22" intensity={0.7} />

      {/* Overhead warm forge light beam */}
      <spotLight
        position={[0, 5.2, 0.5]}
        angle={0.65}
        penumbra={0.85}
        intensity={4.2}
        color="#FF7528"
      />

      {/* Anvil face hot bounce glow */}
      <pointLight
        position={[0, 1.25, 0.1]}
        color="#FF3B1F"
        intensity={strikes > 0 ? 1.8 + strikes * 0.3 : 0.8}
        distance={4.5}
      />

      {/* The 3D Anvil */}
      <Anvil3D />

      {/* The 3D Hammer coming from above */}
      <Hammer3D hammerRef={hammerRef} />

      {/* The 3D Name forged from sparks with the O-Gear */}
      <NameAssembly3D
        strikes={strikes}
        isMountingOnWall={isMountingOnWall}
        isGearDetached={isGearDetached}
        gearDetachedRef={gearDetachedRef}
      />

      {/* Swirling Spark Particle System assembling into letters */}
      <SparkSwarm
        activeBurst={activeBurst}
        targetLetterIdx={targetLetterIdx}
      />
    </Canvas>
  );
}

// ===============================================================
// MAIN EXPORT: FORGE INTRO MINIGAME (REWORKED)
// ===============================================================
export default function ForgeIntro() {
  const [openingBeat, setOpeningBeat] = useState<boolean>(true);
  const [strikes, setStrikes] = useState<number>(0);
  const [activeBurst, setActiveBurst] = useState<number>(0);
  const [isMountingOnWall, setIsMountingOnWall] = useState<boolean>(false);
  const [isGearDetached, setIsGearDetached] = useState<boolean>(false);
  const [hasFinished, setHasFinished] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hammerRef = useRef<THREE.Group | null>(null);
  const gearDetachedRef = useRef<THREE.Group | null>(null);
  const strikesRef = useRef<number>(0);
  const hammerTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Complete the minigame and smoothly transition to site
  const finishIntro = useCallback(() => {
    forgeState.completeForge();
    startScroll();
    setHasFinished(true);

    const workshop = document.getElementById("workshop");
    if (workshop) {
      workshop.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Lock scrolling during the minigame
  useEffect(() => {
    stopScroll();
    return () => {
      startScroll();
    };
  }, []);

  // Beat 1: Black screen with quote for ~1s, then fade into the 3D forge
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpeningBeat(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  // Hammer strike handler coming strictly from ABOVE
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished) return;
    if (strikesRef.current >= 8) return;

    const nextCount = strikesRef.current + 1;
    strikesRef.current = nextCount;
    setStrikes(nextCount);
    forgeState.setStrikes(nextCount);

    // Audio feedback
    if (nextCount === 8) {
      playFocusSnapSound(0.6);
    } else {
      playClickSound(0.45);
    }

    // Trigger 3D spark swarm + 2D EmberCursor particles
    setActiveBurst(nextCount);
    burstSparks(window.innerWidth / 2, window.innerHeight * 0.48, nextCount === 8 ? 26 : 10);

    // Hammer animation descending from ABOVE down onto anvil (Y=1.34), then retracting
    if (hammerRef.current) {
      if (hammerTimelineRef.current) {
        hammerTimelineRef.current.kill();
      }

      const tl = gsap.timeline();
      hammerTimelineRef.current = tl;

      if (!prefersReducedMotion) {
        tl.to(hammerRef.current.position, {
          y: 4.2, // slight anticipation rise
          duration: 0.06,
          ease: "power1.out",
        })
          .to(hammerRef.current.position, {
            y: 1.34, // slam DOWN onto the anvil face
            duration: 0.12,
            ease: "power4.in",
          })
          .to(hammerRef.current.position, {
            y: 1.85, // quick rebound
            duration: 0.08,
            ease: "power2.out",
          })
          .to(hammerRef.current.position, {
            y: 3.8, // retract back up to resting ceiling height
            duration: 0.16,
            ease: "power2.inOut",
          });
      }
    }

    // Strike 8: The Gear & Full Name are Complete!
    if (nextCount === 8) {
      // 1. Ascend and mount the finished name onto the back wall
      setTimeout(() => {
        setIsMountingOnWall(true);
      }, 350);

      // 2. Detach the O-Gear as the scroll companion with a spark pop
      setTimeout(() => {
        setIsGearDetached(true);
        burstSparks(window.innerWidth / 2, window.innerHeight * 0.35, 14);
        playClickSound(0.35);
      }, 950);

      // 3. Unlock scroll and transition smoothly to the workshop scene
      // TODO: PHASE 9.2 - gear flight to TopBar & scroll unlock
      setTimeout(() => {
        finishIntro();
      }, 2100);
    }
  }, [openingBeat, hasFinished, prefersReducedMotion, finishIntro]);

  // Keyboard controls: Space or Enter = strike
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
      aria-label="The Forge — Tap or press Space to strike the anvil"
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
      {/* BEAT 1: Black screen with industrial opening statement    */}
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
      {/* 3D FORGE CANVAS (Anvil, Top-Down Hammer, Spark Swarm)     */}
      {/* ========================================================= */}
      <ForgeScene3D
        strikes={strikes}
        isMountingOnWall={isMountingOnWall}
        isGearDetached={isGearDetached}
        gearDetachedRef={gearDetachedRef}
        hammerRef={hammerRef}
        activeBurst={activeBurst}
        targetLetterIdx={strikes - 1}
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
            ✓ Name Forged • Gear Detaching as Scroll Companion...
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
