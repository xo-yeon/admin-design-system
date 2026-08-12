import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist/react",
    emptyOutDir: false,
    minify: "oxc",
    sourcemap: true,
    lib: {
      entry: {
        index: resolve(rootDirectory, "src/react/index.ts"),
        button: resolve(rootDirectory, "src/entries/react/button.ts"),
        input: resolve(rootDirectory, "src/entries/react/input.ts"),
        modal: resolve(rootDirectory, "src/entries/react/modal.ts"),
      },
      formats: ["es"],
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "shared/[name]-[hash].js",
        assetFileNames: (assetInfo) =>
          assetInfo.name?.endsWith(".css") ? "react.css" : "assets/[name][extname]",
      },
    },
  },
});
