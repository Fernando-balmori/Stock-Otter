# Stock Otter React migration

This is the new React + Vite + Tailwind CSS v4 frontend foundation.

- React 19 and Vite
- Tailwind CSS v4 via the official Vite plugin
- Motion for React animations
- Lucide icons
- Kokonut UI shadcn registry configured in `components.json`

The previous full dashboard is preserved at `../legacy.html` and embedded while the feature-by-feature migration proceeds. This avoids losing localStorage data, charts, quote refresh, alerts, portfolio tools, and existing routes during the transition.

Run from the repository root:

```bash
npm install
npm run dev -- --config frontend/vite.config.js frontend
```

Build:

```bash
npx vite build --config frontend/vite.config.js frontend
```

The public root remains on the stable classic dashboard until the React build and Pages deployment path are verified.


## Kokonut UI

Stock Otter now includes the official MIT-licensed Kokonut UI **Action Search Bar** component at `src/components/kokonutui/action-search-bar.tsx`. It powers the animated command palette in the top bar (⌘K / Ctrl+K). The upstream registry entry is `https://kokonutui.com/r/action-search-bar.json`; the `@kokonutui` registry is configured in `components.json` for future components. The project includes the required `cn` helper and Vite `@/` alias.
