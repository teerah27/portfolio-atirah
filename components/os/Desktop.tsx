"use client";

import { useCallback, useEffect, useState } from "react";
import { wallpapers, type AppId } from "@/lib/os";
import { readStorage, writeStorage } from "@/lib/browser";
import { OSProvider, useOS } from "./OSContext";
import { appMeta } from "./appMeta";
import MenuBar from "./MenuBar";
import Dock from "./Dock";
import DesktopIcons from "./DesktopIcons";
import Spotlight from "./Spotlight";
import BootScreen from "./BootScreen";
import Window from "./Window";
import { appComponents } from "./apps";

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const update = () => setM(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return m;
}

function Toasts() {
  const { toasts, dismissToast } = useOS();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <button key={t.id} className="toast" onClick={() => dismissToast(t.id)}>
          <span className="toast-title">{t.title}</span>
          {t.body && <span className="toast-body">{t.body}</span>}
        </button>
      ))}
    </div>
  );
}

function ContextMenu({ x, y, onClose }: { x: number; y: number; onClose: () => void }) {
  const os = useOS();
  const items: { label: string; run: () => void }[] = [
    { label: "Open Terminal", run: () => os.open("terminal") },
    {
      label: "Next wallpaper",
      run: () => {
        const i = wallpapers.findIndex((w) => w.id === os.wallpaper);
        os.setWallpaper(wallpapers[(i + 1) % wallpapers.length].id);
      },
    },
    { label: `Use ${os.theme === "dark" ? "light" : "dark"} mode`, run: () => os.setTheme(os.theme === "dark" ? "light" : "dark") },
    { label: "Change desktop settings…", run: () => os.open("settings") },
    { label: "About this portfolio", run: () => os.open("readme") },
  ];
  return (
    <div className="dropdown context-menu" style={{ left: x, top: y }} role="menu" onPointerDown={(e) => e.stopPropagation()}>
      {items.map((it) => (
        <button
          key={it.label}
          role="menuitem"
          className="dropdown-item"
          onClick={() => {
            onClose();
            it.run();
          }}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

function Shell() {
  const os = useOS();
  const isMobile = useIsMobile();
  const [booted, setBooted] = useState(false);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const wallpaper = wallpapers.find((w) => w.id === os.wallpaper) ?? wallpapers[0];

  // Skip the boot animation on repeat visits within a session
  useEffect(() => {
    if (os.bootKey === 0 && readStorage("os:booted") === "1") setBooted(true);
    else setBooted(false);
  }, [os.bootKey]);

  const finishBoot = useCallback(() => setBooted(true), []);

  // After boot: open from URL hash (e.g. /#projects) or show the welcome window
  useEffect(() => {
    if (!booted) return;
    writeStorage("os:booted", "1");
    const hash = window.location.hash.replace("#", "") as AppId;
    if (hash && hash in appMeta) os.open(hash);
    else os.open("about");
    const t = setTimeout(
      () => os.notify("Welcome 👋", "Double-click icons, drag windows, or press ⌘K / Ctrl+K to search."),
      700,
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booted]);

  return (
    <div
      className="desktop"
      style={{ background: wallpaper.css }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest(".window, .dock, .menubar")) return;
        e.preventDefault();
        setMenu({ x: Math.min(e.clientX, window.innerWidth - 230), y: Math.min(e.clientY, window.innerHeight - 220) });
      }}
      onPointerDown={() => menu && setMenu(null)}
    >
      <div className="wallpaper-grain" aria-hidden="true" />
      <MenuBar />
      <main className="desk-area">
        <DesktopIcons />
        {os.windows.map((w) => {
          const App = appComponents[w.id];
          return (
            <Window key={w.id} win={w} isMobile={isMobile}>
              <App payload={w.payload} nonce={w.nonce} />
            </Window>
          );
        })}
      </main>
      <Dock />
      <Spotlight />
      <Toasts />
      {menu && <ContextMenu x={menu.x} y={menu.y} onClose={() => setMenu(null)} />}
      {!booted && <BootScreen key={os.bootKey} onDone={finishBoot} />}
    </div>
  );
}

export default function Desktop() {
  return (
    <OSProvider>
      <Shell />
    </OSProvider>
  );
}
