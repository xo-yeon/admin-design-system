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
        select: resolve(rootDirectory, "src/entries/react/select.ts"),
        "date-time": resolve(rootDirectory, "src/entries/react/date-time.ts"),
        "drop-box": resolve(rootDirectory, "src/entries/react/drop-box.ts"),
        card: resolve(rootDirectory, "src/entries/react/card.ts"),
        list: resolve(rootDirectory, "src/entries/react/list.ts"),
        alert: resolve(rootDirectory, "src/entries/react/alert.ts"),
        spinner: resolve(rootDirectory, "src/entries/react/spinner.ts"),
        "side-navigation": resolve(rootDirectory, "src/entries/react/side-navigation.ts"),
        header: resolve(rootDirectory, "src/entries/react/header.ts"),
        footer: resolve(rootDirectory, "src/entries/react/footer.ts"),
        main: resolve(rootDirectory, "src/entries/react/main.ts"),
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
