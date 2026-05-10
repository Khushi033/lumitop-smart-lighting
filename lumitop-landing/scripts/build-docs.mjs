// Generates a comprehensive Word document describing the Lumitop landing
// project's technology stack, architecture, file-by-file breakdown, and
// runtime decision-tree (what's used and when).
//
// Output: docs/lumitop-tech-reference.docx

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  Header,
  Footer,
  AlignmentType,
  LevelFormat,
  TabStopType,
  TabStopPosition,
  HeadingLevel,
  BorderStyle,
  WidthType,
  ShadingType,
  PageNumber,
  PageBreak,
  TableOfContents,
} from "docx";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

// ── Helpers ────────────────────────────────────────────────────────────────
const BRASS = "B8924C";
const TEXT = "1A1612";
const MUTED = "6B6258";
const BG_LIGHT = "F5F0E1";
const BG_TABLE = "FAF6EC";
const RULE = "C9A35B";

const fontFamily = "Calibri";

function P(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 60, line: 320 },
    ...opts,
    children: Array.isArray(text)
      ? text
      : [new TextRun({ text, font: fontFamily, size: 22, color: TEXT, ...(opts.run || {}) })],
  });
}

function H1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 480, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: RULE, space: 6 } },
    children: [new TextRun({ text, font: fontFamily, size: 36, bold: true, color: TEXT })],
  });
}

function H2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 320, after: 140 },
    children: [new TextRun({ text, font: fontFamily, size: 28, bold: true, color: TEXT })],
  });
}

function H3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 220, after: 100 },
    children: [new TextRun({ text, font: fontFamily, size: 24, bold: true, color: TEXT })],
  });
}

function eyebrow(text) {
  return new Paragraph({
    spacing: { before: 80, after: 40 },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        font: fontFamily,
        size: 18,
        bold: true,
        color: BRASS,
        characterSpacing: 60,
      }),
    ],
  });
}

function runs(...parts) {
  // parts is an array of [text, opts?] tuples
  return parts.map((p) => {
    const [text, opts = {}] = Array.isArray(p) ? p : [p];
    return new TextRun({ text, font: fontFamily, size: 22, color: TEXT, ...opts });
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: "bullets", level },
    spacing: { before: 40, after: 40, line: 300 },
    children: Array.isArray(text)
      ? text
      : [new TextRun({ text, font: fontFamily, size: 22, color: TEXT })],
  });
}

function code(text) {
  return new Paragraph({
    spacing: { before: 100, after: 100 },
    shading: { type: ShadingType.CLEAR, fill: BG_LIGHT },
    border: {
      top: { style: BorderStyle.SINGLE, size: 4, color: RULE },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: RULE },
      left: { style: BorderStyle.SINGLE, size: 4, color: RULE },
      right: { style: BorderStyle.SINGLE, size: 4, color: RULE },
    },
    children: [
      new TextRun({
        text,
        font: "Consolas",
        size: 20,
        color: TEXT,
      }),
    ],
  });
}

function spacer() {
  return new Paragraph({ spacing: { before: 80, after: 80 }, children: [new TextRun("")] });
}

// Table builder
const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: "DCD3BD" };
const cellBorders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function tableRow(cells, opts = {}) {
  return new TableRow({
    children: cells.map((c, i) => {
      const width = opts.widths?.[i] ?? 3120;
      const isHeader = opts.header;
      return new TableCell({
        borders: cellBorders,
        width: { size: width, type: WidthType.DXA },
        shading: {
          type: ShadingType.CLEAR,
          fill: isHeader ? BRASS : BG_TABLE,
        },
        margins: { top: 100, bottom: 100, left: 140, right: 140 },
        children: [
          new Paragraph({
            spacing: { before: 0, after: 0, line: 280 },
            children: [
              new TextRun({
                text: c,
                font: fontFamily,
                size: 20,
                bold: isHeader,
                color: isHeader ? "FFFFFF" : TEXT,
              }),
            ],
          }),
        ],
      });
    }),
  });
}

function buildTable(rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((r, i) =>
      tableRow(r, { widths, header: i === 0 })
    ),
  });
}

// ── Document content ───────────────────────────────────────────────────────

const cover = [
  new Paragraph({
    spacing: { before: 600, after: 100 },
    alignment: AlignmentType.LEFT,
    children: [
      new TextRun({
        text: "LUMITOP",
        font: fontFamily,
        size: 24,
        bold: true,
        color: BRASS,
        characterSpacing: 120,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 300 },
    children: [
      new TextRun({
        text: "Technology & Architecture Reference",
        font: fontFamily,
        size: 64,
        bold: true,
        color: TEXT,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 0, after: 800 },
    children: [
      new TextRun({
        text: "A complete walkthrough of the stack, the file structure, the 3D pipeline, and the runtime decision tree for the Lumitop cordless‑LED landing page.",
        font: fontFamily,
        size: 26,
        color: MUTED,
        italics: true,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 1200, after: 0 },
    children: [
      new TextRun({
        text: "Project: lumitop-landing  ·  Built with Next.js 16, React 19, React Three Fiber, Tailwind 4",
        font: fontFamily,
        size: 20,
        color: MUTED,
      }),
    ],
  }),
  new Paragraph({
    spacing: { before: 100, after: 0 },
    children: [
      new TextRun({
        text: "Generated: " + new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }),
        font: fontFamily,
        size: 20,
        color: MUTED,
      }),
    ],
  }),
  new Paragraph({ children: [new PageBreak()] }),
];

// ── 1. Executive Summary ──
const section1 = [
  H1("1. Executive Summary"),
  P(
    "This document is a complete reference for the Lumitop landing page project — a premium, dark, single-page marketing site built around an interactive 3D rendering of the Lumitop Aura cordless LED lamp. It covers every technology used, why it was chosen, where it shows up in the codebase, and how the pieces interact at runtime."
  ),
  spacer(),
  H3("Outcome at a glance"),
  bullet("A polished, restaurant-grade marketing site with an animated 3D hero scene."),
  bullet("Procedural 3D model of the Lumitop Aura — no third-party 3D files required."),
  bullet("Live finish picker (Antique Brass, Polished Gold, Matte White, Brushed Silver)."),
  bullet("Smooth scroll, scroll-triggered animations, mouse-parallax camera, glowing LED ring."),
  bullet("Standalone .glb exports of the lamp for use in Blender, Cinema 4D, Unity, KeyShot."),
  bullet("Fully responsive — tested on desktop (1440×900) and mobile (375×812)."),
  spacer(),
  H3("Project structure (top level)"),
  code(
    "C:/Users/Mohammed/lumitop-landing/\n" +
      "  src/app/        → routes, layout, global CSS\n" +
      "  src/components/ → React components (UI + 3D)\n" +
      "  scripts/        → standalone Node scripts (GLB export, this docs script)\n" +
      "  public/models/  → generated .glb 3D model files\n" +
      "  package.json    → dependencies, npm scripts\n" +
      "  tsconfig.json   → TypeScript configuration\n" +
      "  next.config.ts  → Next.js configuration"
  ),
];

// ── 2. Technology Stack ──
const section2 = [
  H1("2. Technology Stack"),
  P("The project uses a modern, type-safe, server-rendered React stack with first-class 3D and animation support. Every dependency was chosen with three goals in mind: visual quality, performance, and maintainability."),
  spacer(),
  H3("Stack overview"),
  buildTable(
    [
      ["Layer", "Technology", "Version", "Role in this project"],
      ["Framework", "Next.js (App Router)", "16.2.6", "Pages, routing, server rendering, asset pipeline"],
      ["Language", "TypeScript", "5.x", "Type safety for components, props, and 3D data"],
      ["UI runtime", "React", "19.2.4", "Component model, hooks, concurrent rendering"],
      ["Styling", "Tailwind CSS", "4.x", "Utility classes, design tokens via @theme inline"],
      ["3D engine", "Three.js", "0.184", "WebGL renderer, geometry, materials, lighting"],
      ["3D React bridge", "@react-three/fiber", "9.6", "Declarative R3F components, render loop"],
      ["3D helpers", "@react-three/drei", "10.7", "Environment maps, ContactShadows, useThree"],
      ["Animation", "Framer Motion", "12.38", "Enter/scroll animations, AnimatePresence"],
      ["Smooth scroll", "Lenis", "1.3", "Velocity-aware silky scroll, dampens native scroll"],
      ["Build tool", "Turbopack", "(Next 16)", "Hot reload, fast bundling for dev"],
      ["Runtime", "Node.js", "24.14", "Dev server, build, GLB export script"],
      ["Package manager", "npm", "11.x", "Dependency installation"],
      ["3D file export", "GLTFExporter", "from three/examples", "Procedural model → portable .glb files"],
      ["Document generation", "docx (this file)", "9.x", "Builds this Word document"],
    ],
    [1700, 2300, 1500, 3860]
  ),
];

// ── 3. Next.js ──
const section3 = [
  H1("3. Next.js — The Application Framework"),
  eyebrow("Used in: every route, layout, asset, and font load"),
  P("Next.js 16 is the application framework. We use the App Router (the modern paradigm based on React Server Components) which lives in src/app/. Each .tsx file in src/app/ corresponds to a route segment."),
  H3("What we use"),
  bullet([
    new TextRun({ text: "App Router (src/app/)", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " — file-based routing. layout.tsx wraps every page; page.tsx is the home route.", font: fontFamily, size: 22, color: TEXT }),
  ]),
  bullet([
    new TextRun({ text: "next/font/google", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " — fetches Geist Sans + Geist Mono at build time, self-hosts them, and exposes them as CSS variables (--font-geist-sans, --font-geist-mono).", font: fontFamily, size: 22, color: TEXT }),
  ]),
  bullet([
    new TextRun({ text: "Metadata API", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " — sets the <title>, description, and Open Graph tags for social previews.", font: fontFamily, size: 22, color: TEXT }),
  ]),
  bullet([
    new TextRun({ text: "Dynamic imports (next/dynamic)", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " — used to lazy-load the 3D scene component on the client only (ssr: false), avoiding Three.js running on the server.", font: fontFamily, size: 22, color: TEXT }),
  ]),
  bullet([
    new TextRun({ text: "Public folder serving", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " — every file under public/ is reachable from the browser. The exported .glb model files live at /models/lumitop-aura-*.glb.", font: fontFamily, size: 22, color: TEXT }),
  ]),
  H3("Why Next.js (over plain React or Vite)"),
  bullet("Server-side rendering improves SEO and first paint (the headline appears before JS finishes loading)."),
  bullet("File-based routing keeps the project tidy as we expand to /products and /collections later."),
  bullet("Built-in font optimization eliminates layout shift and external network requests for fonts."),
  bullet("Image, font, and asset optimization come free."),
  bullet("Production builds are easy to deploy (Vercel, but also any Node host)."),
  H3("Where it shows up"),
  buildTable(
    [
      ["File", "Role"],
      ["src/app/layout.tsx", "Root HTML, fonts, body classes, smooth-scroll wrapper"],
      ["src/app/page.tsx", "Home route — composes Hero + Marquee + Features + Variants + UseCases + Specs + CTA + Footer"],
      ["src/app/globals.css", "Tailwind import, brass design tokens, custom keyframes"],
      ["next.config.ts", "(default scaffolded config)"],
    ],
    [4200, 5160]
  ),
];

// ── 4. React 19 ──
const section4 = [
  H1("4. React 19 — The UI Runtime"),
  eyebrow("Used in: every component"),
  P("React is the rendering engine that turns our component tree into the DOM. We use modern hooks-only patterns — no class components — and lean on a few specific features."),
  H3("Hooks used in this project"),
  buildTable(
    [
      ["Hook", "Purpose", "Where"],
      ["useState", "Local component state (active variant, scroll detection)", "Variants.tsx, Navbar.tsx"],
      ["useEffect", "Side effects (Lenis lifecycle, scroll listeners)", "SmoothScroll.tsx, Navbar.tsx"],
      ["useRef", "Persistent references to DOM nodes / Three.js objects", "Lamp.tsx (group ref), HeroScene.tsx (camera target)"],
      ["useMemo", "Memoize expensive computations (LED positions, lathe profiles)", "Lamp.tsx"],
      ["useFrame (R3F)", "Per-frame callback inside the 3D scene (rotation, parallax)", "Lamp.tsx, HeroScene.tsx"],
      ["useThree (R3F)", "Access the camera/scene/renderer from inside R3F", "HeroScene.tsx (CameraRig)"],
    ],
    [1800, 4200, 3360]
  ),
  H3("Client vs Server Components"),
  P("Next.js 16 defaults every component to a Server Component (renders only on the server, ships zero JavaScript). We mark interactive components with the “use client” directive at the top of the file. In this project, every component that needs state, effects, or browser APIs (Three.js, mouse handlers, Lenis) is a Client Component."),
  P("Server Components in this project: layout.tsx, page.tsx (the shell)."),
  P("Client Components: Hero, HeroScene, Lamp, Navbar, Variants, SmoothScroll, Features, UseCases, Specs, CTA, Footer, Marquee, SectionHeader."),
];

// ── 5. TypeScript ──
const section5 = [
  H1("5. TypeScript — The Type System"),
  eyebrow("Used in: every .ts and .tsx file"),
  P("Every source file is TypeScript. The compiler catches mistakes that JavaScript would silently allow — wrong prop types, undefined material variants, missing Three.js attributes."),
  H3("Examples of where types pay off"),
  code(
    "// Lamp.tsx — variant is constrained to four allowed strings\n" +
      "export type LampVariant = \"white\" | \"brass\" | \"gold\" | \"silver\";\n\n" +
      "interface LampProps {\n" +
      "  variant?: LampVariant;\n" +
      "  on?: boolean;\n" +
      "  glowIntensity?: number;\n" +
      "  rotationSpeed?: number;\n" +
      "  position?: [number, number, number];\n" +
      "  scale?: number;\n" +
      "}"
  ),
  P("Passing a typo like “brasss” would be flagged at compile time before the page is even loaded."),
  H3("Configuration"),
  P("tsconfig.json is the standard Next.js scaffold: strict mode on, path alias @/* → src/*, JSX preserved for the bundler. No customizations were needed."),
];

// ── 6. Tailwind 4 ──
const section6 = [
  H1("6. Tailwind CSS 4 — The Styling System"),
  eyebrow("Used in: every component, plus a few global keyframes"),
  P("Tailwind 4 ships utility-first CSS. Instead of writing CSS files, we add classes directly to the JSX (e.g. flex items-center gap-3). Tailwind 4 changed how design tokens work — they live in a CSS @theme block instead of a tailwind.config file."),
  H3("Custom design tokens"),
  P("globals.css defines the brand palette as CSS variables, exposed to Tailwind via @theme inline:"),
  code(
    ":root {\n" +
      "  --background: #0a0908;\n" +
      "  --surface: #14110d;\n" +
      "  --foreground: #f3ecdb;\n" +
      "  --brass: #c9a35b;\n" +
      "  --brass-light: #e8c77f;\n" +
      "  --glow: #ffb97a;\n" +
      "  --line: rgba(201, 163, 91, 0.18);\n" +
      "}\n\n" +
      "@theme inline {\n" +
      "  --color-brass: var(--brass);\n" +
      "  --color-glow: var(--glow);\n" +
      "  /* ... */\n" +
      "}"
  ),
  P("After this, classes like bg-brass and text-glow work everywhere."),
  H3("Custom keyframes (in globals.css)"),
  buildTable(
    [
      ["Animation", "Where it's used"],
      ["pulseGlow", "The brass dot in the navbar — a soft pulsing glow"],
      ["scrollTick", "The vertical line in the hero scroll indicator (a tick traveling top to bottom)"],
      ["marquee", "The infinite-scrolling “Restaurants · Hotels · Bars” banner"],
    ],
    [3000, 6360]
  ),
  H3("Other custom CSS"),
  bullet(".grain — a fixed full-screen SVG noise overlay with mix-blend-mode: overlay, gives the page subtle film grain."),
  bullet(".brass-gradient — a multi-stop linear gradient clipped to text, used for the italic 'moves' word in the hero headline."),
  bullet(".hairline — a 1px brass-tinted border with 18% opacity used as section dividers."),
  bullet(".font-display — tightens letter-spacing and line-height for headline typography."),
];

// ── 7. Three.js + R3F + Drei ──
const section7 = [
  H1("7. Three.js, React Three Fiber, and Drei — The 3D Pipeline"),
  eyebrow("Used in: Lamp.tsx, HeroScene.tsx (the entire 3D experience)"),
  P("This is the heart of the project. The 3D lamp model is built procedurally — no .glb file is loaded into the website. We construct the geometry from primitives at runtime."),
  H3("The render stack"),
  buildTable(
    [
      ["Library", "What it provides"],
      ["three", "The actual WebGL renderer, geometry classes (LatheGeometry, CylinderGeometry, SphereGeometry, etc.), materials, lights, scene graph"],
      ["@react-three/fiber", "<Canvas> component, declarative JSX wrappers for Three.js objects, the useFrame and useThree hooks, automatic disposal"],
      ["@react-three/drei", "Pre-made helpers: <Environment> (HDR image-based lighting), <ContactShadows> (soft shadow under the lamp), useGLTF (not used here but available)"],
    ],
    [3000, 6360]
  ),
  H3("How the lamp is constructed"),
  P("The Lumitop Aura is split into five mesh layers, each with its own material and purpose:"),
  buildTable(
    [
      ["Layer", "Geometry", "Material"],
      ["Base", "LatheGeometry (cylinder with chamfered top/bottom edges)", "MeshStandardMaterial with brand color, metalness, roughness"],
      ["USB-C port", "BoxGeometry (small dark indent)", "MeshStandardMaterial — almost black, slight metalness"],
      ["Stem", "CylinderGeometry (uniform thin cylinder)", "Same body material as base/head"],
      ["Head", "LatheGeometry (single thick disc with chamfered edges)", "Same body material"],
      ["Diffuser", "Thin CylinderGeometry under the head", "Frosted MeshStandardMaterial with emissive warm color"],
      ["LED ring", "24 SphereGeometry meshes in a circle", "MeshBasicMaterial (toneMapped: false) for blown-out brightness"],
      ["Halo", "CircleGeometry rotated to face down", "MeshBasicMaterial with AdditiveBlending — fakes a soft bloom"],
      ["Real light source", "<pointLight>", "Actually lights surrounding meshes — color matched to the glow"],
    ],
    [1900, 3700, 3760]
  ),
  H3("LatheGeometry — the silhouette trick"),
  P("Both the base and the head use LatheGeometry. You define a 2D profile (a list of points along the half-silhouette) and Three.js rotates it around the Y axis to form a smooth cylinder of revolution. This is how you get continuous chamfered edges without manually constructing every triangle."),
  P("Profile for the lamp head (example):"),
  code(
    "// (radius, y) coordinates of the silhouette\n" +
      "[0, 0]            // bottom center\n" +
      "[rOpening, 0]     // small opening around the stem\n" +
      "[r - c, 0]        // bottom outer (before chamfer)\n" +
      "[r, c]            // chamfer up\n" +
      "[r, h - c]        // straight side\n" +
      "[r - c, h]        // top chamfer\n" +
      "[0, h]            // close at center top"
  ),
  H3("Lighting — the look"),
  P("The brass and white finishes need very different lighting to look right. We use four light sources in concert:"),
  bullet("ambientLight — a faint warm fill so shadows aren't pitch black."),
  bullet("Two directionalLights — a key from upper right (warm, casts shadow) and a fill from upper left (cool, low intensity)."),
  bullet("<Environment preset='warehouse' /> — a baked HDR environment map gives metallic surfaces realistic reflections without needing a real environment."),
  bullet("<pointLight> attached to the lamp's underside — the warm glow that lights the table beneath it."),
  H3("Camera & parallax"),
  P("HeroScene.tsx defines a CameraRig component that runs every frame. It uses useThree to access the camera and useFrame for the loop. Each frame, the camera position lerps toward a target derived from the mouse position (mouse.x, mouse.y are normalized to -1..+1). The result is a subtle, continuous mouse-follow parallax."),
  H3("Performance optimizations"),
  bullet("dpr={[1, 2]} — caps device pixel ratio at 2 (avoids ridiculously high render res on retina monitors)."),
  bullet("ContactShadows is a single 2D shadow plane — far cheaper than real shadow mapping for our floor."),
  bullet("Suspense boundary around the 3D content — handles any async assets gracefully."),
  bullet("toneMapping: ACESFilmicToneMapping — gives the warm, photographic look without overcooking highlights."),
];

// ── 8. Framer Motion + Lenis ──
const section8 = [
  H1("8. Framer Motion + Lenis — Animation"),
  eyebrow("Used in: nearly every section component"),
  H3("Framer Motion"),
  P("Framer Motion provides declarative React animations. The pattern across this project:"),
  code(
    "<motion.h1\n" +
      "  initial={{ opacity: 0, y: 28 }}\n" +
      "  animate={{ opacity: 1, y: 0 }}             // for hero (immediate)\n" +
      "  whileInView={{ opacity: 1, y: 0 }}         // for below-the-fold sections\n" +
      "  viewport={{ once: true, margin: '-80px' }}\n" +
      "  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}\n" +
      "/>"
  ),
  P("The cubic-bezier [0.22, 1, 0.36, 1] is a soft expo-out — it accelerates fast and decelerates slowly, which feels confident."),
  P("AnimatePresence with mode='wait' is used in Variants.tsx to swap the active variant detail panel with a smooth exit/enter."),
  H3("Lenis"),
  P("Native browser scroll on Windows is choppy. Lenis intercepts the scroll wheel and runs its own RAF-driven scroll loop with momentum and easing — the difference is night and day, especially on long pages."),
  P("Configuration in SmoothScroll.tsx:"),
  code(
    "const lenis = new Lenis({\n" +
      "  duration: 1.15,\n" +
      "  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),\n" +
      "  smoothWheel: true,\n" +
      "});\n\n" +
      "// Drive it on every animation frame\n" +
      "const tick = (time) => { lenis.raf(time); requestAnimationFrame(tick); };\n" +
      "requestAnimationFrame(tick);"
  ),
  P("On unmount, the RAF loop is canceled and Lenis is destroyed — no leaks."),
];

// ── 9. Build & Export Pipeline ──
const section9 = [
  H1("9. The Build & Export Pipeline"),
  eyebrow("Used in: dev, production, GLB generation, this document"),
  H3("Development"),
  bullet([
    new TextRun({ text: "npm run dev", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " starts Next.js dev server with Turbopack at http://localhost:3030. Hot Module Replacement (HMR) updates components without a full reload.", font: fontFamily, size: 22, color: TEXT }),
  ]),
  H3("Production build"),
  bullet([
    new TextRun({ text: "npm run build", bold: true, font: fontFamily, size: 22, color: TEXT }),
    new TextRun({ text: " produces an optimized .next/ output, ready to deploy to Vercel, Netlify, or any Node host.", font: fontFamily, size: 22, color: TEXT }),
  ]),
  H3("GLB export pipeline (scripts/export-lamp.mjs)"),
  P("This standalone Node script reproduces the lamp geometry in plain Three.js (no React) and uses GLTFExporter to serialize it as a binary glTF (.glb) file. Each variant is exported separately."),
  P("Key technical details:"),
  bullet("The script imports three from the project's node_modules — the same version used by the website, so the geometry stays in sync."),
  bullet("GLTFExporter normally relies on browser APIs (FileReader, Blob). Node 18+ has Blob natively but no FileReader, so the script polyfills FileReader using blob.arrayBuffer()."),
  bullet("Real-world scale is baked in: the entire root group is scaled by 0.06 so 1 unit → 6 cm. This means the exported lamp opens at the correct ~333 mm height in any 3D tool."),
  bullet("Each material (brass, gold, white, silver) becomes a distinct file under public/models/."),
  P("Run examples:"),
  code(
    "node scripts/export-lamp.mjs            # default = white\n" +
      "node scripts/export-lamp.mjs brass\n" +
      "node scripts/export-lamp.mjs gold\n" +
      "node scripts/export-lamp.mjs silver"
  ),
  H3("This document (scripts/build-docs.mjs)"),
  P("This very Word file is generated by another Node script using the docx npm library. Re-run it any time the project changes:"),
  code("node scripts/build-docs.mjs"),
];

// ── 10. File-by-file map ──
const section10 = [
  H1("10. File-by-File Map"),
  eyebrow("the entire codebase, annotated"),
  buildTable(
    [
      ["File", "Type", "Purpose"],
      ["src/app/layout.tsx", "Server Component", "Root <html>, fonts, body classes, wraps everything in <SmoothScroll>"],
      ["src/app/page.tsx", "Server Component", "Composes the home page from section components"],
      ["src/app/globals.css", "CSS", "Tailwind import, brand tokens, custom keyframes, grain overlay"],
      ["src/components/SmoothScroll.tsx", "Client", "Lenis lifecycle wrapper"],
      ["src/components/Navbar.tsx", "Client", "Fixed top nav, scroll-aware blur background, brass logo dot"],
      ["src/components/Hero.tsx", "Client", "Hero section with 3D Canvas, headline, sub-copy, CTAs"],
      ["src/components/HeroScene.tsx", "Client", "<Canvas>, lighting, camera rig, environment, calls <Lamp />"],
      ["src/components/Lamp.tsx", "Client", "The 3D Aura model — geometry, materials, LED ring, glow halo"],
      ["src/components/Marquee.tsx", "Client", "Infinite-scrolling horizontal venue list"],
      ["src/components/Features.tsx", "Client", "6-cell grid of features (battery, tones, dimming, etc.)"],
      ["src/components/Variants.tsx", "Client", "Live 3D preview + variant picker (4 finishes)"],
      ["src/components/UseCases.tsx", "Client", "3 stylized cards with embedded glowing lamp artifact"],
      ["src/components/Specs.tsx", "Client", "Technical specifications table"],
      ["src/components/CTA.tsx", "Client", "Closing call-to-action with second 3D scene"],
      ["src/components/Footer.tsx", "Client", "Sitemap links, oversized brand wordmark, newsletter form"],
      ["src/components/SectionHeader.tsx", "Client", "Reusable eyebrow + title + description block"],
      ["scripts/export-lamp.mjs", "Node script", "Builds + exports the lamp as .glb (one file per finish)"],
      ["scripts/build-docs.mjs", "Node script", "Generates this Word document"],
      ["public/models/lumitop-aura-*.glb", "Binary asset", "Exported 3D files (one per finish)"],
      ["package.json", "Config", "Dependencies, npm scripts"],
      ["tsconfig.json", "Config", "TypeScript settings"],
      ["next.config.ts", "Config", "Next.js settings"],
    ],
    [3300, 1700, 4360]
  ),
];

// ── 11. Runtime — what happens and when ──
const section11 = [
  H1("11. Runtime — What Happens and When"),
  eyebrow("a chronological walkthrough"),
  P("This is the most useful section if you want to understand how the technologies cooperate. We trace what the browser does from the moment the user types lumitop.shop into the address bar."),
  H3("Phase 1 — Initial HTML (server, ~50–100 ms)"),
  bullet("Next.js receives the request, runs layout.tsx + page.tsx as Server Components, and streams HTML."),
  bullet("Geist Sans + Geist Mono fonts are injected as <link rel=\"preload\"> tags."),
  bullet("Tailwind CSS is bundled into a single stylesheet."),
  bullet("Static text content (headlines, descriptions) is in the HTML — visible even with JavaScript disabled."),
  H3("Phase 2 — JavaScript hydration (client, ~200–500 ms)"),
  bullet("React 19 hydrates the page — attaching event listeners and reviving the component tree."),
  bullet("The SmoothScroll component mounts and starts Lenis's RAF loop. Native scroll is now intercepted."),
  bullet("Each Client Component runs its useEffect for the first time."),
  bullet("Framer Motion's whileInView observers register the IntersectionObserver for off-screen sections."),
  H3("Phase 3 — 3D scenes load (lazy, ~300–600 ms after hydration)"),
  bullet("HeroScene is dynamically imported with ssr: false. Its bundle is fetched over the network."),
  bullet("Once arrived, R3F's <Canvas> creates a WebGL context."),
  bullet("Three.js builds the LatheGeometry profiles for the base and head (synchronous, ~5 ms)."),
  bullet("The 24 LED dot positions are pre-computed once with useMemo."),
  bullet("Drei's <Environment preset=\"warehouse\" /> downloads a small HDR (a few hundred KB) and uses it as image-based lighting."),
  bullet("First frame renders. The lamp is now visible."),
  H3("Phase 4 — Continuous interactions (every frame, 60 FPS)"),
  bullet("Lenis runs its RAF tick: smooths scroll velocity, dampens, applies the new scroll position."),
  bullet("R3F's render loop runs useFrame callbacks: the lamp's group rotates by dt * rotationSpeed; the camera lerps toward the mouse-derived target."),
  bullet("Framer Motion drives any active enter animations using requestAnimationFrame."),
  H3("Phase 5 — Discrete user actions"),
  buildTable(
    [
      ["User action", "What runs"],
      ["Mouse moves", "Three.js camera lerps to a slightly different target — gentle parallax"],
      ["Scrolls down", "Lenis updates scroll position; navbar Navbar listens for scrollY > 12 and applies a blur background; Framer Motion animates each section's first appearance"],
      ["Clicks a variant swatch", "Variants.tsx calls setActive(...); React re-renders the live preview <HeroScene variant={active} />; Lamp.tsx receives the new variant prop and looks up a different PALETTE entry, swapping material color/metalness/roughness; the price and copy fade-swap via AnimatePresence"],
      ["Clicks 'Shop the Collection'", "Native anchor navigation to #shop"],
      ["Hovers a feature card", "CSS-only :hover transition draws a brass underline across the bottom"],
    ],
    [3000, 6360]
  ),
];

// ── 12. Performance ──
const section12 = [
  H1("12. Performance Considerations"),
  bullet("Server-side rendered first paint — text content shows instantly, before any JavaScript executes."),
  bullet("Code splitting — each 3D Canvas is dynamic import + Suspense, so the 3D bundle (Three.js + R3F + Drei) is only fetched after hydration, not blocking the initial paint."),
  bullet("Three.js geometry is built once with useMemo and shared across re-renders — no GC pressure on variant changes."),
  bullet("ContactShadows replace expensive shadow maps with a cheap blurred plane."),
  bullet("Tailwind 4's CSS is purged to only used classes; final stylesheet is small."),
  bullet("DPR cap at 2 prevents over-rendering on high-DPI displays."),
  bullet("Lenis only intercepts wheel/touch — keyboard scroll and anchor navigation still work normally."),
  bullet("Mobile viewports get the same components but with stacked layouts and reduced 3D scale (the lamp shifts position to fit)."),
];

// ── 13. Future Roadmap ──
const section13 = [
  H1("13. Future Roadmap"),
  P("The current site is a polished single-product landing page. Three planned expansions:"),
  H3("Phase 1 — Multi-product, multi-collection (Next.js)"),
  bullet("Add /products/[slug] dynamic route for product detail pages."),
  bullet("Add /collections (grid of all collections) and /collections/[slug] (collection detail)."),
  bullet("Move product data from inline arrays to a centralized src/lib/products.ts (or later, a CMS)."),
  bullet("Add 'Featured products' and 'Browse all collections' sections on the home page."),
  H3("Phase 2 — Headless WordPress backend"),
  bullet("Stand up WordPress + WooCommerce on a managed host (Hostinger / SiteGround / Cloudways)."),
  bullet("Install WPGraphQL + WooGraphQL plugins. Expose products, prices, stock, orders via a GraphQL API."),
  bullet("Replace the static products.ts with API calls from the Next.js frontend."),
  bullet("Manage everything (products, prices, stock, orders, customers) in WP admin like a normal store."),
  bullet("Optionally redirect /checkout to Woo's PHP checkout, or build a custom Next.js checkout using the Woo REST API."),
  H3("Phase 3 — B2B portal at lumitop.in"),
  bullet("Either use the same headless WP with a B2B plugin (B2BKing) and a /b2b route in Next.js, or"),
  bullet("Spin up a separate vanilla WP/Woo install at lumitop.in for the B2B portal — admin-approved customer registration, login-gated wholesale pricing, quote/RFQ workflow, GST handling."),
  bullet("Tiered pricing (1–9 units, 10–49, 50+) and minimum order quantities."),
];

// ── 14. Glossary ──
const section14 = [
  H1("14. Glossary"),
  buildTable(
    [
      ["Term", "Meaning"],
      ["App Router", "The Next.js paradigm where folders under src/app/ define routes. Replaced the older 'pages router'."],
      ["Client Component", "A React component that runs in the browser. Marked with 'use client' at the top of the file. Required for state, effects, and browser APIs."],
      ["Server Component", "A React component that runs only on the server. Default in Next.js 16. Ships zero JavaScript to the client."],
      ["Hydration", "The process where React attaches event listeners and runs client-side logic on top of server-rendered HTML."],
      ["LatheGeometry", "A Three.js geometry created by rotating a 2D silhouette around the Y axis. Perfect for cylindrical objects."],
      ["MeshStandardMaterial", "Three.js's physically-based material. Realistic with metalness + roughness inputs."],
      ["MeshBasicMaterial", "Three.js's simplest material. Not affected by lights — perfect for self-illuminated things like LEDs."],
      ["DPR", "Device Pixel Ratio. Retina displays have DPR=2 or 3. Capping it improves 3D performance."],
      ["HDR / IBL", "High Dynamic Range / Image-Based Lighting. A 360° environment image used to light reflective surfaces realistically."],
      ["RAF", "requestAnimationFrame. Browser API for running code synced to the display refresh rate."],
      ["GLTF / GLB", "Khronos Group's standard 3D format. .glb is the single-file binary version."],
      ["GLTFExporter", "A Three.js utility that serializes a scene graph to a .glb or .gltf file."],
      ["Turbopack", "Next.js 16's bundler, written in Rust. Faster than Webpack, used in development."],
      ["WPGraphQL / WooGraphQL", "Plugins that expose WordPress / WooCommerce data via GraphQL — the foundation of headless WP."],
    ],
    [2200, 7160]
  ),
];

// ── 15. Run book ──
const section15 = [
  H1("15. Quick Run Book"),
  H3("Start the dev server"),
  code("cd C:\\Users\\Mohammed\\lumitop-landing\nnpm run dev\n# → http://localhost:3030"),
  H3("Build for production"),
  code("npm run build\nnpm run start"),
  H3("Re-export the 3D lamp files"),
  code("node scripts/export-lamp.mjs white\nnode scripts/export-lamp.mjs brass\nnode scripts/export-lamp.mjs gold\nnode scripts/export-lamp.mjs silver\n# → public/models/*.glb"),
  H3("Re-generate this Word document"),
  code("node scripts/build-docs.mjs\n# → docs/lumitop-tech-reference.docx"),
  H3("If something stops working"),
  bullet("Hard reload the browser: Ctrl + F5"),
  bullet("Stop the dev server (Ctrl+C in the terminal) and run npm run dev again"),
  bullet("Delete .next/ folder if dev server gets confused: it'll rebuild fresh"),
  bullet("Reinstall dependencies if all else fails: rm -rf node_modules && npm install"),
];

// ── Compose document ─────────────────────────────────────────────────────

const allChildren = [
  ...cover,
  ...section1,
  new Paragraph({ children: [new PageBreak()] }),
  ...section2,
  new Paragraph({ children: [new PageBreak()] }),
  ...section3,
  ...section4,
  new Paragraph({ children: [new PageBreak()] }),
  ...section5,
  ...section6,
  new Paragraph({ children: [new PageBreak()] }),
  ...section7,
  new Paragraph({ children: [new PageBreak()] }),
  ...section8,
  ...section9,
  new Paragraph({ children: [new PageBreak()] }),
  ...section10,
  new Paragraph({ children: [new PageBreak()] }),
  ...section11,
  ...section12,
  new Paragraph({ children: [new PageBreak()] }),
  ...section13,
  ...section14,
  new Paragraph({ children: [new PageBreak()] }),
  ...section15,
];

const doc = new Document({
  creator: "Lumitop docs script",
  title: "Lumitop — Technology & Architecture Reference",
  description: "A complete walkthrough of the stack, file structure, 3D pipeline, and runtime decision tree.",
  styles: {
    default: {
      document: {
        run: { font: fontFamily, size: 22, color: TEXT },
        paragraph: { spacing: { line: 320 } },
      },
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 36, bold: true, font: fontFamily, color: TEXT },
        paragraph: { spacing: { before: 480, after: 200 }, outlineLevel: 0 },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: fontFamily, color: TEXT },
        paragraph: { spacing: { before: 320, after: 140 }, outlineLevel: 1 },
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 24, bold: true, font: fontFamily, color: TEXT },
        paragraph: { spacing: { before: 220, after: 100 }, outlineLevel: 2 },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
          {
            level: 1,
            format: LevelFormat.BULLET,
            text: "◦",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 1440, hanging: 360 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 }, // US Letter
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              children: [
                new TextRun({
                  text: "LUMITOP",
                  font: fontFamily,
                  size: 18,
                  bold: true,
                  color: BRASS,
                  characterSpacing: 80,
                }),
                new TextRun({
                  text: "  ·  Technology & Architecture Reference",
                  font: fontFamily,
                  size: 18,
                  color: MUTED,
                }),
              ],
              border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: RULE, space: 4 } },
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
              children: [
                new TextRun({
                  text: "Lumitop · lumitop.shop",
                  font: fontFamily,
                  size: 18,
                  color: MUTED,
                }),
                new TextRun({ text: "\t", font: fontFamily }),
                new TextRun({ text: "Page ", font: fontFamily, size: 18, color: MUTED }),
                new TextRun({ children: [PageNumber.CURRENT], font: fontFamily, size: 18, color: MUTED }),
                new TextRun({ text: " / ", font: fontFamily, size: 18, color: MUTED }),
                new TextRun({ children: [PageNumber.TOTAL_PAGES], font: fontFamily, size: 18, color: MUTED }),
              ],
            }),
          ],
        }),
      },
      children: allChildren,
    },
  ],
});

const outDir = path.join(projectRoot, "docs");
mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "lumitop-tech-reference.docx");

const buffer = await Packer.toBuffer(doc);
writeFileSync(outPath, buffer);
console.log(`✓ Wrote ${outPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
