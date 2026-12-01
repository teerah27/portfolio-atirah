import Desktop from "@/components/os/Desktop";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      {/* Crawlable / screen-reader summary of the portfolio (visually hidden) */}
      <div className="sr-only">
        <h1>
          {profile.name} — {profile.roles[0]}
        </h1>
        <p>{profile.tagline}</p>
        <h2>Projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`/projects/${p.slug}`}>{p.title}</a> — {p.summary}
            </li>
          ))}
        </ul>
      </div>
      <Desktop />
    </>
  );
}
