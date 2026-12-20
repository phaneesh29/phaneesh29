import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://sreephaneesh.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sreephaneesha Kanugovi — AI & Full-Stack Engineer",
    template: "%s | Sreephaneesha Kanugovi",
  },
  description:
    "Hire Sreephaneesha Kanugovi (phaneesh29) — freelance AI & full-stack engineer in Bengaluru building Next.js MVPs, RAG & multi-agent systems, WebRTC apps, and serverless backends.",
  keywords: [
    "Sreephaneesha Kanugovi",
    "Sreephaneesh",
    "Phaneesh",
    "phaneesh29",
    "Freelance Full-Stack Developer",
    "Freelance AI Engineer",
    "Next.js Freelancer India",
    "Hire WebRTC Developer",
    "RAG Developer Bengaluru",
    "AI Agent Developer",
    "MVP Builder",
    "Fastify",
    "Dropling",
    "Locling",
    "Connectling",
  ],
  authors: [{ name: "Sreephaneesha Kanugovi", url: SITE_URL }],
  creator: "Sreephaneesha Kanugovi",
  publisher: "Sreephaneesha Kanugovi",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "_ZgZdsX_HyXIqnJ-HvY_3L-Lo7T_m3SB2HldjcsV6M0",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Sreephaneesha Kanugovi",
    title: "Sreephaneesha Kanugovi — AI & Full-Stack Engineer",
    description:
      "CS (AI & ML) undergrad at PES University building practical AI, P2P, WebRTC, and full-stack software.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sreephaneesha Kanugovi — AI & Full-Stack Engineer",
    description:
      "Practical software with strong backend fundamentals and clean, minimal interfaces. Bengaluru, India.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sreephaneesha Kanugovi",
      alternateName: ["Sreephaneesh", "Phaneesh", "phaneesh29"],
      url: SITE_URL,
      image: `${SITE_URL}/images/anime-avatar.jpg`,
      jobTitle: "AI & Full-Stack Engineer",
      email: "mailto:sreephaneesha2005@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "PES University",
      },
      knowsAbout: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "Fastify",
        "WebRTC",
        "RAG",
        "AI Agents",
        "PostgreSQL",
        "Docker",
      ],
      sameAs: [
        "https://github.com/phaneesh29",
        "https://www.linkedin.com/in/sreephaneesh-kanugovi",
        "https://phaneesh29.vercel.app",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sreephaneesha Kanugovi",
      description:
        "Portfolio of Sreephaneesha Kanugovi (phaneesh29) — freelance AI & full-stack engineer in Bengaluru.",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Sreephaneesha Kanugovi — AI & Full-Stack Engineering",
      url: SITE_URL,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      availableLanguage: ["English"],
      description:
        "Freelance product engineering covering full-stack MVPs, RAG & multi-agent AI systems, WebRTC real-time apps, and Fastify/Node.js serverless backends.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Full-Stack & MVP Development",
              description: "End-to-end Next.js, React, TypeScript, Node.js, Fastify, and PostgreSQL web products.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Agents & RAG Systems",
              description: "Production RAG pipelines, vector search (Qdrant), multi-agent workflows, and LLM automation.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Real-Time, P2P & Serverless Backends",
              description: "WebRTC video/audio/file sharing, Socket.IO signaling, Redis/BullMQ queues, and Upstash QStash serverless flows.",
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased min-h-screen bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
