import { fireEvent, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/elements/ds-alert";
import "../src/elements/ds-list";
import "../src/elements/ds-select";
import "../src/elements/ds-side-navigation";

afterEach(() => document.body.replaceChildren());

describe("backend-friendly Web Component events", () => {
  it("emits ds-change with select value, label, and name", async () => {
    const element = document.createElement("ds-select");
    element.setAttribute("label", "상태");
    element.setAttribute("name", "status");
    element.innerHTML = '<option value="active">활성</option><option value="inactive">비활성</option>';
    const handler = vi.fn();
    element.addEventListener("ds-change", handler);
    document.body.append(element);

    await waitFor(() => expect(element.shadowRoot?.querySelectorAll("option")).toHaveLength(2));
    fireEvent.change(element.shadowRoot!.querySelector("select")!, { target: { value: "inactive" } });

    expect(handler).toHaveBeenCalledOnce();
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      value: "inactive",
      label: "비활성",
      name: "status",
    });
  });

  it("emits delegated list selection detail", async () => {
    const element = document.createElement("ds-list");
    element.setAttribute("selectable", "");
    element.innerHTML = '<li data-value="users">사용자 관리</li><li data-value="roles">권한 관리</li>';
    const handler = vi.fn();
    element.addEventListener("ds-select", handler);
    document.body.append(element);

    await waitFor(() => expect(element.shadowRoot?.querySelector("ul")).toBeTruthy());
    (element.querySelectorAll("li")[1] as HTMLLIElement).click();
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      value: "roles",
      label: "권한 관리",
      index: 1,
    });

    handler.mockClear();
    const firstItem = element.querySelector("li") as HTMLLIElement;
    expect(firstItem).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(firstItem, { key: "Enter" });
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({
      value: "users",
      label: "사용자 관리",
      index: 0,
    });
  });

  it("updates side navigation state and exposes dismiss reason", async () => {
    const navigation = document.createElement("ds-side-navigation");
    const toggleHandler = vi.fn();
    navigation.addEventListener("ds-toggle", toggleHandler);
    document.body.append(navigation);
    await waitFor(() => expect(navigation.shadowRoot?.querySelector("button")).toBeTruthy());
    (navigation.shadowRoot!.querySelector("button") as HTMLButtonElement).click();
    expect(navigation).toHaveAttribute("collapsed");
    expect((toggleHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({ collapsed: true });

    const alert = document.createElement("ds-alert");
    alert.setAttribute("dismissible", "");
    const closeHandler = vi.fn();
    alert.addEventListener("ds-close", closeHandler);
    document.body.append(alert);
    await waitFor(() => expect(alert.shadowRoot?.querySelector("button")).toBeTruthy());
    (alert.shadowRoot!.querySelector("button") as HTMLButtonElement).click();
    expect(alert.hidden).toBe(true);
    expect((closeHandler.mock.calls[0][0] as CustomEvent).detail).toEqual({ reason: "dismiss" });
  });
});
