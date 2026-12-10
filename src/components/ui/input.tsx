import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({
  className = "",
  type = "text",
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      className={`w-full min-h-11 rounded-control border border-outline
        bg-surface px-4 py-3 text-sm text-ink
        placeholder:text-ink-muted
        transition-colors
        focus:border-brand-action
        focus:outline-2
        focus:outline-offset-1
        focus:outline-brand-action
        aria-[invalid=true]:border-danger
        disabled:cursor-not-allowed
        disabled:bg-surface-muted
        disabled:opacity-60
        ${className}`}
      {...props}
    />
  );
}