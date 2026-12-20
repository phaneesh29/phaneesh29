import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sreephaneesha Kanugovi",
    short_name: "Phaneesh",
    description:
      "Portfolio of Sreephaneesha Kanugovi (phaneesh29) — AI & Full-Stack Engineer in Bengaluru.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f6",
    theme_color: "#7e1f2f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
