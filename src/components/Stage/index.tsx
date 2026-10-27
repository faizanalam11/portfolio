"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";

type StageProps = {
  children: React.ReactNode;
  /** Shows a replay button that remounts the demo to reset its state. */
  replayable?: boolean;
  className?: string;
};

const Stage = ({ children, replayable = false, className = "" }: StageProps) => {
  const [run, setRun] = useState(0);

  return (
    <div
      className={`relative grid place-items-center overflow-hidden p-6 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] ${className}`}
    >
      <div key={run} className="grid w-full place-items-center">
        {children}
      </div>
      {replayable && (
        <button
          type="button"
          onClick={() => setRun((current) => current + 1)}
          aria-label="Reset demo"
          className="absolute top-2 right-2 grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
        >
          <RotateCcw className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
};

export default Stage;
