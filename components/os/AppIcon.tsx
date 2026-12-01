import type { AppId } from "@/lib/os";
import { appMeta, type Glyph } from "./appMeta";

const paths: Record<Glyph, React.ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M4.8 19.5c1.2-3.6 4-5.4 7.2-5.4s6 1.8 7.2 5.4" />
    </>
  ),
  folder: <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />,
  briefcase: (
    <>
      <rect x="3.5" y="7.5" width="17" height="11.5" rx="2" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17" />
    </>
  ),
  spark: <path d="M12 3.5l2.1 5.4 5.4 2.1-5.4 2.1L12 18.5l-2.1-5.4L4.5 11l5.4-2.1z" />,
  terminal: (
    <>
      <path d="M6 8.5l3.5 3.5L6 15.5" />
      <path d="M12 16h6" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="6" width="17" height="12.5" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M6 18l1.6-1.6M16.4 7.6L18 6" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z" />
      <path d="M8.5 11h7M8.5 14h7M8.5 17h4" />
    </>
  ),
};

export default function AppIcon({ id, size = 48 }: { id: AppId; size?: number }) {
  const meta = appMeta[id];
  const dark = id === "readme" || id === "settings";
  return (
    <span className="app-icon" style={{ width: size, height: size, background: meta.tile }} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        width={size * 0.58}
        height={size * 0.58}
        fill="none"
        stroke={dark ? "#37474f" : "#fff"}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[meta.glyph]}
      </svg>
    </span>
  );
}
