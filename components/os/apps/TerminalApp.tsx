"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { wallpapers, type AppId } from "@/lib/os";
import { useOS } from "../OSContext";
import { appMeta } from "../appMeta";

type Line = { kind: "in" | "out" | "err" | "accent"; text: string };

const COMMANDS = [
  "help",
  "whoami",
  "about",
  "ls",
  "projects",
  "open",
  "skills",
  "experience",
  "contact",
  "theme",
  "wallpaper",
  "date",
  "echo",
  "clear",
  "history",
  "exit",
  "sudo",
];

const banner: Line[] = [
  { kind: "accent", text: `${profile.shortName}OS terminal — v1.0` },
  { kind: "out", text: "Type `help` to see what you can do. Tab autocompletes, ↑/↓ for history." },
];

export default function TerminalApp() {
  const os = useOS();
  const [lines, setLines] = useState<Line[]>(banner);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const prompt = `${profile.shortName}@portfolio ~ %`;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const out = (...texts: string[]): Line[] => texts.map((text) => ({ kind: "out", text }));

  const run = (raw: string): Line[] | "clear" => {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ");
    switch (cmd?.toLowerCase()) {
      case "":
      case undefined:
        return [];
      case "help":
        return out(
          "Available commands:",
          "  whoami            who is this?",
          "  about             open the About window",
          "  ls                list apps and projects",
          "  projects          list projects",
          "  open <name>       open an app or a project (e.g. open projects, open pulse-dashboard)",
          "  skills            print my toolbox",
          "  experience        print my career log",
          "  contact           how to reach me",
          "  theme [dark|light] switch appearance",
          "  wallpaper         cycle the wallpaper",
          "  clear · history · date · echo · exit",
        );
      case "whoami":
        return out(`${profile.name} — ${profile.roles[0]}`, profile.tagline);
      case "about":
        os.open("about");
        return out("Opening About Me…");
      case "ls":
        return out(
          "apps/     " + (Object.keys(appMeta) as AppId[]).join("  "),
          "projects/ " + projects.map((p) => p.slug).join("  "),
        );
      case "projects":
        return [
          ...projects.map((p) => ({ kind: "out" as const, text: `  ${p.slug.padEnd(20)} ${p.year}  ${p.summary}` })),
          { kind: "accent", text: "Tip: `open <slug>` to view one." },
        ];
      case "open": {
        if (!arg) return [{ kind: "err", text: "usage: open <app|project>" }];
        const key = arg.toLowerCase();
        if (key in appMeta) {
          os.open(key as AppId);
          return out(`Opening ${appMeta[key as AppId].title}…`);
        }
        const p = projects.find((x) => x.slug === key || x.title.toLowerCase() === key);
        if (p) {
          os.open("projects", p.slug);
          return out(`Opening ${p.title}…`);
        }
        return [{ kind: "err", text: `open: no such app or project: ${arg}` }];
      }
      case "skills":
        return skillGroups.flatMap((g) => [
          { kind: "accent" as const, text: g.name },
          ...g.skills.map((s) => ({
            kind: "out" as const,
            text: `  ${s.name.padEnd(16)} ${"█".repeat(s.level)}${"░".repeat(5 - s.level)}`,
          })),
        ]);
      case "experience":
        return experience.flatMap((e) => [
          { kind: "accent" as const, text: `${e.period}  ${e.role} @ ${e.company}` },
          { kind: "out" as const, text: `  ${e.summary}` },
        ]);
      case "contact":
        return out(...profile.socials.map((s) => `  ${s.label.padEnd(10)} ${s.handle}`), "", "Or run `open contact`.");
      case "theme": {
        const next = arg === "light" || arg === "dark" ? arg : os.theme === "dark" ? "light" : "dark";
        os.setTheme(next);
        return out(`Theme set to ${next}.`);
      }
      case "wallpaper": {
        const i = wallpapers.findIndex((w) => w.id === os.wallpaper);
        const next = wallpapers[(i + 1) % wallpapers.length];
        os.setWallpaper(next.id);
        return out(`Wallpaper: ${next.name}`);
      }
      case "date":
        return out(new Date().toString());
      case "echo":
        return out(arg);
      case "history":
        return out(...history.map((h, i) => `  ${String(i + 1).padStart(3)}  ${h}`));
      case "clear":
        return "clear";
      case "exit":
        setTimeout(() => os.close("terminal"), 150);
        return out("Bye 👋");
      case "sudo":
        if (args.join(" ").toLowerCase().replace(/[-_]/g, " ") === `hire ${profile.shortName}`) {
          os.open("contact");
          os.notify("Access granted ✨", `Great choice. Opening Mail so you can reach ${profile.name}.`);
          return [{ kind: "accent", text: "[sudo] permission granted. Excellent decision." }];
        }
        return [{ kind: "err", text: `Nice try. (hint: sudo hire-${profile.shortName})` }];
      case "rm":
        return [{ kind: "err", text: "Let's not." }];
      default:
        return [{ kind: "err", text: `command not found: ${cmd}. Try \`help\`.` }];
    }
  };

  const submit = () => {
    const result = run(input);
    if (input.trim()) setHistory((h) => [...h, input]);
    setHIdx(-1);
    if (result === "clear") setLines([]);
    else setLines((l) => [...l, { kind: "in", text: input }, ...result]);
    setInput("");
  };

  const complete = () => {
    const parts = input.split(" ");
    if (parts.length === 1) {
      const m = COMMANDS.filter((c) => c.startsWith(parts[0]));
      if (m.length === 1) setInput(m[0] + " ");
      else if (m.length > 1) setLines((l) => [...l, { kind: "in", text: input }, ...out(m.join("  "))]);
    } else if (parts[0] === "open") {
      const pool = [...Object.keys(appMeta), ...projects.map((p) => p.slug)];
      const m = pool.filter((c) => c.startsWith(parts[1]));
      if (m.length === 1) setInput(`open ${m[0]}`);
      else if (m.length > 1) setLines((l) => [...l, { kind: "in", text: input }, ...out(m.join("  "))]);
    }
  };

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      {lines.map((l, i) => (
        <div key={i} className={`t-line t-${l.kind}`}>
          {l.kind === "in" && <span className="t-prompt">{prompt} </span>}
          {l.text}
        </div>
      ))}
      <div className="t-line t-input-row">
        <span className="t-prompt">{prompt}&nbsp;</span>
        <input
          ref={inputRef}
          className="t-input"
          value={input}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Terminal input"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            else if (e.key === "Tab") {
              e.preventDefault();
              complete();
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              if (!history.length) return;
              const n = hIdx === -1 ? history.length - 1 : Math.max(0, hIdx - 1);
              setHIdx(n);
              setInput(history[n]);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              if (hIdx === -1) return;
              const n = hIdx + 1;
              if (n >= history.length) {
                setHIdx(-1);
                setInput("");
              } else {
                setHIdx(n);
                setInput(history[n]);
              }
            } else if (e.key === "l" && e.ctrlKey) {
              e.preventDefault();
              setLines([]);
            }
          }}
        />
      </div>
      <div ref={endRef} />
    </div>
  );
}
