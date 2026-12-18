import { cn } from "@/lib/cn";
import { tabsCopy } from "../copy";

/** Brands / Fans switch above the request list (C23, C36). This prototype covers Fans. */
export function FanTabs({ onBrands }: { onBrands: () => void }) {
  return (
    <div
      role="group"
      aria-label="Request type"
      className="flex h-11 w-fit items-center gap-1 rounded-panel border border-line bg-white p-1"
    >
      <TabButton active={false} onClick={onBrands}>
        {tabsCopy.brands}
      </TabButton>
      <TabButton active>{tabsCopy.fans}</TabButton>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick?: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-[34px] rounded-control px-[18px] text-[14px] transition-colors",
        active
          ? "bg-ink-strong font-semibold text-white"
          : "text-ink-secondary hover:bg-surface-subtle hover:text-ink-strong active:bg-surface-subtle-hover",
      )}
    >
      {children}
    </button>
  );
}
