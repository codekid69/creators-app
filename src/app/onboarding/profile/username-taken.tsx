import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/button";
import { FieldError } from "@/components/ui/input";
import { usernameSuggestions } from "./profile-state";

type UsernameTakenProps = {
  id: string;
  username: string;
  lastName: string;
  onPick: (suggestion: string) => void;
};

/** 3f "Error (Username Taken)": the error line and the free usernames to try instead. */
export function UsernameTaken({ id, username, lastName, onPick }: UsernameTakenProps) {
  return (
    <div id={id}>
      <FieldError className="mt-1.5">This username is already taken.</FieldError>
      <div className="mt-[2px] flex items-start gap-2.5">
        <span className="pt-px text-[12px] leading-4 text-[#73737a]">Try:</span>
        <ul className="flex flex-wrap gap-2" aria-label="Available usernames">
          {usernameSuggestions(username, lastName).map((suggestion) => (
            <li key={suggestion}>
              <button
                type="button"
                onClick={() => onPick(suggestion)}
                className={cn(
                  "h-[23px] rounded-full bg-[#f2f2f5] px-2.5 text-[12px] text-ink-strong hover:bg-surface-subtle-hover active:bg-line",
                  PRESSABLE,
                )}
              >
                {suggestion}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
