import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  heading?: string;
  description?: string;
  footer?: ReactNode;
  interactive?: boolean;
  selected?: boolean;
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  {
    heading,
    description,
    footer,
    interactive = false,
    selected = false,
    className = "",
    children,
    ...props
  },
  ref,
) {
  const { onKeyDown, onClick, ...articleProps } = props;

  return (
    <article
      {...articleProps}
      ref={ref}
      className={["ds-card", className].filter(Boolean).join(" ")}
      data-interactive={interactive || undefined}
      data-selected={selected || undefined}
      role={interactive ? "button" : articleProps.role}
      tabIndex={interactive ? (articleProps.tabIndex ?? 0) : articleProps.tabIndex}
      aria-pressed={interactive ? selected : undefined}
      onClick={onClick}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (interactive && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          event.currentTarget.click();
        }
      }}
    >
      {heading || description ? (
        <header className="ds-card__header">
          {heading ? <h3>{heading}</h3> : null}
          {description ? <p>{description}</p> : null}
        </header>
      ) : null}
      <div className="ds-card__body">{children}</div>
      {footer ? <footer className="ds-card__footer">{footer}</footer> : null}
    </article>
  );
});
