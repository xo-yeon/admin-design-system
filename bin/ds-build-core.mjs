import {
  lstat,
  mkdir,
  readFile,
  readdir,
  rm,
  rmdir,
  writeFile,
} from "node:fs/promises";
import {
  dirname,
  extname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from "node:path";
import {
  availableComponents,
  copyComponents,
  copyTokens,
} from "./copy-assets.mjs";

const manifestName = ".ds-build-manifest.json";
const sourceExtensions = new Set([
  ".html",
  ".htm",
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".ts",
  ".tsx",
  ".php",
  ".ejs",
  ".hbs",
  ".handlebars",
  ".njk",
  ".twig",
  ".jsp",
  ".ftl",
  ".cshtml",
  ".razor",
]);
const ignoredDirectories = new Set([
  ".git",
  "node_modules",
  "coverage",
  "dist",
  "build",
  "storybook-static",
]);
const componentPattern = new RegExp(
  `\\bds-(${availableComponents.join("|")})(?![a-z0-9-])`,
  "gi",
);

export function detectComponents(sourceText) {
  return new Set(
    [...sourceText.matchAll(componentPattern)].map((match) =>
      match[1].toLowerCase(),
    ),
  );
}

export async function buildDesignSystem({
  packageRoot,
  sourcePaths,
  outputDirectory,
  includedComponents = [],
}) {
  const resolvedOutput = resolve(outputDirectory);
  const selected = new Set();

  for (const component of includedComponents) {
    if (!availableComponents.includes(component)) {
      throw new Error(
        `Unknown component in --include: ${component}. Available: ${availableComponents.join(", ")}`,
      );
    }
    selected.add(component);
  }

  const sourceFiles = await collectSourceFiles(sourcePaths, resolvedOutput);
  for (const sourceFile of sourceFiles) {
    const detected = detectComponents(await readFile(sourceFile, "utf8"));
    for (const component of detected) selected.add(component);
  }

  const components = availableComponents.filter((component) =>
    selected.has(component),
  );

  await prepareOutputDirectory(resolvedOutput);

  const outputFiles = new Set(
    await copyTokens(resolve(packageRoot), resolvedOutput),
  );
  const componentFiles = await copyComponents(
    resolve(packageRoot),
    resolvedOutput,
    components,
  );
  for (const file of componentFiles) outputFiles.add(file);

  const loaderSource = components.length
    ? `${components
        .map((component) => `import "./elements/${component}.js";`)
        .join("\n")}\n`
    : "// No ds-* components were detected during this build.\n";
  await writeFile(join(resolvedOutput, "loader.js"), loaderSource, "utf8");
  outputFiles.add("loader.js");

  const manifest = {
    version: 1,
    components,
    files: [...outputFiles].sort(),
  };
  await writeFile(
    join(resolvedOutput, manifestName),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );

  return {
    components,
    scannedFiles: sourceFiles.length,
    outputFiles: manifest.files,
  };
}

async function collectSourceFiles(sourcePaths, outputDirectory) {
  if (!sourcePaths.length) {
    throw new Error("At least one --src path is required.");
  }

  const files = new Set();
  for (const sourcePath of sourcePaths) {
    await walk(resolve(sourcePath));
  }
  return [...files].sort();

  async function walk(currentPath) {
    if (isSameOrNestedPath(outputDirectory, currentPath)) return;

    let stats;
    try {
      stats = await lstat(currentPath);
    } catch (error) {
      if (error?.code === "ENOENT") {
        throw new Error(`Source path does not exist: ${currentPath}`);
      }
      throw error;
    }

    if (stats.isSymbolicLink()) return;
    if (stats.isFile()) {
      if (sourceExtensions.has(extname(currentPath).toLowerCase())) {
        files.add(currentPath);
      }
      return;
    }
    if (!stats.isDirectory()) return;

    const entries = await readdir(currentPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
      await walk(join(currentPath, entry.name));
    }
  }
}

async function prepareOutputDirectory(outputDirectory) {
  await mkdir(outputDirectory, { recursive: true });
  const manifestPath = join(outputDirectory, manifestName);
  let manifest;

  try {
    manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  } catch (error) {
    if (error?.code !== "ENOENT") {
      throw new Error(`Could not read ${manifestPath}: ${error.message}`);
    }

    const entries = await readdir(outputDirectory);
    if (entries.length > 0) {
      throw new Error(
        `Output directory is not empty and is not managed by ds-build: ${outputDirectory}`,
      );
    }
    return;
  }

  if (manifest?.version !== 1 || !Array.isArray(manifest.files)) {
    throw new Error(`Invalid ds-build manifest: ${manifestPath}`);
  }

  const directories = new Set();
  for (const file of manifest.files) {
    const target = resolveManagedFile(outputDirectory, file);
    await rm(target, { force: true });

    let directory = dirname(target);
    while (directory !== outputDirectory) {
      directories.add(directory);
      directory = dirname(directory);
    }
  }
  await rm(manifestPath, { force: true });

  for (const directory of [...directories].sort(
    (left, right) => right.length - left.length,
  )) {
    try {
      await rmdir(directory);
    } catch (error) {
      if (error?.code !== "ENOENT" && error?.code !== "ENOTEMPTY") throw error;
    }
  }
}

function resolveManagedFile(outputDirectory, file) {
  if (typeof file !== "string" || file.length === 0) {
    throw new Error("Invalid file entry in ds-build manifest.");
  }

  const target = resolve(outputDirectory, file);
  const outputPrefix = outputDirectory.endsWith(sep)
    ? outputDirectory
    : `${outputDirectory}${sep}`;
  if (!target.startsWith(outputPrefix) || relative(outputDirectory, target).startsWith("..")) {
    throw new Error(`Manifest file escaped the output directory: ${file}`);
  }
  return target;
}

function isSameOrNestedPath(parentPath, candidatePath) {
  const relativePath = relative(parentPath, candidatePath);
  return (
    relativePath === "" ||
    (!relativePath.startsWith("..") && !isAbsolute(relativePath))
  );
}
