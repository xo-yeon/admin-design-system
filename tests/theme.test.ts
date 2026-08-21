import { afterEach, describe, expect, it } from "vitest";
import { resetTheme, setTheme } from "../src/theme";

const themeProperties = [
  "--ds-color-primary",
  "--ds-color-primary-hover",
  "--ds-color-brand-subtle",
  "--ds-focus-ring",
];

afterEach(() => {
  resetTheme();
  document.body.replaceChildren();
});

describe("design system theme", () => {
  it("exposes a global API and derives primary color states", () => {
    window.AdminDesignSystem.setTheme({ primary: "#0066cc" });

    expect(document.documentElement.style.getPropertyValue("--ds-color-primary")).toBe(
      "#0066cc",
    );
    expect(
      document.documentElement.style.getPropertyValue("--ds-color-primary-hover"),
    ).toContain("color-mix");
    expect(
      document.documentElement.style.getPropertyValue("--ds-color-brand-subtle"),
    ).toContain("var(--ds-color-primary)");
    expect(document.documentElement.style.getPropertyValue("--ds-focus-ring")).toContain(
      "var(--ds-color-primary)",
    );
  });

  it("supports an explicit hover color and a scoped target", () => {
    const section = document.createElement("section");
    document.body.append(section);

    setTheme({ primary: "rebeccapurple", primaryHover: "#442266" }, section);

    expect(section.style.getPropertyValue("--ds-color-primary")).toBe(
      "rebeccapurple",
    );
    expect(section.style.getPropertyValue("--ds-color-primary-hover")).toBe(
      "#442266",
    );
    expect(document.documentElement.style.getPropertyValue("--ds-color-primary")).toBe("");

    resetTheme(section);
    for (const property of themeProperties) {
      expect(section.style.getPropertyValue(property)).toBe("");
    }
  });

  it("rejects an empty primary color", () => {
    expect(() => setTheme({ primary: "   " })).toThrow(TypeError);
  });
});
