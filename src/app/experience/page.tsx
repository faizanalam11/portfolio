import type { Metadata } from "next";
import ExperienceItem from "@/components/ExperienceItem";
import Section from "@/components/Section";
import { achievements, education, experience, skills } from "@/content/experience";
import { siteConfig } from "@/content/site";
import { stagger } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "Experience",
  description: `Work history, shipped projects, skills and education of ${siteConfig.name}, ${siteConfig.role}.`,
};

export default function ExperiencePage() {
  return (
    <div className="flex flex-col gap-16">
      <header className="reveal flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Experience</h1>
        <p className="text-lg leading-relaxed text-muted text-pretty">
          Where I&apos;ve worked, what I shipped, and the tools I reach for.{" "}
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Download my resume
          </a>
          .
        </p>
      </header>

      <Section title="Work" index={1}>
        <div className="flex flex-col gap-12">
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} />
          ))}
        </div>
      </Section>

      <Section title="Skills" index={2}>
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[9rem_1fr]">
          {skills.map(({ group, items }) => (
            <div key={group} className="contents">
              <dt className="font-mono text-xs leading-6 text-muted">{group}</dt>
              <dd className="mb-2 text-[15px] leading-relaxed sm:mb-0">{items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education" index={3}>
        <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[9rem_1fr]">
          <p className="font-mono text-xs leading-6 text-muted">Graduated {education.graduated}</p>
          <div>
            <p className="font-medium">{education.degree}</p>
            <p className="text-sm text-muted">
              {education.school} · {education.grade}
            </p>
          </div>
        </div>
      </Section>

      <Section title="Problem solving" index={4}>
        <ul className="grid gap-3 sm:grid-cols-3">
          {achievements.map((item, i) => (
            <li
              key={item.label}
              className="reveal rounded-xl border border-border p-4"
              style={stagger(5 + i)}
            >
              <p className="font-medium">{item.label}</p>
              <p className="text-sm text-muted">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                  >
                    {item.detail}
                  </a>
                ) : (
                  item.detail
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
