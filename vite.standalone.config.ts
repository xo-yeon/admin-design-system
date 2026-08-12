import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: false,
    minify: "oxc",
    sourcemap: true,
    lib: {
      entry: resolve(rootDirectory, "src/standalone.ts"),
      formats: ["es"],
      fileName: () => "standalone.js",
    },
  },
});
