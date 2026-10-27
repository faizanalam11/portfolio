"use client";

import { motion } from "motion/react";
import { useId, useRef, useState } from "react";

export type Tab = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
};

type AnimatedTabsProps = {
  tabs: Tab[];
  /** Accessible name for the tab list. */
  label: string;
  defaultTab?: string;
  className?: string;
};

const AnimatedTabs = ({ tabs, label, defaultTab, className = "" }: AnimatedTabsProps) => {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Roving tabindex: arrows/Home/End move focus and selection together (WAI-ARIA tabs pattern).
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    const tab = next === undefined ? undefined : tabs[next];
    if (next === undefined || !tab) return;

    event.preventDefault();
    setActive(tab.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex rounded-full border border-border bg-surface p-1"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === active;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`relative isolate rounded-full px-3 py-1 text-sm transition-colors ${
                selected ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId={`${baseId}-indicator`}
                  className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06] dark:bg-foreground/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={tab.id !== active}
          tabIndex={0}
          className="mt-4 rounded-xl"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
};

export default AnimatedTabs;
