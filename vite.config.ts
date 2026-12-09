import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Base path: "/bratati-portfolio/" suits a GitHub Pages repo of that name.
// For hosts serving at the domain root (Netlify, Vercel, custom domain),
// build with: PORTFOLIO_BASE=/ npm run build
export default defineConfig({
  base: process.env.PORTFOLIO_BASE ?? "/bratati-portfolio/",
  plugins: [react(), tailwindcss()],
});
