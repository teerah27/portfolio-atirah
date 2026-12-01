# atirahOS — an interactive portfolio

A portfolio that looks and works like a tiny desktop OS: draggable, resizable windows, a magnifying dock,
Spotlight search (⌘K / Ctrl+K), a real terminal, a right-click menu, themes and wallpapers. Each project
also gets a plain, shareable page at `/projects/<slug>`.

Built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**. There are no extra runtime dependencies.

## Quick start

```bash
npm install
npm run dev   # http://localhost:3000
```

## ✏️ Make it yours (no JSX needed)

All of the content is in `/content`:

| File | What it holds |
| --- | --- |
| `content/profile.ts` | name, roles, bio, email, socials, stats, "right now" list |
| `content/projects.ts` | projects (each one becomes a Finder item and the page `/projects/<slug>`) |
| `content/experience.ts` | work and education timeline |
| `content/skills.ts` | skill groups; any skill whose name matches a project tag becomes a clickable filter |

## Project structure

```
app/
  layout.tsx              fonts, metadata, theme script (prevents a flash on load)
  page.tsx                renders the desktop + a hidden SEO summary
  projects/[slug]/page.tsx  static case-study page for each project
  not-found.tsx           "blue screen" 404
  globals.css             design tokens + all styles (dark / light)
components/os/
  Desktop.tsx             the shell: wallpaper, icons, windows, boot, toasts, context menu
  OSContext.tsx           window manager state (open/close/focus/min/max/move/resize) + preferences
  Window.tsx              draggable / resizable window chrome
  MenuBar.tsx  Dock.tsx  DesktopIcons.tsx  Spotlight.tsx  BootScreen.tsx  AppIcon.tsx
  appMeta.ts              app registry: title, icon, default size, desktop/dock placement
  apps/                   one file per app (About, Projects, Experience, Skills, Terminal, Mail, Settings, README)
content/                  your data
lib/                      types, OS constants, browser helpers
```

### Adding a new app

1. Add an id to `AppId` in `lib/os.ts`.
2. Register its title, icon and size in `components/os/appMeta.ts`.
3. Create `components/os/apps/YourApp.tsx` and add it to `components/os/apps/index.ts`.

## Deep links

- `/#projects`, `/#about`, `/#contact`, … open that app straight after boot
- `/projects/<slug>` is a normal page you can share with recruiters

## Easter eggs

Open the Terminal and try `help`, `ls`, `open pulse-dashboard`, `theme light` or `sudo hire-atirah`.
