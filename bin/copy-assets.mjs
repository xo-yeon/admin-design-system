import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";

export const availableComponents = Object.freeze([
  "alert",
  "button",
  "card",
  "date-time",
  "drop-box",
  "footer",
  "header",
  "input",
  "list",
  "main",
  "modal",
  "select",
  "side-navigation",
  "spinner",
]);

export async function copyTokens(packageRoot, outputDirectory) {
  const sourceFile = join(packageRoot, "dist/tokens.css");
  const destinationFile = join(outputDirectory, "tokens.css");

  await mkdir(outputDirectory, { recursive: true });
  await copyFile(sourceFile, destinationFile);

  return [toPortablePath(relative(outputDirectory, destinationFile))];
}

export async function copyStandalone(packageRoot, outputDirectory) {
  return copyWithSourceMap(
    join(packageRoot, "dist/standalone.js"),
    join(outputDirectory, "standalone.js"),
    outputDirectory,
  );
}

export async function copyComponents(
  packageRoot,
  outputDirectory,
  requestedComponents,
) {
  const elementsSource = join(packageRoot, "dist/elements");
  const elementsOutput = join(outputDirectory, "elements");
  const copiedSources = new Set();
  const copiedFiles = new Set();

  for (const component of requestedComponents) {
    await copyModuleGraph(join(elementsSource, `${component}.js`));
  }

  return [...copiedFiles].sort();

  async function copyModuleGraph(sourceFile) {
    const normalizedSource = resolve(sourceFile);
    if (copiedSources.has(normalizedSource)) return;
    copiedSources.add(normalizedSource);

    const relativePath = relative(elementsSource, normalizedSource);
    if (relativePath.startsWith("..")) {
      throw new Error(`Element dependency escaped the package output: ${sourceFile}`);
    }

    const destinationFile = join(elementsOutput, relativePath);
    const sourceCode = await readFile(normalizedSource, "utf8");
    const copied = await copyWithSourceMap(
      normalizedSource,
      destinationFile,
      outputDirectory,
    );

    for (const file of copied) copiedFiles.add(file);

    const importPattern = /(?:from\s*|import\s*)["'](\.[^"']+)["']/g;
    for (const match of sourceCode.matchAll(importPattern)) {
      await copyModuleGraph(resolve(dirname(normalizedSource), match[1]));
    }
  }
}

async function copyWithSourceMap(
  sourceFile,
  destinationFile,
  outputDirectory,
) {
  const copiedFiles = [];
  await mkdir(dirname(destinationFile), { recursive: true });
  await copyFile(sourceFile, destinationFile);
  copiedFiles.push(toPortablePath(relative(outputDirectory, destinationFile)));

  try {
    await copyFile(`${sourceFile}.map`, `${destinationFile}.map`);
    copiedFiles.push(
      toPortablePath(relative(outputDirectory, `${destinationFile}.map`)),
    );
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }

  return copiedFiles;
}

function toPortablePath(filePath) {
  return filePath.replaceAll("\\", "/");
}
