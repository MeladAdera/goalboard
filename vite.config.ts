import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // three.js rarely changes: its own file stays cached in browsers between our deploys.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: { manualChunks: (id) => (id.includes("node_modules/three") ? "three" : undefined) },
    },
  },
});
