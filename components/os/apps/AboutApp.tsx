"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { useOS } from "../OSContext";

function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const delay = done ? 1400 : empty ? 250 : deleting ? 40 : 75;
    const t = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="typewriter">
      {text}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

function Counter({ to, suffix }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

export default function AboutApp() {
  const os = useOS();
  const initials = profile.name.slice(0, 2).toUpperCase();

  return (
    <div className="app-pad about">
      <div className="about-head">
        <div className="avatar" aria-hidden="true">
          {initials}
          <span className="avatar-status" title={profile.availability} />
        </div>
        <div>
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1 className="about-name">{profile.name}</h1>
          <p className="about-role">
            <Typewriter words={profile.roles} />
          </p>
        </div>
      </div>

      <p className="about-tagline">{profile.tagline}</p>
      {profile.bio.map((p, i) => (
        <p key={i} className="about-bio">
          {p}
        </p>
      ))}

      <div className="stats">
        {profile.stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat-value">
              <Counter to={s.value} suffix={s.suffix} />
            </span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="about-grid">
        <div className="card">
          <p className="card-title">📍 Based in</p>
          <p>{profile.location}</p>
          <p className="muted small">
            <span className="pulse-dot" /> {profile.availability}
          </p>
        </div>
        <div className="card">
          <p className="card-title">⚡ Right now</p>
          <ul className="now-list">
            {profile.now.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => os.open("projects")}>
          Browse projects →
        </button>
        <button className="btn" onClick={() => os.open("contact")}>
          Say hello
        </button>
        {profile.resumeUrl && (
          <a className="btn" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            Résumé ↗
          </a>
        )}
      </div>
    </div>
  );
}
