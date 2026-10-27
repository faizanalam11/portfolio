export type Project = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  stack: string[];
  links: { live?: string; source?: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "tubenoter",
    title: "TubeNoter",
    summary:
      "AI-assisted video note-taking: pulls a video's transcript and generates synced, timestamped notes.",
    period: "Mar – Apr 2024",
    stack: ["React", "Node.js", "Express", "REST"],
    links: {
      live: "https://tube-noter.vercel.app",
      source: "https://github.com/faizanalam11/TubeNoter",
    },
    featured: true,
  },
  {
    slug: "news-maniac",
    title: "News Maniac",
    summary:
      "Real-time news aggregator with background sync, query caching and graceful fallbacks, built on React Query.",
    period: "Feb – Mar 2024",
    stack: ["React", "React Query", "Tailwind CSS"],
    links: {
      live: "https://newsmaniac.vercel.app",
      source: "https://github.com/faizanalam11/newsWebsite",
    },
    featured: true,
  },
];
