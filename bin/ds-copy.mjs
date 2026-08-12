#!/usr/bin/env node
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  availableComponents,
  copyComponents,
  copyStandalone,
  copyTokens,
} from "./copy-assets.mjs";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const outDirIndex = args.indexOf("--out-dir");

if (outDirIndex === -1 || !args[outDirIndex + 1]) {
  console.error("Usage: ds-copy [button input modal | all] --out-dir <directory>");
  process.exit(1);
}

const requested = args.slice(0, outDirIndex);
const outputDirectory = resolve(args[outDirIndex + 1]);
const copyAll = requested.length === 0 || requested.includes("all");

for (const component of requested) {
  if (component !== "all" && !availableComponents.includes(component)) {
    console.error(`Unknown component: ${component}`);
    process.exit(1);
  }
}

await copyTokens(packageRoot, outputDirectory);

if (copyAll) {
  await copyStandalone(packageRoot, outputDirectory);
  console.log(`Copied the complete design system to ${outputDirectory}`);
  process.exit(0);
}

await copyComponents(packageRoot, outputDirectory, [...new Set(requested)]);

console.log(`Copied ${requested.join(", ")} to ${outputDirectory}`);
