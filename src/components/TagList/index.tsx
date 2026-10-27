const TagList = ({ tags, label = "Tech stack" }: { tags: string[]; label?: string }) => {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-md bg-foreground/[0.05] px-2 py-0.5 font-mono text-[11px] text-muted dark:bg-foreground/[0.08]"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
};

export default TagList;
