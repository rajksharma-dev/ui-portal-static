// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
  ],
    server : {
        port: 3000
    },

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    outDir: "dist",
    // Single-file output for smaller Hostinger uploads
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },

  // ── For local dev with real API running on :8081 ──────────────────────────
  // Comment this out while in demo/mock mode — not needed for static Hostinger deploy
  // server: {
  //   proxy: {
  //     "/api": {
  //       target: "http://localhost:8081",
  //       changeOrigin: true,
  //     },
  //   },
  // },
});
