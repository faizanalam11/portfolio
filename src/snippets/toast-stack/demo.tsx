"use client";

import { useRef } from "react";
import ToastStack, { useToasts } from "@/snippets/toast-stack";

const messages = [
  { title: "Changes saved", description: "Your profile is up to date." },
  { title: "Link copied", description: "Paste it anywhere to share." },
  { title: "Deploy started", description: "Building portfolio@main…" },
  { title: "Invite sent", description: "They'll get an email shortly." },
];

const ToastStackDemo = () => {
  const { toasts, push, dismiss } = useToasts();
  const count = useRef(0);

  const show = () => {
    push(messages[count.current % messages.length]);
    count.current += 1;
  };

  return (
    <div className="flex h-72 w-full flex-col items-center justify-between">
      <button
        type="button"
        onClick={show}
        className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/[0.04] dark:hover:bg-foreground/10"
      >
        Show a toast
      </button>
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
};

export default ToastStackDemo;
