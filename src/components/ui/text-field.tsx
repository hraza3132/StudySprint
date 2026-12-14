import type { ComponentProps } from "react";

type TextFieldProps = Omit<
  ComponentProps<"input">,
  "id" | "name" | "className" | "aria-invalid" | "aria-describedby"
> & {
  id: string;
  name: string;
  label: string;
  /** Server-returned error for this field, shown under the input. */
  error?: string;
};

export function TextField({ id, name, label, error, ...input }: TextFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <input
        {...input}
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={
          "min-h-11 rounded-md border bg-card px-3 text-base " +
          (error ? "border-error" : "border-ink/20")
        }
      />
      <p id={errorId} aria-live="polite" className="min-h-5 text-sm text-error">
        {error}
      </p>
    </div>
  );
}
