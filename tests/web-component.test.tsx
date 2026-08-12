import { afterEach, describe, expect, it, vi } from "vitest";
import { waitFor } from "@testing-library/react";
import "../src/elements/ds-button";

describe("ds-button", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("renders React inside a shadow root and exposes the native click event", async () => {
    const element = document.createElement("ds-button");
    element.textContent = "저장";
    const onClick = vi.fn();
    element.addEventListener("click", onClick);
    document.body.append(element);

    await waitFor(() =>
      expect(element.shadowRoot?.querySelector("button")).toBeTruthy(),
    );

    const button = element.shadowRoot!.querySelector("button");
    button?.click();
    expect(onClick).toHaveBeenCalledOnce();
  });
});
