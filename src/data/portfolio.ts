export interface ProjectItem {
  id: string;
  title: string;
  category: "P2P" | "Real-Time" | "AI" | "Full-Stack" | "Privacy";
  year: string;
  summary: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
}

export const PROFILE = {
  name: "Sreephaneesha Kanugovi",
  shortName: "Sreephaneesha",
  handle: "phaneesh29",
  location: "Bengaluru, India",
  email: "sreephaneesha2005@gmail.com",
  phone: "+91 72595 49529",
  github: "https://github.com/phaneesh29",
  linkedin: "https://www.linkedin.com/in/sreephaneesh-kanugovi",
  degree: "B.Tech CSE (AI & ML), PES University · 2023–2027",
  cgpa: "7.71 / 10",
  availability: "Open to roles & select projects",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "dropling",
    title: "Dropling",
    category: "P2P",
    year: "2026",
    summary: "Direct browser-to-browser file, folder, and video sharing with encrypted ephemeral side chat.",
    architecture: "WebRTC DataChannel · QR / Link Rooms · Knock-to-Allow · Zero Cloud Storage",
    highlights: [
      "Transfers files directly peer-to-peer with no sign-up and no size limits.",
      "Rooms auto-expire in 30 minutes with Knock-to-Allow approval.",
      "Stores transfer history strictly on-device with zero cloud storage.",
    ],
    tech: ["WebRTC", "P2P", "Encryption"],
    live: "https://dropling.vercel.app",
  },
  {
    id: "locling",
    title: "Locling",
    category: "Privacy",
    year: "2026",
    summary: "Private live location sharing for families and friends with invite-only circles and instant pause.",
    architecture: "Invite-Only Circles · Background Updates · Android App (v1.1.4 APK) · Web Client",
    highlights: [
      "Built for trusted circles with granular visibility controls and one-tap pause.",
      "Supports real-time background location updates and battery status previews.",
      "Ships across web and Android APK for everyday family use.",
    ],
    tech: ["Privacy", "Real-Time", "Android"],
    live: "https://locling.vercel.app",
  },
  {
    id: "connectling",
    title: "Connectling",
    category: "Real-Time",
    year: "2026",
    summary: "Private peer-to-peer video conferencing and drop-in audio spaces with zero persistent recordings.",
    architecture: "WebRTC Full-Mesh · Socket.IO Signaling · Express · PostgreSQL · Drizzle · BetterAuth",
    highlights: [
      "Manages dynamic room states, host handoffs, and active peer heartbeats.",
      "Type-safe REST APIs and relational schemas via Drizzle ORM, PostgreSQL, and Zod.",
      "Session-based authentication with BetterAuth and RBAC for private rooms.",
    ],
    tech: ["WebRTC", "Socket.IO", "Drizzle"],
    live: "https://connectling.vercel.app",
    github: "https://github.com/phaneesh29/meety",
  },
  {
    id: "devnews",
    title: "DEV.NEWS",
    category: "AI",
    year: "2026",
    summary: "Autonomous multi-agent swarm coordinating 5 specialized agents to curate technical news.",
    architecture: "OpenAI Agent SDK · Vercel AI SDK · Parallel Scrape & Fact-Check · Next.js Deck",
    highlights: [
      "Coordinates 5 specialized agents to scrape, deduplicate, and fact-check dispatches.",
      "Built a reactive command deck with agent telemetry and editorial review flows.",
    ],
    tech: ["OpenAI Agents", "Vercel AI SDK", "Next.js"],
    github: "https://github.com/phaneesh29/news",
    live: "https://devbits-app.vercel.app/",
  },
  {
    id: "email-ai-pro",
    title: "Email AI Pro",
    category: "Full-Stack",
    year: "2026",
    summary: "Serverless AI email responder powered by two Vercel functions, webhooks, and zero Redis.",
    architecture: "Resend Webhook → /api/webhook → Upstash QStash → /api/worker → Reply",
    highlights: [
      "Decouples webhook latency using signed Upstash QStash HTTP queues and retries.",
      "Eliminates Redis and persistent worker processes entirely.",
    ],
    tech: ["TypeScript", "Resend", "QStash"],
    github: "https://github.com/phaneesh29/email-ai-pro",
    live: "https://email-ai-pro.vercel.app",
  },
  {
    id: "notebooklm",
    title: "NotebookLM",
    category: "AI",
    year: "2026",
    summary: "Distributed RAG knowledge workspace with Qdrant vector search, async queues, and source citations.",
    architecture: "Next.js 16 · Express 5 · BullMQ + Redis · MinIO → Qdrant → Gemini Context Cache",
    highlights: [
      "Asynchronous document ingestion and parsing pipeline built on BullMQ and Redis.",
      "Sub-second semantic retrieval using Qdrant and MinIO S3-compatible storage.",
      "Gemini API context caching with grounded source citation mapping.",
    ],
    tech: ["Qdrant", "BullMQ", "Gemini"],
    github: "https://github.com/phaneesh29/notebooklm",
  },
];

export const EXPERIENCE = [
  {
    role: "Research Intern — ZeroTrace",
    org: "PESU Intelligent Labs (PESU PI)",
    location: "Bengaluru",
    period: "June – July 2026",
    summary:
      "Researched LLM watermarking and synthetic text detection for AI traceability and text provenance evaluation.",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Runner-Up (2nd Prize)",
    event: "Udyoga Pramoda Hackathon 2026",
    summary: "Built CircuitMind, an AI-based inventory management system for semiconductor components.",
    github: "https://github.com/phaneesh29/ai-inventory",
  },
];

export const STACK = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "C", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Node.js", "Express", "Hono", "Socket.IO", "WebRTC", "BullMQ"] },
  { group: "Data & Infra", items: ["PostgreSQL", "MongoDB", "Qdrant", "Redis", "MinIO", "Docker", "Linux", "Drizzle ORM"] },
  { group: "AI & Systems", items: ["OpenAI Agent SDK", "Vercel AI SDK", "Gemini", "RAG", "AI Agents", "MCP"] },
];

export const EDUCATION = [
  { school: "PES University", location: "Bengaluru", detail: "B.Tech CSE (AI & ML)", period: "2023–2027", meta: "CGPA 7.71/10" },
  { school: "Narayana PU College", location: "Ballari", detail: "II PUC (Class XII)", period: "2023", meta: "81%" },
];
