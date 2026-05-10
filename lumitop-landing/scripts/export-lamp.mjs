// Export the procedural Lumitop Aura model to a portable GLB file.
// Usage:
//   node scripts/export-lamp.mjs            (white finish)
//   node scripts/export-lamp.mjs brass      (or gold, silver)
//
// Output: public/models/lumitop-aura-<variant>.glb
//
// The geometry is rebuilt here in plain Three.js (no React) so the export is
// independent of the website. Mirrors src/components/Lamp.tsx exactly.

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// GLTFExporter uses FileReader (a browser API) to convert Blob → ArrayBuffer
// when emitting binary (.glb). Node 18+ has Blob natively but no FileReader,
// so we polyfill it on globalThis BEFORE three's exporter is imported.
if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class FileReader {
    constructor() {
      this.result = null;
      this.onload = null;
      this.onloadend = null;
      this.onerror = null;
    }
    readAsArrayBuffer(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          this.result = buf;
          this.onload?.({ target: this });
          this.onloadend?.({ target: this });
        })
        .catch((err) => {
          this.onerror?.(err);
          this.onloadend?.({ target: this });
        });
    }
    readAsDataURL(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          const b64 = Buffer.from(buf).toString("base64");
          this.result = `data:${blob.type || "application/octet-stream"};base64,${b64}`;
          this.onload?.({ target: this });
          this.onloadend?.({ target: this });
        })
        .catch((err) => {
          this.onerror?.(err);
          this.onloadend?.({ target: this });
        });
    }
  };
}

const THREE = await import("three");
const { GLTFExporter } = await import(
  "three/examples/jsm/exporters/GLTFExporter.js"
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

// ── Dimensions (1 unit ≈ 60 mm; total height ≈ 333 mm) ─────────────────────
const D = {
  base: { r: 0.85, h: 1.10 },
  stem: { r: 0.15, yStart: 1.06, yEnd: 5.22 },
  // Single disc head — no stacked upper puck.
  head: { r: 0.86, h: 0.34, yStart: 5.20 },
};

const PALETTE = {
  white: { color: 0xedeae3, metalness: 0.06, roughness: 0.62 },
  brass: { color: 0xb8924c, metalness: 1.0, roughness: 0.30 },
  gold: { color: 0xd4a04a, metalness: 1.0, roughness: 0.18 },
  silver: { color: 0xc4c4c0, metalness: 1.0, roughness: 0.24 },
};

function buildBaseProfile() {
  const r = D.base.r;
  const h = D.base.h;
  const c = 0.04;
  return [
    [0, 0],
    [r - c, 0],
    [r, c],
    [r, h - c],
    [r - c, h],
    [0, h],
  ].map(([x, y]) => new THREE.Vector2(x, y));
}

function buildHeadProfile() {
  const r = D.head.r;
  const h = D.head.h;
  const c = 0.04;
  const rOpening = D.stem.r + 0.04;
  return [
    [0, 0],
    [rOpening, 0],
    [r - c, 0],
    [r, c],
    [r, h - c],
    [r - c, h],
    [0, h],
  ].map(([x, y]) => new THREE.Vector2(x, y));
}

function buildLamp(variantName) {
  const palette = PALETTE[variantName] ?? PALETTE.white;

  const bodyMat = new THREE.MeshStandardMaterial({
    name: `Body_${variantName}`,
    color: palette.color,
    metalness: palette.metalness,
    roughness: palette.roughness,
  });

  const root = new THREE.Group();
  root.name = `LumitopAura_${variantName}`;

  // Base
  const baseGeom = new THREE.LatheGeometry(buildBaseProfile(), 96);
  baseGeom.computeVertexNormals();
  const base = new THREE.Mesh(baseGeom, bodyMat);
  base.name = "Base";
  root.add(base);

  // Stem
  const stemH = D.stem.yEnd - D.stem.yStart;
  const stemGeom = new THREE.CylinderGeometry(D.stem.r, D.stem.r, stemH, 48);
  const stem = new THREE.Mesh(stemGeom, bodyMat);
  stem.position.y = (D.stem.yStart + D.stem.yEnd) / 2;
  stem.name = "Stem";
  root.add(stem);

  // Head (lathed stacked discs)
  const headGeom = new THREE.LatheGeometry(buildHeadProfile(), 96);
  headGeom.computeVertexNormals();
  const head = new THREE.Mesh(headGeom, bodyMat);
  head.position.y = D.head.yStart;
  head.name = "Head";
  root.add(head);

  // Frosted PMMA diffuser ring on the underside
  const diffMat = new THREE.MeshStandardMaterial({
    name: "Diffuser_PMMA",
    color: 0xfff5e0,
    emissive: 0xffd6a0,
    emissiveIntensity: 1.0,
    roughness: 0.45,
    metalness: 0,
    transparent: true,
    opacity: 0.92,
  });
  const diffGeom = new THREE.CylinderGeometry(
    D.head.r * 0.94,
    D.head.r * 0.94,
    0.025,
    96
  );
  const diffuser = new THREE.Mesh(diffGeom, diffMat);
  diffuser.position.y = D.head.yStart - 0.012;
  diffuser.name = "Diffuser";
  root.add(diffuser);

  // 24 individual LED dots embedded in the diffuser
  const ledMat = new THREE.MeshBasicMaterial({
    name: "LED",
    color: 0xfff7e0,
  });
  const ledGeom = new THREE.SphereGeometry(0.022, 10, 10);
  const ledRing = new THREE.Group();
  ledRing.name = "LED_Ring";
  const ledRadius = D.head.r * 0.78;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const led = new THREE.Mesh(ledGeom, ledMat);
    led.position.set(
      Math.cos(a) * ledRadius,
      D.head.yStart - 0.022,
      Math.sin(a) * ledRadius
    );
    ledRing.add(led);
  }
  root.add(ledRing);

  // Real-world scale: 1 unit = 60 mm. Bake that into the export so it opens
  // at the correct size in CAD/3D tools.
  root.scale.setScalar(0.06);

  return root;
}

async function exportToGLB(root) {
  const exporter = new GLTFExporter();
  return new Promise((resolve, reject) => {
    exporter.parse(
      root,
      (result) => resolve(result),
      (error) => reject(error),
      { binary: true, embedImages: true, onlyVisible: true }
    );
  });
}

async function main() {
  const variant = (process.argv[2] || "white").toLowerCase();
  if (!(variant in PALETTE)) {
    console.error(
      `Unknown variant "${variant}". Choose one of: ${Object.keys(PALETTE).join(", ")}`
    );
    process.exit(1);
  }

  const lamp = buildLamp(variant);
  const arrayBuffer = await exportToGLB(lamp);

  const outDir = path.join(projectRoot, "public", "models");
  await mkdir(outDir, { recursive: true });
  const outPath = path.join(outDir, `lumitop-aura-${variant}.glb`);
  await writeFile(outPath, Buffer.from(arrayBuffer));

  console.log(
    `✓ Wrote ${outPath} (${(arrayBuffer.byteLength / 1024).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
