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

  it("supports the visual variants defined by the design system", () => {
    const { rerender } = render(<Button variant="outlined">자세히 보기</Button>);
    expect(screen.getByRole("button", { name: "자세히 보기" })).toHaveAttribute(
      "data-variant",
      "outlined",
    );

    rerender(<Button variant="subtle">필터</Button>);
    expect(screen.getByRole("button", { name: "필터" })).toHaveAttribute(
      "data-variant",
      "subtle",
    );
  });
});
