"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type LampVariant = "white" | "brass" | "gold" | "silver";

const PALETTE: Record<
  LampVariant,
  { color: string; metalness: number; roughness: number }
> = {
  // Matte powdercoat over aluminum — the production Aura finish
  white: { color: "#edeae3", metalness: 0.06, roughness: 0.62 },
  // Metal finish variants of the same Aura silhouette
  brass: { color: "#b8924c", metalness: 1, roughness: 0.3 },
  gold: { color: "#d4a04a", metalness: 1, roughness: 0.18 },
  silver: { color: "#c4c4c0", metalness: 1, roughness: 0.24 },
};

// 1 unit ≈ 60 mm. Total lamp height ≈ 5.55 units (≈ 333 mm).
const D = {
  base: { r: 0.85, h: 1.10 },
  stem: { r: 0.15, yStart: 1.06, yEnd: 5.22 },
  // Single disc head — no stacked upper puck. Touch zone is the flat top.
  head: { r: 0.86, h: 0.34, yStart: 5.20 },
};

// Lathe profile for the cylindrical base — with a small chamfer at top
// and bottom edges to match the soft-radius look in the photo.
function buildBaseProfile(): THREE.Vector2[] {
  const r = D.base.r;
  const h = D.base.h;
  const c = 0.04; // chamfer size
  const pts: [number, number][] = [
    [0, 0],
    [r - c, 0],
    [r, c],
    [r, h - c],
    [r - c, h],
    [0, h],
  ];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

// Head — a single thick disc with softly chamfered top and bottom edges.
// Touch zone is the flat top surface. LED ring lives on the underside.
function buildHeadProfile(): THREE.Vector2[] {
  const r = D.head.r;
  const h = D.head.h;
  const c = 0.04; // edge chamfer
  const rOpening = D.stem.r + 0.04; // small ring where stem enters

  const pts: [number, number][] = [
    [0, 0],
    [rOpening, 0],
    [r - c, 0],
    [r, c],          // bottom-outer chamfer
    [r, h - c],
    [r - c, h],      // top-outer chamfer
    [0, h],          // close at top center
  ];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

interface LampProps {
  variant?: LampVariant;
  on?: boolean;
  glowIntensity?: number;
  rotationSpeed?: number;
  position?: [number, number, number];
  scale?: number;
}

export function Lamp({
  variant = "white",
  on = true,
  glowIntensity = 1,
  rotationSpeed = 0.18,
  position = [0, 0, 0],
  scale = 1,
}: LampProps) {
  const group = useRef<THREE.Group>(null);
  const baseProfile = useMemo(buildBaseProfile, []);
  const headProfile = useMemo(buildHeadProfile, []);
  const mat = PALETTE[variant];

  // 24 individual LED dots embedded in the PMMA ring on the head's underside
  const ledPositions = useMemo(() => {
    const arr: [number, number, number][] = [];
    const count = 24;
    const r = D.head.r * 0.78;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      arr.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
    }
    return arr;
  }, []);

  useFrame((_, dt) => {
    if (group.current) {
      group.current.rotation.y += dt * rotationSpeed;
    }
  });

  const bodyMat = (
    <meshStandardMaterial
      color={mat.color}
      metalness={mat.metalness}
      roughness={mat.roughness}
      envMapIntensity={mat.metalness > 0.5 ? 1.4 : 0.8}
    />
  );

  return (
    <group ref={group} position={position} scale={scale}>
      {/* Base — chamfered cylinder */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[baseProfile, 96]} />
        {bodyMat}
      </mesh>

      {/* USB-C port recess on the back of the base */}
      <mesh
        position={[0, D.base.h * 0.55, D.base.r - 0.005]}
        rotation={[0, 0, 0]}
      >
        <boxGeometry args={[0.22, 0.06, 0.04]} />
        <meshStandardMaterial
          color={"#15120e"}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Stem — uniform straight cylinder */}
      <mesh
        position={[0, (D.stem.yStart + D.stem.yEnd) / 2, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          args={[D.stem.r, D.stem.r, D.stem.yEnd - D.stem.yStart, 48]}
        />
        {bodyMat}
      </mesh>

      {/* Head — stacked disc lathe */}
      <group position={[0, D.head.yStart, 0]}>
        <mesh castShadow receiveShadow>
          <latheGeometry args={[headProfile, 96]} />
          {bodyMat}
        </mesh>

        {/* Frosted PMMA diffuser ring on the underside of the lower puck.
            Thin annular cylinder, slightly inset from the metal edge. */}
        <mesh position={[0, -0.012, 0]}>
          <cylinderGeometry args={[D.head.r * 0.94, D.head.r * 0.94, 0.025, 96]} />
          <meshStandardMaterial
            color={"#fff5e0"}
            emissive={on ? "#ffd6a0" : "#0c0a07"}
            emissiveIntensity={on ? 3.2 * glowIntensity : 0}
            roughness={0.45}
            metalness={0}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Individual LED dots embedded in the ring */}
        {ledPositions.map(([x, , z], i) => (
          <mesh key={i} position={[x, -0.022, z]}>
            <sphereGeometry args={[0.022, 10, 10]} />
            <meshBasicMaterial
              color={on ? "#fff7e0" : "#1a1612"}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Soft warm halo cast onto the table below */}
        {on && (
          <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[2.6, 64]} />
            <meshBasicMaterial
              color={"#ffb97a"}
              transparent
              opacity={0.16 * glowIntensity}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}

        {/* Real downward-facing light source */}
        {on && (
          <pointLight
            position={[0, -0.08, 0]}
            intensity={4.5 * glowIntensity}
            distance={12}
            decay={2}
            color={"#ffb97a"}
            castShadow
          />
        )}
      </group>
    </group>
  );
}
