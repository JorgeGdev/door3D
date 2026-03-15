# Shower Door Preview

A modern React + Three.js web interface for presenting a customizable shower door concept in 3D.

This project is designed as a client-facing visualization prototype where users can preview a glass door, switch handle styles, change frame finishes, and inspect the model interactively.

## What this web app does

- Renders a product-style landing section with marketing copy and call-to-action buttons.
- Displays a real-time 3D shower door preview inside a styled card.
- Lets users switch between multiple handle models (`handle1` to `handle4`).
- Lets users change the frame finish color from predefined options.
- Provides a one-click reset to default configuration (`handle1` + `silver`).
- Uses physically based rendering (PBR) materials for glass and metal.
- Uses scene lighting + environment reflections for a more realistic look.

## Main features

### 1) Product presentation layout

- Sticky top navigation (`Preview`, `Finishes`, `Contact` anchors).
- Hero text and branded visual style.
- Responsive layout for desktop, tablet, and mobile.

### 2) Interactive 3D preview

- Rendered with React Three Fiber (`@react-three/fiber`).
- Scene helpers from Drei (`Bounds`, `Center`, `Environment`, `Lightformer`, `OrbitControls`).
- Automatic framing so the door remains centered in view.
- ACES tone mapping and shadow-enabled lighting setup.

### 3) Product customization

- Handle selector UI driven by `src/data/handleOptions.js`.
- Frame finish selector UI driven by `src/data/frameFinishOptions.js`.
- Data-driven update pipeline from React state to 3D material/model selection.

### 4) Reset behavior

- `Reset preview` restores the initial state:
	- Handle: `handle1`
	- Frame finish: `silver`

## 3D controls behavior

Current orbit controls are configured in `src/scene/PreviewCanvas.jsx`:

- Rotation: enabled (drag with mouse / touch).
- Damping: enabled for smoother movement.
- Pan: disabled.
- Zoom: currently disabled (`enableZoom={false}`), although distance limits are configured.

If you want active zoom, set `enableZoom` to `true` in `OrbitControls`.

## Tech stack

- React 19
- Vite 8
- Three.js
- React Three Fiber
- Drei
- ESLint (flat config)

## Project structure

```text
.
├─ public/
│  └─ models/
│     ├─ simpleDoor.glb
│     ├─ handle1.glb
│     ├─ handle2.glb
│     ├─ handle3.glb
│     └─ handle4.glb
├─ src/
│  ├─ components/
│  │  ├─ Navbar.jsx
│  │  ├─ Footer.jsx
│  │  ├─ HandleSelector.jsx
│  │  └─ FrameFinishSelector.jsx
│  ├─ data/
│  │  ├─ handleOptions.js
│  │  └─ frameFinishOptions.js
│  ├─ scene/
│  │  ├─ PreviewCanvas.jsx
│  │  ├─ SimpleDoor.jsx
│  │  └─ HandleModel.jsx
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ vite.config.js
├─ eslint.config.js
└─ package.json
```

## How state flows

1. `App.jsx` holds UI state:
	 - `activeHandle`
	 - `frameFinish`
2. State is passed to `PreviewCanvas`.
3. `PreviewCanvas` passes:
	 - `frameFinish` to `SimpleDoor` (material color selection)
	 - `activeHandle` to `HandleModel` (GLB selection)
4. Selectors update state via callbacks.

## Material and rendering notes

- Glass uses `meshPhysicalMaterial` with transmission-based settings for transparency.
- Metal frame/handle use high-metalness PBR values with clearcoat.
- Studio-like reflections are created with Drei `Environment` + `Lightformer`.
- Door is auto-centered and fit with `Bounds` + `Center`.

## Getting started

### Prerequisites

- Node.js 20+ recommended
- npm 10+

### Installation

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Available npm scripts

- `dev` - Start Vite development server
- `build` - Build for production
- `preview` - Serve production build locally
- `lint` - Run ESLint checks

## Deploy to Vercel

This repository is deployment-ready for Vercel with `vercel.json` configured.

### Option A: Deploy from GitHub (recommended)

1. Push your latest changes to GitHub.
2. In Vercel, click **Add New Project**.
3. Import this GitHub repository.
4. Keep the detected settings (Vite + `npm run build` + output `dist`).
5. Click **Deploy**.

### Option B: Deploy with Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

### Build settings used by Vercel

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js: `>=20`

## Customization guide

### Add a new handle model

1. Add a new GLB to `public/models/`.
2. Extend `handlePaths` in `src/scene/HandleModel.jsx`.
3. Add a new option in `src/data/handleOptions.js`.

### Add a new frame finish

1. Add a color entry in `src/data/frameFinishOptions.js`.
2. The UI and door material update automatically.

### Tweak camera and controls

Edit `src/scene/PreviewCanvas.jsx`:

- Camera: position / FOV
- Orbit controls: pan/zoom/rotation constraints
- Lighting: directional light intensities and environment settings

### Tweak realism

Edit `src/scene/SimpleDoor.jsx`:

- Glass: `transmission`, `ior`, `thickness`, `roughness`
- Metal: `metalness`, `roughness`, `clearcoat`

## Known limitations

- No backend or persistence layer (state resets on refresh).
- CTA buttons (`Start Preview`, `View Finishes`) are currently visual-only.
- Bundle size warning appears during build due to 3D runtime and assets.

## Troubleshooting

### Model is not visible

- Verify model files exist in `public/models/`.
- Check browser console for GLTF loading errors.
- Confirm path names and casing match exactly.

### 3D card appears blank or tiny

- Ensure the preview container has explicit height in `src/index.css`.
- Confirm the canvas is using `style={{ width: '100%', height: '100%' }}`.

### Frame finish does not update

- Verify `frameFinish` values in:
	- `src/data/frameFinishOptions.js`
	- `src/components/FrameFinishSelector.jsx`
	- `src/scene/SimpleDoor.jsx`

## Intended use

This project is ideal for:

- Product concept validation
- Internal demos for design/manufacturing teams
- Client presentations for configurable shower door offerings

## License

No license file is currently defined in this repository.
