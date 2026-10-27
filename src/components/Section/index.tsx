import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { stagger } from "@/lib/stagger";

type SectionProps = {
  title: string;
  index?: number;
  link?: { href: string; label: string };
  children: React.ReactNode;
};

const Section = ({ title, index = 0, link, children }: SectionProps) => {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section aria-labelledby={id} className="reveal flex flex-col gap-6" style={stagger(index)}>
      <div className="flex items-baseline justify-between border-b border-border pb-2">
        <h2 id={id} className="font-mono text-xs tracking-wider text-muted uppercase">
          {title}
        </h2>
        {link && (
          <Link
            href={link.href}
            className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
          >
            {link.label}
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
};

export default Section;
