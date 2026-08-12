import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./Button";

export interface ModalProps {
  open: boolean;
  heading: string;
  children?: ReactNode;
  onClose?: () => void;
  portalTarget?: Element | DocumentFragment;
}

export function Modal({ open, heading, children, onClose, portalTarget }: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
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
      onMouseDown={onClose}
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
            onClick={onClose}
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
