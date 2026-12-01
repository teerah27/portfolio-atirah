import { profile } from "@/content/profile";

export default function ReadmeApp() {
  return (
    <div className="notepad">
      <pre>{`README.txt
──────────
Welcome to ${profile.shortName}OS — my portfolio, disguised as a desktop.

HOW TO GET AROUND
  • Double-click a desktop icon (single tap on mobile)
  • Drag windows by their title bar, resize from the corner
  • Double-click a title bar to maximise
  • ⌘K / Ctrl+K opens Spotlight search
  • Right-click the desktop for more options
  • Open Terminal and type \`help\`

SHORTCUT LINKS
  /#projects   /#about   /#contact   /projects/<name>

Psst… try \`sudo hire-${profile.shortName}\` in the terminal.

Built with Next.js, React & TypeScript.
`}</pre>
    </div>
  );
}
