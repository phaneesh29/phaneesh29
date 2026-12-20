import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://sreephaneesh.vercel.app/sitemap.xml",
    host: "https://sreephaneesh.vercel.app",
  };
}
