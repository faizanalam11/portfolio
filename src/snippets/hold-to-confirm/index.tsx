"use client";

import { Check, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type State = "idle" | "holding" | "done";

type HoldToConfirmProps = {
  label?: string;
  doneLabel?: string;
  /** How long the button must be held, in milliseconds. */
  duration?: number;
  onConfirm?: () => void;
};

const HOLD_KEYS = [" ", "Enter"];

const HoldToConfirm = ({
  label = "Hold to delete",
  doneLabel = "Deleted",
  duration = 1500,
  onConfirm,
}: HoldToConfirmProps) => {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    if (state !== "idle") return;
    setState("holding");
    timer.current = setTimeout(() => {
      setState("done");
      onConfirm?.();
      timer.current = setTimeout(() => setState("idle"), 1500);
    }, duration);
  };

  const cancel = () => {
    if (state !== "holding") return;
    clearTimeout(timer.current);
    setState("idle");
  };

  // The fill is driven by a CSS transition: linear while holding, a quick ease-out rewind on release.
  const fill: React.CSSProperties = {
    clipPath: state === "idle" ? "inset(0 100% 0 0)" : "inset(0 0 0 0)",
    transition:
      state === "holding" ? `clip-path ${duration}ms linear` : "clip-path 200ms ease-out",
  };

  return (
    <>
      <button
        type="button"
        onPointerDown={start}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onKeyDown={(event) => {
          if (!HOLD_KEYS.includes(event.key)) return;
          event.preventDefault();
          if (!event.repeat) start();
        }}
        onKeyUp={(event) => {
          if (HOLD_KEYS.includes(event.key)) cancel();
        }}
        onContextMenu={(event) => event.preventDefault()}
        className="relative overflow-hidden rounded-full border border-red-600/25 bg-red-600/[0.06] px-5 py-2.5 text-sm font-medium text-red-700 select-none [-webkit-touch-callout:none] dark:border-red-400/25 dark:bg-red-400/10 dark:text-red-300"
      >
        <span className="flex items-center gap-2">
          <Trash2 className="size-4" aria-hidden />
          {label}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center gap-2 bg-red-600 text-white dark:bg-red-500"
          style={fill}
        >
          {state === "done" ? <Check className="size-4" /> : <Trash2 className="size-4" />}
          {state === "done" ? doneLabel : label}
        </span>
      </button>
      <span role="status" className="sr-only">
        {state === "done" ? doneLabel : ""}
      </span>
    </>
  );
};

export default HoldToConfirm;
