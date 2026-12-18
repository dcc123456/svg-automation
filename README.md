# svg-auto

SVG animation components migrated from the RAGFlow docs homepage, rendered in a standalone Vite + React + Tailwind gallery.

## Usage

```bash
npm install
npm run dev
```

Open http://localhost:5173 to see all animations. Use the theme button to switch between light and dark mode.

## Structure

- `src/animations/` — SVG animation components (SMIL, CSS, and WebGL)
- `src/components/`, `src/utils/`, `src/lib/` — shared components and visual-effect utilities used by the animations
- `src/assets/svg/` — SVG assets imported by the animations
- `src/css/ragflow-variables.scss` — design tokens (CSS variables) used by the animations

The `@site/src` path alias points to `./src`, so component imports remain unchanged from the source project.