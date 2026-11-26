import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the repo at /<repo-name>/, so the production build
// needs that base while local dev keeps the root.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/didiBet-UiRedesign/" : "/",
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173 },
}));
