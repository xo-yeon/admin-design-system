import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

export interface ListSelectDetail {
  value: string;
  label: string;
  index: number;
}

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  selectable?: boolean;
  onItemSelect?: (detail: ListSelectDetail) => void;
}

export const List = forwardRef<HTMLUListElement, ListProps>(function List(
  {
    selectable = false,
    onItemSelect,
    className = "",
    children,
    onClick,
    onKeyDown,
    ...props
  },
  ref,
) {
  const handleClick = (event: MouseEvent<HTMLUListElement>) => {
    onClick?.(event);
    if (!selectable || event.defaultPrevented) return;

    const item = (event.target as Element).closest("li");
    if (!item || !event.currentTarget.contains(item)) return;
    const items = Array.from(event.currentTarget.querySelectorAll(":scope > li"));
    onItemSelect?.({
      value: item.getAttribute("data-value") ?? String(items.indexOf(item)),
      label: item.textContent?.trim() ?? "",
      index: items.indexOf(item),
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    onKeyDown?.(event);
    if (!selectable || event.defaultPrevented || !["Enter", " "].includes(event.key)) return;

    const item = (event.target as Element).closest("li");
    if (!item || !event.currentTarget.contains(item)) return;
    event.preventDefault();
    item.click();
  };

  const accessibleChildren = selectable
    ? Children.map(children, (child) => {
        if (!isValidElement<HTMLAttributes<HTMLLIElement>>(child) || child.type !== "li") return child;
        return cloneElement(child, { tabIndex: child.props.tabIndex ?? 0 });
      })
    : children;

  return (
    <ul
      {...props}
      ref={ref}
      className={["ds-list", className].filter(Boolean).join(" ")}
      data-selectable={selectable || undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {accessibleChildren}
    </ul>
  );
});
