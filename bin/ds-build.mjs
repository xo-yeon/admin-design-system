#!/usr/bin/env node
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDesignSystem } from "./ds-build-core.mjs";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  printUsage();
  process.exit(0);
}

try {
  const options = parseArguments(args);
  const result = await buildDesignSystem({
    packageRoot,
    sourcePaths: options.sourcePaths,
    outputDirectory: options.outputDirectory,
    includedComponents: options.includedComponents,
  });

  const componentSummary = result.components.length
    ? result.components.map((component) => `ds-${component}`).join(", ")
    : "none";
  console.log(`Scanned ${result.scannedFiles} source file(s).`);
  console.log(`Detected components: ${componentSummary}`);
  console.log(`Built design system assets to ${resolve(options.outputDirectory)}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  printUsage();
  process.exit(1);
}

function parseArguments(values) {
  const sourcePaths = [];
  const includedComponents = [];
  let outputDirectory;

  for (let index = 0; index < values.length; index += 1) {
    const argument = values[index];
    const [name, inlineValue] = argument.split("=", 2);

    if (name === "--src") {
      sourcePaths.push(readValue(values, index, inlineValue, "--src"));
      if (inlineValue === undefined) index += 1;
      continue;
    }
    if (name === "--out-dir") {
      outputDirectory = readValue(values, index, inlineValue, "--out-dir");
      if (inlineValue === undefined) index += 1;
      continue;
    }
    if (name === "--include") {
      const includeValue = readValue(values, index, inlineValue, "--include");
      includedComponents.push(
        ...includeValue.split(",").map((value) => value.trim()).filter(Boolean),
      );
      if (inlineValue === undefined) index += 1;
      continue;
    }

    throw new Error(`Unknown argument: ${argument}`);
  }

  if (!sourcePaths.length) throw new Error("Missing required --src option.");
  if (!outputDirectory) throw new Error("Missing required --out-dir option.");

  return { sourcePaths, outputDirectory, includedComponents };
}

function readValue(values, index, inlineValue, optionName) {
  const value = inlineValue ?? values[index + 1];
  if (!value || value.startsWith("--")) {
    throw new Error(`Missing value for ${optionName}.`);
  }
  return value;
}

function printUsage() {
  console.error(
    "Usage: ds-build --src <file-or-directory> [--src <path>] --out-dir <directory> [--include button,modal]",
  );
}
