"use client";

import AnimatedTabs from "@/snippets/animated-tabs";

const panel = (text: string) => (
  <p className="rounded-lg border border-border bg-background p-4 text-sm text-muted">{text}</p>
);

const tabs = [
  { id: "account", label: "Account", content: panel("Update your name, email and avatar.") },
  { id: "password", label: "Password", content: panel("Change your password and turn on 2FA.") },
  { id: "billing", label: "Billing", content: panel("Manage your plan, invoices and cards.") },
];

const AnimatedTabsDemo = () => {
  return <AnimatedTabs tabs={tabs} label="Settings" className="w-full max-w-xs" />;
};

export default AnimatedTabsDemo;
