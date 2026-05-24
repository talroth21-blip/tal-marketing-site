# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server with HMR at localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

There is no test suite configured.

## Architecture

This is a React 19 + Vite 8 marketing site. The stack is intentionally minimal — plain JSX, no TypeScript, no router, no state management library.

- `src/main.jsx` — entry point, mounts `<App />` into `#root`
- `src/App.jsx` — root component (currently empty scaffold)
- `src/index.css` — global CSS: design tokens as CSS custom properties, typography, dark mode via `prefers-color-scheme`
- `src/App.css` — component-scoped styles using CSS nesting

### CSS conventions

Styles use raw CSS with nesting (no preprocessor). Design tokens are defined as CSS custom properties on `:root` in `index.css` and vary for dark mode. The layout is centered at `1126px` max-width with responsive breakpoints at `1024px`.
