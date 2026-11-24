import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // The API runs on another port in development. Proxying keeps both on one
    // origin, so the httpOnly refresh cookie works without CORS exceptions.
    proxy: { "/api": "http://localhost:5000" },
  },
});
