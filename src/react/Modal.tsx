import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./Button";

export interface ModalProps {
  open: boolean;
  heading: string;
  children?: ReactNode;
  onClose?: (reason: ModalCloseReason) => void;
  portalTarget?: Element | DocumentFragment;
}

export type ModalCloseReason = "escape" | "backdrop" | "close-button";

export function Modal({ open, heading, children, onClose, portalTarget }: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.("escape");
    };

    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const content = (
    <div
      className="ds-modal-backdrop"
      part="backdrop"
      role="presentation"
      onMouseDown={() => onClose?.("backdrop")}
    >
      <section
        className="ds-modal"
        part="modal"
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="ds-modal__header" part="header">
          <h2>{heading}</h2>
          <Button
            ref={closeButtonRef}
            part="close-button"
            variant="subtle"
            aria-label="닫기"
            onClick={() => onClose?.("close-button")}
          >
            ×
          </Button>
        </header>
        <div className="ds-modal__body" part="body">
          {children}
        </div>
      </section>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(content, portalTarget ?? document.body);
}
