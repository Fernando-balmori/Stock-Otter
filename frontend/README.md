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
