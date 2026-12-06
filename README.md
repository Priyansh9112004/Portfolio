# Priyansh Agarwal — Data Analyst Portfolio (`Portfolio-Unique`)

A multi-page 3D Data Analyst portfolio built in `C:\Users\user\Downloads\Portfolio-Unique` with permanently visible horizontal navigation, a side-by-side portrait hero composition across all viewports (`320px` to `1440px+`), and distinct lazy-loaded Three.js 3D environments across every route.

## Routes & Spatial Environments

- `/` — Side-by-side portrait & identity hero + bounded 3D/2D interactive dataset stage (`CRICKET 360`, `Fraud Risk`, `E-Commerce`)
- `/about` — Studio portrait & editorial manifesto + interactive 3D Analytical Gyroscope (`Data Hygiene`, `SEO & Web Lens`, `BI Systems`)
- `/skills` — Interactive 3D Technical Constellation (`SQL`, `Python`, `Excel`, `Power BI`, `SEO & Web`, `KPI Storytelling`) with animated data-flow vectors and project outcome links
- `/projects` — Interactive 3D Domain Sculpture stage + real Power BI dashboard gallery across all 6 verified projects with multi-page switcher & case study drawer
- `/experience` — Interactive 3D Career Trajectory axis + role-based timeline (QTN Global Services SEO & website work, Bharat Intern, and 6 applied analytics systems)
- `/contact` — Reactive 3D Signal Beacon + direct channels & underline-styled inquiry composer

## Tech Stack

- React 19 + TypeScript + Vite
- React Router DOM v7 (`BrowserRouter` + `vercel.json` rewrite rules)
- Tailwind CSS + CSS design tokens (`src/styles/tokens.css`)
- Three.js + `@react-three/fiber` (lazy-loaded per route inside `SpatialStage` with explicit disposal, 2D fallbacks, and reduced-motion support)
- `motion` (`AnimatePresence` route transitions & `layoutId` nav beacon)
- `@phosphor-icons/react`

## Local Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
