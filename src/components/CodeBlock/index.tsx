import { codeToHtml } from "shiki";
import CopyButton from "@/snippets/copy-button";

type CodeBlockProps = {
  code: string;
  lang?: string;
  filename?: string;
};

// Highlighted at build time; both themes are emitted as CSS variables and switched in globals.css.
const CodeBlock = async ({ code, lang = "tsx", filename }: CodeBlockProps) => {
  const source = code.trimEnd();
  const html = await codeToHtml(source, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border py-1.5 pr-2 pl-4">
        <figcaption className="font-mono text-xs text-muted">{filename ?? lang}</figcaption>
        <CopyButton text={source} label="Copy code" className="p-1.5" />
      </div>
      <div className="text-[13px] leading-6" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
};

export default CodeBlock;
