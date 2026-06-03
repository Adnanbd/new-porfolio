import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const stamp = new Date();
  return [
    {
      url: profile.url,
      lastModified: stamp,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.url}/now`,
      lastModified: stamp,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
