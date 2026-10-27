"use client";

import { Check, Copy, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "copied" | "failed";

type CopyButtonProps = {
  text: string;
  /** Accessible name when the button has no visible label. */
  label?: string;
  className?: string;
  children?: React.ReactNode;
};

const icons = { idle: Copy, copied: Check, failed: X };

const announcements = {
  idle: "",
  copied: "Copied to clipboard",
  failed: "Couldn't copy. Select the text and copy it manually.",
};

const CopyButton = ({ text, label = "Copy to clipboard", className = "", children }: CopyButtonProps) => {
  const [status, setStatus] = useState<Status>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      // Clipboard access is denied in insecure contexts and some embedded browsers.
      setStatus("failed");
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus("idle"), 2000);
  };

  const Icon = icons[status];

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={children ? undefined : label}
        className={`inline-flex items-center gap-2 rounded-full text-muted transition-colors hover:text-foreground ${className}`}
      >
        <span className="relative grid size-4 place-items-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={status}
              initial={{ opacity: 0, scale: 0.4, filter: "blur(2px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.4, filter: "blur(2px)" }}
              transition={{ type: "spring", duration: 0.3, bounce: 0 }}
              className={`grid place-items-center ${status === "copied" ? "text-emerald-600 dark:text-emerald-400" : ""}`}
            >
              <Icon className="size-4" aria-hidden />
            </motion.span>
          </AnimatePresence>
        </span>
        {children}
      </button>
      {/* Kept outside the button so the status isn't folded into its accessible name. */}
      <span role="status" className="sr-only">
        {announcements[status]}
      </span>
    </>
  );
};

export default CopyButton;
