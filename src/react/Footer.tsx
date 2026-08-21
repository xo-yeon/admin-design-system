import { type HTMLAttributes, type ReactNode } from "react";

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  copyright?: string;
  actions?: ReactNode;
}

export function Footer({ copyright, actions, className = "", children, ...props }: FooterProps) {
  return (
    <footer {...props} className={["ds-footer", className].filter(Boolean).join(" ")}>
      <div>{children ?? copyright}</div>
      {actions ? <div className="ds-footer__actions">{actions}</div> : null}
    </footer>
  );
}
