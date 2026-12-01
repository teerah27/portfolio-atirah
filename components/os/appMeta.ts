import type { AppId } from "@/lib/os";

export type Glyph = "user" | "folder" | "briefcase" | "spark" | "terminal" | "mail" | "gear" | "doc";

export type AppMeta = {
  title: string;
  /** Default window size [w, h] */
  size: [number, number];
  /** Icon tile gradient */
  tile: string;
  glyph: Glyph;
  /** Show on the desktop as an icon */
  desktop?: boolean;
  /** Show in the dock */
  dock?: boolean;
  description: string;
};

export const appMeta: Record<AppId, AppMeta> = {
  about: {
    title: "About Me",
    size: [640, 520],
    tile: "linear-gradient(145deg,#ff9a8b,#ff6a88)",
    glyph: "user",
    desktop: true,
    dock: true,
    description: "Who I am and what I do",
  },
  projects: {
    title: "Projects",
    size: [900, 600],
    tile: "linear-gradient(145deg,#5ec8ff,#3a7bfd)",
    glyph: "folder",
    desktop: true,
    dock: true,
    description: "Browse my work like files",
  },
  experience: {
    title: "Experience",
    size: [700, 560],
    tile: "linear-gradient(145deg,#ffd36e,#f59e0b)",
    glyph: "briefcase",
    desktop: true,
    dock: true,
    description: "Where I've worked & studied",
  },
  skills: {
    title: "Skills",
    size: [640, 520],
    tile: "linear-gradient(145deg,#b388ff,#7c4dff)",
    glyph: "spark",
    dock: true,
    description: "Tools and technologies",
  },
  terminal: {
    title: "Terminal",
    size: [680, 420],
    tile: "linear-gradient(145deg,#3a3a3a,#111)",
    glyph: "terminal",
    desktop: true,
    dock: true,
    description: "For the curious — type `help`",
  },
  contact: {
    title: "Mail",
    size: [560, 520],
    tile: "linear-gradient(145deg,#6ee7b7,#10b981)",
    glyph: "mail",
    dock: true,
    description: "Send me a message",
  },
  settings: {
    title: "Settings",
    size: [520, 460],
    tile: "linear-gradient(145deg,#cfd8dc,#78909c)",
    glyph: "gear",
    dock: true,
    description: "Wallpaper, theme & accent",
  },
  readme: {
    title: "README.txt",
    size: [480, 380],
    tile: "linear-gradient(145deg,#ffffff,#d9dde3)",
    glyph: "doc",
    desktop: true,
    description: "How to use this site",
  },
};

export const appOrder: AppId[] = ["about", "projects", "experience", "skills", "terminal", "contact", "settings", "readme"];
