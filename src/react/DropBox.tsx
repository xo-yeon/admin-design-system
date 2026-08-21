import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type DragEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
} from "react";

export interface DropBoxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label?: string;
  hint?: string;
  onFilesChange?: (files: File[]) => void;
}

export const DropBox = forwardRef<HTMLInputElement, DropBoxProps>(function DropBox(
  {
    label = "파일 업로드",
    hint = "파일을 끌어다 놓거나 클릭해 선택하세요.",
    className = "",
    disabled,
    multiple,
    accept,
    onFilesChange,
    ...props
  },
  forwardedRef,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);
  useImperativeHandle(forwardedRef, () => inputRef.current as HTMLInputElement);

  const setFiles = (files: File[]) => {
    const selected = multiple ? files : files.slice(0, 1);
    setFileNames(selected.map((file) => file.name));
    onFilesChange?.(selected);
  };

  const openPicker = () => {
    if (!disabled) inputRef.current?.click();
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (!disabled) setFiles(Array.from(event.dataTransfer.files));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  };

  return (
    <div
      className={["ds-drop-box", className].filter(Boolean).join(" ")}
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={(event) => {
        if (event.target !== inputRef.current) openPicker();
      }}
      onKeyDown={onKeyDown}
      onDragEnter={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <input
        {...props}
        ref={inputRef}
        className="ds-drop-box__input"
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => setFiles(Array.from(event.currentTarget.files ?? []))}
      />
      <span className="ds-drop-box__icon" aria-hidden="true">↑</span>
      <strong>{label}</strong>
      <span className="ds-drop-box__hint">{hint}</span>
      {fileNames.length ? (
        <span className="ds-drop-box__files" aria-live="polite">
          {fileNames.join(", ")}
        </span>
      ) : null}
    </div>
  );
});
