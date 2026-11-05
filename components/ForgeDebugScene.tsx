"use client";

import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";

// ===================================================================
// STEP 5: ERROR BOUNDARY
// ===================================================================
interface ErrorBoundaryProps {
  children: ReactNode;
  name?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ModelErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`[ModelErrorBoundary:${this.props.name || "Default"}]`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

// ===================================================================
// 1. HERO HAMMER (Poly Haven Cross-Pein Hammer)
// ===================================================================
export function HeroHammerModel({ position = [0, 0.4, 0], scale = 2.5 }: { position?: [number, number, number]; scale?: number }) {
  const gltf = useGLTF("/assets/cross_pein_hammer_1k.gltf");
  const groupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    if (gltf?.scene) {
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.log("[HeroHammer Dimensions] " + JSON.stringify({
        min: { x: +box.min.x.toFixed(3), y: +box.min.y.toFixed(3), z: +box.min.z.toFixed(3) },
        max: { x: +box.max.x.toFixed(3), y: +box.max.y.toFixed(3), z: +box.max.z.toFixed(3) },
        size: { width: +size.x.toFixed(3), height: +size.y.toFixed(3), depth: +size.z.toFixed(3) }
      }));
    }
  }, [gltf]);

  return (
    <group ref={groupRef} position={position} scale={[scale, scale, scale]}>
      <primitive object={gltf.scene} />
    </group>
  );
}

// ===================================================================
// 2. TEXTURED LONDON ANVIL BASE
// ===================================================================
export function TexturedAnvilBase() {
  const metalTextures = useTexture({
    map: "/assets/textures/metal/metal_plate_diff_1k.jpg",
    normalMap: "/assets/textures/metal/metal_plate_nor_gl_1k.jpg",
    roughnessMap: "/assets/textures/metal/metal_plate_rough_1k.jpg",
    metalnessMap: "/assets/textures/metal/metal_plate_metal_1k.jpg",
  });

  const woodTextures = useTexture({
    map: "/assets/textures/wood/dark_wooden_planks_diff_1k.jpg",
    normalMap: "/assets/textures/wood/dark_wooden_planks_nor_gl_1k.jpg",
    roughnessMap: "/assets/textures/wood/dark_wooden_planks_rough_1k.jpg",
  });

  useEffect(() => {
    [metalTextures.map, metalTextures.normalMap, metalTextures.roughnessMap, metalTextures.metalnessMap].forEach(t => {
      if (t) {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(2, 2);
      }
    });
    [woodTextures.map, woodTextures.normalMap, woodTextures.roughnessMap].forEach(t => {
      if (t) {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(3, 3);
      }
    });
  }, [metalTextures, woodTextures]);

  return (
    <group position={[0, 0, 0]}>
      {/* Workbench top face below anvil: Y = -0.4 */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[10, 0.5, 6]} />
        <meshStandardMaterial
          map={woodTextures.map}
          normalMap={woodTextures.normalMap}
          roughnessMap={woodTextures.roughnessMap}
          roughness={0.85}
        />
      </mesh>

      {/* Cast iron anvil base footing */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[2.8, 0.16, 1.2]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#1E2028"
          roughness={0.4}
          metalness={0.9}
        />
      </mesh>

      {/* Waisted column */}
      <mesh position={[0, -0.16, 0]}>
        <boxGeometry args={[2.0, 0.22, 0.65]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#1C1E26"
          roughness={0.4}
          metalness={0.9}
        />
      </mesh>

      {/* Working Face: TOP SURFACE PRECISELY AT Y = 0.0 */}
      <mesh position={[0.08, 0.0, 0]}>
        <boxGeometry args={[2.2, 0.02, 0.7]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#2A2E3D"
          roughness={0.25}
          metalness={0.95}
        />
      </mesh>

      {/* Anvil Horn extending -X */}
      <mesh position={[-1.4, -0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.3, 0.85, 32]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#252834"
          roughness={0.3}
          metalness={0.9}
        />
      </mesh>

      {/* Anvil Heel extending +X */}
      <mesh position={[1.3, -0.015, 0]}>
        <boxGeometry args={[0.42, 0.05, 0.65]} />
        <meshStandardMaterial
          map={metalTextures.map}
          normalMap={metalTextures.normalMap}
          roughnessMap={metalTextures.roughnessMap}
          metalnessMap={metalTextures.metalnessMap}
          color="#252834"
          roughness={0.3}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

// ===================================================================
// 3. BONFIRE / HEARTH EMBERS (Quaternius)
// ===================================================================
export function BonfireModel({ position = [-2.2, -0.38, -0.8], scale = 0.55 }: { position?: [number, number, number]; scale?: number }) {
  const gltf = useGLTF("/assets/models/bonfire_lit.glb");

  useEffect(() => {
    if (gltf?.scene) {
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.log("[Bonfire Dimensions] " + JSON.stringify({
        min: { x: +box.min.x.toFixed(3), y: +box.min.y.toFixed(3), z: +box.min.z.toFixed(3) },
        max: { x: +box.max.x.toFixed(3), y: +box.max.y.toFixed(3), z: +box.max.z.toFixed(3) },
        size: { width: +size.x.toFixed(3), height: +size.y.toFixed(3), depth: +size.z.toFixed(3) }
      }));
    }
  }, [gltf]);

  return (
    <group position={position} scale={[scale, scale, scale]}>
      <primitive object={gltf.scene} />
      <pointLight position={[0, 0.3, 0]} color="#FF5A10" intensity={3.5} distance={3.5} />
    </group>
  );
}

// ===================================================================
// 4. BENCH SMALL HAMMER PROP (Quaternius)
// ===================================================================
export function SmallHammerModel({ position = [2.0, -0.38, 0.6], scale = 0.5 }: { position?: [number, number, number]; scale?: number }) {
  const gltf = useGLTF("/assets/models/hammer_small.glb");

  useEffect(() => {
    if (gltf?.scene) {
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      console.log("[SmallHammer Dimensions] " + JSON.stringify({
        min: { x: +box.min.x.toFixed(3), y: +box.min.y.toFixed(3), z: +box.min.z.toFixed(3) },
        max: { x: +box.max.x.toFixed(3), y: +box.max.y.toFixed(3), z: +box.max.z.toFixed(3) },
        size: { width: +size.x.toFixed(3), height: +size.y.toFixed(3), depth: +size.z.toFixed(3) }
      }));
    }
  }, [gltf]);

  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0.4]} scale={[scale, scale, scale]}>
      <primitive object={gltf.scene} />
    </group>
  );
}

// Preload models for instantaneous loading
useGLTF.preload("/assets/cross_pein_hammer_1k.gltf");
useGLTF.preload("/assets/models/bonfire_lit.glb");
useGLTF.preload("/assets/models/hammer_small.glb");

// ===================================================================
// DEBUG SCENE CANVAS
// ===================================================================
export default function ForgeDebugScene({
  showHammer = true,
  showAnvil = true,
  showBonfire = true,
  showSmallHammer = true,
}: {
  showHammer?: boolean;
  showAnvil?: boolean;
  showBonfire?: boolean;
  showSmallHammer?: boolean;
}) {
  return (
    <div style={{ width: "100%", height: "100vh", position: "relative", backgroundColor: "#0A0B0E" }}>
      <Canvas
        camera={{ position: [0, 2.6, 2.4], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight color="#FFFFFF" intensity={0.8} />
        <directionalLight position={[3, 6, 4]} intensity={2.2} />
        <directionalLight position={[-4, 5, -2]} intensity={1.2} color="#FFA560" />

        <ModelErrorBoundary name="GlobalDebugScene">
          <Suspense fallback={null}>
            {showAnvil && <TexturedAnvilBase />}
            {showHammer && <HeroHammerModel />}
            {showBonfire && <BonfireModel />}
            {showSmallHammer && <SmallHammerModel />}
          </Suspense>
        </ModelErrorBoundary>
      </Canvas>
    </div>
  );
}
