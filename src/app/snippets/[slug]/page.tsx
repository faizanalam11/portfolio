import { readFile } from "node:fs/promises";
import path from "node:path";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/CodeBlock";
import Section from "@/components/Section";
import Stage from "@/components/Stage";
import TagList from "@/components/TagList";
import { getSnippet, snippets } from "@/content/snippets";
import { stagger } from "@/lib/stagger";
import AnimatedTabs from "@/snippets/animated-tabs";

type SnippetPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => snippets.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: SnippetPageProps): Promise<Metadata> {
  const snippet = getSnippet((await params).slug);
  return snippet ? { title: snippet.title, description: snippet.description } : {};
}

// Renders `backtick` spans in note text as inline code.
const withInlineCode = (text: string) =>
  text.split("`").map((part, i) =>
    i % 2 ? (
      <code
        key={i}
        className="rounded-md bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] dark:bg-foreground/10"
      >
        {part}
      </code>
    ) : (
      part
    ),
  );

export default async function SnippetPage({ params }: SnippetPageProps) {
  const snippet = getSnippet((await params).slug);
  if (!snippet) notFound();

  // Read the real files at build time, so the code shown is exactly the code running in the preview.
  const dir = path.join(process.cwd(), "src/snippets", snippet.slug);
  const [source, usage] = await Promise.all([
    readFile(path.join(dir, "index.tsx"), "utf8"),
    readFile(path.join(dir, "demo.tsx"), "utf8"),
  ]);

  const { Demo } = snippet;
  const index = snippets.indexOf(snippet);
  const previous = snippets[index - 1];
  const next = snippets[index + 1];

  return (
    <article className="flex flex-col gap-12">
      <header className="reveal flex flex-col gap-5">
        <Link
          href="/snippets"
          className="group inline-flex w-fit items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden
          />
          All snippets
        </Link>
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{snippet.title}</h1>
          <p className="text-lg leading-relaxed text-muted text-pretty">{snippet.description}</p>
          <TagList tags={snippet.tags} label="Topics" />
        </div>
      </header>

      <div className="reveal" style={stagger(1)}>
        <AnimatedTabs
          label="Snippet views"
          tabs={[
            {
              id: "preview",
              label: "Preview",
              content: (
                <Stage replayable className="min-h-96 rounded-xl border border-border bg-surface">
                  <Demo />
                </Stage>
              ),
            },
            {
              id: "code",
              label: "Code",
              content: (
                <div className="flex flex-col gap-4">
                  <CodeBlock code={source} filename={`snippets/${snippet.slug}/index.tsx`} />
                  <CodeBlock code={usage} filename={`snippets/${snippet.slug}/demo.tsx`} />
                </div>
              ),
            },
          ]}
        />
      </div>

      <Section title="How it works" index={2}>
        <ul className="flex list-disc flex-col gap-2.5 pl-5 leading-relaxed marker:text-muted/50">
          {snippet.notes.map((note) => (
            <li key={note} className="pl-1">
              {withInlineCode(note)}
            </li>
          ))}
        </ul>
        {snippet.usedOnSite && (
          <p className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted">
            <span className="font-medium text-foreground">Used on this site: </span>
            {snippet.usedOnSite}
          </p>
        )}
      </Section>

      <nav aria-label="More snippets" className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/snippets/${previous.slug}`}
            className="flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:border-foreground/20"
          >
            <span className="font-mono text-xs text-muted">← Previous</span>
            <span className="font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span aria-hidden />
        )}
        {next && (
          <Link
            href={`/snippets/${next.slug}`}
            className="flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:border-foreground/20 sm:text-right"
          >
            <span className="font-mono text-xs text-muted">Next →</span>
            <span className="font-medium">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
