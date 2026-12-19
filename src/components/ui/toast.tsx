"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { useExitPresence } from "./use-presence";

type ToastAction = {
  label: string;
  onClick?: () => void;
};

type SuccessToastInput = {
  message: string;
  /** Underlined action at the end, such as "Undo" in C32. */
  action?: ToastAction;
  /** Milliseconds before it hides itself. */
  duration?: number;
  className?: string;
};

type ToastItem = { id: number } & SuccessToastInput;

type ToastApi = {
  success: (input: SuccessToastInput) => number;
  dismiss: (id: number) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

const SUCCESS_DURATION_MS = 5000;

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast must be used inside <ToastProvider>");
  return api;
}

/**
 * The green status toast at the bottom centre (C32, C40b). The call notification cards
 * (C51, C51b) live in components/notifications.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      success: (input) => {
        const id = nextId.current++;
        setItems([{ id, ...input }]);
        return id;
      },
      dismiss,
    }),
    [dismiss],
  );

  // A dismissed toast slides back down before it unmounts; a new one replaces it at once.
  const { present: success, closing } = useExitPresence(items[0]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div aria-live="polite" role="status" className="contents">
        {success && (
          <SuccessToast key={success.id} toast={success} closing={closing} dismiss={dismiss} />
        )}
      </div>
    </ToastContext.Provider>
  );
}

function SuccessToast({
  toast,
  closing,
  dismiss,
}: {
  toast: SuccessToastInput & { id: number };
  closing: boolean;
  dismiss: (id: number) => void;
}) {
  const { id, message, action, duration = SUCCESS_DURATION_MS, className } = toast;
  const onDismiss = () => dismiss(id);

  useEffect(() => {
    const timer = window.setTimeout(() => dismiss(id), duration);
    return () => window.clearTimeout(timer);
  }, [dismiss, id, duration]);

  return (
    <div
      // Frames are drawn on a 1024px tall viewport; taller captures keep the toast where the
      // design puts it (32px above the 1024px line) instead of sliding to the very bottom.
      style={{ bottom: "max(32px, calc(100vh - 992px))" }}
      inert={closing || undefined}
      className={cn(
        "fixed left-1/2 z-[60] flex h-[41px] -translate-x-1/2 items-center gap-3 rounded-field bg-success-strong px-4 text-[13px] font-medium whitespace-nowrap text-white shadow-toast max-sm:h-auto max-sm:min-h-[41px] max-sm:w-[calc(100vw-24px)] max-sm:py-2.5 max-sm:whitespace-normal",
        closing ? "pointer-events-none animate-toast-out" : "animate-toast-in",
        className,
      )}
    >
      <Check aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
      <span className="max-sm:flex-1">{message}</span>
      {action && (
        <button
          type="button"
          onClick={() => {
            action.onClick?.();
            onDismiss();
          }}
          className="ml-1 shrink-0 rounded-sm font-semibold underline underline-offset-2 transition-opacity hover:opacity-80 focus-visible:outline-white active:opacity-70 max-sm:-my-2.5 max-sm:min-h-11 max-sm:px-1"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
