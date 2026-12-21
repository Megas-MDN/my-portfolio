/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from /my-portfolio/
export default defineConfig({
  base: "/my-portfolio/",
  plugins: [react()],
  build: {
    outDir: "dist",
    // three.js lives in its own lazy chunk (src/scene/MapScene.ts), loaded after first paint
    chunkSizeWarningLimit: 600,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
});
