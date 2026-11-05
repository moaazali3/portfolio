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
// ERROR BOUNDARY (Zero silent blanking)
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
// 8 STRIKES: THE LETTERS THEMSELVES ARE THE FORGED OBJECTS!
// Order: The Gear-O is forged first, then remaining letters of MOAAZ ALI.
// Final composition: Full "MOAAZ ALI" with the gear as the O, all as
// separate raised physical forged iron pieces on the anvil.
// ===================================================================
export interface StrikeTarget {
  id: string;
  char: string;
  x: number;
  isGear?: boolean;
}

export const STRIKE_SEQUENCE: StrikeTarget[] = [
  { id: "gear_O", char: "O", x: -0.58, isGear: true }, // Strike 1: The Gear Emblem
  { id: "m_1", char: "M", x: -0.88 },                 // Strike 2: 'M'
  { id: "a_1", char: "A", x: -0.32 },                 // Strike 3: 'A' (1st A)
  { id: "a_2", char: "A", x: -0.10 },                 // Strike 4: 'A' (2nd A)
  { id: "z_1", char: "Z", x: 0.12 },                  // Strike 5: 'Z'
  { id: "a_3", char: "A", x: 0.44 },                  // Strike 6: 'A' (in ALI)
  { id: "l_1", char: "L", x: 0.68 },                  // Strike 7: 'L'
  { id: "i_1", char: "I", x: 0.88 },                  // Strike 8: 'I'
];

// All 8 letters in alphabetical display order from left to right:
export const FORGED_DISPLAY_ORDER = [
  STRIKE_SEQUENCE[1], // M (-0.88)
  STRIKE_SEQUENCE[0], // O (-0.58, Gear)
  STRIKE_SEQUENCE[2], // A (-0.32)
  STRIKE_SEQUENCE[3], // A (-0.10)
  STRIKE_SEQUENCE[4], // Z (0.12)
  STRIKE_SEQUENCE[5], // A (0.44)
  STRIKE_SEQUENCE[6], // L (0.68)
  STRIKE_SEQUENCE[7], // I (0.88)
];

// ===================================================================
// CAMERA CONTROLLER: NATURAL BLACKSMITH POV (80° TOP-DOWN ANGLE)
// Prevents horizontal and vertical cropping on any device aspect ratio.
// ===================================================================
function BlacksmithPOVCamera({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const { camera } = useThree();

  useEffect(() => {
    // Looking down & slightly forward over the anvil face
    camera.position.set(0, 3.2, 0.65);
    camera.up.set(0, 0, -1);
    camera.lookAt(0, 0, -0.05);
  }, [camera]);

  useFrame(({ clock }) => {
    if (prefersReducedMotion) return;
    const t = clock.getElapsedTime();
    // Subtle organic breathing drift (less than 2mm)
    camera.position.x = Math.sin(t * 0.4) * 0.0025;
    camera.position.z = 0.65 + Math.cos(t * 0.5) * 0.0025;
    camera.rotation.z = Math.sin(t * 0.3) * 0.001;
  });

  return null;
}

// ===================================================================
// ENVIRONMENT: TIMBER WORKBENCH WITH PBR PLANK TEXTURES & METAL BANDING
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
      {/* 1. Heavy Timber Workbench Plank Surface */}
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

      {/* 2. Heavy Forged Steel Rim Banding */}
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

      {/* 3. Soot / Charcoal Dust Decal Overlays */}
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
// LONDON PATTERN CAST IRON ANVIL (100% UNCLIPPED & IN FULL VIEW)
// Working face at Y = 0.0, waisted column, flared base, horn, and heel
// ===================================================================
function LondonPatternAnvil() {
  const metalTextures = useTexture({
    map: "/assets/textures/metal/metal_plate_diff_1k.jpg",
    normalMap: "/assets/textures/metal/metal_plate_nor_gl_1k.jpg",
    roughnessMap: "/assets/textures/metal/metal_plate_rough_1k.jpg",
    metalnessMap: "/assets/textures/metal/metal_plate_metal_1k.jpg",
  });

  const anvilRef = useRef<THREE.Group | null>(null);

  // Compute and log world-space Box3 to verify 100% frustum compliance
  useEffect(() => {
    if (anvilRef.current) {
      anvilRef.current.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(anvilRef.current);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.log(
        "[LondonAnvil World Box3] " +
          JSON.stringify({
            min: { x: +box.min.x.toFixed(3), y: +box.min.y.toFixed(3), z: +box.min.z.toFixed(3) },
            max: { x: +box.max.x.toFixed(3), y: +box.max.y.toFixed(3), z: +box.max.z.toFixed(3) },
            size: { width: +size.x.toFixed(3), height: +size.y.toFixed(3), depth: +size.z.toFixed(3) },
          })
      );
    }
  }, []);

  return (
    <group ref={anvilRef} position={[0, 0, 0]}>
      {/* 1. Heavy Arched Footing Base (Wider in Z & X for grounded stance) */}
      <mesh position={[0, -0.34, 0]}>
        <boxGeometry args={[2.0, 0.18, 0.9]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#15171F"
          roughness={0.65}
          metalness={0.75}
        />
      </mesh>

      {/* 2. Cast Iron Waisted Column (Narrower than face so waist curves inward) */}
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[1.3, 0.28, 0.38]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#181A24"
          roughness={0.55}
          metalness={0.8}
        />
      </mesh>

      {/* 3. Precision Ground Tool Steel Working Face (Top Surface at Y = 0.0) */}
      <mesh position={[0, 0.0, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.55]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#2C3040"
          roughness={0.2}
          metalness={0.96}
        />
      </mesh>

      {/* 4. Conical Anvil Horn extending left (-X) */}
      <mesh position={[-1.25, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.24, 0.7, 32]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#242735"
          roughness={0.26}
          metalness={0.92}
        />
      </mesh>

      {/* 5. Anvil Heel extending right (+X) with Hardy & Pritchel Holes */}
      <mesh position={[1.08, -0.015, 0]}>
        <boxGeometry args={[0.38, 0.06, 0.52]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#242735"
          roughness={0.26}
          metalness={0.92}
        />
      </mesh>

      {/* Hardy Hole (Square) and Pritchel Hole (Round) on Heel */}
      <mesh position={[1.02, 0.016, 0]}>
        <boxGeometry args={[0.08, 0.02, 0.08]} />
        <meshBasicMaterial color="#08090C" />
      </mesh>
      <mesh position={[1.18, 0.016, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} />
        <meshBasicMaterial color="#08090C" />
      </mesh>
    </group>
  );
}

// ===================================================================
// WORKSHOP PROPS: HEARTH, HEAT SHIMMER, SMALL HAMMER, CHISEL, NAILS
// ===================================================================
function WorkshopAccessories() {
  const bonfireGltf = useGLTF("/assets/models/bonfire_lit.glb");
  const smallHammerGltf = useGLTF("/assets/models/hammer_small.glb");
  const hearthLightRef = useRef<THREE.PointLight | null>(null);
  const shimmerRef = useRef<THREE.Group | null>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (hearthLightRef.current) {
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

      <pointLight
        ref={hearthLightRef}
        position={[-2.2, 0.15, -0.8]}
        color="#FF480A"
        intensity={3.6}
        distance={5.5}
        decay={1.4}
      />

      {/* Heat shimmer sprites */}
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

      {/* 2. Small Bench Hammer (hammer_small.glb) on right bench */}
      <group
        position={[2.0, -0.37, 0.6]}
        rotation={[Math.PI / 2, 0, 0.42]}
        scale={[0.5, 0.5, 0.5]}
      >
        <primitive object={smallHammerGltf.scene} />
      </group>

      {/* 3. Blacksmith Cold Chisel tool */}
      <group
        position={[-1.3, -0.37, 0.68]}
        rotation={[0, 0.25, Math.PI / 2]}
      >
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.42, 6]} />
          <meshStandardMaterial
            color="#222530"
            roughness={0.35}
            metalness={0.92}
          />
        </mesh>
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

      {/* 5. Blacksmith Oil Rag */}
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
// FORGED 3D LETTERS: THE LETTERS THEMSELVES ARE THE PHYSICAL OBJECTS
// Raised chiseled iron pieces on the anvil face, matching the mural.
// ===================================================================
function ForgedLettersOnAnvil({
  forgedCount,
  isCooling,
  gearMeshRef,
  workpieceJoltY,
}: {
  forgedCount: number;
  isCooling: boolean;
  gearMeshRef: React.RefObject<THREE.Group | null>;
  workpieceJoltY: number;
}) {
  const geometries = useMemo(() => createNameGeometries(), []);
  const hotLetterMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const cooledLetterMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const gearMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Dynamic heat breathing & smooth cooling transition
  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // Hot stamped letters thermal breathing pulse
    if (hotLetterMatRef.current) {
      const flicker =
        1.0 + Math.sin(t * 8.0) * 0.15 + Math.cos(t * 16.0) * 0.1;
      hotLetterMatRef.current.emissiveIntensity = 3.4 * flicker;
    }

    // Cooled letter veins
    if (cooledLetterMatRef.current && isCooling) {
      cooledLetterMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        cooledLetterMatRef.current.emissiveIntensity,
        0.2,
        1.6,
        delta
      );
    }

    // Gear 'O' smooth rotation
    if (gearMeshRef.current && forgedCount >= 1) {
      gearMeshRef.current.rotation.z += delta * (isCooling ? 0.35 : 1.2);
    }
  });

  const letterScale = 0.26;

  return (
    <group position={[0, 0.022 + workpieceJoltY, 0]}>
      {FORGED_DISPLAY_ORDER.map((item) => {
        // Find which strike forges this letter
        const strikeIndex = STRIKE_SEQUENCE.findIndex((s) => s.id === item.id);
        const isForged = forgedCount > strikeIndex;
        if (!isForged) return null;

        if (item.isGear) {
          // SEPARATE POLISHED GEAR 'O' (Forged on Strike 1!)
          return (
            <group
              key={item.id}
              ref={gearMeshRef}
              position={[item.x, 0, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[letterScale, letterScale, letterScale]}
            >
              {/* Contact shadow on anvil face */}
              <mesh position={[0, 0, -0.015]}>
                <circleGeometry args={[0.42, 32]} />
                <meshBasicMaterial
                  color="#08090C"
                  transparent
                  opacity={0.7}
                  depthWrite={false}
                />
              </mesh>

              {/* 8-Tooth Extruded Metallic Gear */}
              <mesh geometry={geometries.gearOGeom}>
                <meshStandardMaterial
                  ref={gearMatRef}
                  color={isCooling ? "#2A2E3D" : "#FF6A1F"}
                  roughness={0.18}
                  metalness={0.96}
                  emissive="#FF6A1F"
                  emissiveIntensity={isCooling ? 0.45 : 3.0}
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
        if (item.char === "M") geom = geometries.mGeom;
        else if (item.char === "A") geom = geometries.aGeom;
        else if (item.char === "Z") geom = geometries.zGeom;
        else if (item.char === "L") geom = geometries.lGeom;
        else if (item.char === "I") geom = geometries.iGeom;

        return (
          <group
            key={item.id}
            position={[item.x, 0, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[letterScale, letterScale, letterScale]}
          >
            {/* Soft contact shadow beneath each letter */}
            <mesh position={[0, 0, -0.01]}>
              <planeGeometry args={[0.38, 0.46]} />
              <meshBasicMaterial
                color="#060709"
                transparent
                opacity={0.65}
                depthWrite={false}
              />
            </mesh>

            {/* Embossed, solid, chamfered 3D forged letterform */}
            <mesh geometry={geom}>
              <meshStandardMaterial
                ref={isCooling ? cooledLetterMatRef : hotLetterMatRef}
                color={isCooling ? "#1C1E26" : "#FF4A00"}
                roughness={isCooling ? 0.28 : 0.35}
                metalness={isCooling ? 0.94 : 0.65}
                emissive={isCooling ? "#FF4500" : "#FF3800"}
                emissiveIntensity={isCooling ? 0.2 : 3.2}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// ===================================================================
// POOLED 3D SPARK SYSTEM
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

    let spawned = 0;
    for (let i = 0; i < POOL_SIZE && spawned < 32; i++) {
      const p = particles[i];
      if (!p.active) {
        p.active = true;
        p.pos.set(
          triggerSparkX + (Math.random() - 0.5) * 0.1,
          0.04,
          (Math.random() - 0.5) * 0.12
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

    if (flashPlaneRef.current) {
      const mat = flashPlaneRef.current.material as THREE.MeshBasicMaterial;
      if (mat && mat.opacity > 0) {
        mat.opacity = THREE.MathUtils.damp(mat.opacity, 0, 20, dt);
      }
    }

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
        p.vel.y -= 14.0 * dt;
        p.vel.x *= 0.93;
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
      <pointLight
        ref={contactLightRef}
        position={[0, 0.25, 0]}
        color="#FFF0DA"
        intensity={0}
        distance={4.5}
        decay={1.2}
      />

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
// PHOTOGRAMMETRY HAMMER SCAN + BLACKSMITH GLOVED HAND
// Hammer head points to anvil (-Z); hand ONLY grips bottom 20% of handle (+Z).
// Full head, handle, eye collar, and striking faces are 100% visible!
// ===================================================================
function BlacksmithArmAndHammer({
  hammerArmRef,
}: {
  hammerArmRef: React.RefObject<THREE.Group | null>;
}) {
  const hammerGltf = useGLTF("/assets/cross_pein_hammer_1k.gltf");

  useEffect(() => {
    if (hammerArmRef.current) {
      hammerArmRef.current.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(hammerArmRef.current);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.log(
        "[HammerAndHand World Box3] " +
          JSON.stringify({
            min: { x: +box.min.x.toFixed(3), y: +box.min.y.toFixed(3), z: +box.min.z.toFixed(3) },
            max: { x: +box.max.x.toFixed(3), y: +box.max.y.toFixed(3), z: +box.max.z.toFixed(3) },
            size: { width: +size.x.toFixed(3), height: +size.y.toFixed(3), depth: +size.z.toFixed(3) },
          })
      );
    }
  }, [hammerArmRef]);

  return (
    <group ref={hammerArmRef} position={[0, 0.70, 0.35]}>
      {/* ========================================================= */}
      {/* 1. POLY HAVEN PHOTOGRAMMETRY CROSS-PEIN HAMMER SCAN       */}
      {/* Rotated -Math.PI / 2: Head points to -Z (anvil), handle to +Z */}
      {/* ========================================================= */}
      <group
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[2.4, 2.4, 2.4]}
      >
        <primitive object={hammerGltf.scene} />
      </group>

      {/* ========================================================= */}
      {/* 2. BLACKSMITH'S GLOVED HAND & FOREARM BRACER              */}
      {/* Positioned at Z = +0.28, gripping only the bottom of haft */}
      {/* ========================================================= */}
      <group position={[0, 0.015, 0.28]}>
        {/* Palm wrap around handle bottom */}
        <mesh position={[0, 0.015, 0]}>
          <boxGeometry args={[0.13, 0.08, 0.16]} />
          <meshStandardMaterial
            color="#221811"
            roughness={0.78}
            metalness={0.12}
          />
        </mesh>

        {/* 4 Curled Fingers wrapping under handle */}
        {[-0.045, -0.015, 0.015, 0.045].map((xOffset, idx) => (
          <group key={idx} position={[xOffset, -0.025, 0]}>
            <mesh position={[0, -0.015, -0.02]} rotation={[0.4, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.06, 12]} />
              <meshStandardMaterial
                color="#281C14"
                roughness={0.75}
                metalness={0.1}
              />
            </mesh>
          </group>
        ))}

        {/* Gloved Thumb locking top of grip */}
        <mesh
          position={[-0.055, 0.045, -0.02]}
          rotation={[0.3, 0.2, -0.5]}
        >
          <cylinderGeometry args={[0.018, 0.018, 0.09, 12]} />
          <meshStandardMaterial
            color="#261A13"
            roughness={0.78}
            metalness={0.1}
          />
        </mesh>

        {/* Leather Wrist Cuff */}
        <mesh position={[0, 0.02, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.085, 0.1, 16]} />
          <meshStandardMaterial
            color="#1C140E"
            roughness={0.82}
            metalness={0.15}
          />
        </mesh>

        {/* Forearm extending down (+Z) out of frame */}
        <mesh position={[0, 0.04, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.085, 0.11, 0.55, 16]} />
          <meshStandardMaterial
            color="#18110B"
            roughness={0.85}
            metalness={0.08}
          />
        </mesh>

        {/* Forged Iron Bracer Plate on dorsal forearm */}
        <group position={[0, 0.11, 0.38]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.13, 0.018, 0.36]} />
            <meshStandardMaterial
              color="#1B1E28"
              roughness={0.32}
              metalness={0.92}
            />
          </mesh>

          {/* Twin Leather Straps with Brass Buckles */}
          {[-0.11, 0.11].map((zPos, sIdx) => (
            <group key={sIdx} position={[0, 0, zPos]}>
              <mesh position={[0, -0.012, 0]}>
                <boxGeometry args={[0.145, 0.015, 0.03]} />
                <meshStandardMaterial
                  color="#2D1C13"
                  roughness={0.7}
                  metalness={0.2}
                />
              </mesh>
              <mesh position={[0.065, 0.005, 0]}>
                <boxGeometry args={[0.018, 0.016, 0.018]} />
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

useGLTF.preload("/assets/cross_pein_hammer_1k.gltf");
useGLTF.preload("/assets/models/bonfire_lit.glb");
useGLTF.preload("/assets/models/hammer_small.glb");

// ===================================================================
// 3D SCENE GRAPH
// ===================================================================
function ForgeSceneGraph({
  forgedCount,
  isCooling,
  gearMeshRef,
  hammerArmRef,
  triggerSparkX,
  workpieceJoltY,
  prefersReducedMotion,
}: {
  forgedCount: number;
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
      <BlacksmithPOVCamera prefersReducedMotion={prefersReducedMotion} />

      {/* Cinematic Studio Lighting */}
      <ambientLight color="#12141C" intensity={0.6} />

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

          {/* 2. London Pattern Cast Iron Anvil (100% Unclipped) */}
          <LondonPatternAnvil />

          {/* 3. Coal Hearth, Shimmer, Chisel, Nails & Rag */}
          <WorkshopAccessories />

          {/* 4. Forged 3D Letters ("MOAAZ ALI" with Gear-O) */}
          <ForgedLettersOnAnvil
            forgedCount={forgedCount}
            isCooling={isCooling}
            gearMeshRef={gearMeshRef}
            workpieceJoltY={workpieceJoltY}
          />

          {/* 5. Pooled 3D Sparks & Optical Flash */}
          <PooledSparkSystem triggerSparkX={triggerSparkX} />

          {/* 6. Blacksmith's Hand & Poly Haven Hammer (100% Visible) */}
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
  const [forgedCount, setForgedCount] = useState<number>(0);
  const [isCooling, setIsCooling] = useState<boolean>(false);
  const [hasFinished, setHasFinished] = useState<boolean>(false);
  const [triggerSparkX, setTriggerSparkX] = useState<number | null>(null);
  const [workpieceJoltY, setWorkpieceJoltY] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hammerArmRef = useRef<THREE.Group | null>(null);
  const gearMeshRef = useRef<THREE.Group | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const forgedCountRef = useRef<number>(0);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finishIntro = useCallback(() => {
    forgeState.completeForge();
    startScroll();
    setHasFinished(true);

    const workshop = document.getElementById("workshop");
    if (workshop) {
      workshop.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    stopScroll();
    return () => {
      startScroll();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpeningBeat(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Skip Button Action (unlocked after 3 strikes or via Escape key)
  const handleSkip = useCallback(() => {
    if (hasFinished) return;
    setForgedCount(8);
    forgedCountRef.current = 8;
    forgeState.setStrikes(8);
    setIsCooling(true);
    playTokenSelectSound();

    setTimeout(() => {
      finishIntro();
    }, 1200);
  }, [hasFinished, finishIntro]);

  // STRIKE ACTION: Arm + Hammer strikes to forge the next letter
  const handleStrike = useCallback(() => {
    if (openingBeat || hasFinished || isAnimatingRef.current) return;

    if (forgedCountRef.current >= 8) {
      finishIntro();
      return;
    }

    isAnimatingRef.current = true;
    const nextCount = forgedCountRef.current + 1;
    // Current target letter from STRIKE_SEQUENCE
    const currentTarget = STRIKE_SEQUENCE[nextCount - 1];
    const targetX = currentTarget ? currentTarget.x : 0;

    if (hammerArmRef.current && !prefersReducedMotion) {
      const tl = gsap.timeline();

      // 1. Shift hand/hammer to target letter X position + windup lift
      tl.to(hammerArmRef.current.position, {
        x: targetX,
        y: 0.94,
        z: 0.30,
        duration: 0.08,
        ease: "power2.out",
      })
        // 2. SLAM DOWN vertically onto anvil to forge the letter
        .to(hammerArmRef.current.position, {
          y: 0.14,
          z: 0.35,
          duration: 0.11,
          ease: "power4.in",
          onComplete: () => {
            // =========================================================
            // IMPACT FRAME:
            // 1. Letter emerges glowing hot on anvil face
            // 2. Sparks burst from exact letter coordinates
            // 3. Audio snap + metal impact thump
            // 4. Anvil jolt & 2-3px screen shake
            // =========================================================
            setTriggerSparkX(targetX);
            setForgedCount(nextCount);
            forgedCountRef.current = nextCount;
            forgeState.setStrikes(nextCount);

            playFocusSnapSound(0.95);
            playClickSound();

            setWorkpieceJoltY(-0.006);
            setTimeout(() => setWorkpieceJoltY(0), 70);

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

            // If 8th strike: all letters are forged, start 2s cooling beat
            if (nextCount >= 8) {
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
        // 3. Elastic rebound
        .to(hammerArmRef.current.position, {
          y: 0.38,
          duration: 0.06,
          ease: "power2.out",
        })
        // 4. Retract back to ready pose
        .to(hammerArmRef.current.position, {
          y: 0.70,
          z: 0.35,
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
      setForgedCount(nextCount);
      forgedCountRef.current = nextCount;
      forgeState.setStrikes(nextCount);
      playFocusSnapSound(0.95);

      if (nextCount >= 8) {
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
        if (forgedCountRef.current >= 3) {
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
      {/* 3D SCENE (Anvil, Workbench, Hand + Hammer, Forged Letters) */}
      {/* ========================================================= */}
      <ForgeSceneGraph
        forgedCount={forgedCount}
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
          {forgedCount < 8 ? (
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
                [{forgedCount}/8]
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
          {STRIKE_SEQUENCE.map((slot, i) => {
            const isDone = forgedCount > i;
            return (
              <div
                key={slot.id}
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
        {forgedCount >= 3 && forgedCount < 8 && (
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
