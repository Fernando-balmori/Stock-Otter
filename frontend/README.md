# Stock Otter React migration

This is the React + Vite + Tailwind CSS v4 frontend.

- React 19 and Vite
- Tailwind CSS v4 via the official Vite plugin
- Motion for React animations
- Lucide icons
- Kokonut UI components and shadcn registry configuration

The previous full dashboard is preserved at `../legacy.html` and embedded while the feature-by-feature migration proceeds. This protects existing charts, quote refresh, alerts, portfolio tools, and local browser data during the transition.

## Development

Run from the repository root:

```bash
npm install
npm run dev -- --config frontend/vite.config.js frontend
```

Build:

```bash
npm run build
```

## GitHub Pages deployment

**Important:** In the repository's Settings → Pages → Build and deployment, set **Source** to **GitHub Actions**. Do not use "Deploy from a branch": that publishes the repository's original root `index.html` instead of the React build.

The workflow at `.github/workflows/pages.yml` builds the Vite app into the repository-root `dist/` directory and deploys that artifact to GitHub Pages. A successful build alone does not prove that Pages is configured to serve the Actions artifact; verify the deployment workflow's deploy job after changing the Pages source.

## Kokonut UI

Stock Otter includes official Kokonut UI components in `src/components/kokonutui/`, including the Action Search Bar used by the command palette (⌘K / Ctrl+K) and the Bento Grid workspace. The `@kokonutui` registry is configured in `components.json`.
