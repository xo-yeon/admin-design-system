import { forwardRef, type InputHTMLAttributes } from "react";
import { Input } from "./Input";

export type DateTimeMode = "date" | "time" | "datetime-local";

export interface DateTimeProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
  mode?: DateTimeMode;
}

export const DateTime = forwardRef<HTMLInputElement, DateTimeProps>(
  function DateTime({ mode = "datetime-local", ...props }, ref) {
    return <Input {...props} ref={ref} type={mode} />;
  },
);
