import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies from engineering work at CloudSEK, plus personal projects.",
};

export default function ProjectsPage() {
  const work = projects.filter((project) => project.kind === "work");
  const personal = projects.filter((project) => project.kind === "personal");

  return (
    <div className="flex flex-col gap-16">
      <header className="reveal flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
        <p className="text-lg leading-relaxed text-muted text-pretty">
          Case studies from my work at CloudSEK, then things I&apos;ve built on my own.
        </p>
      </header>

      <Section title="Work at CloudSEK" index={1}>
        <ul className="-mx-3 flex flex-col gap-1">
          {work.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[4.5rem_1fr_auto] items-start gap-4 rounded-xl p-3 transition-colors hover:bg-foreground/[0.04] sm:grid-cols-[6rem_1fr_auto] dark:hover:bg-foreground/[0.06]"
              >
                {project.highlight && (
                  <div>
                    <p className="font-mono text-lg font-medium text-accent sm:text-xl">
                      {project.highlight.value}
                    </p>
                    <p className="font-mono text-[11px] leading-tight text-muted">
                      {project.highlight.label}
                    </p>
                  </div>
                )}
                <div>
                  <p className="font-medium">{project.title}</p>
                  <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>
                </div>
                <ArrowRight
                  className="mt-1 size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Personal" index={2}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {personal.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
