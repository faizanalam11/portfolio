const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const siteConfig = {
  name: "Faizan Alam",
  role: "Frontend Engineer",
  description:
    "Frontend engineer building fast, accessible, well-tested interfaces with React, Next.js and TypeScript.",
  location: "Bengaluru, India",
  email: "faizanalam416@gmail.com",
  url: siteUrl,
  resume: "/resume.pdf",
  repo: "https://github.com/faizanalam11/portfolio",
  openToWork: true,
};

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Experience", path: "/experience" },
  { name: "Projects", path: "/projects" },
  { name: "Snippets", path: "/snippets" },
];

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/faizanalam11" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/faizanalam123/" },
  { name: "LeetCode", href: "https://leetcode.com/u/faizanalam416/" },
];
