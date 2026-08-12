import { forwardRef, type ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "outlined"
  | "subtle"
  | "white"
  | "secondary"
  | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", className = "", type = "button", ...props },
  ref,
) {
  const classes = ["ds-button", className].filter(Boolean).join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-variant={variant} {...props} />
  );
});
