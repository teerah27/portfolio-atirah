"use client";

import { useEffect, useState } from "react";
import { skillGroups } from "@/content/skills";
import { allTags } from "@/content/projects";
import { useOS } from "../OSContext";

export default function SkillsApp() {
  const os = useOS();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="app-pad">
      <p className="eyebrow">Toolbox</p>
      <h2 className="h2">Skills</h2>
      <p className="muted small">Tip: click a highlighted skill to see the projects that use it.</p>
      <div className="skill-groups">
        {skillGroups.map((g) => (
          <section key={g.name} className="card">
            <p className="card-title">{g.name}</p>
            <ul className="skill-list">
              {g.skills.map((s) => {
                const linked = allTags.includes(s.name);
                const content = (
                  <>
                    <span className="skill-name">
                      {s.name}
                      {linked && <span className="skill-link">↗</span>}
                    </span>
                    <span className="meter" aria-label={`${s.level} out of 5`}>
                      <span style={{ width: ready ? `${s.level * 20}%` : 0 }} />
                    </span>
                  </>
                );
                return (
                  <li key={s.name}>
                    {linked ? (
                      <button className="skill is-linked" onClick={() => os.open("projects", `tag:${s.name}`)}>
                        {content}
                      </button>
                    ) : (
                      <div className="skill">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
