import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Base path: "/" suits the root site (bratatimukherjee.github.io, Netlify,
// Vercel, custom domain). If the site ever moves under a sub-path again,
// build with: PORTFOLIO_BASE=/sub-path/ npm run build
export default defineConfig({
  base: process.env.PORTFOLIO_BASE ?? "/",
  plugins: [react(), tailwindcss()],
});
