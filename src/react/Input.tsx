import { forwardRef, useId, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className = "", ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const classes = ["ds-input", className].filter(Boolean).join(" ");

  return (
    <label className="ds-field" htmlFor={inputId}>
      {label ? <span className="ds-field__label">{label}</span> : null}
      <input
        {...props}
        ref={ref}
        id={inputId}
        className={classes}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
      />
      {error ? (
        <span id={errorId} className="ds-field__error">
          {error}
        </span>
      ) : null}
    </label>
  );
});
