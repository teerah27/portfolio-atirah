"use client";

import { useState } from "react";
import { experience } from "@/content/experience";

export default function ExperienceApp() {
  const [open, setOpen] = useState(0);

  return (
    <div className="app-pad">
      <p className="eyebrow">Career log</p>
      <h2 className="h2">Experience</h2>
      <ol className="timeline">
        {experience.map((e, i) => {
          const isOpen = open === i;
          return (
            <li key={e.company + e.period} className={`tl-item ${isOpen ? "is-open" : ""}`}>
              <span className="tl-node" aria-hidden="true" />
              <button className="tl-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>
                  <span className="tl-role">{e.role}</span>
                  <span className="tl-company">
                    {e.company}
                    {e.location ? ` · ${e.location}` : ""}
                  </span>
                </span>
                <span className="tl-period">{e.period}</span>
              </button>
              <div className="tl-body">
                <div>
                  <p>{e.summary}</p>
                  <ul className="bullets">
                    {e.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {e.stack.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
