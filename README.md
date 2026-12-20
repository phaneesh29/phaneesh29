# Sreephaneesha Kanugovi (`phaneesh29`) — Portfolio

A minimalist, light-theme **Next.js 16** portfolio with restrained corporate Japanese design sensibilities: warm off-white paper `#FAF9F6`, crisp charcoal ink `#171614`, and oxblood crimson `#7E1F2F`.

## Pages & Sections
- **`/` — Home**
  - **Hero** — Concise intro, highlight strip (`1,680+ Contributions` · `6 Flagship Apps` · `AI & Systems` · `PES '27`), and animated `Scene` / `Portrait` card.
  - **About** — Personal builder story (Dropling, Locling, Connectling, systems + design, home lab with Cloudflare Tunnels).
  - **Projects (6)** — Dropling, Locling, Connectling, DEV.NEWS, Email AI Pro, and NotebookLM with architecture modals.
  - **GitHub Activity** — Live past-year contribution heatmap (`/api/contributions`, 1h ISR cache).
  - **Stack, Awards & Education** — Core tech stack, Udyoga Pramoda Hackathon 2026 Runner-Up (`CircuitMind`), and education.
  - **Contact** — Copyable email/phone, GitHub/LinkedIn, and working contact form (`/api/contact`).
- **`/lab` — Playground** — Smaller experiments (`Browser AI`, `CircuitMind`) and ongoing explorations (home lab setup, browser-native workspaces, distributed systems & local AI).
- **Command Palette (`⌘K` / `Ctrl+K`)** — Quick keyboard navigation across sections and `/lab`.

## Local Development

```bash
npm install
npm run dev
```

## Assets
- `public/images/favico.ico` (logo & `src/app/favicon.ico`)
- `public/images/sakura-day.jpg`
- `public/images/anime-avatar.jpg`
- All portfolio copy lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).
