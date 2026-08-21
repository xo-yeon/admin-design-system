import { type HTMLAttributes, type ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  heading?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  children?: ReactNode;
}

export function Alert({
  variant = "info",
  heading,
  dismissible = false,
  onDismiss,
  className = "",
  children,
  ...props
}: AlertProps) {
  return (
    <div
      {...props}
      className={["ds-alert", className].filter(Boolean).join(" ")}
      data-variant={variant}
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
    >
      <span className="ds-alert__icon" aria-hidden="true">!</span>
      <div className="ds-alert__content">
        {heading ? <strong>{heading}</strong> : null}
        <div>{children}</div>
      </div>
      {dismissible ? (
        <button className="ds-alert__close" type="button" aria-label="알림 닫기" onClick={onDismiss}>
          ×
        </button>
      ) : null}
    </div>
  );
}
