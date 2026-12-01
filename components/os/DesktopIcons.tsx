"use client";

import { useState } from "react";
import type { AppId } from "@/lib/os";
import { useOS } from "./OSContext";
import { appMeta, appOrder } from "./appMeta";
import AppIcon from "./AppIcon";

export default function DesktopIcons() {
  const { open } = useOS();
  const [selected, setSelected] = useState<AppId | null>(null);
  const items = appOrder.filter((id) => appMeta[id].desktop);

  return (
    <ul className="desktop-icons" onPointerDown={(e) => e.target === e.currentTarget && setSelected(null)}>
      {items.map((id) => (
        <li key={id}>
          <button
            className={`desk-icon ${selected === id ? "is-selected" : ""}`}
            onClick={(e) => {
              setSelected(id);
              // single tap opens on touch devices; double-click on desktop
              if ((e.nativeEvent as PointerEvent).pointerType === "touch") open(id);
            }}
            onDoubleClick={() => open(id)}
            onKeyDown={(e) => e.key === "Enter" && open(id)}
            aria-label={`${appMeta[id].title} — double-click to open`}
          >
            <AppIcon id={id} size={56} />
            <span className="desk-label">{appMeta[id].title}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
