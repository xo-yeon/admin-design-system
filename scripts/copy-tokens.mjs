import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const outputDirectory = resolve("dist");
await mkdir(outputDirectory, { recursive: true });
await copyFile(resolve("src/styles/tokens.css"), resolve(outputDirectory, "tokens.css"));
