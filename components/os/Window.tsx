"use client";

import { useRef } from "react";
import type { WindowState } from "@/lib/os";
import { MENUBAR_H } from "@/lib/os";
import { useOS } from "./OSContext";
import { appMeta } from "./appMeta";

const MIN_W = 320;
const MIN_H = 220;

export default function Window({
  win,
  isMobile,
  children,
}: {
  win: WindowState;
  isMobile: boolean;
  children: React.ReactNode;
}) {
  const { focus, close, minimize, toggleMax, move, resize, activeId } = useOS();
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const sizing = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null);
  const meta = appMeta[win.id];
  const active = activeId === win.id;
  const full = win.maximized || isMobile;

  const onTitleDown = (e: React.PointerEvent) => {
    if (full || (e.target as HTMLElement).closest("button")) return;
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onTitleMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const x = Math.min(Math.max(e.clientX - drag.current.dx, -win.w + 120), window.innerWidth - 120);
    const y = Math.min(Math.max(e.clientY - drag.current.dy, MENUBAR_H), window.innerHeight - 60);
    move(win.id, x, y);
  };
  const onTitleUp = () => {
    drag.current = null;
  };

  const onResizeDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    sizing.current = { sx: e.clientX, sy: e.clientY, w: win.w, h: win.h };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onResizeMove = (e: React.PointerEvent) => {
    if (!sizing.current) return;
    const s = sizing.current;
    resize(win.id, Math.max(MIN_W, s.w + e.clientX - s.sx), Math.max(MIN_H, s.h + e.clientY - s.sy));
  };
  const onResizeUp = () => {
    sizing.current = null;
  };

  return (
    <section
      role="dialog"
      aria-label={meta.title}
      className={`window ${active ? "is-active" : ""} ${full ? "is-max" : ""} ${win.minimized ? "is-min" : ""}`}
      style={full ? { zIndex: win.z } : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDown={() => !active && focus(win.id)}
      onKeyDown={(e) => {
        if (e.key === "Escape") close(win.id);
      }}
    >
      <header
        className="titlebar"
        onPointerDown={onTitleDown}
        onPointerMove={onTitleMove}
        onPointerUp={onTitleUp}
        onDoubleClick={() => !isMobile && toggleMax(win.id)}
      >
        <div className="traffic">
          <button className="tl tl-close" aria-label={`Close ${meta.title}`} onClick={() => close(win.id)} />
          <button className="tl tl-min" aria-label={`Minimize ${meta.title}`} onClick={() => minimize(win.id)} />
          <button
            className="tl tl-max"
            aria-label={`${win.maximized ? "Restore" : "Maximize"} ${meta.title}`}
            onClick={() => toggleMax(win.id)}
          />
        </div>
        <span className="titlebar-title">{meta.title}</span>
        <span className="traffic-spacer" />
      </header>
      <div className="window-body">{children}</div>
      {!full && (
        <div
          className="resize-handle"
          aria-hidden="true"
          onPointerDown={onResizeDown}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeUp}
        />
      )}
    </section>
  );
}
