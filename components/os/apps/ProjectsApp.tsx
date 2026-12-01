"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { allTags, getProject, projects } from "@/content/projects";
import type { Project } from "@/lib/types";
import type { AppProps } from ".";

type Filter = { kind: "all" } | { kind: "featured" } | { kind: "tag"; tag: string };

function ProjectDetail({ p, onBack }: { p: Project; onBack: () => void }) {
  return (
    <article className="proj-detail">
      <div className="proj-cover" style={{ background: p.accent }}>
        <span className="proj-cover-title">{p.title}</span>
      </div>
      <div className="app-pad">
        <div className="proj-meta">
          <span>{p.year}</span>
          <span>·</span>
          <span>{p.role}</span>
        </div>
        <h2 className="proj-title">{p.title}</h2>
        <p className="proj-summary">{p.summary}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <h3 className="h3">The problem</h3>
        <p>{p.problem}</p>
        <h3 className="h3">What I did</h3>
        <ul className="bullets">
          {p.approach.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <h3 className="h3">Outcome</h3>
        <ul className="outcomes">
          {p.outcome.map((o) => (
            <li key={o}>✓ {o}</li>
          ))}
        </ul>

        <div className="btn-row">
          {p.links?.live && (
            <a className="btn btn-primary" href={p.links.live} target="_blank" rel="noopener noreferrer">
              Live site ↗
            </a>
          )}
          {p.links?.repo && (
            <a className="btn" href={p.links.repo} target="_blank" rel="noopener noreferrer">
              Source code ↗
            </a>
          )}
          <Link className="btn" href={`/projects/${p.slug}`}>
            Open as page
          </Link>
          <button className="btn btn-ghost" onClick={onBack}>
            ← Back to all
          </button>
        </div>
      </div>
    </article>
  );
}

/** A Finder-style file browser for projects. */
export default function ProjectsApp({ payload, nonce }: AppProps) {
  const [filter, setFilter] = useState<Filter>({ kind: "all" });
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string | null>(null);
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // React to being opened from Spotlight / Terminal / Skills
  useEffect(() => {
    if (!payload) return;
    if (payload.startsWith("tag:")) {
      setFilter({ kind: "tag", tag: payload.slice(4) });
      setOpenSlug(null);
    } else if (getProject(payload)) {
      setOpenSlug(payload);
      setSelected(payload);
    }
  }, [payload, nonce]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter.kind === "featured" && !p.featured) return false;
      if (filter.kind === "tag" && !p.tags.includes(filter.tag)) return false;
      if (q && !`${p.title} ${p.summary} ${p.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [filter, query]);

  const current = openSlug ? getProject(openSlug) : undefined;
  const crumb = filter.kind === "all" ? "All projects" : filter.kind === "featured" ? "Featured" : filter.tag;

  const isActive = (f: Filter) =>
    f.kind === filter.kind && (f.kind !== "tag" || (filter.kind === "tag" && filter.tag === f.tag));

  return (
    <div className="finder">
      <aside className="finder-side">
        <p className="side-label">Library</p>
        {(
          [
            [{ kind: "all" }, "📁", "All projects", projects.length],
            [{ kind: "featured" }, "⭐", "Featured", projects.filter((p) => p.featured).length],
          ] as const
        ).map(([f, ico, label, count]) => (
          <button
            key={label}
            className={`side-item ${isActive(f) ? "is-active" : ""}`}
            onClick={() => {
              setFilter(f);
              setOpenSlug(null);
            }}
          >
            <span>{ico}</span>
            <span className="side-text">{label}</span>
            <span className="side-count">{count}</span>
          </button>
        ))}
        <p className="side-label">Tags</p>
        {allTags.map((t) => (
          <button
            key={t}
            className={`side-item ${isActive({ kind: "tag", tag: t }) ? "is-active" : ""}`}
            onClick={() => {
              setFilter({ kind: "tag", tag: t });
              setOpenSlug(null);
            }}
          >
            <span className="tag-dot" />
            <span className="side-text">{t}</span>
          </button>
        ))}
      </aside>

      <div className="finder-main">
        <div className="finder-toolbar">
          <button
            className="tb-btn"
            disabled={!current}
            onClick={() => setOpenSlug(null)}
            aria-label="Back"
          >
            ‹
          </button>
          <span className="crumb">
            {crumb}
            {current && <> › {current.title}</>}
          </span>
          {!current && (
            <>
              <div className="seg" role="group" aria-label="View">
                <button className={view === "grid" ? "is-on" : ""} onClick={() => setView("grid")} aria-label="Grid view">
                  ▦
                </button>
                <button className={view === "list" ? "is-on" : ""} onClick={() => setView("list")} aria-label="List view">
                  ☰
                </button>
              </div>
              <input
                className="search"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search projects"
              />
            </>
          )}
        </div>

        <div className="finder-content" onPointerDown={(e) => e.target === e.currentTarget && setSelected(null)}>
          {current ? (
            <ProjectDetail p={current} onBack={() => setOpenSlug(null)} />
          ) : list.length === 0 ? (
            <p className="empty">No projects match.</p>
          ) : view === "grid" ? (
            <div className="file-grid">
              {list.map((p) => (
                <button
                  key={p.slug}
                  className={`file ${selected === p.slug ? "is-selected" : ""}`}
                  onClick={(e) => {
                    setSelected(p.slug);
                    if ((e.nativeEvent as PointerEvent).pointerType === "touch") setOpenSlug(p.slug);
                  }}
                  onDoubleClick={() => setOpenSlug(p.slug)}
                  onKeyDown={(e) => e.key === "Enter" && setOpenSlug(p.slug)}
                >
                  <span className="file-thumb" style={{ background: p.accent }}>
                    <span className="file-ext">{p.year}</span>
                  </span>
                  <span className="file-name">{p.title}</span>
                  <span className="file-sub">{p.tags.slice(0, 2).join(" · ")}</span>
                </button>
              ))}
            </div>
          ) : (
            <table className="file-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Tags</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr
                    key={p.slug}
                    className={selected === p.slug ? "is-selected" : ""}
                    onClick={() => setSelected(p.slug)}
                    onDoubleClick={() => setOpenSlug(p.slug)}
                  >
                    <td>
                      <button className="row-link" onClick={() => setOpenSlug(p.slug)}>
                        <span className="sp-swatch" style={{ background: p.accent }} /> {p.title}
                      </button>
                    </td>
                    <td className="muted">{p.role}</td>
                    <td className="muted">{p.tags.join(", ")}</td>
                    <td className="muted">{p.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {!current && (
          <div className="finder-status">
            {list.length} item{list.length === 1 ? "" : "s"} · double-click to open
          </div>
        )}
      </div>
    </div>
  );
}
