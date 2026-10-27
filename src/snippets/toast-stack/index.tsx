"use client";

import { CircleCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type Toast = { id: number; title: string; description?: string };

const DURATION = 4000;
const VISIBLE = 3;
// Fixed toast height lets the expanded layout be computed without measuring the DOM.
const HEIGHT = 64;
const GAP = 8;

export const useToasts = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const push = (toast: Omit<Toast, "id">) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((current) => [{ ...toast, id }, ...current].slice(0, VISIBLE + 2));
  };

  const dismiss = (id: number) =>
    setToasts((current) => current.filter((toast) => toast.id !== id));

  return { toasts, push, dismiss };
};

type ToastItemProps = {
  toast: Toast;
  index: number;
  expanded: boolean;
  onDismiss: (id: number) => void;
};

const ToastItem = ({ toast, index, expanded, onDismiss }: ToastItemProps) => {
  const remaining = useRef(DURATION);

  // Pause while the stack is expanded, then resume with whatever time was left.
  useEffect(() => {
    if (expanded) return;
    const startedAt = Date.now();
    const timer = setTimeout(() => onDismiss(toast.id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt;
    };
  }, [expanded, onDismiss, toast.id]);

  const hidden = index >= VISIBLE;

  return (
    <motion.li
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{
        opacity: hidden ? 0 : expanded ? 1 : 1 - index * 0.15,
        y: expanded ? -index * (HEIGHT + GAP) : -index * 10,
        scale: expanded ? 1 : 1 - index * 0.05,
      }}
      exit={{ opacity: 0, y: 12, scale: 0.96, transition: { duration: 0.15 } }}
      transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
      style={{ zIndex: VISIBLE + 2 - index }}
      inert={hidden}
      // Top padding fills the gap between expanded toasts so hovering across it doesn't collapse the stack.
      className="absolute inset-x-0 bottom-0 origin-bottom"
    >
      <div style={{ paddingTop: GAP }}>
        <div
          className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 shadow-lg shadow-black/5 dark:shadow-black/40"
          style={{ height: HEIGHT }}
        >
          <CircleCheck className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{toast.title}</p>
            {toast.description && <p className="truncate text-xs text-muted">{toast.description}</p>}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="grid size-6 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </motion.li>
  );
};

type ToastStackProps = {
  toasts: Toast[];
  onDismiss: (id: number) => void;
  className?: string;
};

const ToastStack = ({ toasts, onDismiss, className = "" }: ToastStackProps) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const expanded = hovered || focused;

  return (
    <section aria-label="Notifications" className={className}>
      <ol
        aria-live="polite"
        className="relative w-72 max-w-full"
        style={{ height: HEIGHT }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
        onKeyDown={(event) => {
          const newest = toasts[0];
          if (event.key === "Escape" && newest) onDismiss(newest.id);
        }}
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast, index) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              index={index}
              expanded={expanded}
              onDismiss={onDismiss}
            />
          ))}
        </AnimatePresence>
      </ol>
    </section>
  );
};

export default ToastStack;
