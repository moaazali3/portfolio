"use client";

import React, {
  Component,
  ErrorInfo,
  ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import gsap from "gsap";
import { burstSparks } from "@/components/EmberCursor";
import { stopScroll, startScroll } from "@/components/SmoothScroll";
import {
  playClickSound,
  playFocusSnapSound,
  playTokenSelectSound,
} from "@/lib/audio";
import { forgeState } from "@/lib/forgeState";
import { createNameGeometries } from "@/lib/letterGeometries";

// ===================================================================
// STEP 5: MODEL ERROR BOUNDARY
// ===================================================================
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  name?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ModelErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      `[ModelErrorBoundary:${this.props.name || "Default"}] Caught 3D asset error:`,
      error,
      errorInfo
    );
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

// ===================================================================
// 8 LETTERS OF "MOAAZ ALI"
// ===================================================================
export interface LetterSlot {
  char: string;
  x: number;
  isGear?: boolean;
}

export const FORGE_LETTERS: LetterSlot[] = [
  { char: "M", x: -0.88 },
  { char: "O", x: -0.62, isGear: true },
  { char: "A", x: -0.36 },
  { char: "A", x: -0.12 },
  { char: "Z", x: 0.12 },
  { char: "A", x: 0.46 },
  { char: "L", x: 0.72 },
  { char: "I", x: 0.94 },
];

// ===================================================================
// TOP-DOWN 90° BLACKSMITH POV CAMERA CONTROLLER
// Subtle breathing drift only (tiny slow position & rotation oscillation)
// ===================================================================
function TopDownBlacksmithCamera({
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
    camera.position.x = Math.sin(t * 0.4) * 0.0025;
    camera.position.z = 0.0001 + Math.cos(t * 0.5) * 0.0025;
    camera.rotation.z = Math.sin(t * 0.3) * 0.001;
  });

  return null;
}

// ===================================================================
// ENVIRONMENT: FULL WORKBENCH WITH PBR TIMBER & METAL BANDING
// ===================================================================
function WorkbenchSurface() {
  const woodTextures = useTexture({
    map: "/assets/textures/wood/dark_wooden_planks_diff_1k.jpg",
    normalMap: "/assets/textures/wood/dark_wooden_planks_nor_gl_1k.jpg",
    roughnessMap: "/assets/textures/wood/dark_wooden_planks_rough_1k.jpg",
  });

  const metalTextures = useTexture({
    map: "/assets/textures/metal/metal_plate_diff_1k.jpg",
    normalMap: "/assets/textures/metal/metal_plate_nor_gl_1k.jpg",
    roughnessMap: "/assets/textures/metal/metal_plate_rough_1k.jpg",
    metalnessMap: "/assets/textures/metal/metal_plate_metal_1k.jpg",
  });

  useEffect(() => {
    [
      woodTextures.map,
      woodTextures.normalMap,
      woodTextures.roughnessMap,
    ].forEach((t) => {
      if (t) {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(4, 4);
      }
    });
    [
      metalTextures.map,
      metalTextures.normalMap,
      metalTextures.roughnessMap,
      metalTextures.metalnessMap,
    ].forEach((t) => {
      if (t) {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(2, 2);
      }
    });
  }, [woodTextures, metalTextures]);

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Heavy Timber Workbench Plank Surface filling the entire viewport */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[16, 0.5, 12]} />
        <meshStandardMaterial
          map={woodTextures.map}
          normalMap={woodTextures.normalMap}
          roughnessMap={woodTextures.roughnessMap}
          roughness={0.88}
          metalness={0.05}
        />
      </mesh>

      {/* 2. Heavy Forged Steel Rim Banding with Rivet Studs */}
      <mesh position={[0, -0.38, 0]}>
        <boxGeometry args={[5.6, 0.04, 3.2]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#1C1E26"
          roughness={0.45}
          metalness={0.88}
        />
      </mesh>

      {/* 3. Soot / Charcoal Dust Decal Overlays around Hearth & Anvil */}
      <mesh position={[-2.1, -0.375, -0.7]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.2, 32]} />
        <meshBasicMaterial
          color="#060709"
          transparent
          opacity={0.65}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0.1, -0.375, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.8, 1.8]} />
        <meshBasicMaterial
          color="#08090C"
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ===================================================================
// LONDON PATTERN CAST IRON ANVIL (PBR Ground Steel Face at Y = 0.0)
// ===================================================================
function LondonPatternAnvil() {
  const metalTextures = useTexture({
    map: "/assets/textures/metal/metal_plate_diff_1k.jpg",
    normalMap: "/assets/textures/metal/metal_plate_nor_gl_1k.jpg",
    roughnessMap: "/assets/textures/metal/metal_plate_rough_1k.jpg",
    metalnessMap: "/assets/textures/metal/metal_plate_metal_1k.jpg",
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Heavy Cast Iron Base Footing */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[3.2, 0.16, 1.35]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#15171F"
          roughness={0.65}
          metalness={0.7}
        />
      </mesh>

      {/* 2. Cast Iron Waisted Column */}
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[2.45, 0.22, 0.72]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#181A24"
          roughness={0.55}
          metalness={0.75}
        />
      </mesh>

      {/* 3. Precision Ground Tool Steel Working Face (Top Surface at Y = 0.0) */}
      <mesh position={[0.08, 0.0, 0]}>
        <boxGeometry args={[2.45, 0.02, 0.72]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#2A2E3D"
          roughness={0.22}
          metalness={0.96}
        />
      </mesh>

      {/* 4. Anvil Round Horn extending left (-X) */}
      <mesh position={[-1.52, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.32, 0.95, 32]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#222532"
          roughness={0.28}
          metalness={0.92}
        />
      </mesh>

      {/* Step cutting table between horn and face */}
      <mesh position={[-1.02, -0.015, 0]}>
        <boxGeometry args={[0.22, 0.03, 0.64]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#20232E"
          roughness={0.35}
          metalness={0.85}
        />
      </mesh>

      {/* 5. Anvil Heel extending right (+X) */}
      <mesh position={[1.42, -0.015, 0]}>
        <boxGeometry args={[0.48, 0.05, 0.68]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#222532"
          roughness={0.28}
          metalness={0.92}
        />
      </mesh>

      {/* 6. Hardy Hole (Square) and Pritchel Hole (Round) */}
      <mesh position={[1.32, 0.011, 0]}>
        <boxGeometry args={[0.12, 0.02, 0.12]} />
        <meshBasicMaterial color="#08090C" />
      </mesh>
      <mesh position={[1.52, 0.011, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
        <meshBasicMaterial color="#08090C" />
      </mesh>

      {/* 7. Contact Shadow beneath Workpiece */}
      <mesh position={[0.08, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 0.48]} />
        <meshBasicMaterial color="#050608" transparent opacity={0.78} />
      </mesh>
    </group>
  );
}

// ===================================================================
// WORKSHOP ACCESSORIES: COAL HEARTH, HEAT SHIMMER, CHISEL, NAILS & RAG
// ===================================================================
function WorkshopAccessories() {
  const bonfireGltf = useGLTF("/assets/models/bonfire_lit.glb");
  const smallHammerGltf = useGLTF("/assets/models/hammer_small.glb");
  const hearthLightRef = useRef<THREE.PointLight | null>(null);
  const shimmerRef = useRef<THREE.Group | null>(null);

  // Animated hearth flicker + rising heat shimmer
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (hearthLightRef.current) {
      // Natural organic ember breathing & crackle flicker
      const flicker =
        Math.sin(t * 14) * 0.35 +
        Math.cos(t * 22) * 0.2 +
        Math.sin(t * 5.5) * 0.25;
      hearthLightRef.current.intensity = 3.6 + flicker;
    }

    if (shimmerRef.current) {
      shimmerRef.current.children.forEach((child, idx) => {
        const sprite = child as THREE.Mesh;
        sprite.position.y += 0.0035 + (idx % 3) * 0.001;
        sprite.position.x += Math.sin(t * 3 + idx) * 0.001;
        if (sprite.position.y > 0.8) {
          sprite.position.y = 0.0;
        }
        const mat = sprite.material as THREE.MeshBasicMaterial;
        if (mat) {
          mat.opacity = (1.0 - sprite.position.y / 0.8) * 0.18;
        }
      });
    }
  });

  return (
    <group>
      {/* 1. Coal Hearth Embers (bonfire_lit.glb) on left bench */}
      <group position={[-2.2, -0.38, -0.8]} scale={[0.55, 0.55, 0.55]}>
        <primitive object={bonfireGltf.scene} />
      </group>

      {/* Warm flickering coal point light with long soft workshop shadows */}
      <pointLight
        ref={hearthLightRef}
        position={[-2.2, 0.15, -0.8]}
        color="#FF480A"
        intensity={3.6}
        distance={5.5}
        decay={1.4}
      />

      {/* Faint rising heat shimmer sprites above hearth */}
      <group ref={shimmerRef} position={[-2.2, -0.2, -0.8]}>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={i}
            position={[
              (Math.random() - 0.5) * 0.3,
              (i / 8) * 0.8,
              (Math.random() - 0.5) * 0.3,
            ]}
          >
            <planeGeometry args={[0.18, 0.18]} />
            <meshBasicMaterial
              color="#FF8A3A"
              transparent
              opacity={0.15}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* 2. Small Bench Hammer (hammer_small.glb) resting naturally on bench */}
      <group
        position={[2.0, -0.37, 0.6]}
        rotation={[Math.PI / 2, 0, 0.42]}
        scale={[0.5, 0.5, 0.5]}
      >
        <primitive object={smallHammerGltf.scene} />
      </group>

      {/* 3. Blacksmith Cold Chisel tool near anvil horn */}
      <group
        position={[-1.3, -0.37, 0.68]}
        rotation={[0, 0.25, Math.PI / 2]}
      >
        {/* Hexagonal steel shaft */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.42, 6]} />
          <meshStandardMaterial
            color="#222530"
            roughness={0.35}
            metalness={0.92}
          />
        </mesh>
        {/* Ground cutting wedge */}
        <mesh position={[0, 0.23, 0]}>
          <coneGeometry args={[0.026, 0.06, 6]} />
          <meshStandardMaterial
            color="#3A3F50"
            roughness={0.18}
            metalness={0.96}
          />
        </mesh>
      </group>

      {/* 4. Hand-Forged Square-Shank Iron Nails */}
      {[
        { pos: [-0.95, -0.375, 0.82] as [number, number, number], rot: 0.6 },
        { pos: [-0.82, -0.375, 0.86] as [number, number, number], rot: -0.4 },
        { pos: [1.65, -0.375, 0.78] as [number, number, number], rot: 1.2 },
      ].map((nail, idx) => (
        <group key={idx} position={nail.pos} rotation={[0, nail.rot, 0]}>
          <mesh position={[0, 0.005, 0]}>
            <boxGeometry args={[0.012, 0.01, 0.09]} />
            <meshStandardMaterial
              color="#1B1D25"
              roughness={0.5}
              metalness={0.88}
            />
          </mesh>
          <mesh position={[0, 0.008, -0.045]}>
            <boxGeometry args={[0.022, 0.014, 0.018]} />
            <meshStandardMaterial
              color="#282B37"
              roughness={0.4}
              metalness={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* 5. Blacksmith Worn Leather / Oil Rag */}
      <group position={[2.1, -0.37, -0.7]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.012, 0]}>
          <boxGeometry args={[0.34, 0.025, 0.28]} />
          <meshStandardMaterial
            color="#1B1713"
            roughness={0.92}
            metalness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
}

// ===================================================================
// WORKPIECE & 8 STAMPED LETTERS ("MOAAZ ALI")
// Letters emerge as embossed relief in the hot metal per strike,
// then cool over ~2s to dark forged Damascus steel with faint ember veins.
// ===================================================================
function ForgedWorkpieceAndLetters({
  strikes,
  isCooling,
  gearMeshRef,
  workpieceJoltY,
}: {
  strikes: number;
  isCooling: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
  workpieceJoltY: number;
}) {
  const geometries = useMemo(() => createNameGeometries(), []);
  const barMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const hotLetterMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const cooledLetterMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const gearMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Dynamic heat breathing & cooling transition
  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // 1. Raw bar glow pulse
    if (barMatRef.current) {
      if (!isCooling) {
        const pulse = 1.0 + Math.sin(t * 4.0) * 0.12;
        barMatRef.current.emissiveIntensity = 2.4 * pulse;
      } else {
        // Cools down smoothly to dark forged steel
        barMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          barMatRef.current.emissiveIntensity,
          0.15,
          1.8,
          delta
        );
      }
    }

    // 2. Hot stamped letters incandescent flicker
    if (hotLetterMatRef.current) {
      const flicker = 1.0 + Math.sin(t * 8.0) * 0.15 + Math.cos(t * 16.0) * 0.1;
      hotLetterMatRef.current.emissiveIntensity = 3.2 * flicker;
    }

    // 3. Cooled letter veins
    if (cooledLetterMatRef.current && isCooling) {
      cooledLetterMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        cooledLetterMatRef.current.emissiveIntensity,
        0.35,
        1.5,
        delta
      );
    }

    // 4. Rotating Gear 'O'
    if (gearMeshRef.current && strikes >= 2) {
      gearMeshRef.current.rotation.z += delta * (isCooling ? 0.35 : 1.2);
    }
  });

  const letterScale = 0.23;

  return (
    <group position={[0.08, 0.035 + workpieceJoltY, 0]}>
      {/* 1. Forged Rectangular Hot Ingot resting solidly on anvil face */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.26, 0.065, 0.42]} />
        <meshStandardMaterial
          ref={barMatRef}
          color={isCooling ? "#181A22" : "#D43800"}
          emissive={isCooling ? "#FF4500" : "#FF3500"}
          emissiveIntensity={isCooling ? 0.2 : 2.4}
          roughness={isCooling ? 0.3 : 0.4}
          metalness={isCooling ? 0.92 : 0.55}
        />
      </mesh>

      {/* Slag crust chamfer around perimeter */}
      <mesh position={[0, 0.001, 0]}>
        <boxGeometry args={[2.28, 0.06, 0.44]} />
        <meshStandardMaterial
          color="#160803"
          roughness={0.88}
          metalness={0.2}
          transparent
          opacity={isCooling ? 0.2 : 0.4}
        />
      </mesh>

      {/* 2. Stamped Letters: 8 Letters of "MOAAZ ALI" */}
      {FORGE_LETTERS.map((slot, idx) => {
        const isStamped = strikes > idx;
        if (!isStamped) return null;

        if (slot.isGear) {
          // SEPARATE POLISHED GEAR 'O'
          return (
            <group
              key="gear_O"
              ref={gearMeshRef}
              position={[slot.x, 0.024, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[letterScale, letterScale, letterScale]}
            >
              {/* Recessed dark die bed */}
              <mesh position={[0, 0, -0.06]}>
                <circleGeometry args={[0.42, 32]} />
                <meshStandardMaterial
                  color="#0C0D12"
                  roughness={0.7}
                  metalness={0.8}
                />
              </mesh>

              {/* 8-Tooth Extruded Gear */}
              <mesh geometry={geometries.gearOGeom}>
                <meshStandardMaterial
                  ref={gearMatRef}
                  color={isCooling ? "#242834" : "#FF6A1F"}
                  roughness={0.18}
                  metalness={0.95}
                  emissive="#FF6A1F"
                  emissiveIntensity={isCooling ? 0.45 : 2.8}
                />
              </mesh>

              {/* Signature Orange Top Index Tooth */}
              <mesh position={[0, 0.34, 0.07]}>
                <boxGeometry args={[0.09, 0.1, 0.04]} />
                <meshStandardMaterial
                  color="#FF6A1F"
                  emissive="#FF6A1F"
                  emissiveIntensity={3.2}
                  roughness={0.15}
                />
              </mesh>
            </group>
          );
        }

        // Damascus Steel Letters ('M', 'A', 'Z', 'L', 'I')
        let geom: THREE.ExtrudeGeometry = geometries.mGeom;
        if (slot.char === "M") geom = geometries.mGeom;
        else if (slot.char === "A") geom = geometries.aGeom;
        else if (slot.char === "Z") geom = geometries.zGeom;
        else if (slot.char === "L") geom = geometries.lGeom;
        else if (slot.char === "I") geom = geometries.iGeom;

        return (
          <group
            key={slot.char + idx}
            position={[slot.x, 0.024, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[letterScale, letterScale, letterScale]}
          >
            {/* Dark indented die bed around letter */}
            <mesh position={[0, 0, -0.05]}>
              <planeGeometry args={[0.34, 0.42]} />
              <meshStandardMaterial
                color="#0A0B0E"
                roughness={0.8}
                metalness={0.75}
              />
            </mesh>

            {/* Embossed high-relief letterform */}
            <mesh geometry={geom}>
              <meshStandardMaterial
                ref={isCooling ? cooledLetterMatRef : hotLetterMatRef}
                color={isCooling ? "#181A22" : "#FF4A00"}
                roughness={isCooling ? 0.24 : 0.35}
                metalness={isCooling ? 0.94 : 0.65}
                emissive={isCooling ? "#FF4500" : "#FF3800"}
                emissiveIntensity={isCooling ? 0.35 : 3.0}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// ===================================================================
// POOLED 3D SPARK PARTICLE SYSTEM (Zero per-frame allocations)
// Emissive white-hot & incandescent orange sparks bouncing on impact
// ===================================================================
interface SparkData {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
  active: boolean;
}

const POOL_SIZE = 160;
const _dummySpark = new THREE.Object3D();

function PooledSparkSystem({
  triggerSparkX,
}: {
  triggerSparkX: number | null;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const flashPlaneRef = useRef<THREE.Mesh | null>(null);
  const contactLightRef = useRef<THREE.PointLight | null>(null);

  const particles = useMemo<SparkData[]>(() => {
    return Array.from({ length: POOL_SIZE }, () => ({
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(0, 0, 0),
      life: 0,
      maxLife: 0.35,
      scale: 0.03,
      color: new THREE.Color("#FFFFFF"),
      active: false,
    }));
  }, []);

  // Spawn spark burst on each impact
  useEffect(() => {
    if (triggerSparkX === null) return;

    if (contactLightRef.current) {
      contactLightRef.current.position.x = triggerSparkX;
      contactLightRef.current.intensity = 18.0;
    }

    if (flashPlaneRef.current) {
      const mat = flashPlaneRef.current.material as THREE.MeshBasicMaterial;
      if (mat) mat.opacity = 0.85;
    }

    // Activate 32 sparks from pool
    let spawned = 0;
    for (let i = 0; i < POOL_SIZE && spawned < 32; i++) {
      const p = particles[i];
      if (!p.active) {
        p.active = true;
        p.pos.set(
          triggerSparkX + (Math.random() - 0.5) * 0.12,
          0.06,
          (Math.random() - 0.5) * 0.15
        );
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.8 + Math.random() * 4.5;
        p.vel.set(
          Math.cos(angle) * speed,
          2.5 + Math.random() * 3.5,
          Math.sin(angle) * speed
        );
        p.life = 0;
        p.maxLife = 0.28 + Math.random() * 0.32;
        p.scale = 0.03 + Math.random() * 0.035;
        p.color.set(Math.random() > 0.45 ? "#FFFFFF" : "#FFA233");
        spawned++;
      }
    }
  }, [triggerSparkX, particles]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Fast flash dissolve (0.15s)
    if (flashPlaneRef.current) {
      const mat = flashPlaneRef.current.material as THREE.MeshBasicMaterial;
      if (mat && mat.opacity > 0) {
        mat.opacity = THREE.MathUtils.damp(mat.opacity, 0, 20, dt);
      }
    }

    // Dynamic contact point light fades smoothly
    if (contactLightRef.current) {
      contactLightRef.current.intensity = THREE.MathUtils.damp(
        contactLightRef.current.intensity,
        0,
        10,
        dt
      );
    }

    if (!meshRef.current) return;
    let activeSparks = 0;

    for (let i = 0; i < POOL_SIZE; i++) {
      const p = particles[i];
      if (p.active) {
        p.life += dt;
        const progress = p.life / p.maxLife;

        if (progress >= 1.0) {
          p.active = false;
          _dummySpark.position.set(0, -10, 0);
          _dummySpark.scale.set(0, 0, 0);
          _dummySpark.updateMatrix();
          meshRef.current.setMatrixAt(i, _dummySpark.matrix);
          continue;
        }

        activeSparks++;
        p.vel.y -= 14.0 * dt; // Gravity
        p.vel.x *= 0.93; // Air drag
        p.vel.z *= 0.93;
        p.pos.addScaledVector(p.vel, dt);

        const currentScale = p.scale * (1.0 - progress);
        _dummySpark.position.copy(p.pos);
        _dummySpark.scale.set(currentScale, currentScale, currentScale);
        _dummySpark.updateMatrix();

        meshRef.current.setMatrixAt(i, _dummySpark.matrix);
        meshRef.current.setColorAt(i, p.color);
      } else {
        _dummySpark.position.set(0, -10, 0);
        _dummySpark.scale.set(0, 0, 0);
        _dummySpark.updateMatrix();
        meshRef.current.setMatrixAt(i, _dummySpark.matrix);
      }
    }

    if (activeSparks > 0) {
      meshRef.current.instanceMatrix.needsUpdate = true;
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Dynamic contact point light */}
      <pointLight
        ref={contactLightRef}
        position={[0, 0.25, 0]}
        color="#FFF0DA"
        intensity={0}
        distance={4.5}
        decay={1.2}
      />

      {/* Optical flash plane */}
      <mesh
        ref={flashPlaneRef}
        position={[0, 0.08, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[3.2, 0.9]} />
        <meshBasicMaterial
          color="#FFF8EE"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Pooled Instanced Sparks */}
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, POOL_SIZE]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

// ===================================================================
// THE BLACKSMITH'S ARM & HAND HOLDING POLY HAVEN CROSS-PEIN HAMMER
// Heavy leather glove + forged iron bracer enters from bottom of frame,
// gripping the real photogrammetry hammer scan tightly.
// ===================================================================
function BlacksmithArmAndHammer({
  hammerArmRef,
}: {
  hammerArmRef: React.RefObject<THREE.Group | null>;
}) {
  const hammerGltf = useGLTF("/assets/cross_pein_hammer_1k.gltf");

  // Log bounding box to verify scale & frustum sanity
  useEffect(() => {
    if (hammerGltf?.scene) {
      const box = new THREE.Box3().setFromObject(hammerGltf.scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.log(
        "[PolyHaven Hammer BoundingBox] " +
          JSON.stringify({
            size: {
              width: +size.x.toFixed(3),
              height: +size.y.toFixed(3),
              depth: +size.z.toFixed(3),
            },
          })
      );
    }
  }, [hammerGltf]);

  return (
    <group ref={hammerArmRef} position={[0, 0.72, 0.45]}>
      {/* ========================================================= */}
      {/* 1. POLY HAVEN PHOTOGRAMMETRY CROSS-PEIN HAMMER            */}
      {/* Preserved with original PBR textures, no material flatten */}
      {/* ========================================================= */}
      <group
        position={[0, 0, -0.42]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[2.4, 2.4, 2.4]}
      >
        <primitive object={hammerGltf.scene} />
      </group>

      {/* ========================================================= */}
      {/* 2. BLACKSMITH'S GLOVED HAND & FOREARM BRACER              */}
      {/* ========================================================= */}
      <group position={[0, 0, 0]}>
        {/* Palm & Knuckle Glove Core wrapping hammer haft */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.16, 0.12, 0.22]} />
          <meshStandardMaterial
            color="#221811"
            roughness={0.78}
            metalness={0.12}
          />
        </mesh>

        {/* 4 Curled Leather Fingers (Index, Middle, Ring, Pinky) */}
        {[-0.055, -0.02, 0.02, 0.055].map((xOffset, idx) => (
          <group key={idx} position={[xOffset, -0.035, 0.01]}>
            <mesh position={[0, -0.02, -0.04]} rotation={[0.4, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.08, 12]} />
              <meshStandardMaterial
                color="#281C14"
                roughness={0.75}
                metalness={0.1}
              />
            </mesh>
            {/* Finger knuckle seam */}
            <mesh position={[0, 0.01, -0.03]}>
              <sphereGeometry args={[0.019, 8, 8]} />
              <meshStandardMaterial
                color="#1A120D"
                roughness={0.8}
                metalness={0.1}
              />
            </mesh>
          </group>
        ))}

        {/* Gloved Thumb locking grip over the top */}
        <mesh
          position={[-0.07, 0.065, -0.02]}
          rotation={[0.3, 0.2, -0.5]}
        >
          <cylinderGeometry args={[0.022, 0.022, 0.11, 12]} />
          <meshStandardMaterial
            color="#261A13"
            roughness={0.78}
            metalness={0.1}
          />
        </mesh>

        {/* Thick Heavy Leather Wrist Cuff */}
        <mesh position={[0, 0.03, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.085, 0.095, 0.12, 16]} />
          <meshStandardMaterial
            color="#1C140E"
            roughness={0.82}
            metalness={0.15}
          />
        </mesh>

        {/* Blacksmith's Forearm entering from bottom (+Z) */}
        <mesh position={[0, 0.06, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.13, 0.68, 16]} />
          <meshStandardMaterial
            color="#18110B"
            roughness={0.85}
            metalness={0.08}
          />
        </mesh>

        {/* Forged Iron Bracer Plate attached to dorsal forearm */}
        <group position={[0, 0.14, 0.48]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.15, 0.02, 0.44]} />
            <meshStandardMaterial
              color="#1B1E28"
              roughness={0.32}
              metalness={0.92}
            />
          </mesh>

          {/* Twin Leather Straps with Brass Buckles */}
          {[-0.14, 0.14].map((zPos, sIdx) => (
            <group key={sIdx} position={[0, 0, zPos]}>
              <mesh position={[0, -0.015, 0]}>
                <boxGeometry args={[0.165, 0.018, 0.035]} />
                <meshStandardMaterial
                  color="#2D1C13"
                  roughness={0.7}
                  metalness={0.2}
                />
              </mesh>
              {/* Brass Buckle Pin */}
              <mesh position={[0.075, 0.005, 0]}>
                <boxGeometry args={[0.02, 0.018, 0.02]} />
                <meshStandardMaterial
                  color="#C68A35"
                  roughness={0.25}
                  metalness={0.95}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

// Preload 3D models
useGLTF.preload("/assets/cross_pein_hammer_1k.gltf");
useGLTF.preload("/assets/models/bonfire_lit.glb");
useGLTF.preload("/assets/models/hammer_small.glb");

// ===================================================================
// 3D SCENE GRAPH
// ===================================================================
function ForgeSceneGraph({
  strikes,
  isCooling,
  gearMeshRef,
  hammerArmRef,
  triggerSparkX,
  workpieceJoltY,
  prefersReducedMotion,
}: {
  strikes: number;
  isCooling: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
  hammerArmRef: React.RefObject<THREE.Group | null>;
  triggerSparkX: number | null;
  workpieceJoltY: number;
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
      <TopDownBlacksmithCamera prefersReducedMotion={prefersReducedMotion} />

      {/* Cinematic Studio Lighting */}
      <ambientLight color="#12141C" intensity={0.55} />

      {/* Overhead Directional Key Light */}
      <directionalLight
        position={[0.3, 5.5, -0.2]}
        intensity={2.8}
        color="#FFA35C"
      />

      {/* Cool Rim Fill Light from workshop window */}
      <directionalLight
        position={[-3, 4, 2]}
        intensity={1.1}
        color="#6C829C"
      />

      <ModelErrorBoundary name="ForgeSceneGraph">
        <Suspense fallback={null}>
          {/* 1. Full Workbench Surface */}
          <WorkbenchSurface />

          {/* 2. London Pattern Cast Iron Anvil */}
          <LondonPatternAnvil />

          {/* 3. Coal Hearth, Shimmer, Chisel, Nails & Rag */}
          <WorkshopAccessories />

          {/* 4. Forged Workpiece & 8 Stamped Letters ("MOAAZ ALI") */}
          <ForgedWorkpieceAndLetters
            strikes={strikes}
            isCooling={isCooling}
            gearMeshRef={gearMeshRef}
            workpieceJoltY={workpieceJoltY}
          />

          {/* 5. Pooled 3D Sparks & Optical Flash */}
          <PooledSparkSystem triggerSparkX={triggerSparkX} />

          {/* 6. Blacksmith's Hand & Poly Haven Hammer */}
          <BlacksmithArmAndHammer hammerArmRef={hammerArmRef} />
        </Suspense>
      </ModelErrorBoundary>
    </Canvas>
  );
}

// ===================================================================
// MAIN EXPORT: THE FORGE INTRO COMPONENT
// ===================================================================
export default function ForgeIntro() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [openingBeat, setOpeningBeat] = useState<boolean>(true);
  const [strikes, setStrikes] = useState<number>(0);
  const [isCooling, setIsCooling] = useState<boolean>(false);
  const [hasFinished, setHasFinished] = useState<boolean>(false);
  const [triggerSparkX, setTriggerSparkX] = useState<number | null>(null);
  const [workpieceJoltY, setWorkpieceJoltY] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hammerArmRef = useRef<THREE.Group | null>(null);
  const gearMeshRef = useRef<THREE.Group | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const strikesRef = useRef<number>(0);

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

  // Mount check for SSR safety
  useEffect(() => {
    setMounted(true);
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

  // Fast-path Skip Action (available after 3 strikes or via Escape key)
  const handleSkip = useCallback(() => {
    if (hasFinished) return;
    setStrikes(8);
    strikesRef.current = 8;
    setIsCooling(true);
    playTokenSelectSound();

    setTimeout(() => {
      finishIntro();
    }, 1200);
  }, [hasFinished, finishIntro]);

  // STRIKE ACTION: Arm + Hammer slams down onto current letter
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished || isAnimatingRef.current) return;

    if (strikesRef.current >= 8) {
      finishIntro();
      return;
    }

    isAnimatingRef.current = true;
    const nextStrike = strikesRef.current + 1;
    const targetLetter = FORGE_LETTERS[nextStrike - 1];
    const targetX = targetLetter ? targetLetter.x : 0;

    if (hammerArmRef.current && !prefersReducedMotion) {
      const tl = gsap.timeline();

      // 1. Shift hand/hammer to target letter X position and slight wind-up lift
      tl.to(hammerArmRef.current.position, {
        x: targetX,
        y: 0.94,
        z: 0.38,
        duration: 0.08,
        ease: "power2.out",
      })
        // 2. SLAM DOWN vertically onto the hot bar
        .to(hammerArmRef.current.position, {
          y: 0.12,
          z: 0.42,
          duration: 0.11,
          ease: "power4.in",
          onComplete: () => {
            // =========================================================
            // IMPACT FRAME:
            // 1. Trigger pooled sparks from target letter position
            // 2. Workpiece jolts downward ~5mm
            // 3. Audio: Heavy crisp snap + metal impact thump
            // 4. Stamped letter emerges
            // 5. Screen shake (2-3px)
            // =========================================================
            setTriggerSparkX(targetX);
            setStrikes(nextStrike);
            strikesRef.current = nextStrike;
            forgeState.setStrikes(nextStrike);

            playFocusSnapSound(0.95);
            playClickSound();

            // Workpiece jolt
            setWorkpieceJoltY(-0.007);
            setTimeout(() => setWorkpieceJoltY(0), 70);

            // 2D Screen Embers + 2-3px Shake
            if (typeof window !== "undefined") {
              burstSparks(
                window.innerWidth / 2 + targetX * 120,
                window.innerHeight * 0.48,
                24
              );
            }

            if (containerRef.current) {
              gsap.fromTo(
                containerRef.current,
                {
                  x: (Math.random() - 0.5) * 5,
                  y: (Math.random() - 0.5) * 5,
                },
                { x: 0, y: 0, duration: 0.12, ease: "power2.out" }
              );
            }

            // If 8th strike: initiate 2s cooling beat
            if (nextStrike >= 8) {
              setTimeout(() => {
                setIsCooling(true);
                playTokenSelectSound();
                setTimeout(() => {
                  finishIntro();
                }, 2200);
              }, 400);
            }
          },
        })
        // 3. Sharp elastic rebound
        .to(hammerArmRef.current.position, {
          y: 0.38,
          duration: 0.06,
          ease: "power2.out",
        })
        // 4. Retract back to ready pose
        .to(hammerArmRef.current.position, {
          y: 0.72,
          z: 0.45,
          duration: 0.16,
          ease: "power2.inOut",
          onComplete: () => {
            isAnimatingRef.current = false;
            setTriggerSparkX(null);
          },
        });
    } else {
      // Reduced motion: instantaneous impact
      setTriggerSparkX(targetX);
      setStrikes(nextStrike);
      strikesRef.current = nextStrike;
      forgeState.setStrikes(nextStrike);
      playFocusSnapSound(0.95);

      if (nextStrike >= 8) {
        setIsCooling(true);
        playTokenSelectSound();
        setTimeout(() => finishIntro(), 1500);
      } else {
        isAnimatingRef.current = false;
      }
    }
  }, [openingBeat, hasFinished, prefersReducedMotion, finishIntro]);

  // Keyboard controls: Space / Enter to strike, Escape to skip after 3 strikes
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleStrike();
      } else if (e.code === "Escape" || e.key === "Escape") {
        if (strikesRef.current >= 3) {
          e.preventDefault();
          handleSkip();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleStrike, handleSkip]);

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
        backgroundColor: "#08090C",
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
          backgroundColor: "#08090C",
          zIndex: 20,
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
          <span style={{ color: "var(--ember)", fontWeight: 600 }}>
            Moaaz Ali
          </span>{" "}
          — Built strike by strike.
        </p>
      </div>

      {/* ========================================================= */}
      {/* 3D SCENE (Anvil, Workbench, Hand + Hammer, Workpiece)     */}
      {/* ========================================================= */}
      <ForgeSceneGraph
        strikes={strikes}
        isCooling={isCooling}
        gearMeshRef={gearMeshRef}
        hammerArmRef={hammerArmRef}
        triggerSparkX={triggerSparkX}
        workpieceJoltY={workpieceJoltY}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* ========================================================= */}
      {/* 2D HUD OVERLAY (Strike Prompt, 8 Pips, Skip Button)       */}
      {/* ========================================================= */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(24px, 5vh, 44px)",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* Strike Status Prompt */}
        <div
          style={{
            fontFamily: "monospace",
            fontSize: "clamp(12px, 1.8vw, 14px)",
            color: "#FFFFFF",
            letterSpacing: "2px",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textShadow: "0 2px 10px rgba(0,0,0,0.85)",
          }}
        >
          {strikes < 8 ? (
            <>
              <span>Click / Tap or Space to Strike</span>
              <span
                style={{
                  color: "var(--ember)",
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: "3px",
                  background: "rgba(255, 106, 31, 0.15)",
                  border: "1px solid rgba(255, 106, 31, 0.35)",
                }}
              >
                [{strikes}/8]
              </span>
            </>
          ) : (
            <span
              style={{
                color: isCooling ? "#9EA5B4" : "var(--ember)",
                fontWeight: 600,
                letterSpacing: "2.5px",
              }}
            >
              {isCooling ? "Forged & Cooled · Entering Workshop..." : "Maker's Mark Forged"}
            </span>
          )}
        </div>

        {/* 8 Industrial Strike Pips */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
          {FORGE_LETTERS.map((slot, i) => {
            const isDone = strikes > i;
            return (
              <div
                key={i}
                style={{
                  width: slot.isGear ? "12px" : "8px",
                  height: slot.isGear ? "12px" : "8px",
                  borderRadius: slot.isGear ? "50%" : "2px",
                  backgroundColor: isDone
                    ? isCooling
                      ? "#3C4252"
                      : "#FF6A1F"
                    : "rgba(255,255,255,0.12)",
                  border: isDone
                    ? slot.isGear
                      ? "1px solid #FF6A1F"
                      : "none"
                    : "1px solid rgba(255,255,255,0.18)",
                  boxShadow:
                    isDone && !isCooling
                      ? "0 0 8px rgba(255,106,31,0.8)"
                      : "none",
                  transition: "all 0.25s ease-out",
                }}
              />
            );
          })}
        </div>

        {/* Skip Button (unlocked after 3 strikes) */}
        {strikes >= 3 && strikes < 8 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSkip();
            }}
            style={{
              pointerEvents: "auto",
              marginTop: "4px",
              background: "rgba(18, 20, 26, 0.85)",
              border: "1px solid rgba(255, 106, 31, 0.4)",
              color: "var(--text-dim)",
              fontFamily: "monospace",
              fontSize: "11px",
              letterSpacing: "1.8px",
              textTransform: "uppercase",
              padding: "6px 14px",
              borderRadius: "4px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#FFFFFF";
              e.currentTarget.style.borderColor = "var(--ember)";
              e.currentTarget.style.background = "rgba(255, 106, 31, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-dim)";
              e.currentTarget.style.borderColor = "rgba(255, 106, 31, 0.4)";
              e.currentTarget.style.background = "rgba(18, 20, 26, 0.85)";
            }}
          >
            Skip to Workshop [ESC]
          </button>
        )}
      </div>
    </div>
  );
}
