import Image from "next/image";
import Link from "next/link";
import TagList from "@/components/TagList";
import type { Project } from "@/content/projects";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-foreground/20"
    >
      {project.cover && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
          <Image
            src={project.cover}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 640px) 312px, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="font-medium">{project.title}</p>
          <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
        </div>
        <div className="mt-auto">
          <TagList tags={project.stack} />
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
