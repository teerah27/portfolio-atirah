import type { Profile } from "@/lib/types";

/**
 * ✏️  EDIT ME — everything personal lives in /content.
 * Components only read from these files, so you never have to touch JSX
 * to update your portfolio.
 */
export const profile: Profile = {
  name: "Atirah",
  shortName: "atirah",
  roles: ["Software Developer", "Frontend Engineer", "UI Tinkerer", "Problem Solver"],
  tagline: "I build interfaces that feel alive — fast, accessible, and a little bit playful.",
  bio: [
    "Hi, I'm Atirah. I design and build web experiences where the details matter: the way a button responds, how a page loads, how a complex flow becomes obvious.",
    "Replace this paragraph with your story — what got you into tech, what you love working on, and what kind of team you want to join next.",
  ],
  location: "Your City, Country",
  email: "hello@example.com",
  availability: "Open to new opportunities",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", href: "https://github.com/teerah27", handle: "@teerah27" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", handle: "in/your-handle" },
    { label: "Email", href: "mailto:hello@example.com", handle: "hello@example.com" },
  ],
  stats: [
    { label: "Years building", value: 3, suffix: "+" },
    { label: "Projects shipped", value: 12 },
    { label: "Cups of coffee", value: 999, suffix: "+" },
  ],
  now: [
    "Building this portfolio with Next.js 16",
    "Learning WebGL & motion design",
    "Reading: Refactoring UI",
  ],
};
