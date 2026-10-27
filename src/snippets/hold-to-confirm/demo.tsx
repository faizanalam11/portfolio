"use client";

import HoldToConfirm from "@/snippets/hold-to-confirm";

const HoldToConfirmDemo = () => {
  return (
    <div className="flex flex-col items-center gap-3">
      <HoldToConfirm label="Hold to delete" doneLabel="Deleted" />
      <p className="text-xs text-muted">Press and hold, or focus it and hold Space.</p>
    </div>
  );
};

export default HoldToConfirmDemo;
