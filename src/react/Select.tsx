import { forwardRef, useId, type SelectHTMLAttributes } from "react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  error?: string;
  placeholder?: string;
  options?: SelectOption[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, placeholder, options = [], id, className = "", ...props },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = error ? `${selectId}-error` : undefined;
  const classes = ["ds-select", className].filter(Boolean).join(" ");

  return (
    <label className="ds-field" htmlFor={selectId}>
      {label ? <span className="ds-field__label">{label}</span> : null}
      <span className="ds-select-wrap">
        <select
          {...props}
          ref={ref}
          id={selectId}
          className={classes}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
      </span>
      {error ? (
        <span id={errorId} className="ds-field__error">
          {error}
        </span>
      ) : null}
    </label>
  );
});
