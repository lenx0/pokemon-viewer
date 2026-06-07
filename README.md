# Pokémon Viewer

A premium, futuristic Pokédex that renders **1000+ Pokémon as interactive 3D models** you can rotate, zoom and animate — with full stats, abilities, evolution chains and powerful filtering.

> Developed by **[Thiago Beraldo](https://www.linkedin.com/in/thiagoberaldo06/)**

![Built with Next.js 15 · React 19 · Three.js](https://img.shields.io/badge/Next.js-15-black) ![Three.js](https://img.shields.io/badge/Three.js-R3F-blueviolet)

---

## ✨ Features

- **True 3D viewer** — orbit, zoom, auto-rotate, reset, fullscreen, grid, shiny toggle, HDRI environments and skeletal animation playback (powered by Three.js / React Three Fiber / Drei).
- **1000+ models** via a resilient fallback pipeline (GLB → Pokémon HOME billboard → animated sprite).
- **Cinematic landing hero** with an auto-cycling featured Pokémon, mouse-tracking parallax and animated gradients.
- **Virtualized catalog** (`@tanstack/react-virtual`) with lazy-loaded cards, skeleton loading and an infinite-feeling scroll over the whole dex.
- **Powerful filters** — type, generation, region, ability, base-stat total, height and weight, plus sorting.
- **Instant search** command palette (`⌘K` / `Ctrl+K`) by name or Pokédex number.
- **Rich detail pages** — base-stat bars, hidden abilities, genus, lore, gender ratio, cries, and a clickable **evolution chain** that swaps the viewer without a page reload.
- **Light / dark themes** persisted across sessions.
- **Premium motion** — Framer Motion transitions, glassmorphism, glow, floating and dynamic particle background.
- **Production-ready** — SEO metadata, Open Graph / Twitter cards, dynamic sitemap, robots, PWA manifest, accessibility (keyboard nav, skip link, ARIA, reduced-motion) and a fully responsive layout.

## 🧱 Tech stack

| Concern        | Choice |
| -------------- | ------ |
| Framework      | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling        | Tailwind CSS v4 + custom design system |
| 3D             | Three.js · @react-three/fiber · @react-three/drei |
| Animation      | Framer Motion |
| State          | Zustand (viewer + filters) |
| Data / cache   | TanStack Query |
| Icons          | lucide-react |

## 🔌 Data & 3D sources

The app combines several public, community sources (see the research notes below):

- **[PokeAPI](https://pokeapi.co)** — all Pokémon data (stats, types, abilities, species, evolutions, sprites, cries).
- **[Pokémon-3D-API `assets`](https://github.com/Pokemon-3D-api/assets)** — optimized, Draco-compressed `.glb` models, served via the **jsDelivr** CDN (`model/gltf-binary`, CORS-enabled), covering national dex `1…1025` plus shiny variants.
- **[PokeAPI/sprites](https://github.com/PokeAPI/sprites)** — official artwork, Pokémon HOME renders and animated Showdown sprites used as graceful fallbacks.

The 3D pipeline (`src/services/models.ts`) tries the GLB first; if a model is missing or fails to load, an error boundary falls back to a lit, floating billboard of the HOME render so the scene always looks three-dimensional.

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

> Note: if your shell has `NODE_ENV=production` set, run `npm install --include=dev` so the dev toolchain (TypeScript, ESLint, Tailwind) is installed.

### Scripts

```bash
npm run dev        # start the dev server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## 🗂️ Project structure

```
src/
├── app/                 # App Router routes, SEO (sitemap, robots, manifest)
│   ├── explore/         # catalog page
│   └── pokemon/[id]/    # detail page (SSR + dynamic metadata)
├── components/
│   ├── catalog/         # grid, cards, filters
│   ├── detail/          # stats, info, evolution, dex nav
│   ├── home/            # hero, features, rail
│   ├── layout/          # navbar, footer, dynamic background
│   ├── search/          # ⌘K command palette
│   ├── ui/              # reusable primitives (button, badge, stat bar…)
│   └── viewer/          # 3D viewer, model loader, fallbacks, error boundary
├── hooks/               # TanStack Query hooks + filtering logic
├── lib/                 # constants (types, generations) + utils
├── providers/           # Query + Theme providers
├── services/            # PokeAPI client + 3D model resolver
├── store/               # Zustand stores (viewer, filters)
└── types/               # domain + PokeAPI types
```

The architecture follows a feature-based, layered approach (services → hooks → components) with clear separation of concerns and reusable primitives.

## ♿ Accessibility & performance

- Keyboard-navigable search, focus-visible rings, skip-to-content link, ARIA labels.
- `prefers-reduced-motion` disables non-essential animation and the particle field.
- Three.js is code-split out of the initial bundle; images lazy-load; data is cached aggressively (Pokédex data is effectively immutable).

## 📄 Credits

Pokémon and Pokémon character names are trademarks of Nintendo. This is a non-commercial fan project.

**Developed by [Thiago Beraldo](https://www.linkedin.com/in/thiagoberaldo06/).**
