"use client";

import CopyButton from "@/snippets/copy-button";

const CopyButtonDemo = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-background py-1.5 pr-1.5 pl-4 font-mono text-sm">
        <span>
          <span className="text-muted select-none">$ </span>npm install motion
        </span>
        <CopyButton
          text="npm install motion"
          label="Copy install command"
          className="p-1.5 hover:bg-foreground/[0.06]"
        />
      </div>
      <CopyButton
        text="https://github.com/faizanalam11/portfolio"
        className="border border-border bg-background px-3.5 py-1.5 text-sm font-medium"
      >
        Copy repo link
      </CopyButton>
    </div>
  );
};

export default CopyButtonDemo;
