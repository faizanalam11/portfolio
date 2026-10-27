import { ArrowUpRight, FileText, Mail } from "lucide-react";
import Image from "next/image";
import avatar from "@/assets/images/avatar.jpg";
import { siteConfig, socialLinks } from "@/content/site";

export default function Home() {
  return (
    <section aria-labelledby="intro" className="flex flex-col gap-6">
      <div className="reveal flex items-center gap-4">
        <Image
          src={avatar}
          alt={`Portrait of ${siteConfig.name}`}
          placeholder="blur"
          priority
          sizes="64px"
          className="size-16 rounded-full object-cover ring-1 ring-border"
        />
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
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to frontend roles
        </p>
      )}

      <p
        className="reveal text-lg leading-relaxed text-pretty"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        I build fast, accessible, well-tested interfaces with React, Next.js and TypeScript.
        I&apos;m currently an SDE Intern on the Core Platform team at{" "}
        <a
          href="https://www.cloudsek.com"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
        >
          CloudSEK
        </a>
        , where I cut 6&nbsp;MB from our UI bundle, led the move to Motion for animation, and ship
        security-critical Next.js upgrades with zero downtime.
      </p>

      <div
        className="reveal flex flex-wrap items-center gap-x-5 gap-y-3"
        style={{ "--i": 3 } as React.CSSProperties}
      >
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          <Mail className="size-4" aria-hidden />
          Email me
        </a>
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
  );
}
