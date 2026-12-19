import { ChevronRight, Sparkles } from "lucide-react";
import { aiAgentSummary } from "@/lib/data";

/** "Your AI agent spoke with 2 brands" summary under the next call. */
export function AgentCard({ onViewAll }: { onViewAll: () => void }) {
  return (
    <section
      aria-label="AI agent"
      className="flex h-[60px] items-center gap-3 rounded-panel border border-line bg-white pr-[14px] pl-4 max-xl:h-auto max-xl:min-h-[60px] max-xl:py-2.5"
    >
      <Sparkles aria-hidden className="size-4 shrink-0 text-ink-strong" strokeWidth={1.5} />
      <p className="min-w-0 flex-1 text-[13px] leading-[17px] text-ink-strong">{aiAgentSummary.text}</p>
      <button
        type="button"
        onClick={onViewAll}
        className="flex shrink-0 items-center gap-1.5 rounded-control text-[13px] font-semibold text-ink-strong hover:underline"
      >
        {aiAgentSummary.action}
        <ChevronRight aria-hidden className="size-3.5" strokeWidth={1.5} />
      </button>
    </section>
  );
}
