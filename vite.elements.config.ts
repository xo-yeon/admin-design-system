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
    outDir: "dist/elements",
    emptyOutDir: false,
    minify: "oxc",
    sourcemap: true,
    lib: {
      entry: {
        index: resolve(rootDirectory, "src/elements/index.ts"),
        button: resolve(rootDirectory, "src/elements/ds-button.tsx"),
        input: resolve(rootDirectory, "src/elements/ds-input.tsx"),
        modal: resolve(rootDirectory, "src/elements/ds-modal.tsx"),
      },
      formats: ["es"],
    },
    rollupOptions: {
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "shared/[name]-[hash].js",
      },
    },
  },
});
