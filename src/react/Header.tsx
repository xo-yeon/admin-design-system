import { type HTMLAttributes, type ReactNode } from "react";

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  heading?: string;
  description?: string;
  menuButton?: boolean;
  menuExpanded?: boolean;
  actions?: ReactNode;
  onMenuToggle?: (expanded: boolean) => void;
}

export function Header({
  heading,
  description,
  menuButton = false,
  menuExpanded = false,
  actions,
  onMenuToggle,
  className = "",
  ...props
}: HeaderProps) {
  return (
    <header {...props} className={["ds-header", className].filter(Boolean).join(" ")}>
      {menuButton ? (
        <button
          className="ds-header__menu"
          type="button"
          aria-label="메뉴 열기"
          aria-expanded={menuExpanded}
          onClick={() => onMenuToggle?.(!menuExpanded)}
        >
          ☰
        </button>
      ) : null}
      <div className="ds-header__title">
        {heading ? <h1>{heading}</h1> : null}
        {description ? <p>{description}</p> : null}
      </div>
      {actions ? <div className="ds-header__actions">{actions}</div> : null}
    </header>
  );
}
