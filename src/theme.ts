export interface DesignSystemTheme {
  /** Primary color used by actions, links, focus rings, and selected states. */
  primary: string;
  /** Optional explicit hover color. A darker color is derived when omitted. */
  primaryHover?: string;
}

export interface AdminDesignSystemApi {
  setTheme: typeof setTheme;
  resetTheme: typeof resetTheme;
}

const managedThemeProperties = [
  "--ds-color-primary",
  "--ds-color-primary-hover",
  "--ds-color-brand",
  "--ds-color-brand-dark",
  "--ds-color-brand-deep",
  "--ds-color-brand-subtle",
  "--ds-color-brand-soft",
  "--ds-focus-ring",
] as const;

function resolveTarget(target?: HTMLElement) {
  if (target) return target;
  if (typeof document !== "undefined") return document.documentElement;

  throw new Error(
    "A theme target is required when the design system runs without a document.",
  );
}

/**
 * Applies a primary theme to the whole document by default. Passing a container
 * limits the theme to ds-* elements inside that container through CSS inheritance.
 */
export function setTheme(theme: DesignSystemTheme, target?: HTMLElement) {
  const primary = theme.primary.trim();
  const primaryHover = theme.primaryHover?.trim();

  if (!primary) throw new TypeError("theme.primary must be a non-empty CSS color.");
  if (theme.primaryHover !== undefined && !primaryHover) {
    throw new TypeError("theme.primaryHover must be a non-empty CSS color.");
  }

  const root = resolveTarget(target);
  root.style.setProperty("--ds-color-primary", primary);
  root.style.setProperty(
    "--ds-color-primary-hover",
    primaryHover ??
      "color-mix(in srgb, var(--ds-color-primary) 90%, black)",
  );
  root.style.setProperty("--ds-color-brand", "var(--ds-color-primary)");
  root.style.setProperty(
    "--ds-color-brand-dark",
    "var(--ds-color-primary-hover)",
  );
  root.style.setProperty(
    "--ds-color-brand-deep",
    "color-mix(in srgb, var(--ds-color-primary) 80%, black)",
  );
  root.style.setProperty(
    "--ds-color-brand-subtle",
    "color-mix(in srgb, var(--ds-color-primary) 16%, white)",
  );
  root.style.setProperty(
    "--ds-color-brand-soft",
    "color-mix(in srgb, var(--ds-color-primary) 8%, white)",
  );
  root.style.setProperty(
    "--ds-focus-ring",
    "0 0 0 3px color-mix(in srgb, var(--ds-color-primary) 16%, transparent)",
  );
}

/** Restores the stylesheet defaults for the whole document or a scoped target. */
export function resetTheme(target?: HTMLElement) {
  const root = resolveTarget(target);
  for (const property of managedThemeProperties) {
    root.style.removeProperty(property);
  }
}

declare global {
  interface Window {
    AdminDesignSystem: AdminDesignSystemApi;
  }
}

if (typeof window !== "undefined") {
  window.AdminDesignSystem = {
    ...window.AdminDesignSystem,
    setTheme,
    resetTheme,
  };
}
