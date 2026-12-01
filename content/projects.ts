import type { Project } from "@/lib/types";

/** ✏️  Replace these sample projects with your own. `slug` becomes /projects/<slug>. */
export const projects: Project[] = [
  {
    slug: "pulse-dashboard",
    title: "Pulse Dashboard",
    year: "2026",
    summary: "Real-time analytics dashboard with live charts, filters and shareable views.",
    role: "Frontend lead",
    tags: ["React", "TypeScript", "Next.js", "Data Viz"],
    accent: "linear-gradient(135deg,#ff7a59 0%,#ffb347 50%,#ffd86f 100%)",
    links: { live: "#", repo: "#" },
    featured: true,
    problem:
      "The team was exporting CSVs to answer simple questions. Insights were days old by the time anyone saw them.",
    approach: [
      "Streamed metrics over WebSockets and batched renders to stay at 60fps.",
      "Designed a filter model that serialises to the URL so every view is shareable.",
      "Built an accessible chart kit with keyboard navigation and screen-reader summaries.",
    ],
    outcome: ["Reports went from days to seconds", "Adopted by 4 internal teams"],
  },
  {
    slug: "kedai-commerce",
    title: "Kedai Commerce",
    year: "2025",
    summary: "Headless storefront for a small business — product search, cart and checkout.",
    role: "Full-stack developer",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    accent: "linear-gradient(135deg,#5b8cff 0%,#7f5bff 55%,#c05bff 100%)",
    links: { live: "#", repo: "#" },
    featured: true,
    problem: "The owner's old shop was slow on mobile and lost customers at checkout.",
    approach: [
      "Rebuilt the storefront with static generation and on-demand revalidation.",
      "Simplified checkout from 5 steps to 2 with saved addresses.",
      "Added instant search with typo tolerance.",
    ],
    outcome: ["Mobile load time cut by ~60%", "Checkout completion up noticeably"],
  },
  {
    slug: "studybuddy",
    title: "StudyBuddy",
    year: "2025",
    summary: "Pomodoro + flashcards app that turns study sessions into a streak game.",
    role: "Solo project",
    tags: ["React", "TypeScript", "PWA", "UI Design"],
    accent: "linear-gradient(135deg,#2bd4a4 0%,#1fa2ff 100%)",
    links: { repo: "#" },
    problem: "Students I knew bounced between three apps to focus, review and track progress.",
    approach: [
      "Combined timer, spaced-repetition cards and streaks in one offline-first PWA.",
      "Designed micro-interactions that reward finishing a session.",
    ],
    outcome: ["Used daily by a small group of classmates", "Works fully offline"],
  },
  {
    slug: "design-system",
    title: "Tiny Design System",
    year: "2024",
    summary: "A themeable component library with tokens, docs and dark mode.",
    role: "Designer & developer",
    tags: ["UI Design", "CSS", "React", "Accessibility"],
    accent: "linear-gradient(135deg,#f6d365 0%,#fda085 100%)",
    links: { repo: "#" },
    problem: "Every side project started from zero with inconsistent buttons and colors.",
    approach: [
      "Defined colour, type and spacing tokens as CSS variables.",
      "Built 20+ accessible components with documented states.",
    ],
    outcome: ["Reused across all my later projects"],
  },
  {
    slug: "api-gateway",
    title: "Booking API",
    year: "2024",
    summary: "REST API for a booking system with auth, rate limiting and tests.",
    role: "Backend developer",
    tags: ["Node.js", "PostgreSQL", "TypeScript", "Testing"],
    accent: "linear-gradient(135deg,#434343 0%,#8e8e8e 100%)",
    links: { repo: "#" },
    problem: "Double bookings happened whenever two people booked the same slot at once.",
    approach: [
      "Used row-level locking and idempotency keys to make bookings safe.",
      "Wrote integration tests for every race condition we had seen.",
    ],
    outcome: ["Zero double bookings since launch"],
  },
];

export const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
