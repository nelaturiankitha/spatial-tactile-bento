import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages project site is served from /<repo>/, so assets must resolve under the subpath.
// Override with BASE_PATH=/ if you later move to a custom domain or a user site (username.github.io).
export default defineConfig({
  base: process.env.BASE_PATH ?? "/spatial-tactile-bento/",
  plugins: [react(), tailwindcss()],
});
