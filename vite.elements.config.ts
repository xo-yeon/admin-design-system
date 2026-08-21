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
        theme: resolve(rootDirectory, "src/theme.ts"),
        button: resolve(rootDirectory, "src/elements/ds-button.tsx"),
        input: resolve(rootDirectory, "src/elements/ds-input.tsx"),
        modal: resolve(rootDirectory, "src/elements/ds-modal.tsx"),
        select: resolve(rootDirectory, "src/elements/ds-select.tsx"),
        "date-time": resolve(rootDirectory, "src/elements/ds-date-time.tsx"),
        "drop-box": resolve(rootDirectory, "src/elements/ds-drop-box.tsx"),
        card: resolve(rootDirectory, "src/elements/ds-card.tsx"),
        list: resolve(rootDirectory, "src/elements/ds-list.tsx"),
        alert: resolve(rootDirectory, "src/elements/ds-alert.tsx"),
        spinner: resolve(rootDirectory, "src/elements/ds-spinner.tsx"),
        "side-navigation": resolve(rootDirectory, "src/elements/ds-side-navigation.tsx"),
        header: resolve(rootDirectory, "src/elements/ds-header.tsx"),
        footer: resolve(rootDirectory, "src/elements/ds-footer.tsx"),
        main: resolve(rootDirectory, "src/elements/ds-main.tsx"),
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
