export type Social = {
  label: string;
  href: string;
  handle: string;
};

export type Profile = {
  name: string;
  shortName: string;
  roles: string[];
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  availability: string;
  resumeUrl?: string;
  socials: Social[];
  stats: { label: string; value: number; suffix?: string }[];
  now: string[];
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  role: string;
  tags: string[];
  /** CSS gradient used as the card/cover art until you add real images */
  accent: string;
  links?: { live?: string; repo?: string };
  featured?: boolean;
  problem: string;
  approach: string[];
  outcome: string[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = {
  name: string;
  skills: { name: string; level: number }[];
};
