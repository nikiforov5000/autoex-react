import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/  (test settings live in vitest.config.js)
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep the CRA output folder so the Plesk deployment steps stay the same.
    outDir: "build",
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    open: false,
  },
});
