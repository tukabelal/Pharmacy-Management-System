import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run build` targets GitHub Pages, which serves the repo at
// /Pharmacy-Management-System/. `npm run dev` stays at http://localhost:5173/.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/Pharmacy-Management-System/" : "/",
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost",
        changeOrigin: true,
      },
    },
  },
}));
