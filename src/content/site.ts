const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const siteConfig = {
  name: "Faizan Alam",
  role: "Full Stack Engineer",
  description:
    "Full stack engineer building fast, well-tested web apps with React, Next.js, TypeScript and Node.js.",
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
