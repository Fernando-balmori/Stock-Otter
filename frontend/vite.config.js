import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import path from "node:path";

const frontendRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: frontendRoot,
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(frontendRoot, "src") } },
  base: "./",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
