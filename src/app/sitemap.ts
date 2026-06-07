import type { MetadataRoute } from "next";
import { MAX_DEX } from "@/lib/constants";

const base = "https://pokemon-viewer.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/explore`, changeFrequency: "weekly", priority: 0.9 },
  ];

  const pokemonRoutes: MetadataRoute.Sitemap = Array.from({ length: MAX_DEX }, (_, i) => ({
    url: `${base}/pokemon/${i + 1}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...pokemonRoutes];
}
