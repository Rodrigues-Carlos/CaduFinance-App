import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths are required when Electron opens dist/index.html via file://.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
