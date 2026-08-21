import { type HTMLAttributes } from "react";

export interface MainProps extends HTMLAttributes<HTMLElement> {
  maxWidth?: "none" | "sm" | "md" | "lg";
  padded?: boolean;
}

export function Main({ maxWidth = "lg", padded = true, className = "", ...props }: MainProps) {
  return (
    <main
      {...props}
      className={["ds-main", className].filter(Boolean).join(" ")}
      data-max-width={maxWidth}
      data-padded={padded || undefined}
    />
  );
}
