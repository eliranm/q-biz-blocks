import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  root: "web/frontend",
  plugins: [react()],
  define: {
    global: "globalThis",
  },
  resolve: {
    preserveSymlinks: true,
  },
  server: {
    hmr: {
      protocol: "wss",
      clientPort: 6493,
      port: 6493,
    },
  },
});
