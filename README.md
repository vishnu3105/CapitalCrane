# Capital Cranes® — 3D Scroll Storytelling Website

An interactive 3D scroll-driven portfolio and showcase website for **Capital Cranes®**, built with React, TypeScript, Vite, Three.js (`@react-three/fiber` & `@react-three/drei`), GSAP ScrollTrigger, and Lenis.

## Features

- **5-Bay 3D Industrial Walkthrough** — Smooth camera storytelling driven by scroll progress across five staged crane bays:
  1. **Home**: Curved overhead Light Crane System (LCS)
  2. **About**: Double-Girder EOT Bridge Crane
  3. **Product Showcase**: Interactive 3D product turntable
  4. **Engineering Breakdown**: Exploded wire-rope hoist assembly with selectable sub-assemblies
  5. **Services & Lifecycle Support**: Synchronized tandem heavy-lift scene
- **CAD View Toggle** — Switch between daylight PBR rendering and a blueprint wireframe mode with technical callouts.
- **Full-Viewport Overlays** — Enquiry form with Bay & Load Configurator, Engineering Catalogues (including downloadable PDFs), Careers & Insights, and Real Installation Gallery with isolated overlay scrolling.
- **Optimized WebGL Pipeline** — Baked `<ContactShadows>`, `halfRes` `<N8AO>` with `multisampling={0}`, blueprint-only `<Bloom>`, capped DPR (`[1, 1.5]`), and baked `256` `<Environment>` reflections.
- **Brand, Client & Global Presence Sections** — Full-color partner branding, customer marquees, and global reach highlights.

## Tech Stack

- **Framework**: React 18, TypeScript, Vite 5
- **3D Rendering**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `n8ao`
- **Scroll & Motion**: GSAP (`ScrollTrigger`), Lenis
- **Icons**: `lucide-react`

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── brand/          # Brand & partner logos, favicon
│   │   ├── clients/        # Customer & global presence assets
│   │   └── photos/         # Installation, service, and product photography
│   └── pdf/                # Product catalogues (eepos, KITO)
├── src/
│   ├── components/
│   │   ├── Drawers.tsx     # Full-viewport overlays (Enquiry, Catalogues, Careers/Blogs, Gallery)
│   │   └── HeaderAndHUD.tsx
│   ├── data/
│   │   └── capitalData.ts  # Company, products, services, clients, and catalogue data
│   ├── styles/
│   │   └── index.css       # Typography, layout, overlays, and blueprint theme
│   ├── three/
│   │   ├── BayScene.tsx    # Canvas, lighting, camera rig, and post-processing
│   │   ├── CraneAssemblies.tsx
│   │   ├── FactoryProps.tsx
│   │   ├── MachineryParts.tsx
│   │   ├── materials.ts
│   │   └── proceduralTextures.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

This project builds to a static bundle in `dist/` and can be deployed directly to Netlify, Vercel, or any static host:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
