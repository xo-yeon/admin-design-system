// @vitest-environment node

import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  buildDesignSystem,
  detectComponents,
} from "../bin/ds-build-core.mjs";

const temporaryDirectories = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories.splice(0).map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );
});

describe("ds-build", () => {
  it("detects known custom elements in HTML and JavaScript", () => {
    expect(
      [
        ...detectComponents(
          '<DS-BUTTON></DS-BUTTON><ds-select></ds-select><script>"ds-modal"; "ds-button-group"</script>',
        ),
      ],
    ).toEqual(["button", "select", "modal"]);
  });

  it("copies only detected components and removes stale build assets", async () => {
    const fixture = await createPackageFixture();
    const sourceDirectory = join(fixture.root, "consumer-src");
    const outputDirectory = join(fixture.root, "public", "design-system");
    await mkdir(sourceDirectory, { recursive: true });
    await writeFile(
      join(sourceDirectory, "index.html"),
      "<ds-button>Save</ds-button><ds-input></ds-input>",
      "utf8",
    );

    const firstBuild = await buildDesignSystem({
      packageRoot: fixture.packageRoot,
      sourcePaths: [sourceDirectory],
      outputDirectory,
    });

    expect(firstBuild.components).toEqual(["button", "input"]);
    expect(await readFile(join(outputDirectory, "loader.js"), "utf8")).toBe(
      'import "./elements/button.js";\nimport "./elements/input.js";\n',
    );
    await expect(
      readFile(join(outputDirectory, "elements", "theme.js"), "utf8"),
    ).resolves.toContain("AdminDesignSystem");
    await expect(readFile(join(outputDirectory, "elements", "modal.js"))).rejects.toThrow();

    await writeFile(
      join(sourceDirectory, "index.html"),
      "<ds-button>Save</ds-button>",
      "utf8",
    );
    const secondBuild = await buildDesignSystem({
      packageRoot: fixture.packageRoot,
      sourcePaths: [sourceDirectory],
      outputDirectory,
      includedComponents: ["modal"],
    });

    expect(secondBuild.components).toEqual(["button", "modal"]);
    await expect(readFile(join(outputDirectory, "elements", "input.js"))).rejects.toThrow();
    await expect(readFile(join(outputDirectory, "elements", "modal.js"), "utf8")).resolves.toContain(
      "modal",
    );
  });
});

async function createPackageFixture() {
  const root = await mkdtemp(join(tmpdir(), "ds-build-test-"));
  temporaryDirectories.push(root);
  const packageRoot = join(root, "package");
  const elementsDirectory = join(packageRoot, "dist", "elements");
  const sharedDirectory = join(elementsDirectory, "shared");
  await mkdir(sharedDirectory, { recursive: true });
  await writeFile(join(packageRoot, "dist", "tokens.css"), ":root {}\n", "utf8");
  await writeFile(
    join(elementsDirectory, "theme.js"),
    "window.AdminDesignSystem = { setTheme() {} };\n",
    "utf8",
  );
  await writeFile(
    join(sharedDirectory, "runtime.js"),
    'import "../theme.js";\nexport const runtime = true;\n',
    "utf8",
  );

  for (const component of ["button", "input", "modal"]) {
    await writeFile(
      join(elementsDirectory, `${component}.js`),
      `import "./shared/runtime.js";\nexport const name = "${component}";\n`,
      "utf8",
    );
  }

  return { root, packageRoot };
}
