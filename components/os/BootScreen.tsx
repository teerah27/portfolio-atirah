"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

/** Short boot animation. Click or press any key to skip. */
export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onDone();
      return;
    }
    let p = 0;
    const t = setInterval(() => {
      p = Math.min(100, p + 4 + Math.random() * 14);
      setProgress(p);
      if (p >= 100) {
        clearInterval(t);
        setTimeout(() => setLeaving(true), 200);
        setTimeout(onDone, 650);
      }
    }, 90);
    const skip = () => {
      clearInterval(t);
      onDone();
    };
    window.addEventListener("keydown", skip);
    return () => {
      clearInterval(t);
      window.removeEventListener("keydown", skip);
    };
  }, [onDone]);

  return (
    <div className={`boot ${leaving ? "is-leaving" : ""}`} onClick={onDone} role="status" aria-label="Loading">
      <div className="boot-logo">✦</div>
      <div className="boot-name">{profile.shortName}OS</div>
      <div className="boot-bar">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="boot-hint">click anywhere to skip</div>
    </div>
  );
}
