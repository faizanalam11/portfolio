import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Stage from "@/components/Stage";
import TagList from "@/components/TagList";
import { snippets } from "@/content/snippets";
import { stagger } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "Snippets",
  description: "Small, accessible UI components with live demos and their source code.",
};

export default function SnippetsPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="reveal flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Snippets</h1>
        <p className="text-lg leading-relaxed text-muted text-pretty">
          Small UI pieces where I sweat the details: motion, keyboard support and screen readers.
          Play with them here, then read the code.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {snippets.map(({ slug, title, description, tags, Demo }, i) => (
          <li
            key={slug}
            className="reveal flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
            style={stagger(i + 1)}
          >
            <Stage className="h-80 border-b border-border">
              <Demo />
            </Stage>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div>
                <h2 className="font-medium">
                  <Link href={`/snippets/${slug}`} className="hover:underline hover:underline-offset-4">
                    {title}
                  </Link>
                </h2>
                <p className="text-sm leading-relaxed text-muted">{description}</p>
              </div>
              <div className="mt-auto flex items-end justify-between gap-3">
                <TagList tags={tags} label="Topics" />
                <Link
                  href={`/snippets/${slug}`}
                  aria-label={`View code for ${title}`}
                  className="group inline-flex shrink-0 items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
                >
                  Code
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
