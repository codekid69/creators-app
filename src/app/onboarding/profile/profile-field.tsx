import { useId } from "react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/cn";

type ProfileFieldProps = Omit<InputProps, "inputSize"> & {
  label: string;
};

/** Small secondary label over a 56px field, as on the 3f profile card. */
export function ProfileField({ label, invalid, className, ...inputProps }: ProfileFieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[13px] leading-4 font-medium text-ink-secondary">
        {label}
      </label>
      <Input
        id={id}
        invalid={invalid}
        className={cn("mt-1.5 text-ink", invalid && "border-[1.5px]")}
        {...inputProps}
      />
    </div>
  );
}
