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
// LETTER GEOMETRIES & POSITIONS FOR 'MOAZ ALI'
// ===================================================================
interface LetterPosition {
  char: string;
  x: number;
  isGear?: boolean;
}

const LETTER_POSITIONS: LetterPosition[] = [
  { char: "M", x: -0.88 },
  { char: "O", x: -0.54, isGear: true },
  { char: "A", x: -0.18 },
  { char: "Z", x: 0.14 },
  { char: "A", x: 0.52 },
  { char: "L", x: 0.82 },
  { char: "I", x: 1.04 },
];

/**
 * 90° Clean Top-Down Blacksmith Camera with subtle natural breathing
 */
function TopDownCameraController({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 3.4, 0.0001);
    camera.up.set(0, 0, -1); // -Z is UP on screen, +X is RIGHT
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame(({ clock }) => {
    if (prefersReducedMotion) return;
    const t = clock.getElapsedTime();
    // Very subtle idle breathing (less than 2mm) for natural organic realism
    camera.position.x = Math.sin(t * 0.5) * 0.002;
    camera.position.z = 0.0001 + Math.cos(t * 0.6) * 0.002;
  });

  return null;
}

// ===================================================================
// DARK FORGED ANVIL BASE & CINEMATIC FORGE STAGING
// ===================================================================
function DarkForgedAnvilBase() {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Heavy Timber & Steel Forge Bench (Filling Background Canvas) */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[14, 0.5, 10]} />
        <meshStandardMaterial
          color="#101115"
          roughness={0.92}
          metalness={0.15}
        />
      </mesh>

      {/* Heavy Steel Rim Banding with Rivet Studs */}
      <mesh position={[0, -0.38, 0]}>
        <boxGeometry args={[5.2, 0.04, 2.8]} />
        <meshStandardMaterial
          color="#1C1E26"
          roughness={0.55}
          metalness={0.8}
        />
      </mesh>

      {/* 2. Heavy Cast Iron Anvil Base Footing */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[3.4, 0.16, 1.4]} />
        <meshStandardMaterial
          color="#15171F"
          roughness={0.75}
          metalness={0.55}
        />
      </mesh>

      {/* 3. Cast Iron Waisted Column */}
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[2.6, 0.22, 0.76]} />
        <meshStandardMaterial
          color="#1A1C25"
          roughness={0.6}
          metalness={0.7}
        />
      </mesh>

      {/* 4. Precision Ground Tool Steel Working Face (Top Face at Y = 0.0) */}
      <mesh position={[0.08, 0.0, 0]}>
        <boxGeometry args={[2.45, 0.02, 0.72]} />
        <meshStandardMaterial
          color="#2B2F3D"
          roughness={0.24}
          metalness={0.94}
        />
      </mesh>

      {/* 5. Anvil Horn extending left (-X) */}
      <mesh position={[-1.55, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.34, 0.95, 32]} />
        <meshStandardMaterial
          color="#252834"
          roughness={0.28}
          metalness={0.9}
        />
      </mesh>

      {/* Step cutting table between horn and face */}
      <mesh position={[-1.02, -0.015, 0]}>
        <boxGeometry args={[0.22, 0.03, 0.64]} />
        <meshStandardMaterial color="#222530" roughness={0.38} metalness={0.82} />
      </mesh>

      {/* 6. Anvil Heel extending right (+X) */}
      <mesh position={[1.4, -0.015, 0]}>
        <boxGeometry args={[0.48, 0.05, 0.68]} />
        <meshStandardMaterial color="#252834" roughness={0.28} metalness={0.9} />
      </mesh>

      {/* 7. Hardy Hole & Pritchel Hole */}
      <mesh position={[1.3, 0.011, 0]}>
        <boxGeometry args={[0.12, 0.02, 0.12]} />
        <meshBasicMaterial color="#0A0B0E" />
      </mesh>
      <mesh position={[1.5, 0.011, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
        <meshBasicMaterial color="#0A0B0E" />
      </mesh>

      {/* 8. Contact Ambient Occlusion Shadow beneath Workpiece */}
      <mesh position={[0.08, 0.011, 0]}>
        <planeGeometry args={[2.24, 0.46]} />
        <meshBasicMaterial color="#090A0D" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

// ===================================================================
// INITIAL STATE: SLEEK GLOWING RED/ORANGE RAW IRON BAR
// (Clean, sleek, resting solidly on the anvil face. No wireframes!)
// ===================================================================
function RawGlowingIronBar({ isForged }: { isForged: boolean }) {
  const barMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useFrame(() => {
    if (!isForged && barMatRef.current) {
      // Gentle molten breathing glow
      const pulse = 1.0 + Math.sin(performance.now() * 0.0035) * 0.09;
      barMatRef.current.emissiveIntensity = 2.4 * pulse;
    }
  });

  if (isForged) {
    return null; // Instantly replaced behind the flash!
  }

  return (
    <group position={[0.08, 0.045, 0]}>
      {/* Sleek Glowing Red/Orange Hot Metal Bar */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.08, 0.42]} />
        <meshStandardMaterial
          ref={barMatRef}
          color="#D43A00"
          emissive="#FF3800"
          emissiveIntensity={2.4}
          roughness={0.32}
          metalness={0.5}
        />
      </mesh>

      {/* Chamfered Slag Bevel on the Hot Bar Edges */}
      <mesh position={[0, 0.001, 0]}>
        <boxGeometry args={[2.22, 0.076, 0.44]} />
        <meshStandardMaterial
          color="#220B04"
          roughness={0.8}
          metalness={0.3}
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

// ===================================================================
// FINISHED STATE: ULTRA-CLEAN 3D METALLIC 'MOAZ ALI'
// Dark Damascus Steel with Glowing Beveled Edges
// Letter 'O' is a separate polished mechanical gear rotating with embers
// ===================================================================
function DamascusLetterforms({
  isForged,
  gearMeshRef,
}: {
  isForged: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
}) {
  const geometries = useMemo(() => createNameGeometries(), []);
  const spinSpeedRef = useRef(3.5);

  // Smooth rotation for the mechanical gear 'O' upon impact
  useFrame((_, delta) => {
    if (isForged && gearMeshRef.current) {
      // Fast initial spin on hit, gradually decaying to smooth elegant idle rotation
      spinSpeedRef.current = THREE.MathUtils.damp(
        spinSpeedRef.current,
        0.4,
        1.2,
        delta
      );
      gearMeshRef.current.rotation.z += delta * spinSpeedRef.current;
    }
  });

  // Dark Damascus Steel Material with Subtle Glowing Ember Beveled Edges
  const damascusMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#181A22",
        roughness: 0.22,
        metalness: 0.94,
        emissive: "#FF4500",
        emissiveIntensity: 0.45,
      }),
    []
  );

  // Polished Metallic Mechanical Gear Material
  const polishedGearMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2C313E",
        roughness: 0.16,
        metalness: 0.96,
        emissive: "#FF6A1F",
        emissiveIntensity: 0.35,
      }),
    []
  );

  if (!isForged) {
    return null;
  }

  const letterScale = 0.25;

  return (
    <group position={[0.08, 0.035, 0]}>
      {/* Finished Forged Damascus Base Plaque */}
      <mesh position={[0, -0.015, 0]}>
        <boxGeometry args={[2.28, 0.04, 0.44]} />
        <meshStandardMaterial
          color="#15171F"
          roughness={0.35}
          metalness={0.92}
        />
      </mesh>

      {/* Recessed Dark Die Bed */}
      <mesh position={[0, 0.005, 0]}>
        <boxGeometry args={[2.22, 0.005, 0.38]} />
        <meshStandardMaterial
          color="#0E0F14"
          roughness={0.7}
          metalness={0.8}
        />
      </mesh>

      {/* 3D Finished Letterforms: 'MOAZ ALI' */}
      {LETTER_POSITIONS.map((cfg) => {
        if (cfg.isGear) {
          // SEPARATE POLISHED METALLIC MECHANICAL GEAR ('O')
          return (
            <group
              key="gear_O"
              ref={gearMeshRef}
              position={[cfg.x, 0.015, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[letterScale, letterScale, letterScale]}
            >
              <mesh
                geometry={geometries.gearOGeom}
                material={polishedGearMaterial}
              />

              {/* Signature Orange Top Index Tooth */}
              <mesh position={[0, 0.34, 0.07]}>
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

        // Damascus Steel Letters ('M', 'A', 'Z', 'A', 'L', 'I')
        let geom: THREE.ExtrudeGeometry = geometries.mGeom;
        if (cfg.char === "M") geom = geometries.mGeom;
        else if (cfg.char === "A") geom = geometries.aGeom;
        else if (cfg.char === "Z") geom = geometries.zGeom;
        else if (cfg.char === "L") geom = geometries.lGeom;
        else if (cfg.char === "I") geom = geometries.iGeom;

        return (
          <group
            key={cfg.char + cfg.x}
            position={[cfg.x, 0.015, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[letterScale, letterScale, letterScale]}
          >
            <mesh geometry={geom} material={damascusMaterial} />
          </group>
        );
      })}
    </group>
  );
}

// ===================================================================
// RESIDUAL EMBERS AROUND THE SPINNING GEAR
// ===================================================================
function ResidualGearEmbers({ isForged }: { isForged: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const COUNT = 35;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const embers = useMemo(() => {
    return Array.from({ length: COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.12 + Math.random() * 0.22,
      height: 0.05 + Math.random() * 0.15,
      speed: 0.8 + Math.random() * 1.4,
      scale: 0.012 + Math.random() * 0.014,
    }));
  }, [COUNT]);

  useFrame(({ clock }) => {
    if (!isForged || !meshRef.current) return;
    const t = clock.getElapsedTime();

    for (let i = 0; i < COUNT; i++) {
      const e = embers[i];
      const curAngle = e.angle + t * e.speed;
      const x = -0.46 + Math.cos(curAngle) * e.dist;
      const z = Math.sin(curAngle) * e.dist;
      const y = 0.06 + (Math.sin(t * 2 + i) * 0.5 + 0.5) * e.height;

      dummy.position.set(x, y, z);
      dummy.scale.set(e.scale, e.scale, e.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!isForged) return null;

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, COUNT]}
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#FF6A1F" toneMapped={false} />
    </instancedMesh>
  );
}

// ===================================================================
// HIGH-DENSITY SPARK BURST & 0.15s OPTICAL FLASH CLOAK
// (Completely cloaks the instantaneous geometry cut at Frame 0 of hit)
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

function HighDensitySparkBurstAndFlash({
  triggerFlash,
}: {
  triggerFlash: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const flashPlaneRef = useRef<THREE.Mesh | null>(null);
  const impactLightRef = useRef<THREE.PointLight | null>(null);

  const MAX_SPARKS = 220;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo<SparkParticle[]>(() => {
    return Array.from({ length: MAX_SPARKS }, () => ({
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(0, 0, 0),
      life: 0,
      maxLife: 1,
      scale: 0.03,
      color: new THREE.Color("#FFFFFF"),
      active: false,
    }));
  }, [MAX_SPARKS]);

  // Exact Moment of Impact: Trigger brilliant optical flash + 220+ sparks
  useEffect(() => {
    if (!triggerFlash) return;

    // Surge point light at contact point for dramatic dynamic lighting
    if (impactLightRef.current) {
      impactLightRef.current.intensity = 16.0;
    }

    // Flash plane peaks at full brightness
    if (flashPlaneRef.current) {
      const mat = flashPlaneRef.current.material as THREE.MeshBasicMaterial;
      if (mat) mat.opacity = 0.95;
    }

    // Explode 220+ dense emissive orange & brilliant white sparks
    for (let i = 0; i < MAX_SPARKS; i++) {
      const p = particles[i];
      p.active = true;
      p.pos.set(
        (Math.random() - 0.5) * 1.8,
        0.1, // Contact face
        (Math.random() - 0.5) * 0.35
      );

      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 6.0;
      p.vel.set(
        Math.cos(angle) * speed,
        3.0 + Math.random() * 4.5,
        Math.sin(angle) * speed
      );

      p.life = 0;
      p.maxLife = 0.35 + Math.random() * 0.4;
      p.scale = 0.035 + Math.random() * 0.045;
      // High-density mix of pure white-hot and incandescent orange
      p.color.set(Math.random() > 0.4 ? "#FFFFFF" : "#FFA233");
    }
  }, [triggerFlash, particles]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // 0.15s Fast optical flash dissolve
    if (flashPlaneRef.current) {
      const mat = flashPlaneRef.current.material as THREE.MeshBasicMaterial;
      if (mat && mat.opacity > 0) {
        mat.opacity = THREE.MathUtils.damp(mat.opacity, 0, 18, dt);
      }
    }

    // Dynamic contact point light fades smoothly back to studio ambient
    if (impactLightRef.current) {
      impactLightRef.current.intensity = THREE.MathUtils.damp(
        impactLightRef.current.intensity,
        0.4,
        8,
        dt
      );
    }

    // Animate sparks
    if (!meshRef.current) return;
    let activeCount = 0;

    for (let i = 0; i < MAX_SPARKS; i++) {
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
        p.vel.y -= 12.0 * dt; // Gravity
        p.vel.x *= 0.94; // Air drag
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
    <group position={[0.08, 0.08, 0]}>
      {/* Dynamic Dramatic Point Light at Contact Point */}
      <pointLight
        ref={impactLightRef}
        position={[0, 0.35, 0]}
        color="#FFF2E0"
        intensity={0.4}
        distance={5.5}
        decay={1.2}
      />

      {/* Optical Flash Plane (0.15s Cloak) */}
      <mesh ref={flashPlaneRef} position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.5, 0.7]} />
        <meshBasicMaterial
          color="#FFF8EE"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* 220+ Emissive Sparks Instanced Mesh */}
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, MAX_SPARKS]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

// ===================================================================
// PBR BLACKSMITH HAMMER (Top-Down Vertical Strike)
// ===================================================================
function BlacksmithHammer({
  hammerRef,
}: {
  hammerRef: React.RefObject<THREE.Group | null>;
}) {
  return (
    <group ref={hammerRef} position={[0, 3.2, 0]}>
      {/* Forged Hardened Steel Sledge Head */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.58, 0.36, 0.4]} />
        <meshStandardMaterial
          color="#161822"
          roughness={0.35}
          metalness={0.92}
        />
      </mesh>

      {/* Heated Impact Face on bottom of sledge */}
      <mesh position={[0, -0.185, 0]}>
        <boxGeometry args={[0.54, 0.02, 0.36]} />
        <meshStandardMaterial
          color="#FF3805"
          emissive="#FF3500"
          emissiveIntensity={2.5}
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>

      {/* Hickory Wood Handle extending towards +Z (Blacksmith's grip) */}
      <mesh position={[0, 0.02, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.042, 0.048, 2.1, 16]} />
        <meshStandardMaterial
          color="#4E2B15"
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Steel Handle Collar and Wedge Pin */}
      <mesh position={[0, 0.02, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.062, 0.062, 0.07, 12]} />
        <meshStandardMaterial color="#2B2D38" roughness={0.4} metalness={0.88} />
      </mesh>
    </group>
  );
}

// ===================================================================
// 3D SCENE GRAPH
// ===================================================================
function ForgeSceneGraph({
  isForged,
  triggerFlash,
  gearMeshRef,
  hammerRef,
  prefersReducedMotion,
}: {
  isForged: boolean;
  triggerFlash: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
  hammerRef: React.RefObject<THREE.Group | null>;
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

      {/* Crisp Cinematic Studio Lighting */}
      <ambientLight color="#14161E" intensity={0.65} />

      {/* Overhead Directional Key Light */}
      <directionalLight
        position={[0.2, 5.5, -0.2]}
        intensity={3.2}
        color="#FFA35C"
      />

      {/* Cool Rim Fill Light */}
      <directionalLight
        position={[-3, 4, 2]}
        intensity={1.2}
        color="#7086A0"
      />

      <ModelErrorBoundary name="ForgeSceneGraph">
        <React.Suspense fallback={null}>
          {/* 1. Dark Forged Anvil Base */}
          <DarkForgedAnvilBase />

          {/* 2. Before Strike: Sleek Glowing Red/Orange Raw Iron Bar */}
          <RawGlowingIronBar isForged={isForged} />

          {/* 3. After Strike (Behind Flash): Ultra-Clean Damascus 'MOAZ ALI' */}
          <DamascusLetterforms isForged={isForged} gearMeshRef={gearMeshRef} />

          {/* 4. Residual Embers Orbiting the Spinning Gear 'O' */}
          <ResidualGearEmbers isForged={isForged} />

          {/* 5. 0.15s High-Density Spark & Optical Flash Cloak */}
          <HighDensitySparkBurstAndFlash triggerFlash={triggerFlash} />

          {/* 6. Hammer Plunging Vertically from Camera View */}
          <BlacksmithHammer hammerRef={hammerRef} />
        </React.Suspense>
      </ModelErrorBoundary>
    </Canvas>
  );
}

// ===================================================================
// STEP 5: MODEL ERROR BOUNDARY
// ===================================================================
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  name?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ModelErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[ModelErrorBoundary] Caught 3D asset error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

// ===================================================================
// MAIN EXPORT: THE FORGE INTRO COMPONENT
// ===================================================================
export default function ForgeIntro() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [openingBeat, setOpeningBeat] = useState<boolean>(true);
  const [isForged, setIsForged] = useState<boolean>(false);
  const [triggerFlash, setTriggerFlash] = useState<boolean>(false);
  const [hasFinished, setHasFinished] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hammerRef = useRef<THREE.Group | null>(null);
  const gearMeshRef = useRef<THREE.Group | null>(null);
  const isForgedRef = useRef<boolean>(false);
  const isAnimatingRef = useRef<boolean>(false);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Complete and transition to workshop
  const finishIntro = useCallback(() => {
    forgeState.completeForge();
    startScroll();
    setHasFinished(true);

    const workshop = document.getElementById("workshop");
    if (workshop) {
      workshop.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Lock scroll during minigame
  useEffect(() => {
    stopScroll();
    return () => {
      startScroll();
    };
  }, []);

  // Opening minimal statement for ~1s
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpeningBeat(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // THE MASTER STRIKE & SPARK REPLACEMENT TRICK
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished || isAnimatingRef.current) return;

    if (isForgedRef.current) {
      // If already forged, click progresses immediately to workshop
      finishIntro();
      return;
    }

    isAnimatingRef.current = true;

    // Hammer plunges vertically downward from camera view onto hot bar
    if (hammerRef.current) {
      const tl = gsap.timeline();

      if (!prefersReducedMotion) {
        tl.to(hammerRef.current.position, {
          y: 3.5, // slight wind-up lift
          duration: 0.05,
          ease: "power1.out",
        })
          .to(hammerRef.current.position, {
            y: 0.28, // slam DOWN onto the bar
            duration: 0.11,
            ease: "power4.in",
            onComplete: () => {
              // =======================================================
              // EXACT MOMENT OF IMPACT (Frame 0 of hit):
              // 1. Trigger brilliant spark flash burst (0.15s cloak)
              // 2. Behind the flash: SWAP raw bar -> Damascus 'MOAZ ALI'
              // 3. Gear 'O' starts rotating with residual embers
              // =======================================================
              setTriggerFlash(true);
              setIsForged(true);
              isForgedRef.current = true;
              forgeState.setStrikes(8);

              // Sound: Explosive crisp forged steel snap + thump
              playFocusSnapSound(0.9);

              // 2D Screen Embers + 3px Screen Shake
              burstSparks(
                window.innerWidth / 2,
                window.innerHeight * 0.48,
                32
              );

              if (containerRef.current && !prefersReducedMotion) {
                gsap.fromTo(
                  containerRef.current,
                  { x: (Math.random() - 0.5) * 6, y: (Math.random() - 0.5) * 6 },
                  { x: 0, y: 0, duration: 0.14, ease: "power2.out" }
                );
              }
            },
          })
          .to(hammerRef.current.position, {
            y: 0.65, // sharp rebound
            duration: 0.06,
            ease: "power2.out",
          })
          .to(hammerRef.current.position, {
            y: 3.3, // retract back up toward camera
            duration: 0.16,
            ease: "power2.inOut",
            onComplete: () => {
              isAnimatingRef.current = false;

              // After completion, unlock scroll and ready gear
              setTimeout(() => {
                finishIntro();
              }, 1800);
            },
          });
      } else {
        // Reduced motion: instant hit
        setTriggerFlash(true);
        setIsForged(true);
        isForgedRef.current = true;
        forgeState.setStrikes(8);
        playFocusSnapSound(0.9);
        setTimeout(() => finishIntro(), 1400);
      }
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

  if (!mounted || hasFinished) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label="The Forge — Click or press Space to strike the anvil."
      onClick={handleStrike}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        backgroundColor: "#0B0B0D",
        overflow: "hidden",
        userSelect: "none",
        cursor: "pointer",
        outline: "none",
        touchAction: "manipulation",
      }}
    >
      {/* ========================================================= */}
      {/* OPENING STATEMENT BEAT (~1s)                              */}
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
      {/* 3D SCENE (Anvil, Raw Bar -> Damascus 'MOAZ ALI', Sparks)  */}
      {/* ========================================================= */}
      <ForgeSceneGraph
        isForged={isForged}
        triggerFlash={triggerFlash}
        gearMeshRef={gearMeshRef}
        hammerRef={hammerRef}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* ========================================================= */}
      {/* 2D HUD OVERLAY (Prompt & Status)                          */}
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
        {!isForged ? (
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "clamp(12px, 1.8vw, 14px)",
              color: "#FFFFFF",
              letterSpacing: "1.8px",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textShadow: "0 2px 8px rgba(0,0,0,0.8)",
            }}
          >
            <span>Click / Tap anywhere or Press Space to Strike</span>
            <span style={{ color: "var(--ember)", fontWeight: 700 }}>
              [STRIKE]
            </span>
          </div>
        ) : (
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "13px",
              color: "var(--ember)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontWeight: 600,
              textShadow: "0 0 12px rgba(255,106,31,0.6)",
            }}
          >
            ✓ Forged In Fire • Dark Damascus Steel • Scroll to Begin
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* SKIP BUTTON                                               */}
      {/* ========================================================= */}
      {!isForged && (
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
