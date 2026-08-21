import { type HTMLAttributes } from "react";

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  label?: string;
  size?: SpinnerSize;
}

export function Spinner({ label = "로딩 중", size = "md", className = "", ...props }: SpinnerProps) {
  return (
    <span
      {...props}
      className={["ds-spinner-wrap", className].filter(Boolean).join(" ")}
      role="status"
      aria-live="polite"
    >
      <span className="ds-spinner" data-size={size} aria-hidden="true" />
      <span className="ds-spinner__label">{label}</span>
    </span>
  );
}
