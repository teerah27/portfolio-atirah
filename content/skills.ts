import type { SkillGroup } from "@/lib/types";

/** ✏️  level is 1–5. Skill names that match project tags become clickable filters. */
export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 5 },
      { name: "Next.js", level: 5 },
      { name: "TypeScript", level: 4 },
      { name: "CSS", level: 5 },
      { name: "Accessibility", level: 4 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 4 },
      { name: "PostgreSQL", level: 3 },
      { name: "Testing", level: 3 },
      { name: "Stripe", level: 3 },
    ],
  },
  {
    name: "Design & more",
    skills: [
      { name: "UI Design", level: 4 },
      { name: "Data Viz", level: 3 },
      { name: "PWA", level: 3 },
      { name: "Figma", level: 4 },
    ],
  },
];
