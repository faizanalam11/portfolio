import TagList from "@/components/TagList";
import type { Experience } from "@/content/experience";

const ExperienceItem = ({ item }: { item: Experience }) => {
  return (
    <article className="grid gap-x-6 gap-y-2 sm:grid-cols-[9rem_1fr]">
      <p className="font-mono text-xs leading-6 text-muted">
        {item.start} — {item.end}
      </p>
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="font-medium">
            {item.role} ·{" "}
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {item.company}
              </a>
            ) : (
              item.company
            )}
          </h3>
          <p className="text-sm text-muted">
            {[item.team, item.location].filter(Boolean).join(" · ")}
          </p>
        </div>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-[15px] leading-relaxed marker:text-muted/50">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <TagList tags={item.stack} />
      </div>
    </article>
  );
};

export default ExperienceItem;
