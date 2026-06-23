import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `base` matches the GitHub Pages project path so built asset URLs resolve.
// Set back to "/" for a root/custom-domain deploy.
export default defineConfig({
  base: "/invoice-generator/",
  plugins: [react()],
});
