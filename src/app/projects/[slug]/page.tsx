import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { stagger } from "@/lib/stagger";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { default: Body } = await project.body();
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  const links = [
    { label: "Live site", href: project.links.live },
    { label: "Source", href: project.links.source },
    { label: "Demo video", href: project.links.demo },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  const meta = [
    { term: "Role", detail: project.role },
    { term: "Period", detail: project.period },
    { term: "Stack", detail: project.stack.join(", ") },
  ];

  return (
    <article className="flex flex-col gap-10">
      <header className="reveal flex flex-col gap-6">
        <Link
          href="/projects"
          className="group inline-flex w-fit items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden
          />
          All projects
        </Link>

        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs tracking-wider text-muted uppercase">
            {project.kind === "work" ? "Work · CloudSEK" : "Personal project"}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted text-pretty">{project.summary}</p>
        </div>

        <dl className="grid grid-cols-2 gap-4 border-y border-border py-4 text-sm sm:grid-cols-3">
          {meta.map(({ term, detail }) => (
            <div key={term} className="last:col-span-2 sm:last:col-span-1">
              <dt className="font-mono text-xs text-muted">{term}</dt>
              <dd className="mt-0.5">{detail}</dd>
            </div>
          ))}
        </dl>

        {links.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-foreground/[0.04] dark:hover:bg-foreground/10"
                >
                  {link.label}
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.cover ? (
        <div className="reveal overflow-hidden rounded-xl border border-border" style={stagger(1)}>
          <Image
            src={project.cover}
            alt={`Screenshot of ${project.title}`}
            placeholder="blur"
            priority
            sizes="(min-width: 672px) 624px, 100vw"
            className="w-full"
          />
        </div>
      ) : (
        project.highlight && (
          <div
            className="reveal flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-xl border border-border bg-surface px-6 py-8"
            style={stagger(1)}
          >
            <span className="font-mono text-5xl font-semibold tracking-tight text-accent">
              {project.highlight.value}
            </span>
            <span className="text-muted">{project.highlight.label}</span>
          </div>
        )
      )}

      <div className="reveal [&>*:first-child]:mt-0" style={stagger(2)}>
        <Body />
      </div>

      <nav aria-label="More projects" className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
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
            href={`/projects/${next.slug}`}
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
