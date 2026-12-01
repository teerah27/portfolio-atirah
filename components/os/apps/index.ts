import type { ComponentType } from "react";
import type { AppId } from "@/lib/os";
import AboutApp from "./AboutApp";
import ProjectsApp from "./ProjectsApp";
import ExperienceApp from "./ExperienceApp";
import SkillsApp from "./SkillsApp";
import TerminalApp from "./TerminalApp";
import ContactApp from "./ContactApp";
import SettingsApp from "./SettingsApp";
import ReadmeApp from "./ReadmeApp";

export type AppProps = { payload?: string; nonce: number };

export const appComponents: Record<AppId, ComponentType<AppProps>> = {
  about: AboutApp,
  projects: ProjectsApp,
  experience: ExperienceApp,
  skills: SkillsApp,
  terminal: TerminalApp,
  contact: ContactApp,
  settings: SettingsApp,
  readme: ReadmeApp,
};
