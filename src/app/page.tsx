import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import profile from "@/assets/images/profile.png";
import Section from "@/components/Section";
import TagList from "@/components/TagList";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { siteConfig, socialLinks } from "@/content/site";
import { stagger } from "@/lib/stagger";
import CopyButton from "@/snippets/copy-button";

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <div className="flex flex-col gap-20">
      <section aria-labelledby="intro" className="flex flex-col gap-6">
        <div className="reveal flex items-center gap-4">
          {/* The photo is a wide shot, so zoom in around the face instead of showing the whole frame. */}
          <div className="size-16 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
            <Image
              src={profile}
              alt={`Portrait of ${siteConfig.name}`}
              placeholder="blur"
              priority
              sizes="128px"
              className="size-full origin-[52%_37%] scale-150 object-cover"
            />
          </div>
          <div>
            <h1 id="intro" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {siteConfig.name}
            </h1>
            <p className="text-muted">
              {siteConfig.role} · {siteConfig.location}
            </p>
          </div>
        </div>

        {siteConfig.openToWork && (
          <p
            className="reveal inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
            style={stagger(1)}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to full stack roles
          </p>
        )}

        <p className="reveal text-lg leading-relaxed text-pretty" style={stagger(2)}>
          I build fast, well-tested web apps end to end, from React and Next.js interfaces to Node.js
          APIs.
          I&apos;m currently an SDE Intern on the Core Platform team at{" "}
          <a
            href="https://www.cloudsek.com"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            CloudSEK
          </a>
          , where I restyled our Button component and rolled it out across 620+ files, and moved large
          parts of the platform off Chakra UI.
        </p>

        <div className="reveal flex flex-wrap items-center gap-x-5 gap-y-3" style={stagger(3)}>
          <div className="flex items-center gap-1">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              <Mail className="size-4" aria-hidden />
              Email me
            </a>
            <CopyButton
              text={siteConfig.email}
              label="Copy email address"
              className="p-2.5 hover:bg-foreground/[0.04] dark:hover:bg-foreground/10"
            />
          </div>
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/[0.04] dark:hover:bg-foreground/10"
          >
            <FileText className="size-4" aria-hidden />
            Resume
          </a>
          <ul className="flex gap-4 text-sm text-muted">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
                >
                  {link.name}
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section
        title="Experience"
        index={4}
        link={{ href: "/experience", label: "Full experience" }}
      >
        <ul className="flex flex-col gap-5">
          {experience.map((item) => (
            <li
              key={item.company}
              className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <p className="font-medium">{item.company}</p>
                <p className="text-sm text-muted">
                  {[item.role, item.team].filter(Boolean).join(" · ")}
                </p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted">
                {item.start} — {item.end}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Selected work" index={5} link={{ href: "/projects", label: "All projects" }}>
        <ul className="-mx-3 flex flex-col gap-1">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex items-start justify-between gap-4 rounded-xl p-3 transition-colors hover:bg-foreground/[0.04] dark:hover:bg-foreground/[0.06]"
              >
                <div className="flex flex-col gap-2">
                  <div>
                    <p className="font-medium">{project.title}</p>
                    <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>
                  </div>
                  <TagList tags={project.stack} />
                </div>
                <ArrowRight
                  className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Get in touch" index={6}>
        <p className="leading-relaxed text-pretty">
          I&apos;m looking for full stack engineering roles where performance, reliability and craft
          matter. The fastest way to reach me is{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </Section>
    </div>
  );
}
