"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Lamp, LampVariant } from "./Lamp";

function CameraRig() {
  const { camera, mouse } = useThree();
  const target = useRef(new THREE.Vector3());

  useFrame(() => {
    target.current.set(mouse.x * 0.7, 2.6 + mouse.y * 0.3, 9.4);
    camera.position.lerp(target.current, 0.04);
    camera.lookAt(0, 2.4, 0);
  });
  return null;
}

interface HeroSceneProps {
  variant?: LampVariant;
  glow?: number;
  rotationSpeed?: number;
  scale?: number;
  showShadows?: boolean;
  environmentPreset?: "warehouse" | "city" | "studio" | "sunset" | "night";
}

export function HeroScene({
  variant = "brass",
  glow = 1,
  rotationSpeed = 0.15,
  scale = 1,
  showShadows = true,
  environmentPreset = "warehouse",
}: HeroSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      camera={{ position: [0, 2.6, 9.4], fov: 36 }}
    >
      <color attach="background" args={["#0a0908"]} />
      <fog attach="fog" args={["#0a0908", 14, 28]} />

      <Suspense fallback={null}>
        <ambientLight intensity={0.18} color={"#a99060"} />
        <directionalLight
          position={[6, 8, 4]}
          intensity={0.6}
          color={"#fff3d6"}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight
          position={[-5, 3, -2]}
          intensity={0.25}
          color={"#7a6a4a"}
        />
        <Environment preset={environmentPreset} />

        <Lamp
          variant={variant}
          on
          glowIntensity={glow}
          rotationSpeed={rotationSpeed}
          scale={scale}
          position={[0, -0.2, 0]}
        />

        {showShadows && (
          <ContactShadows
            position={[0, -0.001, 0]}
            opacity={0.55}
            scale={14}
            blur={2.6}
            far={6}
            color={"#000000"}
          />
        )}

        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
