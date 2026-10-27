export type Experience = {
  company: string;
  url?: string;
  role: string;
  team?: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "CloudSEK",
    url: "https://www.cloudsek.com",
    role: "SDE Intern",
    team: "Core Platform Team",
    location: "Bengaluru, India",
    start: "Oct 2025",
    end: "Present",
    highlights: [
      "Restyled the Button component, including a layout-stable loading state, and rolled it out across 620+ files, deleting ~4,000 lines of per-screen CSS.",
      "Took Chakra UI out of 112 files, making two whole modules Chakra-free, and rebuilt the Select (dropdown) and Pagination components without it.",
      "Upgraded the core platform from Next.js 15.5.15 to 15.5.18 to patch high-severity security vulnerabilities, with zero downtime.",
      "Wrote the RFC for adopting Motion (Framer Motion) in our component library and led the integration.",
      "Shipped the “Nexus on WhatsApp” integration end to end on webhooks, keeping it robust across browsers.",
      "Set up Jest and React Testing Library for our component library and wrote its first unit tests, setting the testing standard for core platform components.",
      "Review peers' merge requests on GitLab, keeping code quality and versioning consistent across the team.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Motion", "Jest", "React Testing Library"],
  },
  {
    company: "Celebal Technologies",
    url: "https://celebaltech.com",
    role: "React JS Trainee",
    location: "Remote",
    start: "May 2024",
    end: "Jul 2024",
    highlights: [
      "Completed an intensive modern-frontend training program, applying it in a series of hands-on React projects.",
      "Built functional UIs with hooks-based state (useState, useEffect), the component lifecycle and event handling.",
    ],
    stack: ["React", "JavaScript", "CSS"],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS", "C++", "Python"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "React Query", "Motion", "Tailwind CSS"],
  },
  { group: "Backend", items: ["Node.js", "Express", "MongoDB", "SQL", "REST"] },
  {
    group: "Testing & tooling",
    items: ["Jest", "React Testing Library", "Vite", "Webpack", "Git", "GitLab"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  school: "Dr. B.C. Roy Engineering College, Durgapur",
  graduated: "2025",
  grade: "CGPA 8.51 / 10",
};

export const achievements = [
  { label: "500+ problems solved", detail: "LeetCode", href: "https://leetcode.com/u/faizanalam416/" },
  { label: "3★ coder, max rating 1506", detail: "CodeChef" },
  { label: "Global rank 98", detail: "CodeChef June Long Two" },
];
