import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../src/react/Button";

describe("Button", () => {
  it("renders a variant and forwards clicks", () => {
    const onClick = vi.fn();
    render(
      <Button variant="danger" onClick={onClick}>
        삭제
      </Button>,
    );

    const button = screen.getByRole("button", { name: "삭제" });
    expect(button).toHaveAttribute("data-variant", "danger");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
