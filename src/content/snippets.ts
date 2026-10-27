import AnimatedTabsDemo from "@/snippets/animated-tabs/demo";
import CopyButtonDemo from "@/snippets/copy-button/demo";
import HoldToConfirmDemo from "@/snippets/hold-to-confirm/demo";
import ToastStackDemo from "@/snippets/toast-stack/demo";

export type Snippet = {
  /** Also the folder name under src/snippets — its index.tsx and demo.tsx are shown as the code. */
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /** "How it works" bullets; text in `backticks` renders as inline code. */
  notes: string[];
  usedOnSite?: string;
  Demo: React.ComponentType;
};

export const snippets: Snippet[] = [
  {
    slug: "animated-tabs",
    title: "Animated tabs",
    description: "Tabs with a sliding indicator and the full WAI-ARIA keyboard model.",
    tags: ["Motion", "Accessibility", "Keyboard"],
    notes: [
      "The indicator is a single `motion.span` with a shared `layoutId`, so Motion springs it between tabs without any measuring code.",
      "Roving tabindex: only the selected tab is in the tab order. ←/→ move between tabs and wrap around; Home/End jump to the ends.",
      "Tabs and panels are linked with `aria-controls` and `aria-labelledby`, using `useId` so several instances can share a page.",
      "Inactive panels stay mounted but `hidden`, so anything inside them keeps its state when you switch back.",
    ],
    usedOnSite: "The Preview / Code switcher on every snippet page.",
    Demo: AnimatedTabsDemo,
  },
  {
    slug: "toast-stack",
    title: "Toast stack",
    description: "Notifications that stack into a deck, fan out on hover, and pause while you read.",
    tags: ["Motion", "Accessibility", "State"],
    notes: [
      "Toasts collapse into a deck behind the newest one and fan out when you hover or focus the stack.",
      "Each toast's auto-dismiss timer pauses while the stack is open and resumes with the time it had left, so nobody loses a message mid-read.",
      "The list is an `aria-live=\"polite\"` region: screen readers announce new toasts without stealing focus. Escape dismisses the newest one.",
      "Toasts beyond the third are `inert`, so hidden dismiss buttons can't be tabbed to.",
      "Transparent padding between expanded toasts keeps the hover area continuous, so the stack doesn't snap shut while the pointer crosses a gap.",
    ],
    Demo: ToastStackDemo,
  },
  {
    slug: "copy-button",
    title: "Copy button",
    description: "Copy to clipboard with an animated icon swap, a screen-reader announcement and a real failure state.",
    tags: ["Motion", "Accessibility", "Clipboard API"],
    notes: [
      "Uses the async Clipboard API. If the browser blocks it (insecure context, some in-app browsers) the button says so instead of pretending it worked.",
      "The icon swap uses `AnimatePresence` with `mode=\"popLayout\"`, so the outgoing and incoming icons cross-fade in the same spot.",
      "The result is announced through a `role=\"status\"` region placed outside the button, so it isn't folded into the button's accessible name.",
      "The reset timer is cleared on unmount and restarted on rapid repeat clicks.",
    ],
    usedOnSite: "Every code block on this site, and the copy-email button on the home page.",
    Demo: CopyButtonDemo,
  },
  {
    slug: "hold-to-confirm",
    title: "Hold to confirm",
    description: "A destructive action you press and hold to confirm, with a progress fill and keyboard support.",
    tags: ["Interaction", "Accessibility", "CSS"],
    notes: [
      "Progress is a CSS `clip-path` transition on an overlay: linear while holding, a quick ease-out rewind on release. No per-frame JavaScript.",
      "Works with mouse, touch and keyboard. Space or Enter start the hold (key repeat is ignored) and releasing the key cancels it.",
      "Leaving the button or a cancelled pointer also cancels, so a drag-away is always a safe exit.",
      "Completion is announced through a status region; the long-press context menu and text selection are disabled on touch devices.",
    ],
    Demo: HoldToConfirmDemo,
  },
];

export const getSnippet = (slug: string) => snippets.find((snippet) => snippet.slug === slug);
