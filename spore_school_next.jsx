# Spore School — Next.js + Tailwind (Deployable)

Below is a complete, minimal Next.js project. Create a new GitHub repo, add these files with the exact paths, then import the repo to **Vercel**. It will build immediately.

---

## package.json
```json
{
  "name": "spore-school-site",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "framer-motion": "11.2.6",
    "lucide-react": "0.469.0"
  },
  "devDependencies": {
    "@types/node": "20.14.10",
    "@types/react": "18.3.3",
    "@types/react-dom": "18.3.0",
    "autoprefixer": "10.4.19",
    "postcss": "8.4.38",
    "tailwindcss": "3.4.10",
    "typescript": "5.5.4",
    "eslint": "8.57.0",
    "eslint-config-next": "14.2.5"
  }
}
```

## next.config.ts
```ts
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
};
export default nextConfig;
```

## tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "plugins": [{ "name": "next" }],
    "baseUrl": "."
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

## postcss.config.js
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## tailwind.config.ts
```ts
import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
```

## app/globals.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: light dark; }
```

## app/layout.tsx
```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spore School",
  description: "Poetic lichen intelligence for public space, pedagogy, and care",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
        {children}
      </body>
    </html>
  );
}
```

## components/ui/card.tsx
```tsx
import * as React from "react";

export function Card({ className = "", children }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white/60 dark:bg-zinc-950/40 ${className}`}>{children}</div>;
}

export function CardContent({ className = "", children }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}
```

## components/ui/button.tsx
```tsx
import * as React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary";
  size?: "sm" | "md";
  asChild?: boolean;
};

export function Button({ className = "", variant = "default", size = "md", asChild, children, ...props }: React.PropsWithChildren<Props>) {
  const base = "inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm shadow-sm transition border";
  const variants = {
    default: "bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800",
    secondary: "bg-white/60 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 border-zinc-300/60 dark:border-zinc-700/60 hover:bg-white/80 dark:hover:bg-zinc-900/80",
  } as const;
  const sizes = { sm: "px-2 py-1 text-xs", md: "px-3 py-2 text-sm" } as const;
  const Comp: any = asChild ? ("span" as any) : "button";
  return (
    <Comp className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </Comp>
  );
}
```

## app/page.tsx
```tsx
"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Sprout, Waves, Cloud, Flame, FileText, Calendar, Map, Sparkles, Download, Mail, Link as LinkIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CONFIG = {
  site: {
    title: "Spore School",
    tagline: "Poetic lichen intelligence for public space, pedagogy, and care",
    city: "Treaty 7 & Treaty 6 Territories — Calgary / Edmonton",
    email: "hello@sporeschool.art",
  },
  socials: [
    { label: "Portfolio", href: "https://example.com" },
    { label: "Instagram", href: "https://instagram.com/yourhandle" },
    { label: "GitHub", href: "https://github.com/yourname/spore-school" },
  ],
  downloads: [
    { label: "1-pager (PDF)", href: "/files/spore-school-1pager.pdf" },
    { label: "R&D Dossier (PDF)", href: "/files/spore-school-dossier.pdf" },
    { label: "Tech Rider (PDF)", href: "/files/spore-school-techrider.pdf" },
  ],
  modules: [
    { id: "core", icon: Sprout, title: "Core Narrative & AI System", blurb: "Local fine-tuned LLM (Phi-3 mini + LoRA), glyph ethics, TouchDesigner interface, and dataset practice.", outputs: ["Local LLM + adapters", "TD interface", "Dataset & ethical framework"], venues: ["TOPO", "PHI", "Artist residencies"], status: "in training", budget: "$6–12k (R&D)" },
    { id: "glyphs", icon: Leaf, title: "Lichen Glyph Structures (Public Art)", blurb: "Monumental glyph forms (winter-safe), light/sound responsive to live environmental data.", outputs: ["3–5 sculptural glyphs", "Lighting + sound"], venues: ["Chinook Blast", "Nuit Blanche"], status: "concept", budget: "$20–60k (materials + build)" },
    { id: "projection", icon: Waves, title: "Interactive Projection (EMMEDIA: Particle & Wave)", blurb: "Immersive projection with live AI text; visitors draw/gesture to generate care-poems.", outputs: ["TD showfile", "Tablet/gesture input", "Sound bed"], venues: ["EMMEDIA", "TRUCK", "PAVED"], status: "ready to prototype", budget: "$5–15k" },
    { id: "workshops", icon: Cloud, title: "Spore School Workshops", blurb: "Fieldwalks, drawing sessions, data gleaning, feminist posthumanist conversation, climate storytelling.", outputs: ["Workshop plan", "Field kits", "Community dataset"], venues: ["Libraries", "Schools", "Parks"], status: "ongoing", budget: "$1–4k / workshop" },
    { id: "ar", icon: Flame, title: "Spore Field Edition (AR)", blurb: "A walking companion that speaks place-based glyphs in AR; experimental future phase.", outputs: ["Prototype app", "Geo-glyphs"], venues: ["XR labs", "Digital Futures"], status: "future", budget: "$15–40k (prototype)" },
  ],
  timeline: [
    { when: "Q3 2025", what: "LoRA training + internal demo", icon: Sparkles },
    { when: "Q4 2025", what: "EMMEDIA prototype + community workshop", icon: Calendar },
    { when: "Q1 2026", what: "Public winter glyph installation (Calgary)", icon: Map },
    { when: "Q2 2026", what: "TOPO residency / showcase", icon: Calendar },
  ],
  opportunities: [
    { name: "TOPO Residency", type: "Residency", due: "rolling", fit: ["core", "workshops"] },
    { name: "Chinook Blast (Calgary)", type: "Festival", due: "TBA", fit: ["glyphs"] },
    { name: "EMMEDIA: Particle & Wave", type: "Festival", due: "annual", fit: ["projection"] },
    { name: "Canada Council — Digital Creation", type: "Grant", due: "cycles", fit: ["core", "projection", "workshops"] },
  ],
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300">
      {children}
    </span>
  );
}

function ModuleCard({ m }: { m: any }) {
  const Icon = m.icon || Leaf;
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent>
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5" />
          <h3 className="text-lg font-semibold">{m.title}</h3>
        </div>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{m.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {m.outputs.map((o: string, i: number) => (
            <Tag key={i}>{o}</Tag>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 text-sm">
          <Tag>{m.status}</Tag>
          <Tag>{m.budget}</Tag>
          <div className="ml-auto flex gap-2">
            {m.venues.map((v: string, i: number) => (
              <Tag key={i}>{v}</Tag>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MatrixCell({ active }: { active: boolean }) {
  return <div className={`h-3 w-3 rounded ${active ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-800"}`} />;
}

export default function SporeSchoolSite() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = useMemo(() => {
    if (filter === "all") return CONFIG.modules;
    return CONFIG.modules.filter((m) => m.id === filter || m.venues.map((v:string)=>v.toLowerCase()).includes(filter));
  }, [filter]);

  const FIT = useMemo(() => {
    const keys = CONFIG.modules.map((m) => m.id);
    const rows = CONFIG.opportunities.map((o) => ({
      name: o.name,
      type: o.type,
      due: o.due,
      row: keys.map((k) => o.fit.includes(k)),
    }));
    return { keys, rows };
  }, []);

  return (
    <div className="min-h-screen text-zinc-900 dark:text-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-950/60 border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Sprout className="w-5 h-5" />
          <span className="font-semibold">{CONFIG.site.title}</span>
          <nav className="ml-auto flex gap-4 text-sm">
            <a href="#modules" className="hover:underline">Modules</a>
            <a href="#timeline" className="hover:underline">Timeline</a>
            <a href="#matrix" className="hover:underline">Opportunities</a>
            <a href="#downloads" className="hover:underline">Downloads</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">{CONFIG.site.title}</h1>
          <p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300 max-w-2xl">{CONFIG.site.tagline}</p>
          <p className="mt-1 text-sm text-zinc-500">{CONFIG.site.city}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="rounded-2xl"><Sparkles className="w-4 h-4 mr-2"/>See Live Demo Plan</Button>
            <Button variant="secondary" className="rounded-2xl"><FileText className="w-4 h-4 mr-2"/>Draft Proposal</Button>
          </div>
        </motion.div>
      </section>

      {/* Modules */}
      <section id="modules" className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-2xl font-semibold">Modules</h2>
          <div className="ml-auto flex gap-2 text-sm">
            <Button size="sm" variant={filter === "all" ? "default" : "secondary"} onClick={() => setFilter("all")}>All</Button>
            {CONFIG.modules.map((m) => (
              <Button key={m.id} size="sm" variant={filter === m.id ? "default" : "secondary"} onClick={() => setFilter(m.id)}>{m.id}</Button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((m) => <ModuleCard key={m.id} m={m} />)}
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Timeline</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {CONFIG.timeline.map((t, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="p-5 flex items-start gap-3">
                <t.icon className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <div className="text-sm text-zinc-500">{t.when}</div>
                  <div className="font-medium">{t.what}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Opportunity Fit Matrix */}
      <section id="matrix" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Opportunities ↔ Module Fit</h2>
        <div className="overflow-x-auto rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900">
                <th className="text-left p-3">Opportunity</th>
                <th className="text-left p-3">Type</th>
                <th className="text-left p-3">Due</th>
                {FIT.keys.map((k) => (
                  <th key={k} className="p-3 text-center">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIT.rows.map((r, i) => (
                <tr key={i} className="border-t border-zinc-100 dark:border-zinc-800">
                  <td className="p-3 font-medium">{r.name}</td>
                  <td className="p-3">{r.type}</td>
                  <td className="p-3">{r.due}</td>
                  {r.row.map((active: boolean, j: number) => (
                    <td key={j} className="p-3">
                      <div className="flex justify-center"><MatrixCell active={active} /></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Downloads</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {CONFIG.downloads.map((d, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="p-5 flex items-center justify-between">
                <div className="font-medium">{d.label}</div>
                <Button variant="secondary" size="sm" className="rounded-2xl">
                  <Download className="w-4 h-4 mr-2"/> Get
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
        <div className="rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 p-6">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">To propose a module, request a workshop, or discuss commissioning a glyph installation, reach out.</p>
          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <Button className="rounded-2xl" asChild>
              <a href={`mailto:${CONFIG.site.email}`}><Mail className="w-4 h-4 mr-2"/>Email</a>
            </Button>
            {CONFIG.socials.map((s, i) => (
              <Button key={i} variant="secondary" className="rounded-2xl" asChild>
                <a href={s.href} target="_blank" rel="noreferrer"><LinkIcon className="w-4 h-4 mr-2"/>{s.label}</a>
              </Button>
            ))}
          </div>
        </div>
        <footer className="py-10 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Spore School — ecological AI by Sylva Boreas. All rights reserved.
        </footer>
      </section>
    </div>
  );
}
```

## README.md
```md
# Spore School — Next.js Starter

## Quickstart
1. Install Node LTS from https://nodejs.org
2. In a terminal:
   ```bash
   npm install
   npm run dev
   ```
   Open http://localhost:3000

## Deploy to Vercel
- Push this folder to a new GitHub repo.
- On https://vercel.com, import the repo. Vercel auto-detects Next.js.

## Edit Content
- Open `app/page.tsx` and change the `CONFIG` object (title, modules, opportunities, links).
- Add PDFs to `/public/files/` and update their links in `CONFIG.downloads`.

## Notes
- Tailwind is pre-configured via `app/globals.css` and `tailwind.config.ts`.
- UI components are tiny custom ones in `components/ui`—no external UI library needed.
```

## public/files/.keep
```txt
# put your PDFs here: 1-pager, dossier, tech rider
