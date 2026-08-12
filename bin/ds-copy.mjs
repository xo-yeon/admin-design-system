#!/usr/bin/env node
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const availableComponents = new Set(["button", "input", "modal"]);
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
  if (component !== "all" && !availableComponents.has(component)) {
    console.error(`Unknown component: ${component}`);
    process.exit(1);
  }
}

await mkdir(outputDirectory, { recursive: true });
await copyFile(join(packageRoot, "dist/tokens.css"), join(outputDirectory, "tokens.css"));

if (copyAll) {
  await copyWithSourceMap(
    join(packageRoot, "dist/standalone.js"),
    join(outputDirectory, "standalone.js"),
  );
  console.log(`Copied the complete design system to ${outputDirectory}`);
  process.exit(0);
}

const elementsSource = join(packageRoot, "dist/elements");
const elementsOutput = join(outputDirectory, "elements");
const copiedFiles = new Set();

for (const component of requested) {
  await copyModuleGraph(join(elementsSource, `${component}.js`));
}

console.log(`Copied ${requested.join(", ")} to ${outputDirectory}`);

async function copyModuleGraph(sourceFile) {
  const normalizedSource = resolve(sourceFile);
  if (copiedFiles.has(normalizedSource)) return;
  copiedFiles.add(normalizedSource);

  const relativePath = relative(elementsSource, normalizedSource);
  const destinationFile = join(elementsOutput, relativePath);
  const sourceCode = await readFile(normalizedSource, "utf8");

  await copyWithSourceMap(normalizedSource, destinationFile);

  const importPattern = /(?:from\s*|import\s*)["'](\.[^"']+)["']/g;
  for (const match of sourceCode.matchAll(importPattern)) {
    const dependency = resolve(dirname(normalizedSource), match[1]);
    await copyModuleGraph(dependency);
  }
}

async function copyWithSourceMap(sourceFile, destinationFile) {
  await mkdir(dirname(destinationFile), { recursive: true });
  await copyFile(sourceFile, destinationFile);

  try {
    await copyFile(`${sourceFile}.map`, `${destinationFile}.map`);
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}
