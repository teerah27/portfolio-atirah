import type { Experience } from "@/lib/types";

/** ✏️  Your work history, newest first. */
export const experience: Experience[] = [
  {
    company: "Company Name",
    role: "Software Developer",
    period: "2025 — Present",
    location: "Hybrid",
    summary: "Building customer-facing web apps with a small product team.",
    highlights: [
      "Led the rebuild of the main dashboard in Next.js, improving load times.",
      "Introduced a shared component library used across 3 products.",
      "Mentored two interns through their first production releases.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
  },
  {
    company: "Previous Company",
    role: "Junior Frontend Developer",
    period: "2023 — 2025",
    summary: "Shipped features for a SaaS platform used by thousands of users.",
    highlights: [
      "Built 30+ UI features end-to-end from Figma to production.",
      "Raised Lighthouse accessibility score from 70s to 95+.",
    ],
    stack: ["React", "JavaScript", "SCSS", "REST"],
  },
  {
    company: "University / Bootcamp",
    role: "Computer Science",
    period: "2019 — 2023",
    summary: "Where it all started — algorithms, databases and too many all-nighters.",
    highlights: ["Final-year project: replace with yours", "Dean's list / awards / clubs"],
    stack: ["Java", "Python", "SQL"],
  },
];
