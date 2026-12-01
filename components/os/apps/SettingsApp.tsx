"use client";

import { accents, wallpapers } from "@/lib/os";
import { useOS } from "../OSContext";

export default function SettingsApp() {
  const os = useOS();
  return (
    <div className="app-pad settings">
      <section>
        <p className="card-title">Appearance</p>
        <div className="seg seg-lg" role="group" aria-label="Theme">
          {(["light", "dark"] as const).map((t) => (
            <button key={t} className={os.theme === t ? "is-on" : ""} onClick={() => os.setTheme(t)}>
              {t === "light" ? "☀ Light" : "☾ Dark"}
            </button>
          ))}
        </div>
      </section>
      <section>
        <p className="card-title">Accent colour</p>
        <div className="swatches">
          {accents.map((c) => (
            <button
              key={c}
              className={`swatch ${os.accent === c ? "is-on" : ""}`}
              style={{ background: c }}
              onClick={() => os.setAccent(c)}
              aria-label={`Accent ${c}`}
            />
          ))}
        </div>
      </section>
      <section>
        <p className="card-title">Wallpaper</p>
        <div className="wall-grid">
          {wallpapers.map((w) => (
            <button
              key={w.id}
              className={`wall ${os.wallpaper === w.id ? "is-on" : ""}`}
              onClick={() => os.setWallpaper(w.id)}
            >
              <span className="wall-thumb" style={{ background: w.css }} />
              <span>{w.name}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
