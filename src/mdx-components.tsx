import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

const linkClass =
  "font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 mb-4 text-lg font-semibold tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 font-semibold" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed text-pretty" {...props} />,
  ul: (props) => (
    <ul className="my-4 flex list-disc flex-col gap-2 pl-5 marker:text-muted/50" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 flex list-decimal flex-col gap-2 pl-5 marker:text-muted" {...props} />
  ),
  li: (props) => <li className="pl-1 leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-semibold" {...props} />,
  hr: () => <hr className="my-10 border-border" />,
  blockquote: (props) => (
    <blockquote className="my-6 border-l-2 border-accent pl-4 text-muted" {...props} />
  ),
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
        {children}
      </a>
    ),
  code: (props) => (
    <code
      className="rounded-md bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] dark:bg-foreground/10"
      {...props}
    />
  ),
  // Fenced blocks arrive as <pre><code className="language-x">…</code></pre>; hand them to CodeBlock.
  pre: ({ children }) => {
    const { className = "", children: code } = (
      children as React.ReactElement<{ className?: string; children: string }>
    ).props;

    return (
      <div className="my-6">
        <CodeBlock code={code} lang={className.replace("language-", "") || "text"} />
      </div>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
