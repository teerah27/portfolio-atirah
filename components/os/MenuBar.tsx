"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { useOS } from "./OSContext";
import { appMeta, appOrder } from "./appMeta";

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return <span className="mb-clock" />;
  return (
    <span className="mb-clock">
      {now.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}{" "}
      {now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}
    </span>
  );
}

type MenuItem = { label: string; onClick: () => void; hint?: string } | "sep";

function Menu({ label, items, bold }: { label: React.ReactNode; items: MenuItem[]; bold?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", off);
    return () => window.removeEventListener("pointerdown", off);
  }, [open]);
  return (
    <div className="mb-menu" ref={ref}>
      <button className={`mb-item ${bold ? "mb-bold" : ""} ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)}>
        {label}
      </button>
      {open && (
        <div className="dropdown" role="menu">
          {items.map((it, i) =>
            it === "sep" ? (
              <div key={i} className="dropdown-sep" />
            ) : (
              <button
                key={it.label}
                role="menuitem"
                className="dropdown-item"
                onClick={() => {
                  setOpen(false);
                  it.onClick();
                }}
              >
                <span>{it.label}</span>
                {it.hint && <kbd>{it.hint}</kbd>}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}

export default function MenuBar() {
  const os = useOS();
  const activeTitle = os.activeId ? appMeta[os.activeId].title : "Finder";

  return (
    <nav className="menubar" aria-label="Menu bar">
      <div className="mb-left">
        <Menu
          label={<span className="mb-logo" aria-label="AtirahOS menu">✦</span>}
          items={[
            { label: "About this portfolio", onClick: () => os.open("readme") },
            { label: "Settings…", onClick: () => os.open("settings") },
            "sep",
            { label: "Spotlight search", hint: "⌘K", onClick: () => os.setSpotlightOpen(true) },
            { label: "Close all windows", onClick: os.closeAll },
            "sep",
            { label: "Restart…", onClick: os.reboot },
          ]}
        />
        <span className="mb-item mb-bold mb-app">{activeTitle}</span>
        <Menu
          label="Go"
          items={appOrder.map((id) => ({ label: appMeta[id].title, onClick: () => os.open(id) }))}
        />
        <Menu
          label="Contact"
          items={[
            { label: "Write me an email", onClick: () => os.open("contact") },
            ...profile.socials.map((s) => ({ label: s.label, onClick: () => window.open(s.href, "_blank", "noopener") })),
          ]}
        />
      </div>
      <div className="mb-right">
        <button className="mb-item" onClick={() => os.setSpotlightOpen(true)} aria-label="Open Spotlight search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
        </button>
        <button
          className="mb-item"
          onClick={() => os.setTheme(os.theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${os.theme === "dark" ? "light" : "dark"} mode`}
        >
          {os.theme === "dark" ? "☾" : "☀"}
        </button>
        <Clock />
      </div>
    </nav>
  );
}
