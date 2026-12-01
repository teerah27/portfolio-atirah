import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${profile.name} — Portfolio`, template: `%s · ${profile.name}` },
  description: profile.tagline,
  openGraph: { title: `${profile.name} — Portfolio`, description: profile.tagline, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#14101f",
  width: "device-width",
  initialScale: 1,
};

// Applies the saved theme before paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('os:theme');if(t)document.documentElement.dataset.theme=t;var a=localStorage.getItem('os:accent');if(a)document.documentElement.style.setProperty('--accent',a)}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
