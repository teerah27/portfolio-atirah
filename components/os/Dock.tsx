"use client";

import { useRef, useState } from "react";
import type { AppId } from "@/lib/os";
import { useOS } from "./OSContext";
import { appMeta, appOrder } from "./appMeta";
import AppIcon from "./AppIcon";

const BASE = 50;
const MAX = 78;
const RANGE = 140;

/** macOS-style dock with cursor magnification. */
export default function Dock() {
  const os = useOS();
  const [mouseX, setMouseX] = useState<number | null>(null);
  const refs = useRef<Partial<Record<AppId, HTMLButtonElement | null>>>({});
  const items = appOrder.filter((id) => appMeta[id].dock);

  const sizeFor = (id: AppId) => {
    const el = refs.current[id];
    if (mouseX === null || !el) return BASE;
    const r = el.getBoundingClientRect();
    const d = Math.abs(mouseX - (r.left + r.width / 2));
    if (d > RANGE) return BASE;
    const t = Math.cos((d / RANGE) * (Math.PI / 2));
    return BASE + (MAX - BASE) * t;
  };

  const onClick = (id: AppId) => {
    const w = os.windows.find((x) => x.id === id);
    if (w && !w.minimized && os.activeId === id) os.minimize(id);
    else os.open(id);
  };

  return (
    <div className="dock-wrap">
      <nav
        className="dock"
        aria-label="Dock"
        onPointerMove={(e) => e.pointerType === "mouse" && setMouseX(e.clientX)}
        onPointerLeave={() => setMouseX(null)}
      >
        {items.map((id) => {
          const s = sizeFor(id);
          const running = os.windows.some((w) => w.id === id);
          return (
            <button
              key={id}
              ref={(el) => {
                refs.current[id] = el;
              }}
              className="dock-item"
              style={{ width: s, height: s }}
              onClick={() => onClick(id)}
              aria-label={`Open ${appMeta[id].title}`}
            >
              <span className="dock-tip">{appMeta[id].title}</span>
              <AppIcon id={id} size={s} />
              <span className={`dock-dot ${running ? "is-on" : ""}`} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
