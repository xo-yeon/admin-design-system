import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert } from "../src/react/Alert";
import { Card } from "../src/react/Card";
import { List } from "../src/react/List";
import { Select } from "../src/react/Select";
import { Spinner } from "../src/react/Spinner";

describe("interactive components", () => {
  it("provides a labelled native select", () => {
    const onChange = vi.fn();
    render(
      <Select
        label="상태"
        options={[{ value: "active", label: "활성" }]}
        onChange={onChange}
      />,
    );
    fireEvent.change(screen.getByLabelText("상태"), { target: { value: "active" } });
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("activates an interactive card with the keyboard", () => {
    const onClick = vi.fn();
    render(<Card heading="사용자" interactive onClick={onClick}>상세 정보</Card>);
    fireEvent.keyDown(screen.getByRole("button", { name: /사용자/ }), { key: "Enter" });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("dismisses an alert and labels loading status", () => {
    const onDismiss = vi.fn();
    render(<><Alert dismissible onDismiss={onDismiss}>안내</Alert><Spinner label="저장 중" /></>);
    fireEvent.click(screen.getByRole("button", { name: "알림 닫기" }));
    expect(onDismiss).toHaveBeenCalledOnce();
    expect(screen.getByText("저장 중").closest('[role="status"]')).toBeTruthy();
  });

  it("selects a list item from the keyboard", () => {
    const onItemSelect = vi.fn();
    render(<List selectable onItemSelect={onItemSelect}><li data-value="users">사용자 관리</li></List>);
    const item = screen.getByText("사용자 관리");
    expect(item).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(item, { key: "Enter" });
    expect(onItemSelect).toHaveBeenCalledWith({ value: "users", label: "사용자 관리", index: 0 });
  });
});
