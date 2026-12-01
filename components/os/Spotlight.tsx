"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { copyText } from "@/lib/browser";
import { wallpapers } from "@/lib/os";
import { useOS } from "./OSContext";
import { appMeta, appOrder } from "./appMeta";
import AppIcon from "./AppIcon";

type Item = { id: string; label: string; sub: string; group: string; run: () => void; icon?: React.ReactNode };

export default function Spotlight() {
  const os = useOS();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global shortcut: ⌘K / Ctrl+K / Ctrl+Space
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "k" || e.code === "Space")) {
        e.preventDefault();
        os.setSpotlightOpen(!os.spotlightOpen);
      } else if (e.key === "Escape" && os.spotlightOpen) {
        os.setSpotlightOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [os]);

  useEffect(() => {
    if (os.spotlightOpen) {
      setQ("");
      setIdx(0);
    }
  }, [os.spotlightOpen]);

  const all = useMemo<Item[]>(
    () => [
      ...appOrder.map((id) => ({
        id: `app:${id}`,
        label: appMeta[id].title,
        sub: appMeta[id].description,
        group: "Apps",
        icon: <AppIcon id={id} size={28} />,
        run: () => os.open(id),
      })),
      ...projects.map((p) => ({
        id: `proj:${p.slug}`,
        label: p.title,
        sub: `${p.year} · ${p.tags.join(", ")}`,
        group: "Projects",
        icon: <span className="sp-swatch" style={{ background: p.accent }} />,
        run: () => os.open("projects", p.slug),
      })),
      {
        id: "act:theme",
        label: `Switch to ${os.theme === "dark" ? "light" : "dark"} mode`,
        sub: "Appearance",
        group: "Actions",
        run: () => os.setTheme(os.theme === "dark" ? "light" : "dark"),
      },
      {
        id: "act:email",
        label: "Copy email address",
        sub: profile.email,
        group: "Actions",
        run: async () => {
          const ok = await copyText(profile.email);
          os.notify(ok ? "Email copied" : "Couldn't copy", profile.email);
        },
      },
      {
        id: "act:wall",
        label: "Next wallpaper",
        sub: "Shuffle the background",
        group: "Actions",
        run: () => {
          const i = wallpapers.findIndex((w) => w.id === os.wallpaper);
          os.setWallpaper(wallpapers[(i + 1) % wallpapers.length].id);
        },
      },
      ...profile.socials
        .filter((s) => !s.href.startsWith("mailto"))
        .map((s) => ({
          id: `link:${s.label}`,
          label: `Open ${s.label}`,
          sub: s.handle,
          group: "Links",
          run: () => window.open(s.href, "_blank", "noopener"),
        })),
    ],
    [os],
  );

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return all;
    return all.filter((it) => `${it.label} ${it.sub} ${it.group}`.toLowerCase().includes(term));
  }, [q, all]);

  if (!os.spotlightOpen) return null;

  const run = (it?: Item) => {
    if (!it) return;
    os.setSpotlightOpen(false);
    it.run();
  };

  let lastGroup = "";
  return (
    <div className="spotlight-backdrop" onPointerDown={() => os.setSpotlightOpen(false)}>
      <div
        className="spotlight"
        role="dialog"
        aria-label="Spotlight search"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="sp-input-row">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
          <input
            ref={inputRef}
            autoFocus
            value={q}
            placeholder="Search apps, projects, actions…"
            aria-label="Search"
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIdx((i) => Math.min(i + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setIdx((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter") {
                run(results[idx]);
              }
            }}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="sp-results" role="listbox">
          {results.length === 0 && <li className="sp-empty">No results for “{q}”</li>}
          {results.map((it, i) => {
            const header = it.group !== lastGroup ? it.group : null;
            lastGroup = it.group;
            return (
              <li key={it.id}>
                {header && <div className="sp-group">{header}</div>}
                <button
                  role="option"
                  aria-selected={i === idx}
                  className={`sp-item ${i === idx ? "is-active" : ""}`}
                  onPointerEnter={() => setIdx(i)}
                  onClick={() => run(it)}
                >
                  <span className="sp-icon">{it.icon ?? "↩"}</span>
                  <span className="sp-text">
                    <span className="sp-label">{it.label}</span>
                    <span className="sp-sub">{it.sub}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
