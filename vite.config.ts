import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// The site is served from a sub-path on GitHub Pages (/island-home-visions/)
// and from the root on the office domain. The deploy workflow sets this.
const basePath = process.env["PAGES_BASE_PATH"] ?? "/";

export default defineConfig(({ command }) => ({
  base: basePath.endsWith("/") ? basePath : `${basePath}/`,
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart(),
    // A Node server build, whose home page scripts/render-static.mjs saves as static HTML.
    command === "build" && nitro({ preset: "node-server" }),
    viteReact(),
  ],
}));
