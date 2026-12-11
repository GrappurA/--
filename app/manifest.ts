import type { MetadataRoute } from "next";
import { basePath } from "@/lib/basePath";
import { university } from "@/data/university";

export const dynamic = "force-static";

// "Add to Home Screen" → opens standalone (no browser address bar)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${university.titleLine1} ${university.titleLine2}`,
    short_name: university.shortName,
    description: "Студентський застосунок (демо)",
    lang: "uk",
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    orientation: "portrait",
    background_color: "#f2f5f5",
    theme_color: "#f2f5f5",
    icons: [
      { src: `${basePath}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${basePath}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${basePath}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
