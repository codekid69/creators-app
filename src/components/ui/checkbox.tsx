import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "size"> & {
  label?: ReactNode;
  description?: ReactNode;
  /** Box size in px (20 in weekly hours, 18 in the copy popover). */
  size?: number;
  labelClassName?: string;
};

/** Native checkbox drawn as the black rounded square from the frames. */
export function Checkbox({
  label,
  description,
  size = 20,
  className,
  labelClassName,
  id,
  ...props
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  // The box is a label for its own input, so on touch screens it picks up the shared 44px hit area
  // (see globals.css) while the drawn square keeps its frame size.
  const box = (
    <label htmlFor={inputId} className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <input
        id={inputId}
        type="checkbox"
        className="peer absolute inset-0 m-0 cursor-pointer appearance-none rounded-[5px] border border-line-control bg-white transition-colors checked:border-ink-strong checked:bg-ink-strong enabled:not-checked:hover:border-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      />
      <Check
        aria-hidden
        strokeWidth={2.25}
        className="pointer-events-none absolute inset-0 m-auto hidden size-[70%] text-white peer-checked:block"
      />
    </label>
  );

  if (!label) return <span className={className}>{box}</span>;

  return (
    <div className={cn("flex items-start gap-3", className)}>
      {box}
      <span className="flex flex-col gap-0.5">
        <label
          htmlFor={inputId}
          className={cn("cursor-pointer text-[14px] leading-5 text-ink-strong", labelClassName)}
        >
          {label}
        </label>
        {description && (
          <span className="text-[12px] leading-4 text-ink-secondary">{description}</span>
        )}
      </span>
    </div>
  );
}
