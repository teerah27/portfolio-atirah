import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { profile } from "@/content/profile";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

/** Plain, shareable case-study page — the "no gimmicks" version of a project. */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <div className="page">
      <nav className="page-nav">
        <Link href="/#projects">← Back to {profile.shortName}OS</Link>
        <span className="muted">{profile.name}</span>
      </nav>
      <div className="page-cover" style={{ background: p.accent }} />
      <article className="page-article">
        <p className="eyebrow">
          {p.year} · {p.role}
        </p>
        <h1 className="page-title">{p.title}</h1>
        <p className="page-lede">{p.summary}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <h2 className="h3">The problem</h2>
        <p>{p.problem}</p>
        <h2 className="h3">What I did</h2>
        <ul className="bullets">
          {p.approach.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <h2 className="h3">Outcome</h2>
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
        </div>
        <Link href={`/projects/${next.slug}`} className="next-proj">
          <span className="muted small">Next project</span>
          <span>{next.title} →</span>
        </Link>
      </article>
    </div>
  );
}
