"use client";

import { useState } from "react";
import { profile } from "@/content/profile";
import { copyText } from "@/lib/browser";
import { useOS } from "../OSContext";

export default function ContactApp() {
  const os = useOS();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [from, setFrom] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = from ? `${body}\n\n— ${from}` : body;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject || "Hello from your portfolio")}&body=${encodeURIComponent(text)}`;
    window.location.href = href;
    os.notify("Opening your mail app", "Your message is ready to send.");
  };

  return (
    <form className="mail" onSubmit={send}>
      <div className="mail-toolbar">
        <button type="submit" className="btn btn-primary btn-sm">
          Send ✈
        </button>
        <button
          type="button"
          className="btn btn-sm"
          onClick={async () => {
            const ok = await copyText(profile.email);
            os.notify(ok ? "Email copied" : "Couldn't copy", profile.email);
          }}
        >
          Copy address
        </button>
      </div>
      <label className="mail-row">
        <span>To:</span>
        <span className="mail-chip">{profile.name} &lt;{profile.email}&gt;</span>
      </label>
      <label className="mail-row">
        <span>From:</span>
        <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Your name or email" />
      </label>
      <label className="mail-row">
        <span>Subject:</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Let's work together" />
      </label>
      <textarea
        className="mail-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder={`Hi ${profile.name}, …`}
        aria-label="Message"
        required
      />
      <div className="mail-socials">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social">
            <strong>{s.label}</strong>
            <span>{s.handle}</span>
          </a>
        ))}
      </div>
    </form>
  );
}
