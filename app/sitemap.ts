import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.links.portfolio || "http://localhost:3000";
  return [{ url: `${base}/`, lastModified: new Date() }];
}
