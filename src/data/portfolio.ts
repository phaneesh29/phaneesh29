export interface ProjectItem {
  id: string;
  title: string;
  category: "AI" | "Full-Stack" | "Real-Time" | "ML";
  year: string;
  summary: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
}

export interface ArchiveItem {
  name: string;
  summary: string;
  category: "AI" | "Full-Stack" | "Real-Time";
  language: string;
  github: string;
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
  cgpa: "CGPA 7.67",
  availability: "Open to roles & select projects",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "vidling",
    title: "Vidling",
    category: "AI",
    year: "2026",
    summary: "Automated whiteboard explainer video pipeline powered by Mistral and Remotion.",
    architecture: "Prompt → Mistral Codestral → Voxtral TTS → Remotion + RoughJS → FFmpeg",
    highlights: [
      "Generates structured scene storyboards with Mistral Codestral.",
      "Syncs Mistral Voxtral narration to animated RoughJS visuals.",
      "Masters final video output with Remotion and FFmpeg.",
    ],
    tech: ["Mistral", "Remotion", "FFmpeg"],
    github: "https://github.com/phaneesh29/video_gen_pipeline",
  },
  {
    id: "devnews",
    title: "DEV.NEWS",
    category: "AI",
    year: "2026",
    summary: "Multi-agent developer news deck for curating high-signal technical stories.",
    architecture: "Feeds → Multi-Agent Triage → Ranked Digest → Next.js UI",
    highlights: [
      "Triages and deduplicates developer news using coordinated agents.",
      "Clean, responsive TypeScript + Next.js reading interface.",
    ],
    tech: ["Next.js", "TypeScript", "Agents"],
    github: "https://github.com/phaneesh29/news",
    live: "https://devbits-app.vercel.app/",
  },
  {
    id: "email-ai-pro",
    title: "Email AI Pro",
    category: "Full-Stack",
    year: "2026",
    summary: "Serverless AI email responder built on two Vercel functions and zero Redis.",
    architecture: "Resend Webhook → /api/webhook → Upstash QStash → /api/worker → Reply",
    highlights: [
      "Decouples webhook latency using Upstash QStash signed retries.",
      "Zero persistent worker processes or Redis infrastructure.",
    ],
    tech: ["TypeScript", "Resend", "QStash"],
    github: "https://github.com/phaneesh29/email-ai-pro",
    live: "https://email-ai-pro.vercel.app",
  },
  {
    id: "notebooklm",
    title: "NotebookLM Clone",
    category: "AI",
    year: "2026",
    summary: "Multi-source RAG knowledge workspace with Qdrant vectors and grounded citations.",
    architecture: "MinIO → BullMQ + Redis → Qdrant → Gemini Pro RAG",
    highlights: [
      "Async document ingestion via BullMQ workers and Redis.",
      "Semantic retrieval in Qdrant with real-time source citations.",
    ],
    tech: ["Next.js 16", "Qdrant", "Gemini"],
    github: "https://github.com/phaneesh29/notebooklm",
  },
  {
    id: "meety",
    title: "Meety",
    category: "Real-Time",
    year: "2026",
    summary: "Low-latency full-mesh WebRTC video conferencing with typed PostgreSQL persistence.",
    architecture: "WebRTC Full-Mesh + Socket.IO Signaling + Express 5 + Drizzle/PG",
    highlights: [
      "Peer-to-peer media rooms with resilient Socket.IO signaling.",
      "Auth and webhooks wired with Clerk, Svix, and Drizzle ORM.",
    ],
    tech: ["WebRTC", "Socket.IO", "Drizzle"],
    github: "https://github.com/phaneesh29/meety",
    live: "https://meety-sand.vercel.app",
  },
  {
    id: "router",
    title: "Adaptive LLM Router",
    category: "ML",
    year: "2025",
    summary: "SmolLM2-360M confidence-aware routing to cut hallucinations and API cost.",
    architecture: "Prompt → SmolLM2-360M Confidence Gate → Local or Cloud Model",
    highlights: [
      "Estimates response confidence locally before escalating.",
      "Lowers cloud inference cost while protecting accuracy.",
    ],
    tech: ["Python", "SmolLM2", "Routing"],
    github: "https://github.com/phaneesh29/Proactive-Routing-for-Hallucination",
  },
];

export const ARCHIVE: ArchiveItem[] = [
  { name: "ai-inventory", summary: "BOM & inventory parsing workspace.", category: "AI", language: "TypeScript", github: "https://github.com/phaneesh29/ai-inventory" },
  { name: "vouxai", summary: "Containerized full-stack AI platform.", category: "AI", language: "TypeScript", github: "https://github.com/phaneesh29/vouxai" },
  { name: "browser_ai", summary: "In-browser AI web interface.", category: "AI", language: "TypeScript", github: "https://github.com/phaneesh29/browser_ai", live: "https://browser-ai-iota.vercel.app" },
  { name: "talkrooms200", summary: "Real-time chat & WebRTC voice rooms.", category: "Real-Time", language: "JavaScript", github: "https://github.com/phaneesh29/talkrooms200", live: "https://talkrooms200.vercel.app" },
  { name: "Sales_Genie", summary: "AI SDR outreach & research assistant.", category: "AI", language: "JavaScript", github: "https://github.com/phaneesh29/Sales_Genie", live: "https://ai-sdr-black.vercel.app" },
  { name: "agency_portfolio", summary: "Next.js client studio showcase.", category: "Full-Stack", language: "TypeScript", github: "https://github.com/phaneesh29/agency_portfolio", live: "https://agency-portfolio-lake.vercel.app" },
  { name: "learnify-lms-backend", summary: "Modular LMS API backend.", category: "Full-Stack", language: "JavaScript", github: "https://github.com/phaneesh29/learnify-lms-backend" },
  { name: "car_rental_sql", summary: "SQL-backed booking & fleet app.", category: "Full-Stack", language: "JavaScript", github: "https://github.com/phaneesh29/car_rental_sql" },
  { name: "lokat", summary: "Location-aware backend service.", category: "Full-Stack", language: "JavaScript", github: "https://github.com/phaneesh29/lokat", live: "https://lokat-backend.vercel.app" },
  { name: "blogiie", summary: "Full-stack publishing platform.", category: "Full-Stack", language: "JavaScript", github: "https://github.com/phaneesh29/blogiie", live: "https://blogie-two.vercel.app" },
];

export const STACK = [
  { group: "AI & ML", items: ["OpenAI Agents", "Vercel AI SDK", "Gemini", "Mistral", "RAG", "Qdrant", "MCP", "LangChain"] },
  { group: "Frontend", items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Remotion"] },
  { group: "Backend", items: ["Node.js", "Express 5", "Hono", "Socket.IO", "WebRTC", "BullMQ", "Redis", "QStash"] },
  { group: "Data & Infra", items: ["PostgreSQL", "MongoDB", "Drizzle ORM", "Python", "Docker", "Linux", "FFmpeg"] },
];

export const EDUCATION = [
  { school: "PES University", detail: "B.Tech CSE (AI & ML)", period: "2023–2027", meta: "CGPA 7.67" },
  { school: "Narayana PU College", detail: "Class XII · PCM & Electronics", period: "2023", meta: "81%" },
];

export const CERTIFICATIONS = [
  { title: "Frontend Developer (React)", issuer: "HackerRank", year: "2024" },
  { title: "Complete Python Bootcamp", issuer: "Udemy", year: "2023" },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2023" },
];
