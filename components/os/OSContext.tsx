"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { accents, DOCK_SPACE, MENUBAR_H, wallpapers, type AppId, type WindowState } from "@/lib/os";
import { readStorage, writeStorage } from "@/lib/browser";
import { appMeta } from "./appMeta";

type Action =
  | { type: "open"; id: AppId; payload?: string; vw: number; vh: number }
  | { type: "close"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "toggleMax"; id: AppId }
  | { type: "move"; id: AppId; x: number; y: number }
  | { type: "resize"; id: AppId; w: number; h: number }
  | { type: "closeAll" };

type State = { windows: WindowState[]; topZ: number };

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "open": {
      const existing = state.windows.find((w) => w.id === a.id);
      const z = state.topZ + 1;
      if (existing) {
        return {
          topZ: z,
          windows: state.windows.map((w) =>
            w.id === a.id
              ? { ...w, z, minimized: false, payload: a.payload ?? w.payload, nonce: w.nonce + 1 }
              : w,
          ),
        };
      }
      const meta = appMeta[a.id];
      const usableH = a.vh - MENUBAR_H - DOCK_SPACE;
      const w = Math.min(meta.size[0], a.vw - 24);
      const h = Math.min(meta.size[1], usableH - 16);
      const offset = (state.windows.length % 6) * 28;
      const x = Math.max(12, Math.round((a.vw - w) / 2 - 80 + offset));
      const y = Math.max(MENUBAR_H + 8, Math.round(MENUBAR_H + (usableH - h) / 2 - 30 + offset));
      return {
        topZ: z,
        windows: [
          ...state.windows,
          { id: a.id, x, y, w, h, z, minimized: false, maximized: false, payload: a.payload, nonce: 0 },
        ],
      };
    }
    case "close":
      return { ...state, windows: state.windows.filter((w) => w.id !== a.id) };
    case "closeAll":
      return { ...state, windows: [] };
    case "focus": {
      const z = state.topZ + 1;
      return { topZ: z, windows: state.windows.map((w) => (w.id === a.id ? { ...w, z, minimized: false } : w)) };
    }
    case "minimize":
      return { ...state, windows: state.windows.map((w) => (w.id === a.id ? { ...w, minimized: true } : w)) };
    case "toggleMax":
      return { ...state, windows: state.windows.map((w) => (w.id === a.id ? { ...w, maximized: !w.maximized } : w)) };
    case "move":
      return { ...state, windows: state.windows.map((w) => (w.id === a.id ? { ...w, x: a.x, y: a.y } : w)) };
    case "resize":
      return { ...state, windows: state.windows.map((w) => (w.id === a.id ? { ...w, w: a.w, h: a.h } : w)) };
  }
}

type Theme = "dark" | "light";

type OS = {
  windows: WindowState[];
  activeId: AppId | null;
  open: (id: AppId, payload?: string) => void;
  close: (id: AppId) => void;
  closeAll: () => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  toggleMax: (id: AppId) => void;
  move: (id: AppId, x: number, y: number) => void;
  resize: (id: AppId, w: number, h: number) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  wallpaper: string;
  setWallpaper: (id: string) => void;
  accent: string;
  setAccent: (c: string) => void;
  spotlightOpen: boolean;
  setSpotlightOpen: (v: boolean) => void;
  notify: (title: string, body?: string) => void;
  toasts: { id: number; title: string; body?: string }[];
  dismissToast: (id: number) => void;
  reboot: () => void;
  bootKey: number;
};

const Ctx = createContext<OS | null>(null);

export function useOS() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOS must be used inside <OSProvider>");
  return ctx;
}

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { windows: [], topZ: 10 });
  const [theme, setThemeState] = useState<Theme>("dark");
  const [wallpaper, setWallpaperState] = useState(wallpapers[0].id);
  const [accent, setAccentState] = useState(accents[0]);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; title: string; body?: string }[]>([]);
  const [bootKey, setBootKey] = useState(0);

  // Restore preferences
  useEffect(() => {
    const t = readStorage("os:theme");
    if (t === "light" || t === "dark") setThemeState(t);
    const wp = readStorage("os:wallpaper");
    if (wp && wallpapers.some((w) => w.id === wp)) setWallpaperState(wp);
    const ac = readStorage("os:accent");
    if (ac) setAccentState(ac);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    writeStorage("os:theme", t);
  }, []);
  const setWallpaper = useCallback((id: string) => {
    setWallpaperState(id);
    writeStorage("os:wallpaper", id);
  }, []);
  const setAccent = useCallback((c: string) => {
    setAccentState(c);
    writeStorage("os:accent", c);
  }, []);

  const notify = useCallback((title: string, body?: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, title, body }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);
  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const open = useCallback(
    (id: AppId, payload?: string) =>
      dispatch({ type: "open", id, payload, vw: window.innerWidth, vh: window.innerHeight }),
    [],
  );

  const value = useMemo<OS>(() => {
    const visible = state.windows.filter((w) => !w.minimized);
    const active = visible.length ? visible.reduce((a, b) => (a.z > b.z ? a : b)).id : null;
    return {
      windows: state.windows,
      activeId: active,
      open,
      close: (id) => dispatch({ type: "close", id }),
      closeAll: () => dispatch({ type: "closeAll" }),
      focus: (id) => dispatch({ type: "focus", id }),
      minimize: (id) => dispatch({ type: "minimize", id }),
      toggleMax: (id) => dispatch({ type: "toggleMax", id }),
      move: (id, x, y) => dispatch({ type: "move", id, x, y }),
      resize: (id, w, h) => dispatch({ type: "resize", id, w, h }),
      theme,
      setTheme,
      wallpaper,
      setWallpaper,
      accent,
      setAccent,
      spotlightOpen,
      setSpotlightOpen,
      notify,
      toasts,
      dismissToast,
      bootKey,
      reboot: () => {
        dispatch({ type: "closeAll" });
        setBootKey((k) => k + 1);
      },
    };
  }, [state, open, theme, setTheme, wallpaper, setWallpaper, accent, setAccent, spotlightOpen, notify, toasts, dismissToast, bootKey]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
