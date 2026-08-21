import { type HTMLAttributes, type ReactNode } from "react";

export interface SideNavigationProps extends HTMLAttributes<HTMLElement> {
  label?: string;
  collapsed?: boolean;
  brand?: ReactNode;
  footer?: ReactNode;
  onCollapsedChange?: (collapsed: boolean) => void;
}

export function SideNavigation({
  label = "주 메뉴",
  collapsed = false,
  brand,
  footer,
  onCollapsedChange,
  className = "",
  children,
  ...props
}: SideNavigationProps) {
  return (
    <aside
      {...props}
      className={["ds-side-navigation", className].filter(Boolean).join(" ")}
      data-collapsed={collapsed || undefined}
    >
      <div className="ds-side-navigation__top">
        <div className="ds-side-navigation__brand">{brand}</div>
        <button
          type="button"
          className="ds-side-navigation__toggle"
          aria-label={collapsed ? "사이드 메뉴 펼치기" : "사이드 메뉴 접기"}
          aria-expanded={!collapsed}
          onClick={() => onCollapsedChange?.(!collapsed)}
        >
          {collapsed ? "›" : "‹"}
        </button>
      </div>
      <nav className="ds-side-navigation__nav" aria-label={label}>{children}</nav>
      {footer ? <div className="ds-side-navigation__footer">{footer}</div> : null}
    </aside>
  );
}
