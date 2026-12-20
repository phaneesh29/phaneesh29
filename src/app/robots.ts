import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const allowAllPublic = { allow: "/", disallow: ["/api/"] };

  return {
    rules: [
      { userAgent: "*", ...allowAllPublic },
      // Explicitly welcome search & AI answer-engine crawlers
      { userAgent: "Googlebot", ...allowAllPublic },
      { userAgent: "Bingbot", ...allowAllPublic },
      { userAgent: "GPTBot", ...allowAllPublic },
      { userAgent: "OAI-SearchBot", ...allowAllPublic },
      { userAgent: "ChatGPT-User", ...allowAllPublic },
      { userAgent: "ClaudeBot", ...allowAllPublic },
      { userAgent: "PerplexityBot", ...allowAllPublic },
      { userAgent: "Google-Extended", ...allowAllPublic },
    ],
    sitemap: "https://sreephaneesh.vercel.app/sitemap.xml",
    host: "https://sreephaneesh.vercel.app",
  };
}
