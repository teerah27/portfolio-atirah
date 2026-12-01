export type AppId =
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "terminal"
  | "contact"
  | "settings"
  | "readme";

export type WindowState = {
  id: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  /** Optional data passed when opening, e.g. a project slug for the Projects app */
  payload?: string;
  /** Bumps every time the window is (re)opened with a payload, so apps can react */
  nonce: number;
};

export type Wallpaper = { id: string; name: string; css: string };

export const wallpapers: Wallpaper[] = [
  {
    id: "sunset",
    name: "Sunset",
    css: "radial-gradient(at 20% 20%, #ff9a8b 0, transparent 50%), radial-gradient(at 80% 10%, #ffcf71 0, transparent 45%), radial-gradient(at 70% 80%, #a46bff 0, transparent 50%), radial-gradient(at 10% 90%, #ff6a88 0, transparent 50%), #2a1b3d",
  },
  {
    id: "ocean",
    name: "Ocean",
    css: "radial-gradient(at 10% 10%, #4facfe 0, transparent 50%), radial-gradient(at 90% 30%, #00f2fe 0, transparent 40%), radial-gradient(at 50% 90%, #3b2fa6 0, transparent 55%), #0b1430",
  },
  {
    id: "matcha",
    name: "Matcha",
    css: "radial-gradient(at 15% 25%, #b7e4a7 0, transparent 45%), radial-gradient(at 85% 20%, #f1f7b5 0, transparent 40%), radial-gradient(at 60% 85%, #3c8d5b 0, transparent 55%), #14261b",
  },
  {
    id: "midnight",
    name: "Midnight",
    css: "radial-gradient(at 20% 30%, #2b2d6e 0, transparent 50%), radial-gradient(at 80% 70%, #5b1e5e 0, transparent 50%), #07070d",
  },
];

export const accents = ["#ff7a59", "#5b8cff", "#2bd4a4", "#f5b83d", "#e45bff"];

export const MENUBAR_H = 30;
export const DOCK_SPACE = 92;
